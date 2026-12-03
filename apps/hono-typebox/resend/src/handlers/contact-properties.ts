import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  CreateContactPropertyOptionsSchema,
  UpdateContactPropertyOptionsSchema,
} from '../components'

export const contactPropertiesHandler = new Hono()
  .get(
    '/contact-properties',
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
        after: Type.Optional(Type.String()),
        before: Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/contact-properties', tbValidator('json', CreateContactPropertyOptionsSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/contact-properties/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/contact-properties/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/contact-properties/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', UpdateContactPropertyOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
