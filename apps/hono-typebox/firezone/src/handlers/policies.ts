import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { PolicyCreateRequestSchema, PolicyUpdateRequestSchema } from '../components'

export const policiesHandler = new Hono()
  .get('/policies/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .put(
    '/policies/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', PolicyUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/policies/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/policies/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', PolicyUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/policies',
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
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
        page_cursor: Type.Optional(Type.String()),
        group_id: Type.Optional(Type.String()),
        resource_id: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/policies', tbValidator('json', PolicyCreateRequestSchema), (c) => { throw new Error('Not implemented') })
