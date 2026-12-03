import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { CampaignIdSchema, LinkUpdateSchema, LinkSingleSchema } from '../components'

export const linksHandler = new Hono()
  .get('/links/:link_id', tbValidator('param', Type.Object({ link_id: Type.String() })), (c) => { throw new Error('Not implemented') })
  .delete(
    '/links/:link_id',
    tbValidator('param', Type.Object({ link_id: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/links/:link_id',
    tbValidator('param', Type.Object({ link_id: Type.String() })),
    tbValidator('json', LinkUpdateSchema),
    tbValidator('form', LinkUpdateSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/links',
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
        campaign_id: Type.Optional(CampaignIdSchema),
        domain_id: Type.Optional(Type.String({ pattern: '^(dom)_[a-zA-Z0-9]+$' })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/links',
    tbValidator('json', LinkSingleSchema),
    tbValidator('form', LinkSingleSchema),
    (c) => { throw new Error('Not implemented') },
  )
