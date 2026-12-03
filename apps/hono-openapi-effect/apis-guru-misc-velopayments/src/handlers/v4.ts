import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Effect, Schema, SchemaTransformation } from 'effect'
import {
  CreatePayeesCSVRequestV4Schema,
  CreatePayeesCSVResponseV4Schema,
  CreatePayeesRequestV4Schema,
  GetFundingsResponseSchema,
  GetPaymentsForPayoutResponseV4Schema,
  GetPayoutStatisticsSchema,
  GetPayoutsResponseSchema,
  InvitationStatusV4Schema,
  InvitePayeeRequestV4Schema,
  ListPaymentsResponseV4Schema,
  OfacStatusV4Schema,
  OnboardedStatusV4Schema,
  PagedPayeeInvitationStatusResponseV4Schema,
  PagedPayeeResponseV4Schema,
  PayeeDeltaResponseV4Schema,
  PayeeDetailResponseV4Schema,
  PayeeType2Schema,
  PaymentDeltaResponseSchema,
  PaymentResponseV4Schema,
  PayorAmlTransactionSchema,
  QueryBatchResponseV4Schema,
  UpdatePayeeDetailsRequestV4Schema,
  UpdateRemoteIdRequestV4Schema,
  WatchlistStatusV3Schema,
  InlineResponse400Schema,
  InlineResponse401Schema,
  InlineResponse403Schema,
  InlineResponse404Schema,
  InlineResponse409Schema,
} from '../components'

