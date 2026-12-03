import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { ErrorSchema, ErrorLimitSchema, LegalAgreementSchema } from '../components'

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

export const v1Handler = new Hono().get(
  '/v1/agreements',
  describeRoute({
    operationId: 'get',
    responses: {
      '200': {
        content: {
          'application/javascript': {
            schema: resolver(toStandardSchemaV1(Type.Array(LegalAgreementSchema))),
          },
          'application/json': {
            schema: resolver(toStandardSchemaV1(Type.Array(LegalAgreementSchema))),
          },
          'application/xml': {
            schema: resolver(toStandardSchemaV1(Type.Array(LegalAgreementSchema))),
          },
          'text/javascript': {
            schema: resolver(toStandardSchemaV1(Type.Array(LegalAgreementSchema))),
          },
          'text/xml': { schema: resolver(toStandardSchemaV1(Type.Array(LegalAgreementSchema))) },
        },
        description: 'Request was successful',
      },
      '400': {
        content: {
          'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
        },
        description: 'Request was malformed',
      },
      '401': {
        content: {
          'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
        },
        description: 'Authentication info not sent or invalid',
      },
      '403': {
        content: {
          'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
        },
        description: 'Authenticated user is not allowed access',
      },
      '429': {
        content: {
          'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
          'application/json': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
          'application/xml': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
          'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
          'text/xml': { schema: resolver(toStandardSchemaV1(ErrorLimitSchema)) },
        },
        description: 'Too many requests received within interval',
      },
      '500': {
        content: {
          'application/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          'application/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          'text/javascript': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
          'text/xml': { schema: resolver(toStandardSchemaV1(ErrorSchema)) },
        },
        description: 'Internal server error',
      },
    },
    summary: 'Retrieve Legal Agreements for provided agreements keys',
    tags: ['v1'],
  }),
  validator('query', toStandardSchemaV1(Type.Object({ keys: Type.Array(Type.String()) }))),
  validator(
    'header',
    toStandardSchemaV1(
      Type.Object({
        'x-private-label-id': Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'x-market-id': Type.Optional(Type.String({ default: 'en-US' })),
      }),
    ),
  ),
  (c) => { throw new Error('Not implemented') },
)
