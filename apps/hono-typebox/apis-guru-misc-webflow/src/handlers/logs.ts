import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import { EmptySchema } from '../components'

export const logsHandler = new Hono()
  .get(
    '/logs',
    tbValidator(
      'query',
      Type.Object({
        workflowId: Type.Optional(Type.String()),
        nextToken: Type.Optional(Type.String()),
        order: Type.Optional(Type.String()),
        transitionExecutionId: Type.Optional(Type.String()),
        transitionId: Type.Optional(Type.String()),
        maxResults: Type.Optional(Type.String()),
        workflowExecutionId: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .options('/logs', tbValidator('json', EmptySchema), (c) => { throw new Error('Not implemented') })
  .get('/logs/:logId', tbValidator('param', Type.Object({ logId: Type.String() })), (c) => { throw new Error('Not implemented') })
  .options(
    '/logs/:logId',
    tbValidator('param', Type.Object({ logId: Type.String() })),
    tbValidator('json', EmptySchema),
    (c) => { throw new Error('Not implemented') },
  )
