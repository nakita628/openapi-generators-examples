import { t, type UnwrapSchema } from 'elysia'
import {
  ErrorAuthenticationFailedSchema,
  ErrorAutoReloadNotEnabledSchema,
} from '../../components/schemas'

export const AccountModel = {
  getAccountBalanceQuery: t.Object({
    api_key: t.String({ example: 'abcd1234' }),
    api_secret: t.String({ example: 'ABCDEFGH01234abc' }),
  }),
  registerSenderQuery: t.Object({
    api_key: t.String({ example: 'abcd1234' }),
    api_secret: t.String({ example: 'ABCDEFGH01234abc' }),
  }),
  changeAccountSettingsQuery: t.Object({
    api_key: t.String({ example: 'abcd1234' }),
    api_secret: t.String({ example: 'ABCDEFGH01234abc' }),
  }),
  changeAccountSettingsBody: t.Object({
    drCallBackUrl: t.Optional(
      t.String({
        format: 'url',
        example: 'https://example.com/webhooks/delivery-receipt',
        description:
          'The webhook URL that Vonage makes a request to when a delivery receipt is available  for an SMS sent by one of your Vonage numbers.\nSend an empty string to unset this value.',
      }),
    ),
    moCallBackUrl: t.Optional(
      t.String({
        format: 'url',
        example: 'https://example.com/webhooks/inbound-sms',
        description:
          'The default webhook URL for inbound SMS. If an SMS is received at a Vonage number  that does not have its own inbound SMS webhook configured, Vonage makes a request here.\nSend an empty string to unset this value.',
      }),
    ),
  }),
  topUpAccountBalanceQuery: t.Object({
    api_key: t.String({ example: 'abcd1234' }),
    api_secret: t.String({ example: 'ABCDEFGH01234abc' }),
  }),
  topUpAccountBalanceBody: t.Object({
    trx: t.String({
      example: '8ef2447e69604f642ae59363aa5f781b',
      description:
        'The transaction reference of the transaction when balance was added and auto-reload was enabled on your account.',
    }),
  }),
  topUpAccountBalanceResponse401: t.Union([
    ErrorAuthenticationFailedSchema,
    ErrorAutoReloadNotEnabledSchema,
  ]),
} as const

export type AccountModel = {
  [k in keyof typeof AccountModel]: UnwrapSchema<(typeof AccountModel)[k]>
}
