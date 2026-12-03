import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { APIKeySchema, IdSchema } from '../components'

export const keysHandler = new Hono()
  .get(
    '/keys/',
    tbValidator(
      'query',
      Type.Object({
        page: Type.Optional(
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
        length: Type.Optional(
          Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        ordering: Type.Optional(Type.String({ examples: ['-changed'] })),
        search: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/keys/', tbValidator('json', APIKeySchema), (c) => { throw new Error('Not implemented') })
  .get('/keys/:id/', tbValidator('param', Type.Object({ id: IdSchema })), (c) => { throw new Error('Not implemented') })
  .delete('/keys/:id/', tbValidator('param', Type.Object({ id: IdSchema })), (c) => { throw new Error('Not implemented') })
