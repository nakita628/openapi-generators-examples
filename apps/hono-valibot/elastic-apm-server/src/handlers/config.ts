import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'

export const configHandler = new Hono()
  .get(
    '/config/v1/agents',
    sValidator(
      'query',
      v.object({ 'service.name': v.string(), 'service.environment': v.optional(v.string()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/config/v1/agents',
    sValidator(
      'json',
      v.looseObject({
        CAPTURE_BODY: v.optional(v.pipe(v.string(), v.metadata({ examples: ['off'] }))),
        service: v.object({
          environment: v.optional(v.pipe(v.string(), v.metadata({ examples: ['all'] }))),
          name: v.pipe(v.string(), v.metadata({ examples: ['test-service'] })),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/config/v1/rum/agents', (c) => { throw new Error('Not implemented') })
