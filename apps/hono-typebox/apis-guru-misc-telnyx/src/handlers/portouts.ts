import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const portoutsHandler = new Hono()
  .get(
    '/portouts',
    tbValidator(
      'query',
      Type.Object({
        'filter[carrier_name]': Type.Optional(Type.String()),
        'filter[spid]': Type.Optional(Type.String()),
        'filter[status]': Type.Optional(
          Type.Union([
            Type.Literal('pending'),
            Type.Literal('authorized'),
            Type.Literal('ported'),
            Type.Literal('rejected'),
            Type.Literal('rejected-pending'),
            Type.Literal('canceled'),
          ]),
        ),
        'page[number]': Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
        'page[size]': Type.Optional(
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
              (value) => Number(value) <= 250,
              () => 'must be <= 250',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/portouts/:id',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/portouts/:id/comments',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/portouts/:id/comments',
    tbValidator('param', Type.Object({ id: Type.String({ format: 'uuid' }) })),
    tbValidator(
      'json',
      Type.Object({
        body: Type.Optional(
          Type.String({ description: 'Comment to post on this portout request' }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/portouts/:id/:status',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ format: 'uuid' }),
        status: Type.Union([Type.Literal('authorized'), Type.Literal('rejected')]),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