export const v4Handler = new Hono()
  .get(
    '/v4/payees',
    describeRoute({
      description: 'Get a paginated response listing the payees for a payor.',
      operationId: 'listPayeesV4',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PagedPayeeResponseV4Schema)),
            },
          },
          description: 'Details of Payee',
          'x-contracts': [
            {
              body: {
                content: [{ payeeId: 'ee2cc9a1-34dd-4ab6-91e3-db111d08d995' }],
                links: [
                  {
                    href: 'https://api.sandbox.velopayments.com/v4/payees?payorId=1982b223-73b7-419d-a2e1-e64362b0ee8b&page=1&pageSize=2&sort=displayName:asc',
                    rel: 'first',
                  },
                ],
                page: {
                  numberOfElements: 1,
                  page: '9,',
                  pageSize: 2,
                  totalElements: 1,
                  totalPages: 23,
                },
              },
              contractId: 1,
              headers: { 'Content-Type': 'application/json' },
              matchers: {
                body: [
                  { path: '$.page.numberOfElements', predefined: 'number', type: 'by_regex' },
                  { path: '$.page.totalElements', predefined: 'number', type: 'by_regex' },
                  { path: '$.page.totalPages', predefined: 'number', type: 'by_regex' },
                  { path: '$.page.page', predefined: 'number', type: 'by_regex' },
                  { path: '$.page.pageSize', predefined: 'number', type: 'by_regex' },
                  { maxOccurrence: 5, minOccurrence: 1, path: '$.links', type: 'by_type' },
                  { path: '$.links[0].href', predefined: 'url', type: 'by_regex' },
                  { minOccurrence: 1, path: '$.content', type: 'by_type' },
                  { path: '$.content[0].payeeId', predefined: 'uuid', type: 'by_regex' },
                  { path: '$.content[0].email', predefined: 'email', type: 'by_regex' },
                  {
                    path: '$.content[0].created',
                    type: 'by_regex',
                    value:
                      '([\\d]{4})-([\\d]{2})-([\\d]{2})T([\\d]{2}):([\\d]{2}):([\\d]{2})*(.([\\d]{1,3}))Z',
                  },
                  {
                    path: '$.content[0].payorRefs[0].payorId',
                    predefined: 'uuid',
                    type: 'by_regex',
                  },
                ],
                headers: [{ key: 'Content-Type', regex: 'application/json.*' }],
              },
            },
          ],
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse400Schema)),
            },
          },
          description: 'Invalid request. See Error message payload for details of failure',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse401Schema)),
            },
          },
          description: 'Invalid access token. May be expired or invalid',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse403Schema)),
            },
          },
          description:
            'The authentication does not have permissions to access the resource\nThis usually occurs when there is a valid authentication instance (client or user) but they do not have the required permissions\n',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse404Schema)),
            },
          },
          description: 'The resource was not found or is no longer available\n',
        },
      },
      summary: 'List Payees',
      tags: ['Payees'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          payorId: Schema.String.check(Schema.isUUID()),
          watchlistStatus: Schema.optionalKey(WatchlistStatusV3Schema),
          disabled: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
          onboardedStatus: Schema.optionalKey(OnboardedStatusV4Schema),
          email: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
            ).annotate({ jsonSchemaExamples: ['bob@example.com'] }),
          ),
          displayName: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['Bob Smith'] }),
          ),
          remoteId: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['remoteId123'] }),
          ),
          payeeType: Schema.optionalKey(PayeeType2Schema),
          payeeCountry: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['US'] })),
          ofacStatus: Schema.optionalKey(OfacStatusV4Schema),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
            .annotate({ jsonSchemaExamples: [1] }),
          pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25)))
            .annotate({ jsonSchemaExamples: [25] }),
          sort: Schema.String.check(Schema.isPattern(/[a-zA-Z]+[:desc|:asc]/))
            .pipe(Schema.withDecodingDefaultType(Effect.succeed('displayName:asc')))
            .annotate({ jsonSchemaExamples: ['displayName:asc'] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/payees',
    describeRoute({
      description:
        '<p>Initiate the process of creating 1 to 2000 payees in a batch</p>\n<p>Use the batchId in the response to query for status.</p>\n<p>In addition to standard semantic validations, a 400 will also result if: </p>\n<ul>\n<li>there is a duplicate remote id within the batch</li>\n<li>there is a duplicate email within the batch, i.e. if there is a conflict between the data provided for one payee within the batch and\nthat provided for another payee within the same batch).</li>\n</ul>\n<p>The validation at this stage is intra-batch only.</p>\n<p>Validation against payees who have already been invited occurs subsequently during processing of the batch.</p>\n',
      operationId: 'v4CreatePayee',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CreatePayeesCSVResponseV4Schema)),
            },
          },
          description: 'HTTP Created. Body created only on CSV requests',
          headers: {
            Location: {
              schema: {
                description:
                  'A url pointing to the location of the batch. This can be used to get the status of the batch',
                example:
                  'https://api.sandbox.velopayments.com/v4/payees/batch/dbe7df3a-6b75-4bcb-97c5-45d25f828267',
                type: 'string',
              },
            },
          },
          'x-contracts': [
            {
              contractId: 1,
              headers: {
                Location:
                  'https://api.sandbox.velopayments.com/v4/payees/batch/dbe7df3a-6b75-4bcb-97c5-45d25f828267',
              },
              matchers: { headers: [{ key: 'Location', predefined: 'url', type: 'by_regex' }] },
            },
            {
              contractId: 2,
              headers: {
                'Content-Type': 'application/json',
                Location:
                  'https://api.sandbox.velopayments.com/v4/payees/batch/dbe7df3a-6b75-4bcb-97c5-45d25f828267',
              },
              matchers: {
                headers: [
                  { key: 'Location', predefined: 'url', type: 'by_regex' },
                  { key: 'Content-Type', regex: 'application/json.*' },
                ],
              },
            },
          ],
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse400Schema)),
            },
          },
          description: 'Invalid request. See Error message payload for details of failure',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse401Schema)),
            },
          },
          description: 'Invalid access token. May be expired or invalid',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse403Schema)),
            },
          },
          description:
            'The authentication does not have permissions to access the resource\nThis usually occurs when there is a valid authentication instance (client or user) but they do not have the required permissions\n',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse404Schema)),
            },
          },
          description: 'The resource was not found or is no longer available\n',
        },
      },
      summary: 'Initiate Payee Creation',
      tags: ['Payee Invitation'],
    }),
    validator('json', Schema.toStandardSchemaV1(CreatePayeesRequestV4Schema)),
    validator(
      'form',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          file: Schema.optionalKey(
            Schema.Unknown.pipe(
              Schema.decodeTo(
                Schema.Unknown,
                SchemaTransformation.transform<unknown, unknown>({
                  decode: (input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  encode: (output) => output,
                }),
              ),
              Schema.decodeTo(Schema.Array(CreatePayeesCSVRequestV4Schema)),
            ).annotate({ description: 'CSV File of payee data' }),
          ),
          payorId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/payees/batch/:batchId',
    describeRoute({
      description:
        'Fetch the status of a specific batch of payees. The batch is fully processed when status is ACCEPTED and pendingCount is 0 ( 200 - OK, 404 - batch not found ).\n',
      operationId: 'queryBatchStatusV4',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(QueryBatchResponseV4Schema)),
            },
          },
          description: 'Get Batch Status',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse400Schema)),
            },
          },
          description: 'Invalid request. See Error message payload for details of failure',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse401Schema)),
            },
          },
          description: 'Invalid access token. May be expired or invalid',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse403Schema)),
            },
          },
          description:
            'The authentication does not have permissions to access the resource\nThis usually occurs when there is a valid authentication instance (client or user) but they do not have the required permissions\n',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse404Schema)),
            },
          },
          description: 'The resource was not found or is no longer available\n',
        },
      },
      summary: 'Query Batch Status',
      tags: ['Payee Invitation'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ batchId: Schema.String.check(Schema.isUUID()) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/payees/deltas',
    describeRoute({
      description:
        'Get a paginated response listing payee changes (updated since a particular time) to a limited set of fields:\n- dbaName\n- displayName\n- email\n- onboardedStatus\n- payeeCountry\n- payeeId\n- remoteId\n',
      operationId: 'listPayeeChangesV4',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PayeeDeltaResponseV4Schema)),
            },
          },
          description: 'Details of Payee Changes',
          'x-contracts': null,
        },
        '400': { description: 'Bad Request' },
      },
      summary: 'List Payee Changes',
      tags: ['Payees'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          payorId: Schema.String.check(Schema.isUUID()),
          updatedSince: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
            .annotate({ jsonSchemaExamples: [1] }),
          pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100)))
            .annotate({ jsonSchemaExamples: [100] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/payees/payors/:payorId/invitationStatus',
    describeRoute({
      description:
        'Returns a filtered, paginated list of payees associated with a payor, along with invitation status and grace period end date.\n',
      operationId: 'getPayeesInvitationStatusV4',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(PagedPayeeInvitationStatusResponseV4Schema),
              ),
            },
          },
          description: 'Get Payees with Invitaion status - filters of payeeId and invitationStatus',
          'x-contracts': [
            {
              body: {
                content: [{ payeeId: 'c3d60e1f-a4d0-4273-b501-bfa81c70d56b' }],
                links: [
                  {
                    href: 'http://localhost:62142/v4/payees/payors/f20b038b-e841-4d80-9175-b47c6cf19bc1/invitationStatus?payeeId=c3d60e1f-a4d0-4273-b501-bfa81c70d56b&invitationStatus=ACCEPTED&page=1&pageSize=25',
                    rel: 'first',
                  },
                ],
                page: {
                  numberOfElements: 1,
                  page: 1,
                  pageSize: 25,
                  totalElements: 1,
                  totalPages: 1,
                },
              },
              contractId: 1,
              headers: { 'Content-Type': 'application/json' },
              matchers: {
                body: [
                  { minOccurrence: 1, path: '$.page', type: 'by_type' },
                  { path: '$.page.numberOfElements', predefined: 'number', type: 'by_regex' },
                  { path: '$.page.totalElements', predefined: 'number', type: 'by_regex' },
                  { path: '$.page.totalPages', predefined: 'number', type: 'by_regex' },
                  { path: '$.page.page', predefined: 'number', type: 'by_regex' },
                  { path: '$.page.pageSize', predefined: 'number', type: 'by_regex' },
                  { maxOccurrence: 5, minOccurrence: 1, path: '$.links', type: 'by_type' },
                  { path: '$.links[0].href', predefined: 'url', type: 'by_regex' },
                  { minOccurrence: 1, path: '$.content', type: 'by_type' },
                  { path: '$.content[0].payeeId', predefined: 'uuid', type: 'by_regex' },
                ],
                headers: [{ key: 'Content-Type', regex: 'application/json.*' }],
              },
            },
          ],
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse400Schema)),
            },
          },
          description: 'Invalid request. See Error message payload for details of failure',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse401Schema)),
            },
          },
          description: 'Invalid access token. May be expired or invalid',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse403Schema)),
            },
          },
          description:
            'The authentication does not have permissions to access the resource\nThis usually occurs when there is a valid authentication instance (client or user) but they do not have the required permissions\n',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse404Schema)),
            },
          },
          description: 'The resource was not found or is no longer available\n',
        },
      },
      summary: 'Get Payee Invitation Status',
      tags: ['Payee Invitation'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          payorId: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['9ac75325-5dcd-42d5-b992-175d7e0a035e'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          payeeId: Schema.optionalKey(
            Schema.String.check(Schema.isUUID()).annotate({
              jsonSchemaExamples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'],
            }),
          ),
          invitationStatus: Schema.optionalKey(InvitationStatusV4Schema),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1)))
            .annotate({ jsonSchemaExamples: [1] }),
          pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25)))
            .annotate({ jsonSchemaExamples: [25] }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/payees/:payeeId',
    describeRoute({
      description: 'Get Payee by Id',
      operationId: 'getPayeeByIdV4',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PayeeDetailResponseV4Schema)),
            },
          },
          description: 'Success response, request completed okay',
          'x-contracts': [
            {
              body: {
                acceptTermsAndConditionsTimestamp: '2018-01-02T00:00:00Z',
                address: {
                  city: 'San Francisco',
                  country: 'US',
                  countyOrProvince: 'California',
                  line1: '100 Battery Street',
                  line2: 'line2',
                  line3: 'line3',
                  line4: 'line4',
                  zipOrPostcode: '94018',
                },
                cellphoneNumber: '0800800800',
                country: 'US',
                created: '2018-01-02T00:00:00Z',
                disabled: false,
                disabledComment: 'disabled comment',
                disabledUpdatedTimestamp: '2018-02-03T00:00:00Z',
                displayName: 'Cuthbert, Barney',
                email: 'bob@example.com',
                enhancedKycCompleted: true,
                gracePeriodEndDate: '2019-12-23',
                individual: {
                  dateOfBirth: 'XXXX-XX-XX',
                  name: {
                    firstName: 'Barney',
                    lastName: 'Cuthbert',
                    otherNames: 'Grubb',
                    title: 'Mr',
                  },
                  nationalIdentification: 'XXXXX4321',
                },
                kycCompletedTimestamp: '2018-02-04T00:00:00Z',
                language: 'fr',
                marketingOptInDecision: true,
                marketingOptInTimestamp: '2018-02-03T00:00:00Z',
                onboardedStatus: 'CREATED',
                pausePayment: false,
                pausePaymentTimestamp: '2018-02-04T00:00:00Z',
                payeeId: '2aa5d7e0-2ecb-403f-8494-1865ed0454e9',
                payeeType: 'Individual',
                payorRefs: [
                  {
                    invitationStatus: 'PENDING',
                    payorId: '9ac75325-5dcd-42d5-b992-175d7e0a035e',
                    remoteId: 'remoteId',
                  },
                ],
                watchlistOverrideComment: 'watchlist override comment',
                watchlistOverrideExpiresAtTimestamp: '2019-02-04T00:00:00Z',
                watchlistStatus: 'PENDING',
                watchlistStatusUpdatedTimestamp: '2018-02-04T00:00:00Z',
              },
              contractId: 1,
              headers: { 'Content-Type': 'application/json' },
            },
            {
              body: {
                acceptTermsAndConditionsTimestamp: '2018-01-02T00:00:00Z',
                address: {
                  city: 'San Francisco',
                  country: 'US',
                  countyOrProvince: 'California',
                  line1: '100 Battery Street',
                  line2: 'line2',
                  line3: 'line3',
                  line4: 'line4',
                  zipOrPostcode: '94018',
                },
                cellphoneNumber: '0800800800',
                company: {
                  name: 'WIDGET CORP',
                  operatingName: 'SAMPLE DBA NAME',
                  taxId: '223344556',
                },
                country: 'US',
                created: '2018-01-02T00:00:00Z',
                disabled: false,
                disabledComment: 'disabled comment',
                disabledUpdatedTimestamp: '2018-02-03T00:00:00Z',
                displayName: 'Cuthbert, Barney',
                email: 'bob@example.com',
                enhancedKycCompleted: true,
                gracePeriodEndDate: '2019-12-23',
                kycCompletedTimestamp: '2018-02-04T00:00:00Z',
                language: 'fr',
                marketingOptInDecision: true,
                marketingOptInTimestamp: '2018-02-03T00:00:00Z',
                onboardedStatus: 'CREATED',
                pausePayment: false,
                pausePaymentTimestamp: '2018-02-04T00:00:00Z',
                payeeId: '01b51877-2a17-427a-b2b0-d73f2b136315',
                payeeType: 'Company',
                payorRefs: [
                  {
                    invitationStatus: 'PENDING',
                    payorId: '9ac75325-5dcd-42d5-b992-175d7e0a035e',
                    remoteId: 'remoteId',
                  },
                ],
                watchlistOverrideComment: 'watchlist override comment',
                watchlistOverrideExpiresAtTimestamp: '2019-02-04T00:00:00Z',
                watchlistStatus: 'PENDING',
                watchlistStatusUpdatedTimestamp: '2018-02-04T00:00:00Z',
              },
              contractId: 2,
              headers: { 'Content-Type': 'application/json' },
            },
            {
              body: {
                acceptTermsAndConditionsTimestamp: '2018-01-02T00:00:00Z',
                address: {
                  city: 'San Francisco',
                  country: 'US',
                  countyOrProvince: 'California',
                  line1: '100 Battery Street',
                  line2: 'line2',
                  line3: 'line3',
                  line4: 'line4',
                  zipOrPostcode: '94018',
                },
                cellphoneNumber: '0800800800',
                country: 'US',
                created: '2018-01-02T00:00:00Z',
                disabled: false,
                disabledComment: 'disabled comment',
                disabledUpdatedTimestamp: '2018-02-03T00:00:00Z',
                displayName: 'Cuthbert, Barney',
                email: 'bob@example.com',
                enhancedKycCompleted: true,
                gracePeriodEndDate: '2019-12-23',
                individual: {
                  dateOfBirth: '1970-05-20',
                  name: {
                    firstName: 'Barney',
                    lastName: 'Cuthbert',
                    otherNames: 'Grubb',
                    title: 'Mr',
                  },
                  nationalIdentification: '987654321',
                },
                kycCompletedTimestamp: '2018-02-04T00:00:00Z',
                language: 'fr',
                marketingOptInDecision: true,
                marketingOptInTimestamp: '2018-02-03T00:00:00Z',
                onboardedStatus: 'CREATED',
                pausePayment: false,
                pausePaymentTimestamp: '2018-02-04T00:00:00Z',
                payeeId: '026cc3c8-3a0c-4083-a05b-e908048c1b08',
                payeeType: 'Individual',
                payorRefs: [
                  {
                    invitationStatus: 'PENDING',
                    payorId: '9ac75325-5dcd-42d5-b992-175d7e0a035e',
                    remoteId: 'remoteId',
                  },
                ],
                watchlistOverrideComment: 'watchlist override comment',
                watchlistOverrideExpiresAtTimestamp: '2019-02-04T00:00:00Z',
                watchlistStatus: 'PENDING',
                watchlistStatusUpdatedTimestamp: '2018-02-04T00:00:00Z',
              },
              contractId: 4,
              headers: { 'Content-Type': 'application/json' },
            },
          ],
        },
        '404': { description: 'Payee Not found', 'x-contracts': [{ contractId: 3 }] },
      },
      summary: 'Get Payee by Id',
      tags: ['Payees'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          payeeId: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sensitive: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v4/payees/:payeeId',
    describeRoute({
      description:
        '<p>This API will delete Payee by Id (UUID). Deletion by ID is not allowed if:</p>\n<p>* Payee ID is not found</p>\n<p>* If Payee has not been on-boarded</p>\n<p>* If Payee is in grace period</p>\n<p>* If Payee has existing payments</p>\n',
      operationId: 'deletePayeeByIdV4',
      responses: {
        '204': { description: 'No content. Payee Id accepted for deletion.' },
        '400': { description: 'Bad Request. Payee Id failed validation for deletion.' },
        '404': { description: 'Payee Id not found' },
      },
      summary: 'Delete Payee by Id',
      tags: ['Payees'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          payeeId: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/payees/:payeeId/invite',
    describeRoute({
      description:
        '<p>Resend an invite to the Payee The payee must have already been invited by the payor and not yet accepted or declined</p>\n<p>Any previous invites to the payee by this Payor will be invalidated</p>\n',
      operationId: 'resendPayeeInviteV4',
      responses: {
        '200': { description: 'the request was accepted' },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse400Schema)),
            },
          },
          description: 'Invalid request. See Error message payload for details of failure',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse401Schema)),
            },
          },
          description: 'Invalid access token. May be expired or invalid',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse403Schema)),
            },
          },
          description:
            'The authentication does not have permissions to access the resource\nThis usually occurs when there is a valid authentication instance (client or user) but they do not have the required permissions\n',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse404Schema)),
            },
          },
          description: 'The resource was not found or is no longer available\n',
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse409Schema)),
            },
          },
          description: 'The request contained data that would result in a duplicate value\n',
        },
      },
      summary: 'Resend Payee Invite',
      tags: ['Payee Invitation'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          payeeId: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'],
          }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(InvitePayeeRequestV4Schema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/payees/:payeeId/payeeDetailsUpdate',
    describeRoute({
      description:
        '<p>Update payee details for the given Payee Id.</p>\n<p>Payors may only update the payee details if the payee has not yet onboarded</p>\n',
      operationId: 'payeeDetailsUpdateV4',
      responses: {
        '204': { description: 'Request accepted' },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse400Schema)),
            },
          },
          description: 'Invalid request. See Error message payload for details of failure',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse401Schema)),
            },
          },
          description: 'Invalid access token. May be expired or invalid',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse403Schema)),
            },
          },
          description:
            'The authentication does not have permissions to access the resource\nThis usually occurs when there is a valid authentication instance (client or user) but they do not have the required permissions\n',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse404Schema)),
            },
          },
          description: 'The resource was not found or is no longer available\n',
        },
      },
      summary: 'Update Payee Details',
      tags: ['Payees'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          payeeId: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'],
          }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdatePayeeDetailsRequestV4Schema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/payees/:payeeId/remoteIdUpdate',
    describeRoute({
      description: '<p>Update the remote Id for the given Payee Id.</p>\n',
      responses: {
        '204': { description: 'Accepted, No Content' },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse400Schema)),
            },
          },
          description: 'Invalid request. See Error message payload for details of failure',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse401Schema)),
            },
          },
          description: 'Invalid access token. May be expired or invalid',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse403Schema)),
            },
          },
          description:
            'The authentication does not have permissions to access the resource\nThis usually occurs when there is a valid authentication instance (client or user) but they do not have the required permissions\n',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse404Schema)),
            },
          },
          description: 'The resource was not found or is no longer available\n',
        },
        '409': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse409Schema)),
            },
          },
          description: 'The request contained data that would result in a duplicate value\n',
        },
      },
      summary: 'Update Payee Remote Id',
      tags: ['Payees'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          payeeId: Schema.String.check(Schema.isUUID()).annotate({
            jsonSchemaExamples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'],
          }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(UpdateRemoteIdRequestV4Schema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/paymentaudit/fundings',
    describeRoute({
      description: '<p>Get a list of Fundings for a payor.</p>\n',
      operationId: 'getFundingsV4',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetFundingsResponseSchema)),
            },
          },
          description: 'Get Fundings normal response',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse400Schema)),
            },
          },
          description: 'Invalid request. See Error message payload for details of failure',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse401Schema)),
            },
          },
          description: 'Invalid access token. May be expired or invalid',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse403Schema)),
            },
          },
          description:
            'The authentication does not have permissions to access the resource\nThis usually occurs when there is a valid authentication instance (client or user) but they do not have the required permissions\n',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse404Schema)),
            },
          },
          description: 'The resource was not found or is no longer available\n',
        },
      },
      summary: 'Get Fundings for Payor',
      tags: ['Payment Audit Service'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          payorId: Schema.String.check(Schema.isUUID()),
          sourceAccountName: Schema.optionalKey(Schema.String),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/paymentaudit/payments',
    describeRoute({
      description: 'Get payments for the given payor Id',
      operationId: 'listPaymentsAuditV4',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(ListPaymentsResponseV4Schema)),
            },
          },
          description: 'Paginated list of payments',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse400Schema)),
            },
          },
          description: 'Invalid request. See Error message payload for details of failure',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse401Schema)),
            },
          },
          description: 'Invalid access token. May be expired or invalid',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse403Schema)),
            },
          },
          description:
            'The authentication does not have permissions to access the resource\nThis usually occurs when there is a valid authentication instance (client or user) but they do not have the required permissions\n',
        },
      },
      summary: 'Get List of Payments',
      tags: ['Payment Audit Service'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          payeeId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          payorId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          payorName: Schema.optionalKey(Schema.String),
          remoteId: Schema.optionalKey(Schema.String),
          remoteSystemId: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(
            Schema.Literals([
              'ACCEPTED',
              'AWAITING_FUNDS',
              'FUNDED',
              'UNFUNDED',
              'BANK_PAYMENT_REQUESTED',
              'REJECTED',
              'ACCEPTED_BY_RAILS',
              'CONFIRMED',
              'FAILED',
              'RETURNED',
              'WITHDRAWN',
            ]),
          ),
          transmissionType: Schema.optionalKey(
            Schema.Literals(['ACH', 'SAME_DAY_ACH', 'WIRE', 'LOCAL', 'GACHO']),
          ),
          sourceAccountName: Schema.optionalKey(Schema.String),
          sourceAmountFrom: Schema.optionalKey(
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
          sourceAmountTo: Schema.optionalKey(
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
          sourceCurrency: Schema.optionalKey(Schema.String),
          paymentAmountFrom: Schema.optionalKey(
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
          paymentAmountTo: Schema.optionalKey(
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
          paymentCurrency: Schema.optionalKey(Schema.String),
          submittedDateFrom: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          submittedDateTo: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          paymentMemo: Schema.optionalKey(Schema.String),
          railsId: Schema.optionalKey(Schema.String),
          scheduledForDateFrom: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          scheduledForDateTo: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          scheduleStatus: Schema.optionalKey(
            Schema.Literals(['ANY', 'SCHEDULED', 'EXECUTED', 'FAILED']),
          ),
          postInstructFxStatus: Schema.optionalKey(
            Schema.Literals([
              'ANY',
              'INITIATED',
              'CANCELLED',
              'EXECUTED',
              'COMPLETED',
              'RETURNED',
              'RESUBMITTED',
              'REFUNDED',
            ]),
          ),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
          sort: Schema.optionalKey(Schema.String),
          sensitive: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/paymentaudit/payments/:paymentId',
    describeRoute({
      description: 'Get the payment with the given id. This contains the payment history.\n',
      operationId: 'getPaymentDetailsV4',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaymentResponseV4Schema)),
            },
          },
          description: '200 response, request completed okay',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse400Schema)),
            },
          },
          description: 'Invalid request. See Error message payload for details of failure',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse401Schema)),
            },
          },
          description: 'Invalid access token. May be expired or invalid',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse403Schema)),
            },
          },
          description:
            'The authentication does not have permissions to access the resource\nThis usually occurs when there is a valid authentication instance (client or user) but they do not have the required permissions\n',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse404Schema)),
            },
          },
          description: 'The resource was not found or is no longer available\n',
        },
      },
      summary: 'Get Payment',
      tags: ['Payment Audit Service'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ paymentId: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          sensitive: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/paymentaudit/payoutStatistics',
    describeRoute({
      description: '<p>Get payout statistics for a payor.</p>\n',
      operationId: 'getPayoutStatsV4',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetPayoutStatisticsSchema)),
            },
          },
          description: 'Payout Statistics response',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse400Schema)),
            },
          },
          description: 'Invalid request. See Error message payload for details of failure',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse401Schema)),
            },
          },
          description: 'Invalid access token. May be expired or invalid',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse403Schema)),
            },
          },
          description:
            'The authentication does not have permissions to access the resource\nThis usually occurs when there is a valid authentication instance (client or user) but they do not have the required permissions\n',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse404Schema)),
            },
          },
          description: 'The resource was not found or is no longer available\n',
        },
      },
      summary: 'Get Payout Statistics',
      tags: ['Payment Audit Service'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({ payorId: Schema.optionalKey(Schema.String.check(Schema.isUUID())) }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/paymentaudit/payouts',
    describeRoute({
      description: 'Get List of payouts for payor\n',
      operationId: 'getPayoutsForPayorV4',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetPayoutsResponseSchema)),
            },
          },
          description: 'Payor data found',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse400Schema)),
            },
          },
          description: 'Invalid request. See Error message payload for details of failure',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse401Schema)),
            },
          },
          description: 'Invalid access token. May be expired or invalid',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse403Schema)),
            },
          },
          description:
            'The authentication does not have permissions to access the resource\nThis usually occurs when there is a valid authentication instance (client or user) but they do not have the required permissions\n',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse404Schema)),
            },
          },
          description: 'The resource was not found or is no longer available\n',
        },
      },
      summary: 'Get Payouts for Payor',
      tags: ['Payment Audit Service'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          payorId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          payoutMemo: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(
            Schema.Literals([
              'ACCEPTED',
              'REJECTED',
              'SUBMITTED',
              'QUOTED',
              'INSTRUCTED',
              'COMPLETED',
              'INCOMPLETE',
              'CONFIRMED',
              'WITHDRAWN',
            ]),
          ),
          submittedDateFrom: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          submittedDateTo: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          fromPayorName: Schema.optionalKey(Schema.String),
          scheduledForDateFrom: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          scheduledForDateTo: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          scheduleStatus: Schema.optionalKey(
            Schema.Literals(['ANY', 'SCHEDULED', 'EXECUTED', 'FAILED']),
          ),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
          sort: Schema.optionalKey(Schema.String),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/paymentaudit/payouts/:payoutId',
    describeRoute({
      description: 'Get List of payments for Payout, allowing for RETURNED status\n',
      operationId: 'getPaymentsForPayoutV4',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(GetPaymentsForPayoutResponseV4Schema)),
            },
          },
          description: '200 response, data found okay',
        },
        '400': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse400Schema)),
            },
          },
          description: 'Invalid request. See Error message payload for details of failure',
        },
        '401': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse401Schema)),
            },
          },
          description: 'Invalid access token. May be expired or invalid',
        },
        '403': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse403Schema)),
            },
          },
          description:
            'The authentication does not have permissions to access the resource\nThis usually occurs when there is a valid authentication instance (client or user) but they do not have the required permissions\n',
        },
        '404': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InlineResponse404Schema)),
            },
          },
          description: 'The resource was not found or is no longer available\n',
        },
      },
      summary: 'Get Payments for Payout',
      tags: ['Payment Audit Service'],
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ payoutId: Schema.String.check(Schema.isUUID()) })),
    ),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          remoteId: Schema.optionalKey(Schema.String),
          remoteSystemId: Schema.optionalKey(Schema.String),
          status: Schema.optionalKey(
            Schema.Literals([
              'ACCEPTED',
              'AWAITING_FUNDS',
              'FUNDED',
              'UNFUNDED',
              'BANK_PAYMENT_REQUESTED',
              'REJECTED',
              'ACCEPTED_BY_RAILS',
              'CONFIRMED',
              'FAILED',
              'RETURNED',
              'WITHDRAWN',
            ]),
          ),
          sourceAmountFrom: Schema.optionalKey(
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
          sourceAmountTo: Schema.optionalKey(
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
          paymentAmountFrom: Schema.optionalKey(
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
          paymentAmountTo: Schema.optionalKey(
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
          submittedDateFrom: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          submittedDateTo: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          transmissionType: Schema.optionalKey(
            Schema.Literals(['ACH', 'SAME_DAY_ACH', 'WIRE', 'LOCAL', 'GACHO']),
          ),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(100),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(25))),
          sort: Schema.optionalKey(Schema.String),
          sensitive: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            ).pipe(
              Schema.decodeTo(
                Schema.Boolean,
                SchemaTransformation.transform({
                  decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                  encode: (output) => (output ? 'true' : 'false'),
                }),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/paymentaudit/transactions',
    describeRoute({
      description:
        'Download a CSV file containing payments in a date range. Uses Transfer-Encoding - chunked to stream to the client. Date range is inclusive of both the start and end dates.',
      operationId: 'exportTransactionsCSVV4',
      responses: {
        '200': {
          content: {
            'application/csv': {
              schema: resolver(Schema.toStandardSchemaV1(PayorAmlTransactionSchema)),
            },
          },
          description: 'Export Transactions response',
        },
        '400': { description: 'invalid Request' },
        '401': { description: 'Not Authorized' },
        '403': { description: 'Forbidden' },
      },
      summary: 'Export Transactions',
      tags: ['Payment Audit Service'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          payorId: Schema.optionalKey(Schema.String.check(Schema.isUUID())),
          startDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          endDate: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          include: Schema.optionalKey(Schema.Literals(['payorOnly', 'payorAndDescendants'])),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/payments/deltas',
    describeRoute({
      description: 'Get a paginated response listing payment changes.',
      operationId: 'listPaymentChangesV4',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(PaymentDeltaResponseSchema)),
            },
          },
          description: 'Details of Payment Changes',
        },
        '400': { description: 'Bad Request' },
      },
      summary: 'List Payment Changes',
      tags: ['Payment Audit Service'],
    }),
    validator(
      'query',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          payorId: Schema.String.check(Schema.isUUID()),
          updatedSince: Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(Schema.isInt32())
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
          pageSize: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isInt32(),
              Schema.isGreaterThanOrEqualTo(1),
              Schema.isLessThanOrEqualTo(1000),
            )
            .pipe(Schema.withDecodingDefaultType(Effect.succeed(100))),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
