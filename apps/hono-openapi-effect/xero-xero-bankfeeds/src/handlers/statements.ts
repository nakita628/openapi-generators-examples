import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import { StatementsSchema, StatementSchema, ErrorSchema } from '../components'

export const statementsHandler = new Hono()
  .get(
    '/Statements',
    describeRoute({
      security: [{ OAuth2: ['bankfeeds'] }],
      tags: ['BankFeeds'],
      summary: 'Retrieve all statements',
      operationId: 'getStatements',
      description: 'By passing in parameters, you can search for matching statements',
      responses: {
        '200': {
          description: 'success returns Statements array of objects response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StatementsSchema)),
              example: {
                pagination: { page: 1, pageCount: 210, pageSize: 3, itemCount: 3 },
                items: [
                  {
                    id: '9817e4b8-82b3-4526-91f7-040bd278053f',
                    feedConnectionId: '6a4b9ff5-3a5f-4321-936b-4796163550f6',
                    status: 'REJECTED',
                    startDate: '2019-08-01',
                    endDate: '2019-08-15',
                    startBalance: { amount: '100.0000', creditDebitIndicator: 'CREDIT' },
                    endBalance: { amount: '150.0000', creditDebitIndicator: 'CREDIT' },
                    statementLineCount: '1',
                    errors: [
                      {
                        type: 'duplicate-statement',
                        title: 'Duplicate Statement Received',
                        status: 409,
                        detail: 'The received statement was marked as a duplicate.',
                      },
                    ],
                  },
                  {
                    id: '2fc57bac-7aa7-4981-a5cd-8aee83fe698c',
                    feedConnectionId: '6a4b9ff5-3a5f-4321-936b-4796163550f6',
                    status: 'DELIVERED',
                    startDate: '2019-08-01',
                    endDate: '2019-08-15',
                    startBalance: { amount: '100.0000', creditDebitIndicator: 'CREDIT' },
                    endBalance: { amount: '150.0000', creditDebitIndicator: 'CREDIT' },
                    statementLineCount: '1',
                  },
                ],
              },
            },
          },
        },
        '400': {
          description: 'bad input parameter',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(StatementsSchema)),
              example: {
                type: 'invalid-request',
                title: 'Invalid Request',
                status: 400,
                detail: 'For the request field missing parameter.',
              },
            },
          },
        },
      },
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          page: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
          pageSize: Schema.optionalKey(
            Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
              .pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              )
              .check(Schema.isInt32()),
          ),
        }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'xero-tenant-id': Schema.String,
          'xero-application-id': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('00000000-0000-0000-0000-0000000010000')),
          ),
          'xero-user-id': Schema.String.pipe(
            Schema.withDecodingDefaultType(Effect.succeed('00000000-0000-0000-0000-0000030000000')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/Statements',
    describeRoute({
      security: [{ OAuth2: ['bankfeeds'] }],
      tags: ['BankFeeds'],
      summary: 'Creates one or more new statements',
      operationId: 'createStatements',
      responses: {
        '202': {
          description: 'Success returns Statements array of objects in response',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StatementsSchema)),
              example: {
                items: [
                  {
                    id: 'd69b02b7-a30c-464a-99cf-ba9770373c61',
                    feedConnectionId: '6a4b9ff5-3a5f-4321-936b-4796163550f6',
                    status: 'PENDING',
                  },
                  {
                    id: '598f255c-015b-4138-93df-2e06c64565b3',
                    feedConnectionId: '2ebe6393-f3bb-48ab-9a0e-b04fa8585a70',
                    status: 'PENDING',
                  },
                ],
              },
            },
          },
        },
        '400': {
          description: 'Statement failed validation',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(StatementsSchema)),
              example: {
                type: 'invalid-request',
                title: 'Invalid Request',
                status: 400,
                detail:
                  "For the request field 'StatementLine.ChequeNumber' exceeded the maximum length of 20.",
              },
            },
          },
        },
        '403': {
          description: 'Invalid application or feed connection',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
              example: {
                type: 'invalid-application',
                title: 'Invalid Application',
                status: 403,
                detail: 'The application has not been configured to use these API endpoints.',
              },
            },
          },
        },
        '409': {
          description: 'Duplicate statement received',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(StatementsSchema)),
              example: {
                items: [
                  {
                    id: '29fefeb6-f449-470d-9179-f1d8900930d6',
                    feedConnectionId: '6a4b9ff5-3a5f-4321-936b-4796163550f6',
                    status: 'REJECTED',
                    errors: [
                      {
                        type: 'duplicate-statement',
                        title: 'Duplicate Statement Received',
                        status: 409,
                        detail: 'The received statement was marked as a duplicate.',
                      },
                    ],
                  },
                ],
              },
            },
          },
        },
        '413': {
          description: 'Statement exceeds size limit',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(StatementsSchema)),
              example: {
                type: 'invalid-request',
                title: 'Request too large',
                status: 413,
                detail: 'Request size of 3500000 bytes exceeds the limit of 3000000 bytes.',
              },
            },
          },
        },
        '422': {
          description: 'Unprocessable Entity',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(StatementsSchema)),
              example: {
                type: 'invalid-end-balance',
                title: 'Invalid End Balance',
                status: 422,
                detail: 'End balance does not match start balance +/- statement line amounts.',
              },
            },
          },
        },
        '500': {
          description: 'Intermittent Xero Error',
          content: {
            'application/problem+json': {
              schema: resolver(Schema.toStandardSchemaV1(StatementsSchema)),
              example: {
                type: 'internal-error',
                title: 'Intermittent Internal Xero Error',
                status: 500,
                detail:
                  'The request should be retried. If the error persists, a Xero support issue should be raised.',
              },
            },
          },
        },
      },
    }),
    validator(
      'header',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          'xero-tenant-id': Schema.String,
          'idempotency-key': Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(StatementsSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/Statements/:statementId',
    describeRoute({
      security: [{ OAuth2: ['bankfeeds'] }],
      tags: ['BankFeeds'],
      summary: 'Retrieve single statement based on unique id provided',
      operationId: 'getStatement',
      description: 'By passing in a statement id, you can search for matching statements',
      responses: {
        '200': {
          description: 'search results matching id for single statement',
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(StatementSchema)),
              example: {
                id: '97aca24a-dd10-4cda-98c7-1084a048257b',
                feedConnectionId: '6a4b9ff5-3a5f-4321-936b-4796163550f6',
                status: 'DELIVERED',
                startDate: '2019-08-11',
                endDate: '2019-10-11',
                startBalance: { amount: '100.0000', creditDebitIndicator: 'CREDIT' },
                endBalance: { amount: '150.0000', creditDebitIndicator: 'CREDIT' },
                statementLineCount: '1',
              },
            },
          },
        },
        '404': { description: 'Statement not found' },
      },
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ statementId: Schema.String.check(Schema.isUUID()) }),
      ),
    ),
    validator(
      'header',
      Schema.toStandardSchemaV1(Schema.Struct({ 'xero-tenant-id': Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
