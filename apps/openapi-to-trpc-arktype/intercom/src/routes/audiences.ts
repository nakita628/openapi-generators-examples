import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  AudienceListSchema,
  AudienceSchema,
  CreateAudienceRequestSchema,
  PredicateSchema,
} from '../components'

const t = initTRPC.create()

export const audiencesRouter = t.router({
  getAudiences: t.procedure
    .input(type({ 'page?': 'number.integer', 'per_page?': 'number.integer <= 50' }))
    .output(AudienceListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAudiences: t.procedure
    .input(CreateAudienceRequestSchema)
    .output(AudienceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAudiencesId: t.procedure
    .input(type({ id: 'string' }))
    .output(AudienceSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAudiencesId: t.procedure
    .input(
      type({
        id: 'string',
        'name?': type('string').describe('The name of the audience.'),
        'predicates?': type(PredicateSchema)
          .array()
          .describe('The predicates that define which contacts belong to the audience.'),
        'role_predicates?': type(PredicateSchema)
          .array()
          .describe(
            'Role-based predicates that further filter audience membership by contact role.',
          ),
      }),
    )
    .output(AudienceSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAudiencesId: t.procedure.input(type({ id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
