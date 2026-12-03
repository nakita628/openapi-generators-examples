import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
          content: { 'application/json': { schema: resolver(PagedPayeeResponseV4Schema) } },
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
        ofacStatus: v.optional(OfacStatusV4Schema),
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
    '/v4/payees',
    describeRoute({
      description:
        '<p>Initiate the process of creating 1 to 2000 payees in a batch</p>\n<p>Use the batchId in the response to query for status.</p>\n<p>In addition to standard semantic validations, a 400 will also result if: </p>\n<ul>\n<li>there is a duplicate remote id within the batch</li>\n<li>there is a duplicate email within the batch, i.e. if there is a conflict between the data provided for one payee within the batch and\nthat provided for another payee within the same batch).</li>\n</ul>\n<p>The validation at this stage is intra-batch only.</p>\n<p>Validation against payees who have already been invited occurs subsequently during processing of the batch.</p>\n',
      operationId: 'v4CreatePayee',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(CreatePayeesCSVResponseV4Schema) } },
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
    validator('json', CreatePayeesRequestV4Schema),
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
              v.array(CreatePayeesCSVRequestV4Schema),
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
    '/v4/payees/batch/:batchId',
    describeRoute({
      description:
        'Fetch the status of a specific batch of payees. The batch is fully processed when status is ACCEPTED and pendingCount is 0 ( 200 - OK, 404 - batch not found ).\n',
      operationId: 'queryBatchStatusV4',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(QueryBatchResponseV4Schema) } },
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
    '/v4/payees/deltas',
    describeRoute({
      description:
        'Get a paginated response listing payee changes (updated since a particular time) to a limited set of fields:\n- dbaName\n- displayName\n- email\n- onboardedStatus\n- payeeCountry\n- payeeId\n- remoteId\n',
      operationId: 'listPayeeChangesV4',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PayeeDeltaResponseV4Schema) } },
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
    '/v4/payees/payors/:payorId/invitationStatus',
    describeRoute({
      description:
        'Returns a filtered, paginated list of payees associated with a payor, along with invitation status and grace period end date.\n',
      operationId: 'getPayeesInvitationStatusV4',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(PagedPayeeInvitationStatusResponseV4Schema) },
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
    '/v4/payees/:payeeId',
    describeRoute({
      description: 'Get Payee by Id',
      operationId: 'getPayeeByIdV4',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PayeeDetailResponseV4Schema) } },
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
    '/v4/payees/:payeeId/invite',
    describeRoute({
      description:
        '<p>Resend an invite to the Payee The payee must have already been invited by the payor and not yet accepted or declined</p>\n<p>Any previous invites to the payee by this Payor will be invalidated</p>\n',
      operationId: 'resendPayeeInviteV4',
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
    validator('json', InvitePayeeRequestV4Schema),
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
    validator('json', UpdatePayeeDetailsRequestV4Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/v4/payees/:payeeId/remoteIdUpdate',
    describeRoute({
      description: '<p>Update the remote Id for the given Payee Id.</p>\n',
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
    validator('json', UpdateRemoteIdRequestV4Schema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/v4/paymentaudit/fundings',
    describeRoute({
      description: '<p>Get a list of Fundings for a payor.</p>\n',
      operationId: 'getFundingsV4',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GetFundingsResponseSchema) } },
          description: 'Get Fundings normal response',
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
      summary: 'Get Fundings for Payor',
      tags: ['Payment Audit Service'],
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
        sourceAccountName: v.optional(v.string()),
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
    '/v4/paymentaudit/payments',
    describeRoute({
      description: 'Get payments for the given payor Id',
      operationId: 'listPaymentsAuditV4',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(ListPaymentsResponseV4Schema) } },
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
      summary: 'Get List of Payments',
      tags: ['Payment Audit Service'],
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
        remoteSystemId: v.optional(v.string()),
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
        transmissionType: v.optional(v.picklist(['ACH', 'SAME_DAY_ACH', 'WIRE', 'LOCAL', 'GACHO'])),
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
        railsId: v.optional(v.string()),
        scheduledForDateFrom: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        scheduledForDateTo: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        scheduleStatus: v.optional(v.picklist(['ANY', 'SCHEDULED', 'EXECUTED', 'FAILED'])),
        postInstructFxStatus: v.optional(
          v.picklist([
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
    '/v4/paymentaudit/payments/:paymentId',
    describeRoute({
      description: 'Get the payment with the given id. This contains the payment history.\n',
      operationId: 'getPaymentDetailsV4',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(PaymentResponseV4Schema) } },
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
      summary: 'Get Payment',
      tags: ['Payment Audit Service'],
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
    '/v4/paymentaudit/payoutStatistics',
    describeRoute({
      description: '<p>Get payout statistics for a payor.</p>\n',
      operationId: 'getPayoutStatsV4',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(GetPayoutStatisticsSchema) } },
          description: 'Payout Statistics response',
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
      summary: 'Get Payout Statistics',
      tags: ['Payment Audit Service'],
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
        }),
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
          content: { 'application/json': { schema: resolver(GetPayoutsResponseSchema) } },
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
      summary: 'Get Payouts for Payor',
      tags: ['Payment Audit Service'],
    }),
    validator(
      'query',
      v.object({
        payorId: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
            ),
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
        fromPayorName: v.optional(v.string()),
        scheduledForDateFrom: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        scheduledForDateTo: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        scheduleStatus: v.optional(v.picklist(['ANY', 'SCHEDULED', 'EXECUTED', 'FAILED'])),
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
    '/v4/paymentaudit/payouts/:payoutId',
    describeRoute({
      description: 'Get List of payments for Payout, allowing for RETURNED status\n',
      operationId: 'getPaymentsForPayoutV4',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(GetPaymentsForPayoutResponseV4Schema) },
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
      summary: 'Get Payments for Payout',
      tags: ['Payment Audit Service'],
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
        remoteSystemId: v.optional(v.string()),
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
        transmissionType: v.optional(v.picklist(['ACH', 'SAME_DAY_ACH', 'WIRE', 'LOCAL', 'GACHO'])),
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
    '/v4/paymentaudit/transactions',
    describeRoute({
      description:
        'Download a CSV file containing payments in a date range. Uses Transfer-Encoding - chunked to stream to the client. Date range is inclusive of both the start and end dates.',
      operationId: 'exportTransactionsCSVV4',
      responses: {
        '200': {
          content: { 'application/csv': { schema: resolver(PayorAmlTransactionSchema) } },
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
          include: v.picklist(['payorOnly', 'payorAndDescendants']),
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
          content: { 'application/json': { schema: resolver(PaymentDeltaResponseSchema) } },
          description: 'Details of Payment Changes',
        },
        '400': { description: 'Bad Request' },
      },
      summary: 'List Payment Changes',
      tags: ['Payment Audit Service'],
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
          v.metadata({ default: 1 }),
        ),
        pageSize: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
              v.minValue(1),
              v.maxValue(1000),
            ),
            '100',
          ),
          v.metadata({ default: 100 }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
