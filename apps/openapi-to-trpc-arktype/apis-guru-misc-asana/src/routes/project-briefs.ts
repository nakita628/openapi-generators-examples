import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  EmptyResponseSchema,
  ProjectBriefRequestSchema,
  ProjectBriefResponseSchema,
} from '../components'

const t = initTRPC.create()

export const projectBriefsRouter = t.router({
  getProjectBriefsProjectBriefGid: t.procedure
    .input(
      type({ project_brief_gid: 'string', 'opt_pretty?': 'boolean', 'opt_fields?': 'string[]' }),
    )
    .output(type({ 'data?': ProjectBriefResponseSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putProjectBriefsProjectBriefGid: t.procedure
    .input(
      type({
        project_brief_gid: 'string',
        'opt_pretty?': 'boolean',
        'opt_fields?': 'string[]',
        'data?': ProjectBriefRequestSchema,
      }),
    )
    .output(type({ 'data?': ProjectBriefResponseSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteProjectBriefsProjectBriefGid: t.procedure
    .input(
      type({ project_brief_gid: 'string', 'opt_pretty?': 'boolean', 'opt_fields?': 'string[]' }),
    )
    .output(type({ 'data?': EmptyResponseSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
