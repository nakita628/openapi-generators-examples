import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  CreatePayeesCSVRequestV3Schema,
  CreatePayeesCSVResponseV3Schema,
  CreatePayeesRequestV3Schema,
  CreatePayoutRequestV3Schema,
  FundingRequestV3Schema,
  GetPaymentsForPayoutResponseV3Schema,
  GetPayoutsResponseV3Schema,
  InstructPayoutRequestV3Schema,
  InvitationStatusV4Schema,
  InvitePayeeRequestV3Schema,
  ListPaymentsResponseV3Schema,
  ListSourceAccountResponseV3Schema,
  OnboardedStatusV4Schema,
  PagedPayeeInvitationStatusResponseV3Schema,
  PagedPayeeResponseV3Schema,
  PagedPaymentsResponseV3Schema,
  PayeeDeltaResponseV3Schema,
  PayeeDetailResponseV3Schema,
  PayeeType2Schema,
  PaymentResponseV3Schema,
  PayorAmlTransactionV3Schema,
  PayoutSummaryResponseV3Schema,
  QueryBatchResponseV3Schema,
  QuoteResponseV3Schema,
  SchedulePayoutRequestV3Schema,
  SetNotificationsRequest2Schema,
  SourceAccountResponseV3Schema,
  SourceAccountTypeV3Schema,
  TransferRequestV3Schema,
  UpdatePayeeDetailsRequestV3Schema,
  UpdateRemoteIdRequestV3Schema,
  WatchlistStatusV3Schema,
  InlineResponse400Schema,
  InlineResponse401Schema,
  InlineResponse403Schema,
  InlineResponse404Schema,
  InlineResponse409Schema,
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

