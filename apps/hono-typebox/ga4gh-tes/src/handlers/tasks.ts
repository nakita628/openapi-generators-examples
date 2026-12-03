import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { TesStateSchema, TesTaskSchema } from '../components'

export const tasksHandler = new Hono()
  .get(
    '/tasks',
    tbValidator(
      'query',
      Type.Object({
        name_prefix: Type.Optional(Type.String()),
        state: Type.Optional(TesStateSchema),
        tag_key: Type.Optional(Type.Array(Type.String())),
        tag_value: Type.Optional(Type.Array(Type.String())),
        page_size: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        page_token: Type.Optional(Type.String()),
        view: Type.Optional(
          Type.Union([Type.Literal('MINIMAL'), Type.Literal('BASIC'), Type.Literal('FULL')], {
            default: 'MINIMAL',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/tasks', tbValidator('json', TesTaskSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/tasks/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator(
      'query',
      Type.Object({
        view: Type.Optional(
          Type.Union([Type.Literal('MINIMAL'), Type.Literal('BASIC'), Type.Literal('FULL')], {
            default: 'MINIMAL',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/tasks/:id:cancel', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
