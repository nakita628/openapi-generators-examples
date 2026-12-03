import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import { PartnerSettingsNewRelicSchema } from '../components'

export const partnerSettingsHandler = new Hono()
  .get(
    '/partner_settings',
    describeRoute({
      description:
        '**This endpoint allows you to retrieve a list of all partner settings that you can enable.**\n\nOur partner settings allow you to integrate your SendGrid account with our partners to increase your SendGrid experience and functionality. For more information about our partners, and how you can begin integrating with them, please visit our [Partners documentation](https://sendgrid.com/docs/ui/account-and-settings/partners/).',
      operationId: 'GET_partner_settings',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: {
                    result: [
                      {
                        description: 'A description of a partner.',
                        enabled: true,
                        name: 'partner_name',
                        title: 'Partner title',
                      },
                    ],
                  },
                },
              },
              schema: resolver(
                z.object({
                  result: z
                    .array(
                      z.object({
                        description: z
                          .string()
                          .meta({ description: 'A description of this partner setting.' }),
                        enabled: z
                          .boolean()
                          .meta({
                            description: 'Indicates if this partner setting has been enabled.',
                          }),
                        name: z.string().meta({ description: 'The name of the partner setting.' }),
                        title: z.string().meta({ description: 'The title of the partner.' }),
                      }),
                    )
                    .exactOptional(),
                }),
              ),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Returns a list of all partner settings.',
      tags: ['Settings - Partner'],
    }),
    validator(
      'query',
      z.object({
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    validator(
      'header',
      z.object({
        'on-behalf-of': z
          .string()
          .default(
            "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/partner_settings/new_relic',
    describeRoute({
      description:
        '**This endpoint allows you to retrieve your current New Relic partner settings.**\n\nOur partner settings allow you to integrate your SendGrid account with our partners to increase your SendGrid experience and functionality. For more information about our partners, and how you can begin integrating with them, please visit our [Partners documentation](https://sendgrid.com/docs/ui/account-and-settings/partners/).\n\nBy integrating with New Relic, you can send your SendGrid email statistics to your New Relic Dashboard. If you enable this setting, your stats will be sent to New Relic every 5 minutes. You will need your New Relic License Key to enable this setting. For more information, please see our [SendGrid for New Relic documentation](https://sendgrid.com/docs/ui/analytics-and-reporting/tracking-stats-using-new-relic/).',
      operationId: 'GET_partner_settings-new_relic',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: { enable_subuser_statistics: false, enabled: true, license_key: '' },
                },
              },
              schema: resolver(PartnerSettingsNewRelicSchema),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Returns all New Relic partner settings.',
      tags: ['Settings - Partner'],
    }),
    validator(
      'header',
      z.object({
        'on-behalf-of': z
          .string()
          .default(
            "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/partner_settings/new_relic',
    describeRoute({
      description:
        '**This endpoint allows you to update or change your New Relic partner settings.**\n\nOur partner settings allow you to integrate your SendGrid account with our partners to increase your SendGrid experience and functionality. For more information about our partners, and how you can begin integrating with them, please visit our [Partners documentation](https://sendgrid.com/docs/ui/account-and-settings/partners/).\n\nBy integrating with New Relic, you can send your SendGrid email statistics to your New Relic Dashboard. If you enable this setting, your stats will be sent to New Relic every 5 minutes. You will need your New Relic License Key to enable this setting. For more information, please see our [SendGrid for New Relic documentation](https://sendgrid.com/docs/ui/analytics-and-reporting/tracking-stats-using-new-relic/).',
      operationId: 'PATCH_partner_settings-new_relic',
      responses: {
        '200': {
          content: {
            'application/json': {
              examples: {
                response: {
                  value: { enable_subuser_statistics: true, enabled: true, license_key: '' },
                },
              },
              schema: resolver(PartnerSettingsNewRelicSchema),
            },
          },
          description: '',
        },
      },
      security: [{ Authorization: [] }],
      summary: 'Updates New Relic partner settings.',
      tags: ['Settings - Partner'],
    }),
    validator(
      'header',
      z.object({
        'on-behalf-of': z
          .string()
          .default(
            "The subuser's username. This header generates the API call as if the subuser account was making the call.",
          )
          .exactOptional(),
      }),
    ),
    validator(
      'json',
      z
        .object({
          enable_subuser_statistics: z
            .boolean()
            .meta({
              description:
                'Indicates if your subuser statistics will be sent to your New Relic Dashboard.',
            })
            .exactOptional(),
          enabled: z
            .boolean()
            .meta({ description: 'Indicates if this partner setting is enabled.' })
            .exactOptional(),
          license_key: z
            .string()
            .meta({ description: 'The license key for your New Relic account.' })
            .exactOptional(),
        })
        .meta({ examples: [{ enable_subuser_statistics: true, enabled: true, license_key: '' }] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
