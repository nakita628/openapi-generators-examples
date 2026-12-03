import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { OrgClassificationSchema, PersonIncludeSchema, PersonListSchema } from '../components'

const t = initTRPC.create()

export const peopleRouter = t.router({
  getPeople: t.procedure
    .input(
      type({
        'jurisdiction?': type('string').describe('Filter by jurisdiction name or id.'),
        'name?': type('string').describe('Filter by name, case-insensitive match.'),
        'id?': type('string[]').describe(
          'Filter by id, can be specified multiple times for multiple people.',
        ),
        'org_classification?': OrgClassificationSchema.describe('Filter by current role.'),
        'district?': type('string').describe('Filter by district name.'),
        'include?': type(PersonIncludeSchema)
          .array()
          .describe('Additional information to include in response.'),
        'page?': 'number.integer',
        'per_page?': 'number.integer',
        'apikey?': 'string',
      }),
    )
    .output(PersonListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
