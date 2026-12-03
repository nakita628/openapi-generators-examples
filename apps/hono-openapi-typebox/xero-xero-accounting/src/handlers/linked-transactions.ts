import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  LinkedTransactionsSchema,
  LinkedTransactionSchema,
  ErrorSchema,
  _400ErrorResponse,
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

export const linkedTransactionsHandler = new Hono()
  .get(
    '/LinkedTransactions',
    describeRoute({
      security: [{ OAuth2: ['accounting.transactions', 'accounting.transactions.read'] }],
      tags: ['Accounting'],
      operationId: 'getLinkedTransactions',
      summary: 'Retrieves linked transactions (billable expenses)',
      responses: {
        '200': {
          description:
            'Success - return response of type LinkedTransactions array with all LinkedTransaction',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LinkedTransactionsSchema)),
              example: {
                Id: '516aabd0-e670-48d5-b0eb-10dce4494dd8',
                Status: 'OK',
                ProviderName: 'Provider Name Example',
                DateTimeUTC: '/Date(1552348338096)/',
                LinkedTransactions: [
                  {
                    LinkedTransactionID: '5cf7d9c0-b9a7-4433-a2dc-ae3c11bba39b',
                    SourceTransactionID: 'aec416dd-38ea-40dc-9f0b-813c8c71f87f',
                    SourceLineItemID: '77e0b23b-5b79-4f4b-ae20-c9031d41442f',
                    ContactID: '430fa14a-f945-44d3-9f97-5df5e28441b8',
                    TargetTransactionID: '83693fc1-5b05-4807-b190-109d4a85dd5f',
                    TargetLineItemID: 'd5128ff1-0f39-4d2a-a6d5-46dfaf5f075c',
                    Status: 'ONDRAFT',
                    Type: 'BILLABLEEXPENSE',
                    UpdatedDateUTC: '/Date(1552347991000+0000)/',
                    SourceTransactionTypeCode: 'ACCPAY',
                  },
                ],
              },
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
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
          LinkedTransactionID: Type.Optional(Type.String({ format: 'uuid' })),
          SourceTransactionID: Type.Optional(Type.String({ format: 'uuid' })),
          ContactID: Type.Optional(Type.String({ format: 'uuid' })),
          Status: Type.Optional(Type.String()),
          TargetTransactionID: Type.Optional(Type.String({ format: 'uuid' })),
        }),
      ),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ 'xero-tenant-id': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/LinkedTransactions',
    describeRoute({
      security: [{ OAuth2: ['accounting.transactions'] }],
      tags: ['Accounting'],
      operationId: 'createLinkedTransaction',
      summary: 'Creates linked transactions (billable expenses)',
      responses: {
        '200': {
          description:
            'Success - return response of type LinkedTransactions array with newly created LinkedTransaction',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LinkedTransactionsSchema)),
              example: {
                Id: 'f32b30e5-32d1-42a8-bcc9-5b22828f725c',
                Status: 'OK',
                ProviderName: 'Provider Name Example',
                DateTimeUTC: '/Date(1552351054646)/',
                LinkedTransactions: [
                  {
                    LinkedTransactionID: 'e9684b6c-4df9-45a0-917b-85cc29857008',
                    SourceTransactionID: 'a848644a-f20f-4630-98c3-386bd7505631',
                    SourceLineItemID: 'b0df260d-3cc8-4ced-9bd6-41924f624ed3',
                    Status: 'DRAFT',
                    Type: 'BILLABLEEXPENSE',
                    UpdatedDateUTC: '/Date(1552351055000+0000)/',
                    SourceTransactionTypeCode: 'ACCPAY',
                    ValidationErrors: [
                      { Message: 'The SourceLineItemID and SourceTransactionID do not match' },
                    ],
                  },
                ],
              },
            },
          },
        },
        '400': _400ErrorResponse,
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'xero-tenant-id': Type.String(),
          'idempotency-key': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(LinkedTransactionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/LinkedTransactions/:LinkedTransactionID',
    describeRoute({
      security: [{ OAuth2: ['accounting.transactions', 'accounting.transactions.read'] }],
      tags: ['Accounting'],
      operationId: 'getLinkedTransaction',
      summary:
        'Retrieves a specific linked transaction (billable expenses) using a unique linked transaction Id',
      responses: {
        '200': {
          description:
            'Success - return response of type LinkedTransactions array with a specified LinkedTransaction',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LinkedTransactionsSchema)),
              example: {
                Id: '171ca542-874d-44e2-8930-db9bccd7d88b',
                Status: 'OK',
                ProviderName: 'Provider Name Example',
                DateTimeUTC: '/Date(1552348339875)/',
                LinkedTransactions: [
                  {
                    LinkedTransactionID: '5cf7d9c0-b9a7-4433-a2dc-ae3c11bba39b',
                    SourceTransactionID: 'aec416dd-38ea-40dc-9f0b-813c8c71f87f',
                    SourceLineItemID: '77e0b23b-5b79-4f4b-ae20-c9031d41442f',
                    ContactID: '430fa14a-f945-44d3-9f97-5df5e28441b8',
                    TargetTransactionID: '83693fc1-5b05-4807-b190-109d4a85dd5f',
                    TargetLineItemID: 'd5128ff1-0f39-4d2a-a6d5-46dfaf5f075c',
                    Status: 'ONDRAFT',
                    Type: 'BILLABLEEXPENSE',
                    UpdatedDateUTC: '/Date(1552347991000+0000)/',
                    SourceTransactionTypeCode: 'ACCPAY',
                  },
                ],
              },
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ LinkedTransactionID: Type.String({ format: 'uuid' }) })),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ 'xero-tenant-id': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/LinkedTransactions/:LinkedTransactionID',
    describeRoute({
      security: [{ OAuth2: ['accounting.transactions'] }],
      tags: ['Accounting'],
      operationId: 'updateLinkedTransaction',
      summary: 'Updates a specific linked transactions (billable expenses)',
      responses: {
        '200': {
          description:
            'Success - return response of type LinkedTransactions array with updated LinkedTransaction',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(LinkedTransactionsSchema)),
              example: {
                Id: 'bd364af7-08f0-432b-81db-c1e5ba05f3dd',
                Status: 'OK',
                ProviderName: 'Provider Name Example',
                DateTimeUTC: '/Date(1552351488159)/',
                LinkedTransactions: [
                  {
                    LinkedTransactionID: 'e9684b6c-4df9-45a0-917b-85cc29857008',
                    SourceTransactionID: 'a848644a-f20f-4630-98c3-386bd7505631',
                    SourceLineItemID: 'b0df260d-3cc8-4ced-9bd6-41924f624ed3',
                    ContactID: '4e1753b9-018a-4775-b6aa-1bc7871cfee3',
                    Status: 'DRAFT',
                    Type: 'BILLABLEEXPENSE',
                    UpdatedDateUTC: '/Date(1552351055000+0000)/',
                    SourceTransactionTypeCode: 'ACCPAY',
                  },
                ],
              },
            },
          },
        },
        '400': {
          description:
            'Success - return response of type LinkedTransactions array with updated LinkedTransaction',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ErrorSchema)),
              example: {
                ErrorNumber: 10,
                Type: 'ValidationException',
                Message: 'A validation exception occurred',
                Elements: [
                  {
                    LinkedTransactionID: '5a68b5b4-8cf0-4af5-8c3c-513cc19e1c73',
                    SourceTransactionID: 'aec416dd-38ea-40dc-9f0b-813c8c71f87f',
                    SourceLineItemID: '77e0b23b-5b79-4f4b-ae20-c9031d41442f',
                    ContactID: '4e1753b9-018a-4775-b6aa-1bc7871cfee3',
                    TargetTransactionID: '83693fc1-5b05-4807-b190-109d4a85dd5f',
                    TargetLineItemID: 'd5128ff1-0f39-4d2a-a6d5-46dfaf5f075c',
                    Status: 'ONDRAFT',
                    Type: 'BILLABLEEXPENSE',
                    UpdatedDateUTC: '/Date(1552349706000+0000)/',
                    SourceTransactionTypeCode: 'ACCPAY',
                    ValidationErrors: [
                      { Message: 'The ContactID and the TargetTransaction ContactID do not match' },
                    ],
                  },
                ],
              },
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ LinkedTransactionID: Type.String({ format: 'uuid' }) })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'xero-tenant-id': Type.String(),
          'idempotency-key': Type.Optional(Type.String()),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(LinkedTransactionsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/LinkedTransactions/:LinkedTransactionID',
    describeRoute({
      security: [{ OAuth2: ['accounting.transactions'] }],
      tags: ['Accounting'],
      operationId: 'deleteLinkedTransaction',
      summary: 'Deletes a specific linked transactions (billable expenses)',
      responses: {
        '204': { description: 'Success - return response 204 no content', 'x-isEmpty': true },
        '400': _400ErrorResponse,
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ LinkedTransactionID: Type.String({ format: 'uuid' }) })),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ 'xero-tenant-id': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
