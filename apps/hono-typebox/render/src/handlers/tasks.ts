import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const tasksHandler = new Hono()
  .get(
    '/tasks',
    tbValidator(
      'query',
      Type.Object({
        ownerId: Type.Optional(Type.Array(Type.String())),
        taskSlug: Type.Optional(Type.Array(Type.String())),
        workflowVersionId: Type.Optional(Type.Array(Type.String())),
        workflowId: Type.Optional(Type.Array(Type.String())),
        cursor: Type.Optional(Type.String()),
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '20' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
              (value) => Number(value) <= 100,
              () => 'must be <= 100',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/tasks/:taskId', tbValidator('param', Type.Object({ taskId: Type.String() })), (c) => { throw new Error('Not implemented') })
