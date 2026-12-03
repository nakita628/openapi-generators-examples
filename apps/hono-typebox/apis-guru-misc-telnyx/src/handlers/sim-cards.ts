import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { MobileOperatorNetworkPreferencesRequestSchema, SIMCardSchema } from '../components'

export const simCardsHandler = new Hono()
  .get(
    '/sim_cards',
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
        include_sim_card_group: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
        'filter[sim_card_group_id]': Type.Optional(
          Type.String({ format: 'uuid', examples: ['47a1c2b0-cc7b-4ab1-bb98-b33fb0fc61b9'] }),
        ),
        'filter[tags]': Type.Optional(
          Type.Array(Type.String(), { examples: [['personal', 'customers', 'active-customers']] }),
        ),
        'filter[iccid]': Type.Optional(Type.String({ examples: ['89310410106543789301'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sim_cards/actions/validate_registration_codes',
    tbValidator(
      'json',
      Type.Object(
        { registration_codes: Type.Optional(Type.Array(Type.String())) },
        {
          description: 'The object containing the Array of SIM card registration codes.',
          examples: [{ registration_codes: ['123456780', '1231231230'] }],
        },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sim_cards/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ format: 'uuid', examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        include_sim_card_group: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sim_cards/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ format: 'uuid', examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/sim_cards/:id',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ format: 'uuid', examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
      }),
    ),
    tbValidator('json', SIMCardSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sim_cards/:id/actions/disable',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ format: 'uuid', examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sim_cards/:id/actions/enable',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ format: 'uuid', examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sim_cards/:id/actions/set_standby',
    tbValidator(
      'param',
      Type.Object({
        id: Type.String({ format: 'uuid', examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sim_cards/:sim_card_id/network_preferences',
    tbValidator(
      'param',
      Type.Object({
        sim_card_id: Type.String({
          format: 'uuid',
          examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'],
        }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        include_ota_updates: Type.Optional(
          Codec(
            Type.String({
              pattern:
                '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              default: 'false',
            }),
          )
            .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
            .Encode((value) => (value ? 'true' : 'false')),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/sim_cards/:sim_card_id/network_preferences',
    tbValidator(
      'param',
      Type.Object({
        sim_card_id: Type.String({
          format: 'uuid',
          examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'],
        }),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        mobile_operator_networks_preferences: Type.Optional(
          Type.Array(MobileOperatorNetworkPreferencesRequestSchema, {
            description:
              'A list of mobile operator networks and the priority that should be applied when the SIM is connecting to the network.',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sim_cards/:sim_card_id/network_preferences',
    tbValidator(
      'param',
      Type.Object({
        sim_card_id: Type.String({
          format: 'uuid',
          examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sim_cards/:sim_card_id/public_ip',
    tbValidator(
      'param',
      Type.Object({
        sim_card_id: Type.String({
          format: 'uuid',
          examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/sim_cards/:sim_card_id/public_ip',
    tbValidator(
      'param',
      Type.Object({
        sim_card_id: Type.String({
          format: 'uuid',
          examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/sim_cards/:sim_card_id/public_ip',
    tbValidator(
      'param',
      Type.Object({
        sim_card_id: Type.String({
          format: 'uuid',
          examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'],
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/sim_cards/:sim_card_id/wireless_connectivity_logs',
    tbValidator(
      'param',
      Type.Object({
        sim_card_id: Type.String({
          format: 'uuid',
          examples: ['6a09cdc3-8948-47f0-aa62-74ac943d6c58'],
        }),
      }),
    ),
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
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
