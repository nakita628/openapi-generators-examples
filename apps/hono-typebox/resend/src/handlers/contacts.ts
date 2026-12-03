import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  CreateContactOptionsSchema,
  UpdateContactOptionsSchema,
  CreateContactImportOptionsSchema,
  UpdateContactTopicsOptionsSchema,
} from '../components'

export const contactsHandler = new Hono()
  .get(
    '/contacts',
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
  .post('/contacts', tbValidator('json', CreateContactOptionsSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/contacts/imports',
    tbValidator(
      'query',
      Type.Object({
        status: Type.Optional(
          Type.Union([
            Type.Literal('queued'),
            Type.Literal('in_progress'),
            Type.Literal('completed'),
            Type.Literal('failed'),
          ]),
        ),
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
  .post('/contacts/imports', tbValidator('form', CreateContactImportOptionsSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/contacts/imports/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/contacts/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .delete('/contacts/:id', tbValidator('param', Type.Object({ id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/contacts/:id',
    tbValidator('param', Type.Object({ id: Type.String() })),
    tbValidator('json', UpdateContactOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contacts/:contact_id/segments',
    tbValidator('param', Type.Object({ contact_id: Type.String() })),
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
  .post(
    '/contacts/:contact_id/segments/:segment_id',
    tbValidator('param', Type.Object({ contact_id: Type.String(), segment_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/contacts/:contact_id/segments/:segment_id',
    tbValidator('param', Type.Object({ contact_id: Type.String(), segment_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/contacts/:contact_id/topics',
    tbValidator('param', Type.Object({ contact_id: Type.String() })),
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
  .patch(
    '/contacts/:contact_id/topics',
    tbValidator('param', Type.Object({ contact_id: Type.String() })),
    tbValidator('json', UpdateContactTopicsOptionsSchema),
    (c) => { throw new Error('Not implemented') },
  )
