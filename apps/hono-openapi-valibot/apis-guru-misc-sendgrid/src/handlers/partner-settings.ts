import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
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
                v.partial(
                  v.object({
                    result: v.array(
                      v.object({
                        description: v.pipe(
                          v.string(),
                          v.description('A description of this partner setting.'),
                        ),
                        enabled: v.pipe(
                          v.boolean(),
                          v.description('Indicates if this partner setting has been enabled.'),
                        ),
                        name: v.pipe(v.string(), v.description('The name of the partner setting.')),
                        title: v.pipe(v.string(), v.description('The title of the partner.')),
                      }),
                    ),
                  }),
                ),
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
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          offset: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    validator(
      'header',
      v.object({
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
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
      v.object({
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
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
      v.object({
        'on-behalf-of': v.optional(
          v.string(),
          "The subuser's username. This header generates the API call as if the subuser account was making the call.",
        ),
      }),
    ),
    validator(
      'json',
      v.pipe(
        v.partial(
          v.object({
            enable_subuser_statistics: v.pipe(
              v.boolean(),
              v.description(
                'Indicates if your subuser statistics will be sent to your New Relic Dashboard.',
              ),
            ),
            enabled: v.pipe(
              v.boolean(),
              v.description('Indicates if this partner setting is enabled.'),
            ),
            license_key: v.pipe(
              v.string(),
              v.description('The license key for your New Relic account.'),
            ),
          }),
        ),
        v.metadata({
          examples: [{ enable_subuser_statistics: true, enabled: true, license_key: '' }],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
