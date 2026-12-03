import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
          content: { 'application/json': { schema: resolver(PagedPayeeResponseV3Schema) } },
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
          content: { 'application/json': { schema: resolver(InlineResponse400Schema) } },
          description: 'Invalid request. See Error message payload for details of failure',
        },
        '401': {
          content: { 'application/json': { schema: resolver(InlineResponse401Schema) } },
          description: 'Invalid access token. May be expired or invalid',
        },
        '403': {
          content: { 'application/json': { schema: resolver(InlineResponse403Schema) } },
          description:
            'The authentication does not have permissions to access the resource\nThis usually occurs when there is a valid authentication instance (client or user) but they do not have the required permissions\n',
        },
        '404': {
          content: { 'application/json': { schema: resolver(InlineResponse404Schema) } },
          description: 'The resource was not found or is no longer available\n',
        },
      },
      summary: 'List Payees',
      tags: ['Payees'],
    }),
    validator(
      'query',
      v.object({
        payorId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        watchlistStatus: v.optional(WatchlistStatusV3Schema),
        disabled: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
        onboardedStatus: v.optional(OnboardedStatusV4Schema),
        email: v.optional(
          v.pipe(v.pipe(v.string(), v.email()), v.metadata({ examples: ['bob@example.com'] })),
        ),
        displayName: v.optional(v.pipe(v.string(), v.metadata({ examples: ['Bob Smith'] }))),
        remoteId: v.optional(v.pipe(v.string(), v.metadata({ examples: ['remoteId123'] }))),
        payeeType: v.optional(PayeeType2Schema),
        payeeCountry: v.optional(v.pipe(v.string(), v.metadata({ examples: ['US'] }))),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '1',
          ),
          v.metadata({ examples: [1], default: 1 }),
        ),
        pageSize: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '25',
          ),
          v.metadata({ examples: [25], default: 25 }),
        ),
        sort: v.pipe(
          v.optional(v.pipe(v.string(), v.regex(/[a-zA-Z]+[:desc|:asc]/)), 'displayName:asc'),
          v.metadata({ examples: ['displayName:asc'] }),
        ),
      }),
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
          content: { 'application/json': { schema: resolver(CreatePayeesCSVResponseV3Schema) } },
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
          content: { 'application/json': { schema: resolver(InlineResponse400Schema) } },
          description: 'Invalid request. See Error message payload for details of failure',
        },
        '401': {
          content: { 'application/json': { schema: resolver(InlineResponse401Schema) } },
          description: 'Invalid access token. May be expired or invalid',
        },
        '403': {
          content: { 'application/json': { schema: resolver(InlineResponse403Schema) } },
          description:
            'The authentication does not have permissions to access the resource\nThis usually occurs when there is a valid authentication instance (client or user) but they do not have the required permissions\n',
        },
        '404': {
          content: { 'application/json': { schema: resolver(InlineResponse404Schema) } },
          description: 'The resource was not found or is no longer available\n',
        },
      },
      summary: 'Initiate Payee Creation',
      tags: ['Payee Invitation'],
    }),
    validator('json', CreatePayeesRequestV3Schema),
    validator(
      'form',
      v.partial(
        v.object({
          file: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(CreatePayeesCSVRequestV3Schema),
            ),
            v.description('CSV File of payee data'),
          ),
          payorId: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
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
          content: { 'application/json': { schema: resolver(QueryBatchResponseV3Schema) } },
          description: 'Get Batch Status',
        },
        '400': {
          content: { 'application/json': { schema: resolver(InlineResponse400Schema) } },
          description: 'Invalid request. See Error message payload for details of failure',
        },
        '401': {
          content: { 'application/json': { schema: resolver(InlineResponse401Schema) } },
          description: 'Invalid access token. May be expired or invalid',
        },
        '403': {
          content: { 'application/json': { schema: resolver(InlineResponse403Schema) } },
          description:
            'The authentication does not have permissions to access the resource\nThis usually occurs when there is a valid authentication instance (client or user) but they do not have the required permissions\n',
        },
        '404': {
          content: { 'application/json': { schema: resolver(InlineResponse404Schema) } },
          description: 'The resource was not found or is no longer available\n',
        },
      },
      summary: 'Query Batch Status',
      tags: ['Payee Invitation'],
    }),
    validator(
      'param',
      v.object({
        batchId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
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
          content: { 'application/json': { schema: resolver(PayeeDeltaResponseV3Schema) } },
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
      v.object({
        payorId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        updatedSince: v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '1',
          ),
          v.metadata({ examples: [1], default: 1 }),
        ),
        pageSize: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '100',
          ),
          v.metadata({ examples: [100], default: 100 }),
        ),
      }),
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
            'application/json': { schema: resolver(PagedPayeeInvitationStatusResponseV3Schema) },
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
          content: { 'application/json': { schema: resolver(InlineResponse400Schema) } },
          description: 'Invalid request. See Error message payload for details of failure',
        },
        '401': {
          content: { 'application/json': { schema: resolver(InlineResponse401Schema) } },
          description: 'Invalid access token. May be expired or invalid',
        },
        '403': {
          content: { 'application/json': { schema: resolver(InlineResponse403Schema) } },
          description:
            'The authentication does not have permissions to access the resource\nThis usually occurs when there is a valid authentication instance (client or user) but they do not have the required permissions\n',
        },
        '404': {
          content: { 'application/json': { schema: resolver(InlineResponse404Schema) } },
          description: 'The resource was not found or is no longer available\n',
        },
      },
      summary: 'Get Payee Invitation Status',
      tags: ['Payee Invitation'],
    }),
    validator(
      'param',
      v.object({
        payorId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['9ac75325-5dcd-42d5-b992-175d7e0a035e'] }),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        payeeId: v.optional(
          v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.metadata({ examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'] }),
          ),
        ),
        invitationStatus: v.optional(InvitationStatusV4Schema),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '1',
          ),
          v.metadata({ examples: [1], default: 1 }),
        ),
        pageSize: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '25',
          ),
          v.metadata({ examples: [25], default: 25 }),
        ),
      }),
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
          content: { 'application/json': { schema: resolver(PayeeDetailResponseV3Schema) } },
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
      v.object({
        payeeId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'] }),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          sensitive: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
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
      v.object({
        payeeId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'] }),
        ),
      }),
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
          content: { 'application/json': { schema: resolver(InlineResponse400Schema) } },
          description: 'Invalid request. See Error message payload for details of failure',
        },
        '401': {
          content: { 'application/json': { schema: resolver(InlineResponse401Schema) } },
          description: 'Invalid access token. May be expired or invalid',
        },
        '403': {
          content: { 'application/json': { schema: resolver(InlineResponse403Schema) } },
          description:
            'The authentication does not have permissions to access the resource\nThis usually occurs when there is a valid authentication instance (client or user) but they do not have the required permissions\n',
        },
        '404': {
          content: { 'application/json': { schema: resolver(InlineResponse404Schema) } },
          description: 'The resource was not found or is no longer available\n',
        },
        '409': {
          content: { 'application/json': { schema: resolver(InlineResponse409Schema) } },
          description: 'The request contained data that would result in a duplicate value\n',
        },
      },
      summary: 'Resend Payee Invite',
      tags: ['Payee Invitation'],
    }),
    validator(
      'param',
      v.object({
        payeeId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'] }),
        ),
      }),
    ),
    validator('json', InvitePayeeRequestV3Schema),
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
          content: { 'application/json': { schema: resolver(InlineResponse400Schema) } },
          description: 'Invalid request. See Error message payload for details of failure',
        },
        '401': {
          content: { 'application/json': { schema: resolver(InlineResponse401Schema) } },
          description: 'Invalid access token. May be expired or invalid',
        },
        '403': {
          content: { 'application/json': { schema: resolver(InlineResponse403Schema) } },
          description:
            'The authentication does not have permissions to access the resource\nThis usually occurs when there is a valid authentication instance (client or user) but they do not have the required permissions\n',
        },
        '404': {
          content: { 'application/json': { schema: resolver(InlineResponse404Schema) } },
          description: 'The resource was not found or is no longer available\n',
        },
      },
      summary: 'Update Payee Details',
      tags: ['Payees'],
    }),
    validator(
      'param',
      v.object({
        payeeId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'] }),
        ),
      }),
    ),
    validator('json', UpdatePayeeDetailsRequestV3Schema),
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
          content: { 'application/json': { schema: resolver(InlineResponse400Schema) } },
          description: 'Invalid request. See Error message payload for details of failure',
        },
        '401': {
          content: { 'application/json': { schema: resolver(InlineResponse401Schema) } },
          description: 'Invalid access token. May be expired or invalid',
        },
        '403': {
          content: { 'application/json': { schema: resolver(InlineResponse403Schema) } },
          description:
            'The authentication does not have permissions to access the resource\nThis usually occurs when there is a valid authentication instance (client or user) but they do not have the required permissions\n',
        },
        '404': {
          content: { 'application/json': { schema: resolver(InlineResponse404Schema) } },
          description: 'The resource was not found or is no longer available\n',
        },
        '409': {
          content: { 'application/json': { schema: resolver(InlineResponse409Schema) } },
          description: 'The request contained data that would result in a duplicate value\n',
        },
      },
      summary: 'Update Payee Remote Id',
      tags: ['Payees'],
    }),
    validator(
      'param',
      v.object({
        payeeId: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          v.metadata({ examples: ['2aa5d7e0-2ecb-403f-8494-1865ed0454e9'] }),
        ),
      }),
    ),
    validator('json', UpdateRemoteIdRequestV3Schema),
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
          content: { 'application/json': { schema: resolver(ListPaymentsResponseV3Schema) } },
          description: 'Paginated list of payments',
        },
        '400': {
          content: { 'application/json': { schema: resolver(InlineResponse400Schema) } },
          description: 'Invalid request. See Error message payload for details of failure',
        },
        '401': {
          content: { 'application/json': { schema: resolver(InlineResponse401Schema) } },
          description: 'Invalid access token. May be expired or invalid',
        },
        '403': {
          content: { 'application/json': { schema: resolver(InlineResponse403Schema) } },
          description:
            'The authentication does not have permissions to access the resource\nThis usually occurs when there is a valid authentication instance (client or user) but they do not have the required permissions\n',
        },
      },
      summary: 'V3 Get List of Payments',
      tags: ['Payment Audit Service (Deprecated)'],
    }),
    validator(
      'query',
      v.object({
        payeeId: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        payorId: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        payorName: v.optional(v.string()),
        remoteId: v.optional(v.string()),
        status: v.optional(
          v.picklist([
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
        sourceAccountName: v.optional(v.string()),
        sourceAmountFrom: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        sourceAmountTo: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        sourceCurrency: v.optional(v.string()),
        paymentAmountFrom: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        paymentAmountTo: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        paymentCurrency: v.optional(v.string()),
        submittedDateFrom: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        submittedDateTo: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        paymentMemo: v.optional(v.string()),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        pageSize: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
        sort: v.optional(v.string()),
        sensitive: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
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
          content: { 'application/json': { schema: resolver(PaymentResponseV3Schema) } },
          description: '200 response, request completed okay',
        },
        '400': {
          content: { 'application/json': { schema: resolver(InlineResponse400Schema) } },
          description: 'Invalid request. See Error message payload for details of failure',
        },
        '401': {
          content: { 'application/json': { schema: resolver(InlineResponse401Schema) } },
          description: 'Invalid access token. May be expired or invalid',
        },
        '403': {
          content: { 'application/json': { schema: resolver(InlineResponse403Schema) } },
          description:
            'The authentication does not have permissions to access the resource\nThis usually occurs when there is a valid authentication instance (client or user) but they do not have the required permissions\n',
        },
        '404': {
          content: { 'application/json': { schema: resolver(InlineResponse404Schema) } },
          description: 'The resource was not found or is no longer available\n',
        },
      },
      summary: 'V3 Get Payment',
      tags: ['Payment Audit Service (Deprecated)'],
    }),
    validator(
      'param',
      v.object({
        paymentId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          sensitive: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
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
          content: { 'application/json': { schema: resolver(GetPayoutsResponseV3Schema) } },
          description: 'Payor data found',
        },
        '400': {
          content: { 'application/json': { schema: resolver(InlineResponse400Schema) } },
          description: 'Invalid request. See Error message payload for details of failure',
        },
        '401': {
          content: { 'application/json': { schema: resolver(InlineResponse401Schema) } },
          description: 'Invalid access token. May be expired or invalid',
        },
        '403': {
          content: { 'application/json': { schema: resolver(InlineResponse403Schema) } },
          description:
            'The authentication does not have permissions to access the resource\nThis usually occurs when there is a valid authentication instance (client or user) but they do not have the required permissions\n',
        },
        '404': {
          content: { 'application/json': { schema: resolver(InlineResponse404Schema) } },
          description: 'The resource was not found or is no longer available\n',
        },
      },
      summary: 'V3 Get Payouts for Payor',
      tags: ['Payment Audit Service (Deprecated)'],
    }),
    validator(
      'query',
      v.object({
        payorId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
        payoutMemo: v.optional(v.string()),
        status: v.optional(
          v.picklist([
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
        submittedDateFrom: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        submittedDateTo: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        pageSize: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
        sort: v.optional(v.string()),
      }),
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
            'application/json': { schema: resolver(GetPaymentsForPayoutResponseV3Schema) },
          },
          description: '200 response, data found okay',
        },
        '400': {
          content: { 'application/json': { schema: resolver(InlineResponse400Schema) } },
          description: 'Invalid request. See Error message payload for details of failure',
        },
        '401': {
          content: { 'application/json': { schema: resolver(InlineResponse401Schema) } },
          description: 'Invalid access token. May be expired or invalid',
        },
        '403': {
          content: { 'application/json': { schema: resolver(InlineResponse403Schema) } },
          description:
            'The authentication does not have permissions to access the resource\nThis usually occurs when there is a valid authentication instance (client or user) but they do not have the required permissions\n',
        },
        '404': {
          content: { 'application/json': { schema: resolver(InlineResponse404Schema) } },
          description: 'The resource was not found or is no longer available\n',
        },
      },
      summary: 'V3 Get Payments for Payout',
      tags: ['Payment Audit Service (Deprecated)'],
    }),
    validator(
      'param',
      v.object({
        payoutId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        remoteId: v.optional(v.string()),
        status: v.optional(
          v.picklist([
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
        sourceAmountFrom: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        sourceAmountTo: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        paymentAmountFrom: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        paymentAmountTo: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        submittedDateFrom: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        submittedDateTo: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        pageSize: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
        sort: v.optional(v.string()),
        sensitive: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        ),
      }),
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
          content: { 'application/csv': { schema: resolver(PayorAmlTransactionV3Schema) } },
          description: 'Export Transactions response',
        },
        '400': {
          content: { 'application/json': { schema: resolver(InlineResponse400Schema) } },
          description: 'Invalid request. See Error message payload for details of failure',
        },
        '401': {
          content: { 'application/json': { schema: resolver(InlineResponse401Schema) } },
          description: 'Invalid access token. May be expired or invalid',
        },
        '403': {
          content: { 'application/json': { schema: resolver(InlineResponse403Schema) } },
          description:
            'The authentication does not have permissions to access the resource\nThis usually occurs when there is a valid authentication instance (client or user) but they do not have the required permissions\n',
        },
      },
      summary: 'V3 Export Transactions',
      tags: ['Payment Audit Service (Deprecated)'],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          payorId: v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
          startDate: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          endDate: v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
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
          content: { 'application/json': { schema: resolver(InlineResponse400Schema) } },
          description: 'Invalid request. See Error message payload for details of failure',
        },
        '401': {
          content: { 'application/json': { schema: resolver(InlineResponse401Schema) } },
          description: 'Invalid access token. May be expired or invalid',
        },
        '403': {
          content: { 'application/json': { schema: resolver(InlineResponse403Schema) } },
          description:
            'The authentication does not have permissions to access the resource\nThis usually occurs when there is a valid authentication instance (client or user) but they do not have the required permissions\n',
        },
      },
      summary: 'Submit Payout',
      tags: ['Payouts'],
    }),
    validator('json', CreatePayoutRequestV3Schema),
    validator(
      'form',
      v.partial(
        v.object({
          file: v.pipe(
            v.pipe(
              v.unknown(),
              v.transform((input) =>
                input === undefined || Array.isArray(input) ? input : [input],
              ),
              v.array(
                v.pipe(
                  v.object({
                    amount: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(/^-?\d+$/),
                        v.transform((input) => BigInt(input)),
                        v.minValue(-9223372036854775808n),
                        v.maxValue(9223372036854775807n),
                        v.minValue(1n),
                      ),
                      v.description(
                        '<p>Amount to send to Payee</p>\n<p>The maximum payment amount is dependent on the currency</p>\n',
                      ),
                      v.metadata({ examples: [1299] }),
                    ),
                    currency: v.pipe(
                      v.pipe(v.string(), v.regex(/^[A-Z]{3}$/), v.codePoints(3)),
                      v.description(
                        'Valid ISO 4217 3 letter currency code. See the <a href="https://www.iso.org/iso-4217-currency-codes.html" target="_blank" a>ISO specification</a> for details.',
                      ),
                      v.metadata({ examples: ['USD'] }),
                    ),
                    paymentMemo: v.optional(
                      v.pipe(
                        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(40)),
                        v.description(
                          '<p>Any value here will override the memo value in the parent payout</p>\n<p>This should be the reference field on the statement seen by the payee (but not via ACH)</p>\n',
                        ),
                        v.metadata({ examples: ['my memo'] }),
                      ),
                    ),
                    paymentMetadata: v.optional(
                      v.pipe(
                        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(512)),
                        v.description(
                          '<p>Metadata about the payment that may be relevant to the specific rails or remote system making the payout</p>\n<p>The structure of the data will be dictated by the requirements of the payment rails</p>\n',
                        ),
                        v.metadata({ examples: ['invoiceeId_123|abc001:12345|xyz002:4567'] }),
                      ),
                    ),
                    payorPaymentId: v.optional(
                      v.pipe(
                        v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(40)),
                        v.description(
                          'A reference identifier for the payor for the given payee payment',
                        ),
                        v.metadata({ examples: ['123211321ABSD'] }),
                      ),
                    ),
                    remoteId: v.pipe(
                      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
                      v.description('Your identifier for the payee'),
                      v.metadata({ examples: ['remoteId1234'] }),
                    ),
                    remoteSystemId: v.optional(
                      v.pipe(
                        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(100)),
                        v.description(
                          '<p>The identifier for the remote payments system if not Velo</p>\n<p>Should only be used after consultation with Velo Payments</p>\n',
                        ),
                      ),
                    ),
                    sourceAccountName: v.pipe(
                      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(64)),
                      v.description(
                        'Must match a valid source account name belonging to the payor',
                      ),
                      v.metadata({ examples: ['MyAccountName'] }),
                    ),
                    transmissionType: v.optional(
                      v.pipe(
                        v.picklist(['SAME_DAY_ACH', 'WIRE', 'ACH', 'LOCAL', 'SWIFT']),
                        v.description(
                          'Optionally choose a specific transmission method for the payment',
                        ),
                        v.metadata({ examples: ['ACH'] }),
                      ),
                    ),
                  }),
                  v.description('Instruction for creating a payment'),
                  v.metadata({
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
                  }),
                ),
              ),
            ),
            v.description(
              'Create a new payout from a CSV source file and return a location header with a link to get the payout',
            ),
          ),
          payorId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description('Deprecated in v2.16. Any value supplied here will be ignored.'),
            v.metadata({ deprecated: true }),
          ),
          payoutFromPayorId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description(
              'The id of the payor whose source account(s) will be debited. payoutFromPayorId and payoutToPayorId must be both supplied or both omitted.',
            ),
          ),
          payoutToPayorId: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
              ),
            ),
            v.description(
              'The id of the payor whose payees will be paid. payoutFromPayorId and payoutToPayorId must be both supplied or both omitted.',
            ),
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
          content: { 'application/json': { schema: resolver(PayoutSummaryResponseV3Schema) } },
          description: 'Details of Payout',
        },
        '401': {
          content: { 'application/json': { schema: resolver(InlineResponse401Schema) } },
          description: 'Invalid access token. May be expired or invalid',
        },
        '403': {
          content: { 'application/json': { schema: resolver(InlineResponse403Schema) } },
          description:
            'The authentication does not have permissions to access the resource\nThis usually occurs when there is a valid authentication instance (client or user) but they do not have the required permissions\n',
        },
        '404': {
          content: { 'application/json': { schema: resolver(InlineResponse404Schema) } },
          description: 'The resource was not found or is no longer available\n',
        },
      },
      summary: 'Get Payout Summary',
      tags: ['Payouts'],
    }),
    validator(
      'param',
      v.object({
        payoutId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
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
          content: { 'application/json': { schema: resolver(InlineResponse400Schema) } },
          description: 'Invalid request. See Error message payload for details of failure',
        },
        '401': {
          content: { 'application/json': { schema: resolver(InlineResponse401Schema) } },
          description: 'Invalid access token. May be expired or invalid',
        },
        '403': {
          content: { 'application/json': { schema: resolver(InlineResponse403Schema) } },
          description:
            'The authentication does not have permissions to access the resource\nThis usually occurs when there is a valid authentication instance (client or user) but they do not have the required permissions\n',
        },
        '404': {
          content: { 'application/json': { schema: resolver(InlineResponse404Schema) } },
          description: 'The resource was not found or is no longer available\n',
        },
        '409': {
          content: { 'application/json': { schema: resolver(InlineResponse409Schema) } },
          description: 'The request contained data that would result in a duplicate value\n',
        },
      },
      summary: 'Instruct Payout',
      tags: ['Payouts'],
    }),
    validator(
      'param',
      v.object({
        payoutId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('json', InstructPayoutRequestV3Schema),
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
          content: { 'application/json': { schema: resolver(InlineResponse400Schema) } },
          description: 'Invalid request. See Error message payload for details of failure',
        },
        '401': {
          content: { 'application/json': { schema: resolver(InlineResponse401Schema) } },
          description: 'Invalid access token. May be expired or invalid',
        },
        '403': {
          content: { 'application/json': { schema: resolver(InlineResponse403Schema) } },
          description:
            'The authentication does not have permissions to access the resource\nThis usually occurs when there is a valid authentication instance (client or user) but they do not have the required permissions\n',
        },
        '404': {
          content: { 'application/json': { schema: resolver(InlineResponse404Schema) } },
          description: 'The resource was not found or is no longer available\n',
        },
      },
      summary: 'Withdraw Payout',
      tags: ['Payouts'],
    }),
    validator(
      'param',
      v.object({
        payoutId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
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
          content: { 'application/json': { schema: resolver(PagedPaymentsResponseV3Schema) } },
          description: 'Payments for payout',
        },
        '404': {
          content: { 'application/json': { schema: resolver(InlineResponse404Schema) } },
          description: 'The resource was not found or is no longer available\n',
        },
      },
      summary: 'Retrieve payments for a payout',
      tags: ['Payouts'],
    }),
    validator(
      'param',
      v.object({
        payoutId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        status: v.optional(v.picklist(['ACCEPTED', 'REJECTED', 'WITHDRAWN', 'WITHDRAWABLE'])),
        remoteId: v.optional(v.string()),
        payorPaymentId: v.optional(v.string()),
        sourceAccountName: v.optional(v.string()),
        transmissionType: v.optional(v.picklist(['ACH', 'SAME_DAY_ACH', 'WIRE'])),
        paymentMemo: v.optional(v.string()),
        pageSize: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
      }),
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
          content: { 'application/json': { schema: resolver(QuoteResponseV3Schema) } },
          description: 'Quote for payout',
        },
        '404': {
          content: { 'application/json': { schema: resolver(InlineResponse404Schema) } },
          description: 'The resource was not found or is no longer available\n',
        },
        '409': {
          content: { 'application/json': { schema: resolver(InlineResponse409Schema) } },
          description: 'The request contained data that would result in a duplicate value\n',
        },
      },
      summary: 'Create a quote for the payout',
      tags: ['Payouts'],
    }),
    validator(
      'param',
      v.object({
        payoutId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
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
          content: { 'application/json': { schema: resolver(InlineResponse400Schema) } },
          description: 'Invalid request. See Error message payload for details of failure',
        },
        '401': {
          content: { 'application/json': { schema: resolver(InlineResponse401Schema) } },
          description: 'Invalid access token. May be expired or invalid',
        },
        '403': {
          content: { 'application/json': { schema: resolver(InlineResponse403Schema) } },
          description:
            'The authentication does not have permissions to access the resource\nThis usually occurs when there is a valid authentication instance (client or user) but they do not have the required permissions\n',
        },
        '404': {
          content: { 'application/json': { schema: resolver(InlineResponse404Schema) } },
          description: 'The resource was not found or is no longer available\n',
        },
        '409': {
          content: { 'application/json': { schema: resolver(InlineResponse409Schema) } },
          description: 'The request contained data that would result in a duplicate value\n',
        },
      },
      summary: 'Schedule a payout',
      tags: ['Payouts'],
    }),
    validator(
      'param',
      v.object({
        payoutId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('json', SchedulePayoutRequestV3Schema),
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
          content: { 'application/json': { schema: resolver(InlineResponse401Schema) } },
          description: 'Invalid access token. May be expired or invalid',
        },
        '403': {
          content: { 'application/json': { schema: resolver(InlineResponse403Schema) } },
          description:
            'The authentication does not have permissions to access the resource\nThis usually occurs when there is a valid authentication instance (client or user) but they do not have the required permissions\n',
        },
        '404': {
          content: { 'application/json': { schema: resolver(InlineResponse404Schema) } },
          description: 'The resource was not found or is no longer available\n',
        },
        '409': {
          content: { 'application/json': { schema: resolver(InlineResponse409Schema) } },
          description: 'The request contained data that would result in a duplicate value\n',
        },
      },
      summary: 'Deschedule a payout',
      tags: ['Payouts'],
    }),
    validator(
      'param',
      v.object({
        payoutId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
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
          content: { 'application/json': { schema: resolver(ListSourceAccountResponseV3Schema) } },
          description: 'List Source Account response',
        },
        '400': {
          content: { 'application/json': { schema: resolver(InlineResponse400Schema) } },
          description: 'Invalid request. See Error message payload for details of failure',
        },
        '401': {
          content: { 'application/json': { schema: resolver(InlineResponse401Schema) } },
          description: 'Invalid access token. May be expired or invalid',
        },
        '403': {
          content: { 'application/json': { schema: resolver(InlineResponse403Schema) } },
          description:
            'The authentication does not have permissions to access the resource\nThis usually occurs when there is a valid authentication instance (client or user) but they do not have the required permissions\n',
        },
        '404': {
          content: { 'application/json': { schema: resolver(InlineResponse404Schema) } },
          description: 'The resource was not found or is no longer available\n',
        },
      },
      summary: 'Get list of source accounts',
      tags: ['Source Accounts'],
    }),
    validator(
      'query',
      v.object({
        physicalAccountName: v.optional(v.string()),
        physicalAccountId: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        payorId: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        fundingAccountId: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
          ),
        ),
        includeUserDeleted: v.optional(v.string()),
        type: v.optional(SourceAccountTypeV3Schema),
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        pageSize: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(100),
            ),
            '25',
          ),
          v.metadata({ default: 25 }),
        ),
        sort: v.optional(
          v.pipe(v.string(), v.regex(/[fundingRef|name|balance]+[:desc|:asc]/)),
          'fundingRef:asc',
        ),
      }),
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
          content: { 'application/json': { schema: resolver(SourceAccountResponseV3Schema) } },
          description: 'Source account response',
        },
        '400': {
          content: { 'application/json': { schema: resolver(InlineResponse400Schema) } },
          description: 'Invalid request. See Error message payload for details of failure',
        },
        '401': {
          content: { 'application/json': { schema: resolver(InlineResponse401Schema) } },
          description: 'Invalid access token. May be expired or invalid',
        },
        '403': {
          content: { 'application/json': { schema: resolver(InlineResponse403Schema) } },
          description:
            'The authentication does not have permissions to access the resource\nThis usually occurs when there is a valid authentication instance (client or user) but they do not have the required permissions\n',
        },
        '404': {
          content: { 'application/json': { schema: resolver(InlineResponse404Schema) } },
          description: 'The resource was not found or is no longer available\n',
        },
      },
      summary: 'Get details about given source account.',
      tags: ['Source Accounts'],
    }),
    validator(
      'param',
      v.object({
        sourceAccountId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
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
          content: { 'application/json': { schema: resolver(InlineResponse400Schema) } },
          description: 'Invalid request. See Error message payload for details of failure',
        },
        '401': {
          content: { 'application/json': { schema: resolver(InlineResponse401Schema) } },
          description: 'Invalid access token. May be expired or invalid',
        },
        '403': {
          content: { 'application/json': { schema: resolver(InlineResponse403Schema) } },
          description:
            'The authentication does not have permissions to access the resource\nThis usually occurs when there is a valid authentication instance (client or user) but they do not have the required permissions\n',
        },
        '404': {
          content: { 'application/json': { schema: resolver(InlineResponse404Schema) } },
          description: 'The resource was not found or is no longer available\n',
        },
        '409': {
          content: { 'application/json': { schema: resolver(InlineResponse409Schema) } },
          description: 'The request contained data that would result in a duplicate value\n',
        },
      },
      summary: 'Delete a source account by ID',
      tags: ['Funding Manager Private'],
    }),
    validator(
      'param',
      v.object({
        sourceAccountId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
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
          content: { 'application/json': { schema: resolver(InlineResponse400Schema) } },
          description: 'Invalid request. See Error message payload for details of failure',
        },
        '401': {
          content: { 'application/json': { schema: resolver(InlineResponse401Schema) } },
          description: 'Invalid access token. May be expired or invalid',
        },
        '403': {
          content: { 'application/json': { schema: resolver(InlineResponse403Schema) } },
          description:
            'The authentication does not have permissions to access the resource\nThis usually occurs when there is a valid authentication instance (client or user) but they do not have the required permissions\n',
        },
        '404': {
          content: { 'application/json': { schema: resolver(InlineResponse404Schema) } },
          description: 'The resource was not found or is no longer available\n',
        },
      },
      summary: 'Create Funding Request',
      tags: ['Funding'],
    }),
    validator(
      'param',
      v.object({
        sourceAccountId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('json', FundingRequestV3Schema),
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
          content: { 'application/json': { schema: resolver(InlineResponse400Schema) } },
          description: 'Invalid request. See Error message payload for details of failure',
        },
        '401': {
          content: { 'application/json': { schema: resolver(InlineResponse401Schema) } },
          description: 'Invalid access token. May be expired or invalid',
        },
        '403': {
          content: { 'application/json': { schema: resolver(InlineResponse403Schema) } },
          description:
            'The authentication does not have permissions to access the resource\nThis usually occurs when there is a valid authentication instance (client or user) but they do not have the required permissions\n',
        },
        '404': {
          content: { 'application/json': { schema: resolver(InlineResponse404Schema) } },
          description: 'The resource was not found or is no longer available\n',
        },
      },
      summary: 'Set notifications',
      tags: ['Source Accounts'],
    }),
    validator(
      'param',
      v.object({
        sourceAccountId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('json', SetNotificationsRequest2Schema),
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
          content: { 'application/json': { schema: resolver(InlineResponse400Schema) } },
          description: 'Invalid request. See Error message payload for details of failure',
        },
        '401': {
          content: { 'application/json': { schema: resolver(InlineResponse401Schema) } },
          description: 'Invalid access token. May be expired or invalid',
        },
        '403': {
          content: { 'application/json': { schema: resolver(InlineResponse403Schema) } },
          description:
            'The authentication does not have permissions to access the resource\nThis usually occurs when there is a valid authentication instance (client or user) but they do not have the required permissions\n',
        },
        '404': {
          content: { 'application/json': { schema: resolver(InlineResponse404Schema) } },
          description: 'The resource was not found or is no longer available\n',
        },
      },
      summary: 'Transfer Funds between source accounts',
      tags: ['Source Accounts'],
    }),
    validator(
      'param',
      v.object({
        sourceAccountId: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    validator('json', TransferRequestV3Schema),
    (c) => { throw new Error('Not implemented') },
  )
