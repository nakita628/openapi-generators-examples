import { Elysia } from 'elysia'
import { PartnerSettingsNewRelicSchema } from '../../components/schemas'
import { PartnerSettingsModel } from './model'

export const partnerSettings = new Elysia()
  .model({ PartnerSettingsNewRelic: PartnerSettingsNewRelicSchema })
  .get('/partner_settings', ({ query, headers }) => { throw new Error('Not implemented') }, {
    query: PartnerSettingsModel.GET_partner_settingsQuery,
    headers: PartnerSettingsModel.GET_partner_settingsHeaders,
    response: { 200: PartnerSettingsModel.GET_partner_settingsResponse200 },
    detail: {
      tags: ['Settings - Partner'],
      summary: 'Returns a list of all partner settings.',
      description:
        '**This endpoint allows you to retrieve a list of all partner settings that you can enable.**\n\nOur partner settings allow you to integrate your SendGrid account with our partners to increase your SendGrid experience and functionality. For more information about our partners, and how you can begin integrating with them, please visit our [Partners documentation](https://sendgrid.com/docs/ui/account-and-settings/partners/).',
      operationId: 'GET_partner_settings',
      security: [{ Authorization: [] }],
    },
  })
  .get('/partner_settings/new_relic', ({ headers }) => { throw new Error('Not implemented') }, {
    headers: PartnerSettingsModel.GETPartnerSettingsNewRelicHeaders,
    response: { 200: 'PartnerSettingsNewRelic' },
    detail: {
      tags: ['Settings - Partner'],
      summary: 'Returns all New Relic partner settings.',
      description:
        '**This endpoint allows you to retrieve your current New Relic partner settings.**\n\nOur partner settings allow you to integrate your SendGrid account with our partners to increase your SendGrid experience and functionality. For more information about our partners, and how you can begin integrating with them, please visit our [Partners documentation](https://sendgrid.com/docs/ui/account-and-settings/partners/).\n\nBy integrating with New Relic, you can send your SendGrid email statistics to your New Relic Dashboard. If you enable this setting, your stats will be sent to New Relic every 5 minutes. You will need your New Relic License Key to enable this setting. For more information, please see our [SendGrid for New Relic documentation](https://sendgrid.com/docs/ui/analytics-and-reporting/tracking-stats-using-new-relic/).',
      operationId: 'GET_partner_settings-new_relic',
      security: [{ Authorization: [] }],
    },
  })
  .patch('/partner_settings/new_relic', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: PartnerSettingsModel.PATCHPartnerSettingsNewRelicHeaders,
    body: PartnerSettingsModel.PATCHPartnerSettingsNewRelicBody,
    response: { 200: 'PartnerSettingsNewRelic' },
    detail: {
      tags: ['Settings - Partner'],
      summary: 'Updates New Relic partner settings.',
      description:
        '**This endpoint allows you to update or change your New Relic partner settings.**\n\nOur partner settings allow you to integrate your SendGrid account with our partners to increase your SendGrid experience and functionality. For more information about our partners, and how you can begin integrating with them, please visit our [Partners documentation](https://sendgrid.com/docs/ui/account-and-settings/partners/).\n\nBy integrating with New Relic, you can send your SendGrid email statistics to your New Relic Dashboard. If you enable this setting, your stats will be sent to New Relic every 5 minutes. You will need your New Relic License Key to enable this setting. For more information, please see our [SendGrid for New Relic documentation](https://sendgrid.com/docs/ui/analytics-and-reporting/tracking-stats-using-new-relic/).',
      operationId: 'PATCH_partner_settings-new_relic',
      security: [{ Authorization: [] }],
    },
  })
