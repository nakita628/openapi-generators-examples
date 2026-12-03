import { t, type UnwrapSchema } from 'elysia'
import { TlsPolicySchema } from '../../components/schemas'

export const ActionPutconfigurationsetdeliveryoptionsModel = {
  GET_PutConfigurationSetDeliveryOptionsQuery: t.Object({
    ConfigurationSetName: t.String(),
    DeliveryOptions: t.Optional(
      t.ObjectString(
        { TlsPolicy: t.Optional(t.Intersect([TlsPolicySchema, t.Unknown()])) },
        {
          description:
            'Specifies whether messages that use the configuration set are required to use Transport Layer Security (TLS).',
        },
      ),
    ),
    Action: t.Literal('PutConfigurationSetDeliveryOptions'),
    Version: t.Literal('2010-12-01'),
  }),
  GET_PutConfigurationSetDeliveryOptionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  POST_PutConfigurationSetDeliveryOptionsQuery: t.Object({
    Action: t.Literal('PutConfigurationSetDeliveryOptions'),
    Version: t.Literal('2010-12-01'),
  }),
  POST_PutConfigurationSetDeliveryOptionsHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type ActionPutconfigurationsetdeliveryoptionsModel = {
  [k in keyof typeof ActionPutconfigurationsetdeliveryoptionsModel]: UnwrapSchema<
    (typeof ActionPutconfigurationsetdeliveryoptionsModel)[k]
  >
}
