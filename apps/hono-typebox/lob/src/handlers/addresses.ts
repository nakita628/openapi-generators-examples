import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { DateFilterSchema, MetadataSchema, AdrIdSchema, AddressEditableSchema } from '../components'

export const addressesHandler = new Hono()
  .get(
    '/addresses',
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
          Codec(
            Type.Refine(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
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
        'before/after': Type.Optional(
          Type.Intersect([
            Type.Object({
              before: Type.Optional(
                Type.String({
                  description:
                    'A reference to a list entry used for paginating to the previous set of entries. This field is pre-populated in the `previous_url` field in the return response.\n',
                }),
              ),
              after: Type.Optional(
                Type.String({
                  description:
                    'A reference to a list entry used for paginating to the next set of entries. This field is pre-populated in the `next_url` field in the return response.\n',
                }),
              ),
            }),
            Type.Union([Type.Any(), Type.Any()]),
          ]),
        ),
        include: Type.Optional(Type.Array(Type.String())),
        date_created: Type.Optional(DateFilterSchema),
        metadata: Type.Optional(MetadataSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/addresses',
    tbValidator('json', AddressEditableSchema),
    tbValidator('form', AddressEditableSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/addresses/:adr_id', tbValidator('param', Type.Object({ adr_id: AdrIdSchema })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/addresses/:adr_id',
    tbValidator('param', Type.Object({ adr_id: AdrIdSchema })),
    (c) => { throw new Error('Not implemented') },
  )
