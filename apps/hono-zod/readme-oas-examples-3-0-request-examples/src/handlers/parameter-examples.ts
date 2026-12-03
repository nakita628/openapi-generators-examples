import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import { UserSchema } from '../components'

export const parameterExamplesHandler = new Hono()
  .get(
    '/parameterExamples/:param1/:param2',
    sValidator('param', z.object({ param1: z.string(), param2: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/parameterExamples/:param1/:param2',
    sValidator('param', z.object({ param1: z.string(), param2: z.string() })),
    sValidator('json', UserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/parameterExamples/:param1/:param2',
    sValidator('param', z.object({ param1: z.string(), param2: z.string() })),
    sValidator(
      'query',
      z.object({ param3: z.string().exactOptional(), param4: z.string().exactOptional() }),
    ),
    sValidator('header', z.object({ param5: z.string(), param6: z.string().exactOptional() })),
    sValidator('json', UserSchema),
    (c) => { throw new Error('Not implemented') },
  )
