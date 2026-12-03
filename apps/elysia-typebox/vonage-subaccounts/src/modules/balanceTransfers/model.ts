import { t, type UnwrapSchema } from 'elysia'

export const BalanceTransfersModel = {
  retrieveBalanceTransfersParams: t.Object({ api_key: t.String() }),
  retrieveBalanceTransfersQuery: t.Object({
    start_date: t.String(),
    end_date: t.Optional(t.String()),
    subaccount: t.Optional(t.String()),
  }),
  retrieveBalanceTransfersResponse401: t.Object({
    detail: t.String({ example: 'You did not provide correct credentials' }),
    instance: t.String({ example: '798b8f199c45014ab7b08bfe9cc1c12c' }),
    title: t.String({ example: 'Invalid credentials supplied' }),
    type: t.String({ example: 'https://developer.nexmo.com/api-errors#unauthorized' }),
  }),
  retrieveBalanceTransfersResponse404: t.Object(
    {
      detail: t.String({ example: "API key 'acc6111f' does not exist, or you do not have access" }),
      instance: t.String({ example: '158b8f199c45014ab7b08bfe9cc1c12c' }),
      title: t.String({ example: 'Invalid API Key' }),
      type: t.String({ example: 'https://developer.nexmo.com/api-errors#invalid-api-key' }),
    },
    { description: 'Invalid API Key' },
  ),
  transferBalanceParams: t.Object({ api_key: t.String() }),
  transferBalanceResponse401: t.Object({
    detail: t.String({ example: 'You did not provide correct credentials' }),
    instance: t.String({ example: '798b8f199c45014ab7b08bfe9cc1c12c' }),
    title: t.String({ example: 'Invalid credentials supplied' }),
    type: t.String({ example: 'https://developer.nexmo.com/api-errors#unauthorized' }),
  }),
  transferBalanceResponse404: t.Object(
    {
      detail: t.String({ example: "API key 'acc6111f' does not exist, or you do not have access" }),
      instance: t.String({ example: '158b8f199c45014ab7b08bfe9cc1c12c' }),
      title: t.String({ example: 'Invalid API Key' }),
      type: t.String({ example: 'https://developer.nexmo.com/api-errors#invalid-api-key' }),
    },
    { description: 'Invalid API Key' },
  ),
  transferBalanceResponse422: t.Object({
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

export type BalanceTransfersModel = {
  [k in keyof typeof BalanceTransfersModel]: UnwrapSchema<(typeof BalanceTransfersModel)[k]>
}
