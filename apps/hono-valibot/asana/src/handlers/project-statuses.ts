import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const projectStatusesHandler = new Hono()
  .get(
    '/project_statuses/:project_status_gid',
    sValidator('param', v.object({ project_status_gid: v.string() })),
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
                'author',
                'author.name',
                'color',
                'created_at',
                'created_by',
                'created_by.name',
                'html_text',
                'modified_at',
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
  .delete(
    '/project_statuses/:project_status_gid',
    sValidator('param', v.object({ project_status_gid: v.string() })),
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
