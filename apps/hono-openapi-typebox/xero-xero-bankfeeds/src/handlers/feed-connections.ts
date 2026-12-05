import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import { FeedConnectionsSchema, FeedConnectionSchema } from '../components'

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

export const feedConnectionsHandler = new Hono()
  .get(
    '/FeedConnections',
    describeRoute({
      security: [{ OAuth2: ['bankfeeds'] }],
      tags: ['BankFeeds'],
      summary: 'Searches for feed connections',
      operationId: 'getFeedConnections',
      description:
        'By passing in the appropriate options, you can search for available feed connections in the system.',
      responses: {
        '202': {
          description: 'search results matching criteria returned with pagination and items array',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FeedConnectionsSchema)),
              example: {
                pagination: { page: 1, pageCount: 1, pageSize: 87654321, itemCount: 39 },
                items: [
                  {
                    id: 'c0eb97b5-4f97-465a-8268-276513c14396',
                    accountToken: 'foobar31306',
                    accountType: 'BANK',
                    accountNumber: '123496842',
                    accountName: 'SDK Bank 95921',
                    accountId: 'aefbf6be-4285-4ca5-bf39-0f486c8515c7',
                    currency: 'GBP',
                    country: 'GB',
                  },
                  {
                    id: '3b44b539-4e39-4d53-9334-d8ba01674752',
                    accountToken: 'foobar74770',
                    accountType: 'BANK',
                    accountNumber: '123481122',
                    accountName: 'SDK Bank 11272',
                    accountId: 'fc2f3cc2-126e-40d7-9fc1-12e52d0a71f1',
                    currency: 'GBP',
                    country: 'GB',
                  },
                ],
              },
            },
          },
        },
        '400': { description: 'validation error response' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ examples: ['1'], pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          pageSize: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ examples: ['100'], pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
    ),
    validator('header', toStandardSchemaV1(Type.Object({ 'xero-tenant-id': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/FeedConnections',
    describeRoute({
      security: [{ OAuth2: ['bankfeeds'] }],
      tags: ['BankFeeds'],
      summary: 'Create one or more new feed connection',
      operationId: 'createFeedConnections',
      description:
        'By passing in the FeedConnections array object in the body, you can create one or more new feed connections',
      responses: {
        '202': {
          description: 'success new feed connection(s)response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FeedConnectionsSchema)),
              example: {
                items: [
                  {
                    id: '2a19d46c-2a92-4e50-9401-dcf2cb895be7',
                    accountToken: 'foobar71760',
                    status: 'PENDING',
                  },
                ],
              },
            },
          },
        },
        '400': {
          description: 'failed to create new feed connection(s)response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FeedConnectionsSchema)),
              example: {
                items: [
                  {
                    accountToken: 'foobar71760',
                    status: 'REJECTED',
                    error: {
                      type: 'invalid-request',
                      title: 'Invalid Request',
                      status: 400,
                      detail:
                        "For the request field 'AccountNumber' exceeded the maximum length of 40.",
                    },
                  },
                ],
              },
            },
          },
        },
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
    validator('json', toStandardSchemaV1(FeedConnectionsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/FeedConnections/:id',
    describeRoute({
      security: [{ OAuth2: ['bankfeeds'] }],
      tags: ['BankFeeds'],
      summary: 'Retrieve single feed connection based on a unique id provided',
      operationId: 'getFeedConnection',
      description:
        'By passing in a FeedConnection Id options, you can search for matching feed connections',
      responses: {
        '200': {
          description: 'success returns a FeedConnection object matching the id in response',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FeedConnectionSchema)),
              example: {
                id: 'b58b685a-1bee-4904-91f1-fee30bb6ea52',
                accountToken: 'foobar84778',
                accountType: 'BANK',
                accountNumber: '123434859',
                accountName: 'SDK Bank 5517',
                accountId: 'f4c4d595-da94-493b-999a-19d1ae1f508a',
                currency: 'GBP',
                country: 'GB',
              },
            },
          },
        },
        '400': { description: 'bad input parameter' },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String({ format: 'uuid' }) }))),
    validator('header', toStandardSchemaV1(Type.Object({ 'xero-tenant-id': Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/FeedConnections/DeleteRequests',
    describeRoute({
      security: [{ OAuth2: ['bankfeeds'] }],
      tags: ['BankFeeds'],
      summary: 'Delete an existing feed connection',
      operationId: 'deleteFeedConnections',
      description:
        'By passing in FeedConnections array object in the body, you can delete a feed connection.',
      responses: {
        '202': {
          description: 'Success response for deleted feed connection',
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(FeedConnectionsSchema)),
              example: {
                items: [
                  { id: 'b4cc693b-24d9-42ec-a6d4-2943d253ff63', status: 'PENDING' },
                  {
                    accountToken: '10000125',
                    status: 'REJECTED',
                    error: {
                      type: 'feed-connected-in-different-organisation',
                      title: 'Feed connected in different organisation',
                      detail:
                        'The AccountToken is connected to another Xero Bank Account associated with this bank. This Xero Bank Account belongs to a different Xero Organisation.',
                    },
                  },
                ],
              },
            },
          },
        },
        '400': { description: 'bad input parameter' },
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
    validator('json', toStandardSchemaV1(FeedConnectionsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
