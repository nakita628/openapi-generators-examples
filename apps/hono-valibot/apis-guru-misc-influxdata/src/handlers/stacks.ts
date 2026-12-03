import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const stacksHandler = new Hono()
  .get(
    '/stacks',
    sValidator(
      'query',
      v.object({
        orgID: v.string(),
        name: v.optional(v.string()),
        stackID: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stacks',
    sValidator(
      'json',
      v.partial(
        v.object({
          description: v.string(),
          name: v.string(),
          orgID: v.string(),
          urls: v.array(v.string()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/stacks/:stack_id', sValidator('param', v.object({ stack_id: v.string() })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/stacks/:stack_id',
    sValidator('param', v.object({ stack_id: v.string() })),
    sValidator('query', v.object({ orgID: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/stacks/:stack_id',
    sValidator('param', v.object({ stack_id: v.string() })),
    sValidator(
      'json',
      v.partial(
        v.object({
          additionalResources: v.array(
            v.object({
              kind: v.string(),
              resourceID: v.string(),
              templateMetaName: v.optional(v.string()),
            }),
          ),
          description: v.nullable(v.string()),
          name: v.nullable(v.string()),
          templateURLs: v.nullable(v.array(v.string())),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stacks/:stack_id/uninstall',
    sValidator('param', v.object({ stack_id: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
