import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { TransformDefinitionSchema } from '../components'

export const transformHandler = new Hono()
  .get(
    '/Transform/:TransformDefinitionId',
    sValidator('param', v.object({ TransformDefinitionId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Transform/:TransformDefinitionId',
    sValidator('param', v.object({ TransformDefinitionId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    sValidator('json', TransformDefinitionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Transform/:TransformDefinitionId',
    sValidator('param', v.object({ TransformDefinitionId: v.string() })),
    sValidator(
      'header',
      v.object({
        authorization: v.optional(v.string(), 'Auto'),
        'api-version': v.optional(v.string(), 'default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
