import { Hono } from 'hono'
import { describeRoute, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  JobValidateRequestSchema,
  BadRequestResponseResponse,
  ForbiddenResponseResponse,
  InternalServerErrorResponseResponse,
  MethodNotAllowedResponseResponse,
  PostJobValidateResponseResponse,
} from '../components'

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

export const validateHandler = new Hono().post(
  '/validate/job',
  describeRoute({
    operationId: 'PostJobValidateRequest',
    responses: {
      '200': PostJobValidateResponseResponse,
      '400': BadRequestResponseResponse,
      '403': ForbiddenResponseResponse,
      '405': MethodNotAllowedResponseResponse,
      '500': InternalServerErrorResponseResponse,
    },
    security: [{ 'X-Nomad-Token': [] }],
    tags: ['Jobs'],
  }),
  validator(
    'query',
    toStandardSchemaV1(
      Type.Object({
        region: Type.Optional(Type.String()),
        namespace: Type.Optional(Type.String()),
        idempotency_token: Type.Optional(Type.String()),
      }),
    ),
  ),
  validator(
    'header',
    toStandardSchemaV1(Type.Object({ 'x-nomad-token': Type.Optional(Type.String()) })),
  ),
  validator('json', toStandardSchemaV1(JobValidateRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
