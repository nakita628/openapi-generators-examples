import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { McpRequestSchema, AdapterSchema } from '../components'

export const adaptersHandler = new Hono()
  .get('/adapters', (c) => { throw new Error('Not implemented') })
  .post(
    '/adapters',
    tbValidator(
      'json',
      Type.Object({
        name: Type.String(),
        imageName: Type.String(),
        imageVersion: Type.String(),
        description: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/adapters/:name', tbValidator('param', Type.Object({ name: Type.String() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/adapters/:name',
    tbValidator('param', Type.Object({ name: Type.String() })),
    tbValidator('json', AdapterSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/adapters/:name', tbValidator('param', Type.Object({ name: Type.String() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/adapters/:name/status',
    tbValidator('param', Type.Object({ name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/adapters/:name/logs',
    tbValidator('param', Type.Object({ name: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/adapters/:name/mcp',
    tbValidator('param', Type.Object({ name: Type.String() })),
    tbValidator(
      'header',
      Type.Object({
        'mcp-protocol-version': Type.Literal('2026-07-28'),
        'mcp-method': Type.String(),
        'mcp-name': Type.Optional(Type.String()),
        accept: Type.String({ examples: ['application/json, text/event-stream'] }),
      }),
    ),
    tbValidator('json', McpRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
