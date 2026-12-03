import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ProjectBriefRequestSchema } from '../components'

export const projectBriefsHandler = new Hono()
  .get(
    '/project_briefs/:project_brief_gid',
    sValidator('param', v.object({ project_brief_gid: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          opt_pretty: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          opt_fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'html_text',
                'permalink_url',
                'project',
                'project.name',
                'project.resource_subtype',
                'text',
                'title',
              ]),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/project_briefs/:project_brief_gid',
    sValidator('param', v.object({ project_brief_gid: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          opt_pretty: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          opt_fields: v.pipe(
            v.unknown(),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.picklist([
                'html_text',
                'permalink_url',
                'project',
                'project.name',
                'project.resource_subtype',
                'text',
                'title',
              ]),
            ),
          ),
        }),
      ),
    ),
    sValidator('json', v.partial(v.object({ data: ProjectBriefRequestSchema }))),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/project_briefs/:project_brief_gid',
    sValidator('param', v.object({ project_brief_gid: v.string() })),
    sValidator(
      'query',
      v.partial(
        v.object({
          opt_pretty: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
