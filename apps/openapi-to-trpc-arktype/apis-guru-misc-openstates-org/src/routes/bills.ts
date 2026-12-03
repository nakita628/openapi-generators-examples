import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { BillIncludeSchema, BillListSchema, BillSchema, BillSortOptionSchema } from '../components'

const t = initTRPC.create()

export const billsRouter = t.router({
  getBills: t.procedure
    .input(
      type({
        'jurisdiction?': type('string').describe('Filter by jurisdiction name or ID.'),
        'session?': type('string').describe('Filter by session identifier.'),
        'chamber?': type('string').describe('Filter by chamber of origination.'),
        'identifier?': type('string[]').describe(
          'Filter to only include bills with this identifier.',
        ),
        'classification?': type('string').describe(
          'Filter by classification, e.g. bill or resolution',
        ),
        'subject?': type('string[]').describe('Filter by one or more subjects.'),
        'updated_since?': type('string').describe(
          'Filter to only include bills with updates since a given date.',
        ),
        'created_since?': type('string').describe(
          'Filter to only include bills created since a given date.',
        ),
        'action_since?': type('string').describe(
          'Filter to only include bills with an action since a given date.',
        ),
        'sort?': BillSortOptionSchema.describe('Desired sort order for bill results.'),
        'sponsor?': type('string').describe(
          'Filter to only include bills sponsored by a given name or person ID.',
        ),
        'sponsor_classification?': type('string').describe(
          'Filter matched sponsors to only include particular types of sponsorships.',
        ),
        'q?': type('string').describe('Filter by full text search term.'),
        'include?': type(BillIncludeSchema)
          .array()
          .describe('Additional information to include in response.'),
        'page?': 'number.integer',
        'per_page?': 'number.integer',
        'apikey?': 'string',
      }),
    )
    .output(BillListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillsOcdBillOpenstatesBillId: t.procedure
    .input(
      type({
        openstates_bill_id: 'string',
        'include?': type(BillIncludeSchema).array(),
        'apikey?': 'string',
      }),
    )
    .output(BillSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getBillsJurisdictionSessionBillId: t.procedure
    .input(
      type({
        jurisdiction: 'string',
        session: 'string',
        bill_id: 'string',
        'include?': type(BillIncludeSchema).array(),
        'apikey?': 'string',
      }),
    )
    .output(BillSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
