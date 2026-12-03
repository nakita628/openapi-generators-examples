import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  StandardAppliedSchema,
  StandardInclusionExclusionSchema,
  StandardSchema,
} from '../components'

const t = initTRPC.create()

export const standardsRouter = t.router({
  getStandards: t.procedure
    .input(type({ 'active?': 'boolean', 'resource_type?': "'technical_service'" }))
    .output(type({ 'standards?': type(StandardSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putStandardsId: t.procedure
    .input(
      type({
        id: 'string',
        body: type({
          'active?': 'boolean',
          'values?': type({ 'regex?': 'string' }),
          'description?': 'string',
          'inclusions?': type(StandardInclusionExclusionSchema).array(),
          'exclusions?': type(StandardInclusionExclusionSchema).array(),
        }),
      }),
    )
    .output(StandardSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStandardsScoresResourceType: t.procedure
    .input(type({ ids: 'string[]', resource_type: "'technical_services'" }))
    .output(type({ 'resources?': type(StandardAppliedSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getStandardsScoresResourceTypeId: t.procedure
    .input(type({ id: 'string', resource_type: "'technical_services'" }))
    .output(StandardAppliedSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
