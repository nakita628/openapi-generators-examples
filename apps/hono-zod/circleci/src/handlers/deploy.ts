import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const deployHandler = new Hono()
  .get(
    '/deploy/environments',
    sValidator(
      'query',
      z.object({
        'org-id': z.uuid(),
        'page-size': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'page-token': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/deploy/environments/:environment_id',
    sValidator('param', z.object({ environment_id: z.uuid() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/deploy/components',
    sValidator(
      'query',
      z.object({
        'org-id': z.uuid(),
        'project-id': z.uuid().exactOptional(),
        'page-size': z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.number().int(),
        ),
        'page-token': z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/deploy/components/:component_id',
    sValidator('param', z.object({ component_id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/deploy/components/:component_id/versions',
    sValidator('param', z.object({ component_id: z.string() })),
    sValidator('query', z.object({ 'environment-id': z.uuid().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
