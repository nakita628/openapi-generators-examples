import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'

export const configHandler = new Hono()
  .get(
    '/config/v1/agents',
    tbValidator(
      'query',
      Type.Object({
        'service.name': Type.String(),
        'service.environment': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/config/v1/agents',
    tbValidator(
      'json',
      Type.Object({
        CAPTURE_BODY: Type.Optional(Type.String({ examples: ['off'] })),
        service: Type.Object({
          environment: Type.Optional(Type.String({ examples: ['all'] })),
          name: Type.String({ examples: ['test-service'] }),
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/config/v1/rum/agents', (c) => { throw new Error('Not implemented') })
