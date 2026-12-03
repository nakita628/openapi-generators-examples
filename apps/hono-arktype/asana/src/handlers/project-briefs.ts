import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import { ProjectBriefRequestSchema } from '../components'

export const projectBriefsHandler = new Hono()
  .get(
    '/project_briefs/:project_brief_gid',
    sValidator('param', type({ project_brief_gid: 'string' })),
    sValidator(
      'query',
      type({
        'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'opt_fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'html_text' | 'permalink_url' | 'project' | 'project.name' | 'project.resource_subtype' | 'text' | 'title'",
          ).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project_briefs/:project_brief_gid',
    sValidator('param', type({ project_brief_gid: 'string' })),
    sValidator(
      'query',
      type({
        'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'opt_fields?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            "'html_text' | 'permalink_url' | 'project' | 'project.name' | 'project.resource_subtype' | 'text' | 'title'",
          ).array(),
        ),
      }),
    ),
    sValidator('json', type({ 'data?': ProjectBriefRequestSchema })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project_briefs/:project_brief_gid',
    sValidator('param', type({ project_brief_gid: 'string' })),
    sValidator(
      'query',
      type({
        'opt_pretty?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
