import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CreateAnAchReturnParametersSchema,
  ErrorSchema,
  InboundAchTransferReturnSchema,
  InboundAchTransferReturnListSchema,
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

export const inboundAchTransferReturnsHandler = new Hono()
  .get(
    '/inbound_ach_transfer_returns',
    describeRoute({
      operationId: 'list_inbound_ach_transfer_returns',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InboundAchTransferReturnListSchema)),
            },
          },
          description: 'Inbound ACH Transfer Return List',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error',
        },
      },
      summary: 'List Inbound ACH Transfer Returns',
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
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/inbound_ach_transfer_returns',
    describeRoute({
      operationId: 'create_an_ach_return',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InboundAchTransferReturnSchema)),
            },
          },
          description: 'Inbound ACH Transfer Return',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error',
        },
      },
      summary: 'Create an ACH Return',
    }),
    validator('json', toStandardSchemaV1(CreateAnAchReturnParametersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/inbound_ach_transfer_returns/:inbound_ach_transfer_return_id',
    describeRoute({
      operationId: 'retrieve_an_inbound_ach_transfer_return',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(InboundAchTransferReturnSchema)),
            },
          },
          description: 'Inbound ACH Transfer Return',
        },
        default: {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
          description: 'Error',
        },
      },
      summary: 'Retrieve an Inbound ACH Transfer Return',
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          inbound_ach_transfer_return_id: Type.String({
            description: 'The identifier of the Inbound ACH Transfer Return to retrieve.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
