import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const simCardGroupActionsHandler = new Hono()
  .get(
    '/sim_card_group_actions',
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
        'filter[sim_card_group_id]': Type.Optional(
          Type.String({ format: 'uuid', examples: ['47a1c2b0-cc7b-4ab1-bb98-b33fb0fc61b9'] }),
        ),
        'filter[status]': Type.Optional(
          Type.Union(
            [Type.Literal('in-progress'), Type.Literal('completed'), Type.Literal('failed')],
            { examples: ['in-progress'] },
          ),
        ),
        'filter[type]': Type.Optional(
          Type.Union(
            [
              Type.Literal('set_private_wireless_gateway'),
              Type.Literal('remove_private_wireless_gateway'),
            ],
            { examples: ['set_private_wireless_gateway'] },
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sim_card_group_actions/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ format: 'uuid', examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
