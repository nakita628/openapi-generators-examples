import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { UserSchema } from '../components'

export const parameterExamplesHandler = new Hono()
  .get(
    '/parameterExamples/:param1/:param2',
    sValidator('param', v.object({ param1: v.string(), param2: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/parameterExamples/:param1/:param2',
    sValidator('param', v.object({ param1: v.string(), param2: v.string() })),
    sValidator('json', UserSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/parameterExamples/:param1/:param2',
    sValidator('param', v.object({ param1: v.string(), param2: v.string() })),
    sValidator('query', v.partial(v.object({ param3: v.string(), param4: v.string() }))),
    sValidator('header', v.object({ param5: v.string(), param6: v.optional(v.string()) })),
    sValidator('json', UserSchema),
    (c) => { throw new Error('Not implemented') },
  )
