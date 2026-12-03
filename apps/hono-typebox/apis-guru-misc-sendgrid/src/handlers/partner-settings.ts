import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'

export const partnerSettingsHandler = new Hono()
  .get(
    '/partner_settings',
    tbValidator(
      'query',
      Type.Object({
        limit: Type.Optional(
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
        offset: Type.Optional(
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
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'on-behalf-of': Type.Optional(
          Type.String({
            default:
              "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/partner_settings/new_relic',
    tbValidator(
      'header',
      Type.Object({
        'on-behalf-of': Type.Optional(
          Type.String({
            default:
              "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/partner_settings/new_relic',
    tbValidator(
      'header',
      Type.Object({
        'on-behalf-of': Type.Optional(
          Type.String({
            default:
              "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          }),
        ),
      }),
    ),
    tbValidator(
      'json',
      Type.Object(
        {
          enable_subuser_statistics: Type.Optional(
            Type.Boolean({
              description:
                'Indicates if your subuser statistics will be sent to your New Relic Dashboard.',
            }),
          ),
          enabled: Type.Optional(
            Type.Boolean({ description: 'Indicates if this partner setting is enabled.' }),
          ),
          license_key: Type.Optional(
            Type.String({ description: 'The license key for your New Relic account.' }),
          ),
        },
        { examples: [{ enable_subuser_statistics: true, enabled: true, license_key: '' }] },
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
