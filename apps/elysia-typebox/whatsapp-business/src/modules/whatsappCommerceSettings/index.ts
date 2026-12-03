import { Elysia } from 'elysia'
import { WhatsappCommerceSettingsModel } from './model'

export const whatsappCommerceSettings = new Elysia()
  .get('/:Version/:Phone-Number-ID/whatsapp_commerce_settings', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: WhatsappCommerceSettingsModel.getCommerceSettingsParams,
    headers: WhatsappCommerceSettingsModel.getCommerceSettingsHeaders,
    response: { 200: WhatsappCommerceSettingsModel.getCommerceSettingsResponse200 },
    detail: {
      tags: ['Commerce Settings'],
      summary: 'Get commerce settings',
      description:
        '- Guide: [Sell Products & Services](https://developers.facebook.com/docs/business-messaging/whatsapp/catalogs/sell-products-and-services) (Cloud API)\n- Guide: [Sell Products & Services](https://developers.facebook.com/docs/whatsapp/on-premises/guides/commerce-guides) (On-Premises API)\n- Endpoint reference: [WhatsApp Business Phone Number > WhatsApp Commerce Settings](https://developers.facebook.com/docs/graph-api/reference/whats-app-business-account-to-number-current-status/whatsapp_commerce_settings)',
      operationId: 'getCommerceSettings',
      security: [{ bearerAuth: [] }],
    },
  })
  .post(
    '/:Version/:Phone-Number-ID/whatsapp_commerce_settings',
    ({ params, query, headers }) => { throw new Error('Not implemented') },
    {
      params: WhatsappCommerceSettingsModel.setOrUpdateCommerceSettingsParams,
      query: WhatsappCommerceSettingsModel.setOrUpdateCommerceSettingsQuery,
      headers: WhatsappCommerceSettingsModel.setOrUpdateCommerceSettingsHeaders,
      response: { 200: WhatsappCommerceSettingsModel.setOrUpdateCommerceSettingsResponse200 },
      detail: {
        tags: ['Commerce Settings'],
        summary: 'Set or update commerce settings',
        description:
          '- Guide: [Sell Products & Services](https://developers.facebook.com/docs/business-messaging/whatsapp/catalogs/sell-products-and-services) (Cloud API)\n- Guide: [Sell Products & Services](https://developers.facebook.com/docs/whatsapp/on-premises/guides/commerce-guides) (On-Premises API)\n- Endpoint reference: [WhatsApp Business Phone Number > WhatsApp Commerce Settings](https://developers.facebook.com/docs/graph-api/reference/whats-app-business-account-to-number-current-status/whatsapp_commerce_settings)',
        operationId: 'setOrUpdateCommerceSettings',
        security: [{ bearerAuth: [] }],
      },
    },
  )
