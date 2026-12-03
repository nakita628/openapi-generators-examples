import { t, type UnwrapSchema } from 'elysia'

export const CreditTransfersModel = {
  retrieveCreditTransfersParams: t.Object({ api_key: t.String() }),
  retrieveCreditTransfersQuery: t.Object({
    start_date: t.String(),
    end_date: t.Optional(t.String()),
    subaccount: t.Optional(t.String()),
  }),
  retrieveCreditTransfersResponse401: t.Object({
    detail: t.String({ example: 'You did not provide correct credentials' }),
    instance: t.String({ example: '798b8f199c45014ab7b08bfe9cc1c12c' }),
    title: t.String({ example: 'Invalid credentials supplied' }),
    type: t.String({ example: 'https://developer.nexmo.com/api-errors#unauthorized' }),
  }),
  retrieveCreditTransfersResponse404: t.Object(
    {
      detail: t.String({ example: "API key 'acc6111f' does not exist, or you do not have access" }),
      instance: t.String({ example: '158b8f199c45014ab7b08bfe9cc1c12c' }),
      title: t.String({ example: 'Invalid API Key' }),
      type: t.String({ example: 'https://developer.nexmo.com/api-errors#invalid-api-key' }),
    },
    { description: 'Invalid API Key' },
  ),
  transferCreditParams: t.Object({ api_key: t.String() }),
  transferCreditResponse401: t.Object({
    detail: t.String({ example: 'You did not provide correct credentials' }),
    instance: t.String({ example: '798b8f199c45014ab7b08bfe9cc1c12c' }),
    title: t.String({ example: 'Invalid credentials supplied' }),
    type: t.String({ example: 'https://developer.nexmo.com/api-errors#unauthorized' }),
  }),
  transferCreditResponse404: t.Object(
    {
      detail: t.String({ example: "API key 'acc6111f' does not exist, or you do not have access" }),
      instance: t.String({ example: '158b8f199c45014ab7b08bfe9cc1c12c' }),
      title: t.String({ example: 'Invalid API Key' }),
      type: t.String({ example: 'https://developer.nexmo.com/api-errors#invalid-api-key' }),
    },
    { description: 'Invalid API Key' },
  ),
  transferCreditResponse422: t.Object({
    detail: t.String({ example: 'The request failed due to validation errors' }),
    instance: t.String({ example: '158b8f199c45014ab7b08bfe9cc1c12c' }),
    invalid_parameters: t.Array(
      t.Object({
        name: t.Optional(t.String({ example: 'use_primary_account_balance' })),
        reason: t.Optional(t.String({ example: "Should be either 'true' or 'false'" })),
      }),
    ),
    title: t.String({ example: 'Bad Request' }),
    type: t.String({ example: 'https://developer.nexmo.com/api-errors/subaccounts#validation' }),
  }),
} as const

export type CreditTransfersModel = {
  [k in keyof typeof CreditTransfersModel]: UnwrapSchema<(typeof CreditTransfersModel)[k]>
}
