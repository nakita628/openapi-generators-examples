import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { DeletePredicateRequestSchema, ErrorSchema } from '../components'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const deleteHandler = new Hono().post(
  '/delete',
  describeRoute({
    operationId: 'PostDelete',
    responses: {
      '204': { description: 'delete has been accepted' },
      '400': {
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        description: 'Invalid request.',
      },
      '403': {
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        description: 'no token was sent or does not have sufficient permissions.',
      },
      '404': {
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        description: 'the bucket or organization is not found.',
      },
      default: {
        content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
        description: 'internal server error',
      },
    },
    summary: 'Delete time series data from InfluxDB',
    tags: ['Delete'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        org: Type.Optional(
          Type.String({ description: 'Only points from this organization are deleted.' }),
        ),
        bucket: Type.Optional(
          Type.String({ description: 'Only points from this bucket are deleted.' }),
        ),
        orgID: Type.Optional(Type.String()),
        bucketID: Type.Optional(
          Type.String({ description: 'Only points from this bucket ID are deleted.' }),
        ),
      }),
    ),
  ),
  validator(
    'header',
    toStandardSchemaV1(Type.Object({ 'zap-trace-span': Type.Optional(Type.String()) })),
  ),
  validator('json', toStandardSchemaV1(DeletePredicateRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
