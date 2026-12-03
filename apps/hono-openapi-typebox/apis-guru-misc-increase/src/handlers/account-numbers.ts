import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  AccountNumberSchema,
  AccountNumberListSchema,
  CreateAnAccountNumberParametersSchema,
  ErrorSchema,
  UpdateAnAccountNumberParametersSchema,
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

export const accountNumbersHandler = new Hono()
  .get(
    '/account_numbers',
    describeRoute({
      operationId: 'list_account_numbers',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AccountNumberListSchema)) },
          },
          description: 'Account Number List',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error',
        },
      },
      summary: 'List Account Numbers',
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          cursor: Type.Optional(
            Type.String({ description: 'Return the page of entries after this one.' }),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          status: Type.Optional(
            Type.Union(
              [Type.Literal('active'), Type.Literal('disabled'), Type.Literal('canceled')],
              { description: 'The status to retrieve Account Numbers for.' },
            ),
          ),
          account_id: Type.Optional(
            Type.String({
              description: 'Filter Account Numbers to those belonging to the specified Account.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/account_numbers',
    describeRoute({
      operationId: 'create_an_account_number',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AccountNumberSchema)) },
          },
          description: 'Account Number',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error',
        },
      },
      summary: 'Create an Account Number',
    }),
    validator('json', toStandardSchemaV1(CreateAnAccountNumberParametersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/account_numbers/:account_number_id',
    describeRoute({
      operationId: 'retrieve_an_account_number',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AccountNumberSchema)) },
          },
          description: 'Account Number',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error',
        },
      },
      summary: 'Retrieve an Account Number',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_number_id: Type.String({
            description: 'The identifier of the Account Number to retrieve.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/account_numbers/:account_number_id',
    describeRoute({
      operationId: 'update_an_account_number',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(AccountNumberSchema)) },
          },
          description: 'Account Number',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error',
        },
      },
      summary: 'Update an Account Number',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          account_number_id: Type.String({ description: 'The identifier of the Account Number.' }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(UpdateAnAccountNumberParametersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
