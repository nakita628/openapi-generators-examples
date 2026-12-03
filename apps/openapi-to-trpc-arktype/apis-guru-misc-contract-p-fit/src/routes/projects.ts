import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ProjectModelPostSchema } from '../components'

const t = initTRPC.create()

export const projectsRouter = t.router({
  getProjects: t.procedure.query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postProjects: t.procedure.input(ProjectModelPostSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getProjectsProjectId: t.procedure.input(type({ project_id: 'string' })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteProjectsProjectId: t.procedure.input(type({ project_id: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchProjectsProjectId: t.procedure
    .input(
      type({
        project_id: 'string',
        'default_document_type?': type('string').describe('This format is chosen as fallback'),
        'default_format?': type('string').describe('This format is chosen as fallback'),
        'formats?': type(type(type('string').describe('format IDs')).array()).and(
          type('unknown[] >= 1'),
        ),
        'name?': 'string',
        'split_into_sections?': 'boolean',
        'sub_page_splitting?': 'boolean',
        'timeout?': 'number.integer',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
