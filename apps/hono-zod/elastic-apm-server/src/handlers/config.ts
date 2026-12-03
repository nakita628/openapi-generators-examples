import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'

export const configHandler = new Hono()
  .get(
    '/config/v1/agents',
    sValidator(
      'query',
      z.object({ 'service.name': z.string(), 'service.environment': z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/config/v1/agents',
    sValidator(
      'json',
      z.looseObject({
        CAPTURE_BODY: z
          .string()
          .meta({ examples: ['off'] })
          .exactOptional(),
        service: z.object({
          environment: z
            .string()
            .meta({ examples: ['all'] })
            .exactOptional(),
          name: z.string().meta({ examples: ['test-service'] }),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/config/v1/rum/agents', (c) => { throw new Error('Not implemented') })
