import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { SIMCardGroupCreateSchema, SIMCardGroupPatchSchema } from '../components'

export const simCardGroupsHandler = new Hono()
  .get(
    '/sim_card_groups',
    tbValidator(
      'query',
      Type.Object({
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
        'filter[name]': Type.Optional(Type.String({ format: 'uuid', examples: ['My Test Group'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/sim_card_groups', tbValidator('json', SIMCardGroupCreateSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/sim_card_groups/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ format: 'uuid', examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sim_card_groups/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ format: 'uuid', examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sim_card_groups/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ format: 'uuid', examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
      }),
    ),
    tbValidator('json', SIMCardGroupPatchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sim_card_groups/:id/actions/remove_private_wireless_gateway',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ format: 'uuid', examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sim_card_groups/:id/actions/set_private_wireless_gateway',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ format: 'uuid', examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        private_wireless_gateway_id: Type.String({
          format: 'uuid',
          description: 'The identification of the related Private Wireless Gateway resource.',
          examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
