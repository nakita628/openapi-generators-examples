import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  JobCompactSchema,
  ProjectTemplateCompactSchema,
  ProjectTemplateInstantiateProjectRequestSchema,
  ProjectTemplateResponseSchema,
} from '../components'

const t = initTRPC.create()

export const projectTemplatesRouter = t.router({
  getProjectTemplates: t.procedure
    .input(
      type({
        'opt_pretty?': 'boolean',
        'opt_fields?': 'string[]',
        'workspace?': 'string',
        'team?': 'string',
        'limit?': 'number.integer',
        'offset?': 'string',
      }),
    )
    .output(type({ 'data?': type(ProjectTemplateCompactSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getProjectTemplatesProjectTemplateGid: t.procedure
    .input(
      type({ project_template_gid: 'string', 'opt_pretty?': 'boolean', 'opt_fields?': 'string[]' }),
    )
    .output(type({ 'data?': ProjectTemplateResponseSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postProjectTemplatesProjectTemplateGidInstantiateProject: t.procedure
    .input(
      type({
        project_template_gid: 'string',
        'opt_pretty?': 'boolean',
        'opt_fields?': 'string[]',
        'data?': ProjectTemplateInstantiateProjectRequestSchema,
      }),
    )
    .output(type({ 'data?': JobCompactSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
