import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const stacksHandler = new Hono()
  .get(
    '/stacks',
    sValidator(
      'query',
      z.object({
        orgID: z.string(),
        name: z.string().exactOptional(),
        stackID: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stacks',
    sValidator(
      'json',
      z.object({
        description: z.string().exactOptional(),
        name: z.string().exactOptional(),
        orgID: z.string().exactOptional(),
        urls: z.array(z.string()).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/stacks/:stack_id', sValidator('param', z.object({ stack_id: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/stacks/:stack_id',
    sValidator('param', z.object({ stack_id: z.string() })),
    sValidator('query', z.object({ orgID: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/stacks/:stack_id',
    sValidator('param', z.object({ stack_id: z.string() })),
    sValidator(
      'json',
      z.object({
        additionalResources: z
          .array(
            z.object({
              kind: z.string(),
              resourceID: z.string(),
              templateMetaName: z.string().exactOptional(),
            }),
          )
          .exactOptional(),
        description: z.string().nullable().exactOptional(),
        name: z.string().nullable().exactOptional(),
        templateURLs: z.array(z.string()).nullable().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/stacks/:stack_id/uninstall',
    sValidator('param', z.object({ stack_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
