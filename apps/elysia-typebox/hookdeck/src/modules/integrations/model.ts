import { t, type UnwrapSchema } from 'elysia'
import {
  APIKeyIntegrationConfigsSchema,
  BasicAuthIntegrationConfigsSchema,
  HMACIntegrationConfigsSchema,
  HandledAPIKeyIntegrationConfigsSchema,
  HandledHMACConfigsSchema,
  IntegrationFeatureSchema,
  IntegrationProviderSchema,
  ShopifyIntegrationConfigsSchema,
  VercelLogDrainsIntegrationConfigsSchema,
} from '../../components/schemas'

export const IntegrationsModel = {
  getIntegrationsQuery: t.Object({
    label: t.Optional(t.String({ description: 'The integration label' })),
    provider: t.Optional(
      t.UnionEnum(
        [
          'HMAC',
          'BASIC_AUTH',
          'API_KEY',
          'BRIDGE',
          'CLOUDSIGNAL',
          'COURIER',
          'FRONTAPP',
          'TWITTER',
          'STRIPE',
          'RECHARGE',
          'TWILIO',
          'GITHUB',
          'SHOPIFY',
          'POSTMARK',
          'TYPEFORM',
          'XERO',
          'SVIX',
          'ZOOM',
          'AKENEO',
          'ADYEN',
          'GITLAB',
          'PROPERTY-FINDER',
          'WOOCOMMERCE',
          'OURA',
          'COMMERCELAYER',
          'HUBSPOT',
          'MAILGUN',
          'PERSONA',
          'PIPEDRIVE',
          'SENDGRID',
          'WORKOS',
          'SYNCTERA',
          'AWS_SNS',
          'THREE_D_EYE',
          'TWITCH',
          'ENODE',
          'FAVRO',
          'LINEAR',
          'SHOPLINE',
          'WIX',
          'NMI',
          'ORB',
          'PYLON',
          'REPAY',
          'SQUARE',
          'SOLIDGATE',
          'TRELLO',
          'SANITY',
          'EBAY',
          'TELNYX',
          'DISCORD',
          'TOKENIO',
          'FISERV',
          'BONDSMITH',
          'VERCEL_LOG_DRAINS',
          'VERCEL',
          'TEBEX',
          'SLACK',
          'RAZORPAY',
          'MAILCHIMP',
          'PADDLE',
          'PAYPAL',
          'TREEZOR',
          'PRAXIS',
        ],
        { default: undefined },
      ),
    ),
  }),
  createIntegrationBody: t.Object(
    {
      label: t.Optional(t.String({ description: 'Label of the integration' })),
      configs: t.Optional(
        t.Union(
          [
            HMACIntegrationConfigsSchema,
            APIKeyIntegrationConfigsSchema,
            HandledAPIKeyIntegrationConfigsSchema,
            HandledHMACConfigsSchema,
            BasicAuthIntegrationConfigsSchema,
            ShopifyIntegrationConfigsSchema,
            VercelLogDrainsIntegrationConfigsSchema,
            t.Object({}, { additionalProperties: false }),
          ],
          {
            description:
              'Decrypted Key/Value object of the associated configuration for that provider',
          },
        ),
      ),
      provider: t.Optional(IntegrationProviderSchema),
      features: t.Optional(
        t.Array(IntegrationFeatureSchema, {
          description: 'List of features to enable (see features list above)',
        }),
      ),
    },
    { additionalProperties: false },
  ),
  getIntegrationParams: t.Object({ id: t.String({ description: 'Integration ID' }) }),
  updateIntegrationParams: t.Object({ id: t.String({ description: 'Integration ID' }) }),
  updateIntegrationBody: t.Object(
    {
      label: t.Optional(t.String({ description: 'Label of the integration' })),
      configs: t.Optional(
        t.Union(
          [
            HMACIntegrationConfigsSchema,
            APIKeyIntegrationConfigsSchema,
            HandledAPIKeyIntegrationConfigsSchema,
            HandledHMACConfigsSchema,
            BasicAuthIntegrationConfigsSchema,
            ShopifyIntegrationConfigsSchema,
            VercelLogDrainsIntegrationConfigsSchema,
            t.Object({}, { additionalProperties: false }),
          ],
          {
            description:
              'Decrypted Key/Value object of the associated configuration for that provider',
          },
        ),
      ),
      provider: t.Optional(IntegrationProviderSchema),
      features: t.Optional(
        t.Array(IntegrationFeatureSchema, {
          description: 'List of features to enable (see features list above)',
        }),
      ),
    },
    { additionalProperties: false },
  ),
  deleteIntegrationParams: t.Object({ id: t.String({ description: 'Integration ID' }) }),
  attachIntegrationToSourceParams: t.Object({
    id: t.String({ description: 'Integration ID' }),
    source_id: t.String({ description: 'Source ID' }),
  }),
  detachIntegrationToSourceParams: t.Object({
    id: t.String({ description: 'Integration ID' }),
    source_id: t.String({ description: 'Source ID' }),
  }),
} as const

export type IntegrationsModel = {
  [k in keyof typeof IntegrationsModel]: UnwrapSchema<(typeof IntegrationsModel)[k]>
}
