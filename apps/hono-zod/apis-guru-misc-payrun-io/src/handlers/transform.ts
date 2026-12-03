import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { TransformDefinitionSchema } from '../components'

export const transformHandler = new Hono()
  .get(
    '/Transform/:TransformDefinitionId',
    sValidator('param', z.object({ TransformDefinitionId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/Transform/:TransformDefinitionId',
    sValidator('param', z.object({ TransformDefinitionId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    sValidator('json', TransformDefinitionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/Transform/:TransformDefinitionId',
    sValidator('param', z.object({ TransformDefinitionId: z.string() })),
    sValidator(
      'header',
      z.object({
        authorization: z.string().default('Auto'),
        'api-version': z.string().default('default'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
