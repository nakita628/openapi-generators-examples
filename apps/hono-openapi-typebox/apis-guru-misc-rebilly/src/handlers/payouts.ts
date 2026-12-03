import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  PayoutRequestSchema,
  ResourceIdSchema,
  TransactionSchema,
  ConflictResponse,
  ForbiddenResponse,
  UnauthorizedResponse,
  ValidationErrorResponse,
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

export const payoutsHandler = new Hono().post(
  '/payouts',
  describeRoute({
    description: 'Create a transaction of type `credit`.\n',
    operationId: 'PostPayout',
    responses: {
      '201': {
        content: {
          'application/json': { schema: resolver(toStandardSchemaV1(TransactionSchema)) },
        },
        description: 'Transaction was created.',
      },
      '401': UnauthorizedResponse,
      '403': ForbiddenResponse,
      '409': ConflictResponse,
      '422': ValidationErrorResponse,
    },
    summary: 'Create a credit transaction',
    tags: ['Transactions'],
  }),
  validator(
    'header',
    toStandardSchemaV1(Type.Object({ 'organization-id': Type.Optional(ResourceIdSchema) })),
  ),
  validator('json', toStandardSchemaV1(PayoutRequestSchema)),
  (c) => { throw new Error('Not implemented') },
)
