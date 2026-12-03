import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { ProjectBriefRequestSchema } from '../components'

export const projectBriefsHandler = new Hono()
  .get(
    '/project_briefs/:project_brief_gid',
    sValidator('param', z.object({ project_brief_gid: z.string() })),
    sValidator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'html_text',
                'permalink_url',
                'project',
                'project.name',
                'project.resource_subtype',
                'text',
                'title',
              ]),
            ),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project_briefs/:project_brief_gid',
    sValidator('param', z.object({ project_brief_gid: z.string() })),
    sValidator(
      'query',
      z.object({
        opt_pretty: z.stringbool().exactOptional(),
        opt_fields: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.enum([
                'html_text',
                'permalink_url',
                'project',
                'project.name',
                'project.resource_subtype',
                'text',
                'title',
              ]),
            ),
          )
          .exactOptional(),
      }),
    ),
    sValidator('json', z.object({ data: ProjectBriefRequestSchema.exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project_briefs/:project_brief_gid',
    sValidator('param', z.object({ project_brief_gid: z.string() })),
    sValidator('query', z.object({ opt_pretty: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
