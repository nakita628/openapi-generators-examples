import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ClientErrorSchema, ShuttleMappingErrorsSchema } from '../components'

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

export const shuttleMappingErrorsHandler = new Hono().get(
  '/shuttle_mapping_errors',
  describeRoute({
    operationId: 'get_shuttle_mapping_errors_v2026.0',
    summary: 'List shuttle mapping errors',
    description:
      'Returns a paginated list of mapping errors for a shuttle job. Only the latest\nrecord for each error is returned. The revision field identifies the mapping\nrevision in which that error was generated.',
    responses: {
      '200': {
        description: 'Returns a paginated list of shuttle mapping errors.',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ShuttleMappingErrorsSchema)) },
        },
      },
      '400': {
        description:
          'Returned when `job_id` is missing or the user has passed in a malformed\n`marker` or `limit` value.',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
        },
      },
      '401': {
        description:
          'Returned when the access token provided in the `Authorization` header\nis not recognized or not provided.',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
        },
      },
      '403': {
        description:
          'Returned when the authenticated user is not an admin or co-admin with\npermission to manage enterprise properties.',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
        },
      },
      '404': {
        description:
          'Returned when the shuttle job is not found or the user does not have\naccess to it.',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
        },
      },
      '429': {
        description:
          'Returned when the user has sent too many requests in a given amount of\ntime.',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
        },
      },
      default: {
        description: 'An unexpected client error.',
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(ClientErrorSchema)) },
        },
      },
    },
    tags: ['Shuttle'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        job_id: Type.String(),
        marker: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) <= 1000,
              () => 'must be <= 1000',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
  ),
  validator('header', toStandardSchemaV1(Type.Object({ 'box-version': Type.Literal('2026.0') }))),
  (c) => { throw new Error('Not implemented') },
)
