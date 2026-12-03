import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
                type({
                  'result?': type(
                    type({
                      description: type('string').describe(
                        'A description of this partner setting.',
                      ),
                      enabled: type('boolean').describe(
                        'Indicates if this partner setting has been enabled.',
                      ),
                      name: type('string').describe('The name of the partner setting.'),
                      title: type('string').describe('The title of the partner.'),
                    }),
                  ).array(),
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
      type({
        'limit?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'offset?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
    ),
    validator('header', type({ 'on-behalf-of?': 'string' })),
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
    validator('header', type({ 'on-behalf-of?': 'string' })),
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
    validator('header', type({ 'on-behalf-of?': 'string' })),
    validator(
      'json',
      type({
        'enable_subuser_statistics?': type('boolean').describe(
          'Indicates if your subuser statistics will be sent to your New Relic Dashboard.',
        ),
        'enabled?': type('boolean').describe('Indicates if this partner setting is enabled.'),
        'license_key?': type('string').describe('The license key for your New Relic account.'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
