import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  JurisdictionClassificationSchema,
  JurisdictionIncludeSchema,
  JurisdictionListSchema,
  JurisdictionSchema,
} from '../components'

const t = initTRPC.create()

export const jurisdictionsRouter = t.router({
  getJurisdictions: t.procedure
    .input(
      type({
        'classification?': JurisdictionClassificationSchema.describe(
          'Filter returned jurisdictions by type.',
        ),
        'include?': type(JurisdictionIncludeSchema)
          .array()
          .describe('Additional information to include in response.'),
        'page?': 'number.integer',
        'per_page?': 'number.integer',
        'apikey?': 'string',
      }),
    )
    .output(JurisdictionListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getJurisdictionsJurisdictionId: t.procedure
    .input(
      type({
        jurisdiction_id: 'string',
        'include?': type(JurisdictionIncludeSchema)
          .array()
          .describe('Additional includes for the Jurisdiction response.'),
        'apikey?': 'string',
      }),
    )
    .output(JurisdictionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
