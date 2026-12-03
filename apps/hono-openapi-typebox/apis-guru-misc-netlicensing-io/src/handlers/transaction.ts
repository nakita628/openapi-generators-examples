import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { NetlicensingSchema } from '../components'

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

export const transactionHandler = new Hono()
  .get(
    '/transaction',
    describeRoute({
      description: 'Return a list of all Transactions for the current Vendor',
      operationId: 'listTransactions',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(Type.Array(NetlicensingSchema))),
            },
            'application/xml': {
              schema: resolver(toStandardSchemaV1(Type.Array(NetlicensingSchema))),
            },
          },
          description: 'Successful request',
        },
        '400': { description: 'Malformed or illegal request' },
        '403': { description: 'Access is denied' },
        '404': { description: 'Resource not found' },
        '500': { description: 'Internal service error' },
      },
      security: [{ basicAuth: [] }],
      summary: 'List Transactions',
      tags: ['Transaction'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transaction',
    describeRoute({
      description: 'Creates a new Transaction',
      operationId: 'createTransaction',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NetlicensingSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(NetlicensingSchema)) },
          },
          description: 'Successful request',
        },
        '400': { description: 'Malformed or illegal request' },
        '403': { description: 'Access is denied' },
        '404': { description: 'Resource not found' },
        '500': { description: 'Internal service error' },
      },
      security: [{ basicAuth: [] }],
      summary: 'Create Transaction',
      tags: ['Transaction'],
    }),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          active: Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
          dateClosed: Type.Optional(Type.String({ format: 'date-time' })),
          dateCreated: Type.Optional(Type.String({ format: 'date-time' })),
          licenseeNumber: Type.Optional(Type.String()),
          number: Type.Optional(
            Type.String({
              description:
                'Unique number (across all Products of a Vendor) that identifies the Transaction',
            }),
          ),
          paymentMethod: Type.Optional(Type.String()),
          source: Type.Literal('SHOP', { description: 'AUTO Transaction for internal use only' }),
          status: Type.Union([
            Type.Literal('CANCELLED'),
            Type.Literal('CLOSED'),
            Type.Literal('PENDING'),
          ]),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/transaction/:transactionNumber',
    describeRoute({
      description: "Return a Transaction by 'transactionNumber'",
      operationId: 'getTransaction',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NetlicensingSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(NetlicensingSchema)) },
          },
          description: 'Successful request',
        },
        '400': { description: 'Malformed or illegal request' },
        '403': { description: 'Access is denied' },
        '404': { description: 'Resource not found' },
        '500': { description: 'Internal service error' },
      },
      security: [{ basicAuth: [] }],
      summary: 'Get Transaction ',
      tags: ['Transaction'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ transactionNumber: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/transaction/:transactionNumber',
    describeRoute({
      description: 'Sets the provided properties to a Transaction. Return an updated Transaction',
      operationId: 'updateTransaction',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(NetlicensingSchema)) },
            'application/xml': { schema: resolver(toStandardSchemaV1(NetlicensingSchema)) },
          },
          description: 'Successful request',
        },
        '400': { description: 'Malformed or illegal request' },
        '403': { description: 'Access is denied' },
        '404': { description: 'Resource not found' },
        '500': { description: 'Internal service error' },
      },
      security: [{ basicAuth: [] }],
      summary: 'Update Transaction',
      tags: ['Transaction'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ transactionNumber: Type.String() }))),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          active: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          dateClosed: Type.Optional(Type.String({ format: 'date-time' })),
          dateCreated: Type.Optional(Type.String({ format: 'date-time' })),
          number: Type.Optional(
            Type.String({
              description:
                'Unique number (across all Products of a Vendor) that identifies the Transaction',
            }),
          ),
          paymentMethod: Type.Optional(Type.String()),
          source: Type.Optional(
            Type.Literal('SHOP', { description: 'AUTO Transaction for internal use only' }),
          ),
          status: Type.Optional(
            Type.Union([
              Type.Literal('CANCELLED'),
              Type.Literal('CLOSED'),
              Type.Literal('PENDING'),
            ]),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
