import { t, type UnwrapSchema } from 'elysia'
import {
  InvalidNumberTransferErrorResponseSchema,
  ShortcodeNotFoundSchema,
  UnprovisionedErrorResponseSchema,
} from '../../components/schemas'

export const TransferNumberModel = {
  transferNumberParams: t.Object({ api_key: t.String() }),
  transferNumberResponse401: t.Object({
    detail: t.String({ example: 'You did not provide correct credentials' }),
    instance: t.String({ example: '798b8f199c45014ab7b08bfe9cc1c12c' }),
    title: t.String({ example: 'Invalid credentials supplied' }),
    type: t.String({ example: 'https://developer.nexmo.com/api-errors#unauthorized' }),
  }),
  transferNumberResponse403: t.Union([
    UnprovisionedErrorResponseSchema,
    InvalidNumberTransferErrorResponseSchema,
  ]),
  transferNumberResponse404: t.Union([t.Unknown(), ShortcodeNotFoundSchema]),
  transferNumberResponse409: t.Object({
    detail: t.String({
      example:
        'Could not transfer number {number} from account {from} to {to} - ShortCode is already owned by requesting account',
    }),
    instance: t.String({ example: '158b8f199c45014ab7b08bfe9cc1c12c' }),
    title: t.String({ example: 'Transfer Conflict' }),
    type: t.String({
      example: 'https://developer.nexmo.com/api-errors/subaccounts#transfer-conflict',
    }),
  }),
  transferNumberResponse422: t.Object({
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

export type TransferNumberModel = {
  [k in keyof typeof TransferNumberModel]: UnwrapSchema<(typeof TransferNumberModel)[k]>
}