export const v3Handler = new Hono()
  .get(
    '/v3/payees',
    describeRoute({
      deprecated: true,
      description:
        '<p>Use v4 instead</p>\nGet a paginated response listing the payees for a payor.\n',
      operationId: 'listPayeesV3',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PagedPayeeResponseV3Schema)),
            },
          },
          description: 'Details of Payee',
          'x-contracts': [
            {
              body: {
                content: [{ payeeId: 'ee2cc9a1-34dd-4ab6-91e3-db111d08d995' }],
                links: [
                  {
                    href: 'https://api.sandbox.velopayments.com/v3/payees?payorId=1982b223-73b7-419d-a2e1-e64362b0ee8b&page=1&pageSize=2&sort=displayName:asc',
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
            'application/json': { schema: resolver(toStandardSchemaV1(InlineResponse400Schema)) },
          },
          description: 'Invalid request. See Error message payload for details of failure',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InlineResponse401Schema)) },
          },
          description: 'Invalid access token. May be expired or invalid',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InlineResponse403Schema)) },
          },
          description:
            'The authentication does not have permissions to access the resource\nThis usually occurs when there is a valid authentication instance (client or user) but they do not have the required permissions\n',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InlineResponse404Schema)) },
          },
          description: 'The resource was not found or is no longer available\n',
        },
      },
      summary: 'List Payees',
      tags: ['Payees'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          payorId: Type.String({ format: 'uuid' }),
          watchlistStatus: Type.Optional(WatchlistStatusV3Schema),
          disabled: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
          onboardedStatus: Type.Optional(OnboardedStatusV4Schema),
          email: Type.Optional(Type.String({ format: 'email', examples: ['bob@example.com'] })),
          displayName: Type.Optional(Type.String({ examples: ['Bob Smith'] })),
          remoteId: Type.Optional(Type.String({ examples: ['remoteId123'] })),
          payeeType: Type.Optional(PayeeType2Schema),
          payeeCountry: Type.Optional(Type.String({ examples: ['US'] })),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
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
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(
            Type.String({
              pattern: '[a-zA-Z]+[:desc|:asc]',
              examples: ['displayName:asc'],
              default: 'displayName:asc',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/payees',
    describeRoute({
      deprecated: true,
      description:
        '<p>Use v4 instead</p>\nInitiate the process of creating 1 to 2000 payees in a batch Use the response location header to query\nfor status (201 - Created, 400 - invalid request body. In addition to standard semantic validations, a\n400 will also result if there is a duplicate remote id within the batch / if there is a duplicate email\nwithin the batch, i.e. if there is a conflict between the data provided for one payee within the batch and\nthat provided for another payee within the same batch). The validation at this stage is intra-batch only.\nValidation against payees who have already been invited occurs subsequently during processing of the batch.\n',
      operationId: 'createPayeeV3',
      responses: {
        '201': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(CreatePayeesCSVResponseV3Schema)),
            },
          },
          description: 'HTTP Created. Body created only on CSV requests',
          'x-contracts': [
            {
              contractId: 1,
              headers: {
                Location:
                  'https://api.sandbox.velopayments.com/v3/payees/batch/dbe7df3a-6b75-4bcb-97c5-45d25f828267',
              },
              matchers: { headers: [{ key: 'Location', predefined: 'url', type: 'by_regex' }] },
            },
            {
              contractId: 2,
              headers: {
                'Content-Type': 'application/json',
                Location:
                  'https://api.sandbox.velopayments.com/v3/payees/batch/dbe7df3a-6b75-4bcb-97c5-45d25f828267',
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
            'application/json': { schema: resolver(toStandardSchemaV1(InlineResponse400Schema)) },
          },
          description: 'Invalid request. See Error message payload for details of failure',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InlineResponse401Schema)) },
          },
          description: 'Invalid access token. May be expired or invalid',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InlineResponse403Schema)) },
          },
          description:
            'The authentication does not have permissions to access the resource\nThis usually occurs when there is a valid authentication instance (client or user) but they do not have the required permissions\n',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InlineResponse404Schema)) },
          },
          description: 'The resource was not found or is no longer available\n',
        },
      },
      summary: 'Initiate Payee Creation',
      tags: ['Payee Invitation'],
    }),
    validator('json', toStandardSchemaV1(CreatePayeesRequestV3Schema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          file: Type.Optional(
            Type.Array(CreatePayeesCSVRequestV3Schema, { description: 'CSV File of payee data' }),
          ),
          payorId: Type.Optional(Type.String({ format: 'uuid' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/payees/batch/:batchId',
    describeRoute({
      deprecated: true,
      description:
        '<p>Use v4 instead</p>\nFetch the status of a specific batch of payees. The batch is fully processed when status is ACCEPTED and pendingCount is 0 ( 200 - OK, 404 - batch not found ).\n',
      operationId: 'queryBatchStatusV3',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(QueryBatchResponseV3Schema)),
            },
          },
          description: 'Get Batch Status',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InlineResponse400Schema)) },
          },
          description: 'Invalid request. See Error message payload for details of failure',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InlineResponse401Schema)) },
          },
          description: 'Invalid access token. May be expired or invalid',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InlineResponse403Schema)) },
          },
          description:
            'The authentication does not have permissions to access the resource\nThis usually occurs when there is a valid authentication instance (client or user) but they do not have the required permissions\n',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InlineResponse404Schema)) },
          },
          description: 'The resource was not found or is no longer available\n',
        },
      },
      summary: 'Query Batch Status',
      tags: ['Payee Invitation'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ batchId: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/payees/deltas',
    describeRoute({
      deprecated: true,
      description:
        '<p>Use v4 instead</p>\n<p>Get a paginated response listing payee changes.</p>\n',
      operationId: 'listPayeeChangesV3',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PayeeDeltaResponseV3Schema)),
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
      toStandardSchemaV1(
        Type.Object({
          payorId: Type.String({ format: 'uuid' }),
          updatedSince: Type.String({ format: 'date-time' }),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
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
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '100' }),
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/payees/payors/:payorId/invitationStatus',
    describeRoute({
      deprecated: true,
      description:
        '<p>Use v4 instead</p>\n<p>Returns a filtered, paginated list of payees associated with a payor, along with invitation status and grace period end date.</p>\n',
      operationId: 'getPayeesInvitationStatusV3',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PagedPayeeInvitationStatusResponseV3Schema)),
            },
          },
          description: 'Get Payees with Invitaion status - filters of payeeId and invitationStatus',
          'x-contracts': [
            {
              body: {
                content: [{ payeeId: 'c3d60e1f-a4d0-4273-b501-bfa81c70d56b' }],
                links: [
                  {
                    href: 'http://localhost:62142/v3/payees/payors/f20b038b-e841-4d80-9175-b47c6cf19bc1/invitationStatus?payeeId=c3d60e1f-a4d0-4273-b501-bfa81c70d56b&invitationStatus=ACCEPTED&page=1&pageSize=25',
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
            'application/json': { schema: resolver(toStandardSchemaV1(InlineResponse400Schema)) },
          },
          description: 'Invalid request. See Error message payload for details of failure',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InlineResponse401Schema)) },
          },
          description: 'Invalid access token. May be expired or invalid',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InlineResponse403Schema)) },
          },
          description:
            'The authentication does not have permissions to access the resource\nThis usually occurs when there is a valid authentication instance (client or user) but they do not have the required permissions\n',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InlineResponse404Schema)) },
          },
          description: 'The resource was not found or is no longer available\n',
        },
      },
      summary: 'Get Payee Invitation Status',
      tags: ['Payee Invitation'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          payorId: Type.String({
            format: 'uuid',
            examples: ['9ac75325-5dcd-42d5-b992-175d7e0a035e'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          payeeId: Type.Optional(
            Type.String({ format: 'uuid', examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'] }),
          ),
          invitationStatus: Type.Optional(InvitationStatusV4Schema),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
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
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/payees/:payeeId',
    describeRoute({
      deprecated: true,
      description: '<p>Use v4 instead</p>\n<p>Get Payee by Id</p>\n',
      operationId: 'getPayeeByIdV3',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PayeeDetailResponseV3Schema)),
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
      toStandardSchemaV1(
        Type.Object({
          payeeId: Type.String({
            format: 'uuid',
            examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'],
          }),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          sensitive: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/payees/:payeeId',
    describeRoute({
      deprecated: true,
      description:
        '<p>Use v4 instead</p>\n<p>This API will delete Payee by Id (UUID). Deletion by ID is not allowed if:</p>\n<p>* Payee ID is not found</p>\n<p>* If Payee has not been on-boarded</p>\n<p>* If Payee is in grace period</p>\n<p>* If Payee has existing payments</p>\n',
      operationId: 'deletePayeeByIdV3',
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
      toStandardSchemaV1(
        Type.Object({
          payeeId: Type.String({
            format: 'uuid',
            examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'],
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/payees/:payeeId/invite',
    describeRoute({
      deprecated: true,
      description:
        '<p>Use v4 instead</p>\n<p>Resend an invite to the Payee The payee must have already been invited by the payor and not yet accepted or declined</p>\n<p>Any previous invites to the payee by this Payor will be invalidated</p>\n',
      operationId: 'resendPayeeInviteV3',
      responses: {
        '200': { description: 'the request was accepted' },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InlineResponse400Schema)) },
          },
          description: 'Invalid request. See Error message payload for details of failure',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InlineResponse401Schema)) },
          },
          description: 'Invalid access token. May be expired or invalid',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InlineResponse403Schema)) },
          },
          description:
            'The authentication does not have permissions to access the resource\nThis usually occurs when there is a valid authentication instance (client or user) but they do not have the required permissions\n',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InlineResponse404Schema)) },
          },
          description: 'The resource was not found or is no longer available\n',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InlineResponse409Schema)) },
          },
          description: 'The request contained data that would result in a duplicate value\n',
        },
      },
      summary: 'Resend Payee Invite',
      tags: ['Payee Invitation'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          payeeId: Type.String({
            format: 'uuid',
            examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'],
          }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(InvitePayeeRequestV3Schema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/payees/:payeeId/payeeDetailsUpdate',
    describeRoute({
      deprecated: true,
      description: '<p>Use v4 instead</p>\n<p>Update payee details for the given Payee Id.<p>\n',
      operationId: 'payeeDetailsUpdateV3',
      responses: {
        '204': { description: 'Request accepted' },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InlineResponse400Schema)) },
          },
          description: 'Invalid request. See Error message payload for details of failure',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InlineResponse401Schema)) },
          },
          description: 'Invalid access token. May be expired or invalid',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InlineResponse403Schema)) },
          },
          description:
            'The authentication does not have permissions to access the resource\nThis usually occurs when there is a valid authentication instance (client or user) but they do not have the required permissions\n',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InlineResponse404Schema)) },
          },
          description: 'The resource was not found or is no longer available\n',
        },
      },
      summary: 'Update Payee Details',
      tags: ['Payees'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          payeeId: Type.String({
            format: 'uuid',
            examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'],
          }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(UpdatePayeeDetailsRequestV3Schema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/payees/:payeeId/remoteIdUpdate',
    describeRoute({
      deprecated: true,
      description: '<p>Use v4 instead</p>\n<p>Update the remote Id for the given Payee Id.</p>\n',
      responses: {
        '204': { description: 'Accepted, No Content' },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InlineResponse400Schema)) },
          },
          description: 'Invalid request. See Error message payload for details of failure',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InlineResponse401Schema)) },
          },
          description: 'Invalid access token. May be expired or invalid',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InlineResponse403Schema)) },
          },
          description:
            'The authentication does not have permissions to access the resource\nThis usually occurs when there is a valid authentication instance (client or user) but they do not have the required permissions\n',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InlineResponse404Schema)) },
          },
          description: 'The resource was not found or is no longer available\n',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InlineResponse409Schema)) },
          },
          description: 'The request contained data that would result in a duplicate value\n',
        },
      },
      summary: 'Update Payee Remote Id',
      tags: ['Payees'],
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          payeeId: Type.String({
            format: 'uuid',
            examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'],
          }),
        }),
      ),
    ),
    validator('json', toStandardSchemaV1(UpdateRemoteIdRequestV3Schema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/paymentaudit/payments',
    describeRoute({
      deprecated: true,
      description: 'Deprecated (use /v4/paymentaudit/payments instead)',
      operationId: 'listPaymentsAuditV3',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListPaymentsResponseV3Schema)),
            },
          },
          description: 'Paginated list of payments',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InlineResponse400Schema)) },
          },
          description: 'Invalid request. See Error message payload for details of failure',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InlineResponse401Schema)) },
          },
          description: 'Invalid access token. May be expired or invalid',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InlineResponse403Schema)) },
          },
          description:
            'The authentication does not have permissions to access the resource\nThis usually occurs when there is a valid authentication instance (client or user) but they do not have the required permissions\n',
        },
      },
      summary: 'V3 Get List of Payments',
      tags: ['Payment Audit Service (Deprecated)'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          payeeId: Type.Optional(Type.String({ format: 'uuid' })),
          payorId: Type.Optional(Type.String({ format: 'uuid' })),
          payorName: Type.Optional(Type.String()),
          remoteId: Type.Optional(Type.String()),
          status: Type.Optional(
            Type.Union([
              Type.Literal('ACCEPTED'),
              Type.Literal('AWAITING_FUNDS'),
              Type.Literal('FUNDED'),
              Type.Literal('UNFUNDED'),
              Type.Literal('BANK_PAYMENT_REQUESTED'),
              Type.Literal('REJECTED'),
              Type.Literal('ACCEPTED_BY_RAILS'),
              Type.Literal('CONFIRMED'),
              Type.Literal('FAILED'),
              Type.Literal('RETURNED'),
              Type.Literal('WITHDRAWN'),
            ]),
          ),
          sourceAccountName: Type.Optional(Type.String()),
          sourceAmountFrom: Type.Optional(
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
          sourceAmountTo: Type.Optional(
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
          sourceCurrency: Type.Optional(Type.String()),
          paymentAmountFrom: Type.Optional(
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
          paymentAmountTo: Type.Optional(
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
          paymentCurrency: Type.Optional(Type.String()),
          submittedDateFrom: Type.Optional(Type.String({ format: 'date' })),
          submittedDateTo: Type.Optional(Type.String({ format: 'date' })),
          paymentMemo: Type.Optional(Type.String()),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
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
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(Type.String()),
          sensitive: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/paymentaudit/payments/:paymentId',
    describeRoute({
      deprecated: true,
      description: 'Deprecated (use /v4/paymentaudit/payments/<paymentId> instead)',
      operationId: 'getPaymentDetailsV3',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(PaymentResponseV3Schema)) },
          },
          description: '200 response, request completed okay',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InlineResponse400Schema)) },
          },
          description: 'Invalid request. See Error message payload for details of failure',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InlineResponse401Schema)) },
          },
          description: 'Invalid access token. May be expired or invalid',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InlineResponse403Schema)) },
          },
          description:
            'The authentication does not have permissions to access the resource\nThis usually occurs when there is a valid authentication instance (client or user) but they do not have the required permissions\n',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InlineResponse404Schema)) },
          },
          description: 'The resource was not found or is no longer available\n',
        },
      },
      summary: 'V3 Get Payment',
      tags: ['Payment Audit Service (Deprecated)'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ paymentId: Type.String({ format: 'uuid' }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          sensitive: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/paymentaudit/payouts',
    describeRoute({
      deprecated: true,
      description: 'Deprecated (use /v4/paymentaudit/payouts instead)',
      operationId: 'getPayoutsForPayorV3',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetPayoutsResponseV3Schema)),
            },
          },
          description: 'Payor data found',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InlineResponse400Schema)) },
          },
          description: 'Invalid request. See Error message payload for details of failure',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InlineResponse401Schema)) },
          },
          description: 'Invalid access token. May be expired or invalid',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InlineResponse403Schema)) },
          },
          description:
            'The authentication does not have permissions to access the resource\nThis usually occurs when there is a valid authentication instance (client or user) but they do not have the required permissions\n',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InlineResponse404Schema)) },
          },
          description: 'The resource was not found or is no longer available\n',
        },
      },
      summary: 'V3 Get Payouts for Payor',
      tags: ['Payment Audit Service (Deprecated)'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          payorId: Type.String({ format: 'uuid' }),
          payoutMemo: Type.Optional(Type.String()),
          status: Type.Optional(
            Type.Union([
              Type.Literal('ACCEPTED'),
              Type.Literal('REJECTED'),
              Type.Literal('SUBMITTED'),
              Type.Literal('QUOTED'),
              Type.Literal('INSTRUCTED'),
              Type.Literal('COMPLETED'),
              Type.Literal('INCOMPLETE'),
              Type.Literal('CONFIRMED'),
              Type.Literal('WITHDRAWN'),
            ]),
          ),
          submittedDateFrom: Type.Optional(Type.String({ format: 'date' })),
          submittedDateTo: Type.Optional(Type.String({ format: 'date' })),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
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
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/paymentaudit/payouts/:payoutId',
    describeRoute({
      deprecated: true,
      description: 'Deprecated (use /v4/paymentaudit/payouts/<payoutId> instead)',
      operationId: 'getPaymentsForPayout_PA_V3',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(GetPaymentsForPayoutResponseV3Schema)),
            },
          },
          description: '200 response, data found okay',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InlineResponse400Schema)) },
          },
          description: 'Invalid request. See Error message payload for details of failure',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InlineResponse401Schema)) },
          },
          description: 'Invalid access token. May be expired or invalid',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InlineResponse403Schema)) },
          },
          description:
            'The authentication does not have permissions to access the resource\nThis usually occurs when there is a valid authentication instance (client or user) but they do not have the required permissions\n',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InlineResponse404Schema)) },
          },
          description: 'The resource was not found or is no longer available\n',
        },
      },
      summary: 'V3 Get Payments for Payout',
      tags: ['Payment Audit Service (Deprecated)'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ payoutId: Type.String({ format: 'uuid' }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          remoteId: Type.Optional(Type.String()),
          status: Type.Optional(
            Type.Union([
              Type.Literal('ACCEPTED'),
              Type.Literal('AWAITING_FUNDS'),
              Type.Literal('FUNDED'),
              Type.Literal('UNFUNDED'),
              Type.Literal('BANK_PAYMENT_REQUESTED'),
              Type.Literal('REJECTED'),
              Type.Literal('ACCEPTED_BY_RAILS'),
              Type.Literal('CONFIRMED'),
              Type.Literal('FAILED'),
              Type.Literal('RETURNED'),
              Type.Literal('WITHDRAWN'),
            ]),
          ),
          sourceAmountFrom: Type.Optional(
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
          sourceAmountTo: Type.Optional(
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
          paymentAmountFrom: Type.Optional(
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
          paymentAmountTo: Type.Optional(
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
          submittedDateFrom: Type.Optional(Type.String({ format: 'date' })),
          submittedDateTo: Type.Optional(Type.String({ format: 'date' })),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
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
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(Type.String()),
          sensitive: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/paymentaudit/transactions',
    describeRoute({
      deprecated: true,
      description: 'Deprecated (use /v4/paymentaudit/transactions instead)',
      operationId: 'exportTransactionsCSVV3',
      responses: {
        '200': {
          content: {
            'application/csv': {
              schema: resolver(toStandardSchemaV1(PayorAmlTransactionV3Schema)),
            },
          },
          description: 'Export Transactions response',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InlineResponse400Schema)) },
          },
          description: 'Invalid request. See Error message payload for details of failure',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InlineResponse401Schema)) },
          },
          description: 'Invalid access token. May be expired or invalid',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InlineResponse403Schema)) },
          },
          description:
            'The authentication does not have permissions to access the resource\nThis usually occurs when there is a valid authentication instance (client or user) but they do not have the required permissions\n',
        },
      },
      summary: 'V3 Export Transactions',
      tags: ['Payment Audit Service (Deprecated)'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          payorId: Type.Optional(Type.String({ format: 'uuid' })),
          startDate: Type.Optional(Type.String({ format: 'date' })),
          endDate: Type.Optional(Type.String({ format: 'date' })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/payouts',
    describeRoute({
      description:
        "<p>Create a new payout and return a location header with a link to the payout</p>\n<p>Basic validation of the payout is performed before returning but more comprehensive validation is done asynchronously</p>\n<p>The results can be obtained by issuing a HTTP GET to the URL returned in the location header</p>\n<p>**NOTE:** amount values in payments must be in 'minor units' format. E.g. cents for USD, pence for GBP etc with no decimal places</p>\n",
      operationId: 'submitPayoutV3',
      responses: {
        '202': {
          description: 'Successful submission of the payout',
          headers: {
            Location: {
              description: 'Reference to created payout',
              example:
                '<p>HTTP/1.1 202 Accepted</p>\n<p>Location: https://api.sandbox.velopayments.com/v3/payouts/04a3299d-afcf-42fb-a8b2-76097daf2b1b</p>\n',
              schema: { format: 'uri', type: 'string' },
            },
          },
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InlineResponse400Schema)) },
          },
          description: 'Invalid request. See Error message payload for details of failure',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InlineResponse401Schema)) },
          },
          description: 'Invalid access token. May be expired or invalid',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InlineResponse403Schema)) },
          },
          description:
            'The authentication does not have permissions to access the resource\nThis usually occurs when there is a valid authentication instance (client or user) but they do not have the required permissions\n',
        },
      },
      summary: 'Submit Payout',
      tags: ['Payouts'],
    }),
    validator('json', toStandardSchemaV1(CreatePayoutRequestV3Schema)),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          file: Type.Optional(
            Type.Array(
              Type.Object(
                {
                  amount: Codec(
                    Type.Refine(
                      Type.Refine(
                        Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                        (value) => Number.isSafeInteger(Number(value)),
                        () => 'must be a safe integer',
                      ),
                      (value) => Number(value) >= 1,
                      () => 'must be >= 1',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                  currency: Type.String({
                    pattern: '^[A-Z]{3}$',
                    minLength: 3,
                    maxLength: 3,
                    description:
                      'Valid ISO 4217 3 letter currency code. See the <a href="https://www.iso.org/iso-4217-currency-codes.html" target="_blank" a>ISO specification</a> for details.',
                    examples: ['USD'],
                  }),
                  paymentMemo: Type.Optional(
                    Type.String({
                      minLength: 0,
                      maxLength: 40,
                      description:
                        '<p>Any value here will override the memo value in the parent payout</p>\n<p>This should be the reference field on the statement seen by the payee (but not via ACH)</p>\n',
                      examples: ['my memo'],
                    }),
                  ),
                  paymentMetadata: Type.Optional(
                    Type.String({
                      minLength: 0,
                      maxLength: 512,
                      description:
                        '<p>Metadata about the payment that may be relevant to the specific rails or remote system making the payout</p>\n<p>The structure of the data will be dictated by the requirements of the payment rails</p>\n',
                      examples: ['invoiceeId_123|abc001:12345|xyz002:4567'],
                    }),
                  ),
                  payorPaymentId: Type.Optional(
                    Type.String({
                      minLength: 0,
                      maxLength: 40,
                      description:
                        'A reference identifier for the payor for the given payee payment',
                      examples: ['123211321ABSD'],
                    }),
                  ),
                  remoteId: Type.String({
                    minLength: 1,
                    maxLength: 100,
                    description: 'Your identifier for the payee',
                    examples: ['remoteId1234'],
                  }),
                  remoteSystemId: Type.Optional(
                    Type.String({
                      minLength: 1,
                      maxLength: 100,
                      description:
                        '<p>The identifier for the remote payments system if not Velo</p>\n<p>Should only be used after consultation with Velo Payments</p>\n',
                    }),
                  ),
                  sourceAccountName: Type.String({
                    minLength: 1,
                    maxLength: 64,
                    description: 'Must match a valid source account name belonging to the payor',
                    examples: ['MyAccountName'],
                  }),
                  transmissionType: Type.Optional(
                    Type.Union(
                      [
                        Type.Literal('SAME_DAY_ACH'),
                        Type.Literal('WIRE'),
                        Type.Literal('ACH'),
                        Type.Literal('LOCAL'),
                        Type.Literal('SWIFT'),
                      ],
                      {
                        description:
                          'Optionally choose a specific transmission method for the payment',
                        examples: ['ACH'],
                      },
                    ),
                  ),
                },
                {
                  description: 'Instruction for creating a payment',
                  examples: [
                    {
                      amount: 1299,
                      currency: 'USD',
                      paymentMemo: 'my memo',
                      paymentMetadata: 'invoiceeId_123|abc001:12345|xyz002:4567',
                      payorPaymentId: '123211321ABSD',
                      remoteId: 'remoteId1234',
                      remoteSystemId: 'remoteSystemId',
                      sourceAccountName: 'MyAccountName',
                      transmissionType: 'ACH',
                    },
                  ],
                },
              ),
              {
                description:
                  'Create a new payout from a CSV source file and return a location header with a link to get the payout',
              },
            ),
          ),
          payorId: Type.Optional(
            Type.String({
              format: 'uuid',
              description: 'Deprecated in v2.16. Any value supplied here will be ignored.',
              deprecated: true,
            }),
          ),
          payoutFromPayorId: Type.Optional(
            Type.String({
              format: 'uuid',
              description:
                'The id of the payor whose source account(s) will be debited. payoutFromPayorId and payoutToPayorId must be both supplied or both omitted.',
            }),
          ),
          payoutToPayorId: Type.Optional(
            Type.String({
              format: 'uuid',
              description:
                'The id of the payor whose payees will be paid. payoutFromPayorId and payoutToPayorId must be both supplied or both omitted.',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/payouts/:payoutId',
    describeRoute({
      description: 'Get payout summary - returns the current state of the payout.',
      operationId: 'getPayoutSummaryV3',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PayoutSummaryResponseV3Schema)),
            },
          },
          description: 'Details of Payout',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InlineResponse401Schema)) },
          },
          description: 'Invalid access token. May be expired or invalid',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InlineResponse403Schema)) },
          },
          description:
            'The authentication does not have permissions to access the resource\nThis usually occurs when there is a valid authentication instance (client or user) but they do not have the required permissions\n',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InlineResponse404Schema)) },
          },
          description: 'The resource was not found or is no longer available\n',
        },
      },
      summary: 'Get Payout Summary',
      tags: ['Payouts'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ payoutId: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/payouts/:payoutId',
    describeRoute({
      description: 'Instruct a payout to be made for the specified payoutId.',
      operationId: 'instructPayoutV3',
      responses: {
        '202': { description: 'HTTP 202 Accepted' },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InlineResponse400Schema)) },
          },
          description: 'Invalid request. See Error message payload for details of failure',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InlineResponse401Schema)) },
          },
          description: 'Invalid access token. May be expired or invalid',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InlineResponse403Schema)) },
          },
          description:
            'The authentication does not have permissions to access the resource\nThis usually occurs when there is a valid authentication instance (client or user) but they do not have the required permissions\n',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InlineResponse404Schema)) },
          },
          description: 'The resource was not found or is no longer available\n',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InlineResponse409Schema)) },
          },
          description: 'The request contained data that would result in a duplicate value\n',
        },
      },
      summary: 'Instruct Payout',
      tags: ['Payouts'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ payoutId: Type.String({ format: 'uuid' }) })),
    ),
    validator('json', toStandardSchemaV1(InstructPayoutRequestV3Schema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/payouts/:payoutId',
    describeRoute({
      description:
        'Withdraw Payout will remove the payout details from the rails but the payout will still be accessible in payout service in WITHDRAWN status.',
      operationId: 'withdrawPayoutV3',
      responses: {
        '202': { description: 'HTTP 202 Accepted' },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InlineResponse400Schema)) },
          },
          description: 'Invalid request. See Error message payload for details of failure',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InlineResponse401Schema)) },
          },
          description: 'Invalid access token. May be expired or invalid',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InlineResponse403Schema)) },
          },
          description:
            'The authentication does not have permissions to access the resource\nThis usually occurs when there is a valid authentication instance (client or user) but they do not have the required permissions\n',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InlineResponse404Schema)) },
          },
          description: 'The resource was not found or is no longer available\n',
        },
      },
      summary: 'Withdraw Payout',
      tags: ['Payouts'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ payoutId: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/payouts/:payoutId/payments',
    describeRoute({
      description: 'Retrieve payments for a payout',
      operationId: 'getPaymentsForPayoutV3',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(PagedPaymentsResponseV3Schema)),
            },
          },
          description: 'Payments for payout',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InlineResponse404Schema)) },
          },
          description: 'The resource was not found or is no longer available\n',
        },
      },
      summary: 'Retrieve payments for a payout',
      tags: ['Payouts'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ payoutId: Type.String({ format: 'uuid' }) })),
    ),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          status: Type.Optional(
            Type.Union([
              Type.Literal('ACCEPTED'),
              Type.Literal('REJECTED'),
              Type.Literal('WITHDRAWN'),
              Type.Literal('WITHDRAWABLE'),
            ]),
          ),
          remoteId: Type.Optional(Type.String()),
          payorPaymentId: Type.Optional(Type.String()),
          sourceAccountName: Type.Optional(Type.String()),
          transmissionType: Type.Optional(
            Type.Union([Type.Literal('ACH'), Type.Literal('SAME_DAY_ACH'), Type.Literal('WIRE')]),
          ),
          paymentMemo: Type.Optional(Type.String()),
          pageSize: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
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
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/payouts/:payoutId/quote',
    describeRoute({
      description: 'Create quote for a payout',
      operationId: 'createQuoteForPayoutV3',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(QuoteResponseV3Schema)) },
          },
          description: 'Quote for payout',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InlineResponse404Schema)) },
          },
          description: 'The resource was not found or is no longer available\n',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InlineResponse409Schema)) },
          },
          description: 'The request contained data that would result in a duplicate value\n',
        },
      },
      summary: 'Create a quote for the payout',
      tags: ['Payouts'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ payoutId: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/payouts/:payoutId/schedule',
    describeRoute({
      description:
        '<p>Schedule a payout for auto-instruction in the future\nor update existing payout schedule if the payout has been scheduled before.</p>\n',
      operationId: 'scheduleForPayout',
      responses: {
        '204': { description: 'Payout is scheduled successfully' },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InlineResponse400Schema)) },
          },
          description: 'Invalid request. See Error message payload for details of failure',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InlineResponse401Schema)) },
          },
          description: 'Invalid access token. May be expired or invalid',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InlineResponse403Schema)) },
          },
          description:
            'The authentication does not have permissions to access the resource\nThis usually occurs when there is a valid authentication instance (client or user) but they do not have the required permissions\n',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InlineResponse404Schema)) },
          },
          description: 'The resource was not found or is no longer available\n',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InlineResponse409Schema)) },
          },
          description: 'The request contained data that would result in a duplicate value\n',
        },
      },
      summary: 'Schedule a payout',
      tags: ['Payouts'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ payoutId: Type.String({ format: 'uuid' }) })),
    ),
    validator('json', toStandardSchemaV1(SchedulePayoutRequestV3Schema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/payouts/:payoutId/schedule',
    describeRoute({
      description: 'Remove the schedule for a scheduled payout',
      operationId: 'deschedulePayout',
      responses: {
        '204': { description: 'Descheduled payout successfully' },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InlineResponse401Schema)) },
          },
          description: 'Invalid access token. May be expired or invalid',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InlineResponse403Schema)) },
          },
          description:
            'The authentication does not have permissions to access the resource\nThis usually occurs when there is a valid authentication instance (client or user) but they do not have the required permissions\n',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InlineResponse404Schema)) },
          },
          description: 'The resource was not found or is no longer available\n',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InlineResponse409Schema)) },
          },
          description: 'The request contained data that would result in a duplicate value\n',
        },
      },
      summary: 'Deschedule a payout',
      tags: ['Payouts'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ payoutId: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/sourceAccounts',
    describeRoute({
      description: 'List source accounts.',
      operationId: 'getSourceAccountsV3',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(ListSourceAccountResponseV3Schema)),
            },
          },
          description: 'List Source Account response',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InlineResponse400Schema)) },
          },
          description: 'Invalid request. See Error message payload for details of failure',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InlineResponse401Schema)) },
          },
          description: 'Invalid access token. May be expired or invalid',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InlineResponse403Schema)) },
          },
          description:
            'The authentication does not have permissions to access the resource\nThis usually occurs when there is a valid authentication instance (client or user) but they do not have the required permissions\n',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InlineResponse404Schema)) },
          },
          description: 'The resource was not found or is no longer available\n',
        },
      },
      summary: 'Get list of source accounts',
      tags: ['Source Accounts'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          physicalAccountName: Type.Optional(Type.String()),
          physicalAccountId: Type.Optional(Type.String({ format: 'uuid' })),
          payorId: Type.Optional(Type.String({ format: 'uuid' })),
          fundingAccountId: Type.Optional(Type.String({ format: 'uuid' })),
          includeUserDeleted: Type.Optional(Type.String()),
          type: Type.Optional(SourceAccountTypeV3Schema),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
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
                Type.Refine(
                  Type.Refine(
                    Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '25' }),
                    (value) => Number.isSafeInteger(Number(value)),
                    () => 'must be a safe integer',
                  ),
                  (value) => Number(value) >= 1,
                  () => 'must be >= 1',
                ),
                (value) => Number(value) <= 100,
                () => 'must be <= 100',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sort: Type.Optional(
            Type.String({
              pattern: '[fundingRef|name|balance]+[:desc|:asc]',
              default: 'fundingRef:asc',
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v3/sourceAccounts/:sourceAccountId',
    describeRoute({
      description: 'Get details about given source account.',
      operationId: 'getSourceAccountV3',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(toStandardSchemaV1(SourceAccountResponseV3Schema)),
            },
          },
          description: 'Source account response',
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InlineResponse400Schema)) },
          },
          description: 'Invalid request. See Error message payload for details of failure',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InlineResponse401Schema)) },
          },
          description: 'Invalid access token. May be expired or invalid',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InlineResponse403Schema)) },
          },
          description:
            'The authentication does not have permissions to access the resource\nThis usually occurs when there is a valid authentication instance (client or user) but they do not have the required permissions\n',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InlineResponse404Schema)) },
          },
          description: 'The resource was not found or is no longer available\n',
        },
      },
      summary: 'Get details about given source account.',
      tags: ['Source Accounts'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ sourceAccountId: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/v3/sourceAccounts/:sourceAccountId',
    describeRoute({
      description: 'Mark a source account as deleted by ID',
      operationId: 'deleteSourceAccountV3',
      responses: {
        '204': { description: 'No Content - Source account is deleted' },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InlineResponse400Schema)) },
          },
          description: 'Invalid request. See Error message payload for details of failure',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InlineResponse401Schema)) },
          },
          description: 'Invalid access token. May be expired or invalid',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InlineResponse403Schema)) },
          },
          description:
            'The authentication does not have permissions to access the resource\nThis usually occurs when there is a valid authentication instance (client or user) but they do not have the required permissions\n',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InlineResponse404Schema)) },
          },
          description: 'The resource was not found or is no longer available\n',
        },
        '409': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InlineResponse409Schema)) },
          },
          description: 'The request contained data that would result in a duplicate value\n',
        },
      },
      summary: 'Delete a source account by ID',
      tags: ['Funding Manager Private'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ sourceAccountId: Type.String({ format: 'uuid' }) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/sourceAccounts/:sourceAccountId/fundingRequest',
    describeRoute({
      description:
        '<p>Instruct a funding request to transfer funds from the payor’s funding bank to the payor’s balance held within Velo</p>\n',
      operationId: 'createFundingRequestV3',
      responses: {
        '202': {
          description: 'Request Accepted',
          headers: {
            Location: {
              description: 'Reference to created Funding Request',
              schema: {
                example:
                  'https://api.sandbox.velopayments.com/v1/fundings/8c1a8e1c-0147-4d8c-9f92-b696e1515750',
                type: 'string',
              },
            },
          },
        },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InlineResponse400Schema)) },
          },
          description: 'Invalid request. See Error message payload for details of failure',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InlineResponse401Schema)) },
          },
          description: 'Invalid access token. May be expired or invalid',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InlineResponse403Schema)) },
          },
          description:
            'The authentication does not have permissions to access the resource\nThis usually occurs when there is a valid authentication instance (client or user) but they do not have the required permissions\n',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InlineResponse404Schema)) },
          },
          description: 'The resource was not found or is no longer available\n',
        },
      },
      summary: 'Create Funding Request',
      tags: ['Funding'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ sourceAccountId: Type.String({ format: 'uuid' }) })),
    ),
    validator('json', toStandardSchemaV1(FundingRequestV3Schema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/sourceAccounts/:sourceAccountId/notifications',
    describeRoute({
      description:
        '<p>Set notifications for a given source account</p>\n<p>If the balance falls below the amount set in the request an email notification will be sent to the email address registered in the payor profile</p>\n',
      operationId: 'setNotificationsRequestV3',
      responses: {
        '204': { description: 'Request Fulfilled' },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InlineResponse400Schema)) },
          },
          description: 'Invalid request. See Error message payload for details of failure',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InlineResponse401Schema)) },
          },
          description: 'Invalid access token. May be expired or invalid',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InlineResponse403Schema)) },
          },
          description:
            'The authentication does not have permissions to access the resource\nThis usually occurs when there is a valid authentication instance (client or user) but they do not have the required permissions\n',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InlineResponse404Schema)) },
          },
          description: 'The resource was not found or is no longer available\n',
        },
      },
      summary: 'Set notifications',
      tags: ['Source Accounts'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ sourceAccountId: Type.String({ format: 'uuid' }) })),
    ),
    validator('json', toStandardSchemaV1(SetNotificationsRequest2Schema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v3/sourceAccounts/:sourceAccountId/transfers',
    describeRoute({
      description:
        "Transfer funds between source accounts for a Payor. The 'from' source account is identified in the URL, and is the account which will be debited. The 'to' (destination) source account is in the body, and is the account which will be credited. Both source accounts must belong to the same Payor. There must be sufficient balance in the 'from' source account, otherwise the transfer attempt will fail.",
      operationId: 'transferFundsV3',
      responses: {
        '204': { description: 'Request Processed' },
        '400': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InlineResponse400Schema)) },
          },
          description: 'Invalid request. See Error message payload for details of failure',
        },
        '401': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InlineResponse401Schema)) },
          },
          description: 'Invalid access token. May be expired or invalid',
        },
        '403': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InlineResponse403Schema)) },
          },
          description:
            'The authentication does not have permissions to access the resource\nThis usually occurs when there is a valid authentication instance (client or user) but they do not have the required permissions\n',
        },
        '404': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(InlineResponse404Schema)) },
          },
          description: 'The resource was not found or is no longer available\n',
        },
      },
      summary: 'Transfer Funds between source accounts',
      tags: ['Source Accounts'],
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ sourceAccountId: Type.String({ format: 'uuid' }) })),
    ),
    validator('json', toStandardSchemaV1(TransferRequestV3Schema)),
    (c) => { throw new Error('Not implemented') },
  )
