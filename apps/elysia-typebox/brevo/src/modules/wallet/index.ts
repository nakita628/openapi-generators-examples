import { Elysia } from 'elysia'
import {
  ErrorModelSchema,
  WalletPassInstallUrlSchema,
  WalletPassRedeemRequestSchema,
  WalletPassRedeemResponseSchema,
} from '../../components/schemas'
import { WalletModel } from './model'

export const wallet = new Elysia()
  .model({
    ErrorModel: ErrorModelSchema,
    WalletPassInstallUrl: WalletPassInstallUrlSchema,
    WalletPassRedeemRequest: WalletPassRedeemRequestSchema,
    WalletPassRedeemResponse: WalletPassRedeemResponseSchema,
  })
  .get('/wallet/passes/:installationId/installUrl/:contactId', ({ params, query }) => { throw new Error('Not implemented') }, {
    params: WalletModel.getWalletPassInstallUrlParams,
    query: WalletModel.getWalletPassInstallUrlQuery,
    response: {
      200: 'WalletPassInstallUrl',
      400: 'ErrorModel',
      401: 'ErrorModel',
      403: 'ErrorModel',
      404: 'ErrorModel',
      409: 'ErrorModel',
      422: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Wallet'],
      summary: 'Get a pass installation URL for a contact',
      description:
        "Generate a wallet installation URL for a specific contact. The returned URL points to the pass installation page and encodes the pass, contact and organization identifiers as an encrypted token, so it can be shared with the contact (email, SMS, QR code, ...) to add the pass to their Apple Wallet or Google Wallet.\n\nBy default, the `{contactId}` path segment is the numeric Brevo contact ID. To generate an installation URL from a contact's `EXT_ID` attribute (typically an identifier from your own CRM or database) instead, set the `byExtId` query parameter to `true` — the `{contactId}` path segment is then interpreted as the URL-encoded value of the contact's `EXT_ID` attribute. `EXT_ID` is expected to be unique per account; if more than one contact in the account carries the same `EXT_ID`, the request is rejected with `409`.",
      operationId: 'getWalletPassInstallUrl',
    },
  })
  .post('/wallet/passes/:installationId/redeem', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: WalletModel.redeemWalletPassParams,
    body: 'WalletPassRedeemRequest',
    response: {
      200: 'WalletPassRedeemResponse',
      400: 'ErrorModel',
      401: 'ErrorModel',
      403: 'ErrorModel',
      404: 'ErrorModel',
      422: 'ErrorModel',
      500: 'ErrorModel',
    },
    detail: {
      tags: ['Wallet'],
      summary: 'Redeem a wallet pass',
      description:
        'Record that a wallet pass installation was scanned or redeemed. This issues a `wallet_pass_scanned` event that can trigger automations and update contact segments (for example to track store visits, event attendance or loyalty check-ins). The request body is optional; any details supplied (location, amount spent, event tag, custom data) are carried on the event.',
      operationId: 'redeemWalletPass',
    },
  })
