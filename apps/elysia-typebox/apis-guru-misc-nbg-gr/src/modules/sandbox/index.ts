import { Elysia, t } from 'elysia'
import {
  ErrorResponseSchema,
  SandboxSchema,
  SandboxBankAccountSchema,
  SandboxBankAccountInfoSchema,
  SandboxBeneficiarySchema,
  SandboxCardSchema,
  SandboxCardInfoSchema,
  SandboxPartySchema,
  SandboxRequestSchema,
  SandboxRetryCacheEntrySchema,
  SandboxScheduledPaymentSchema,
  SandboxStandingOrderSchema,
  SandboxStatementSchema,
  SandboxTransactionSchema,
  SandboxUserSchema,
} from '../../components/schemas'
import { SandboxModel } from './model'

export const sandbox = new Elysia()
  .model({
    ErrorResponse: ErrorResponseSchema,
    Sandbox: SandboxSchema,
    SandboxBankAccount: SandboxBankAccountSchema,
    SandboxBankAccountInfo: SandboxBankAccountInfoSchema,
    SandboxBeneficiary: SandboxBeneficiarySchema,
    SandboxCard: SandboxCardSchema,
    SandboxCardInfo: SandboxCardInfoSchema,
    SandboxParty: SandboxPartySchema,
    SandboxRequest: SandboxRequestSchema,
    SandboxRetryCacheEntry: SandboxRetryCacheEntrySchema,
    SandboxScheduledPayment: SandboxScheduledPaymentSchema,
    SandboxStandingOrder: SandboxStandingOrderSchema,
    SandboxStatement: SandboxStatementSchema,
    SandboxTransaction: SandboxTransactionSchema,
    SandboxUser: SandboxUserSchema,
  })
  .put('/sandbox', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'Sandbox',
    response: {
      204: t.Void(),
      400: 'ErrorResponse',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      406: t.Void(),
      415: t.Void(),
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Sandbox'],
      summary: 'Import Sandbox',
      description: 'Import Sandbox',
      operationId: 'putSandbox',
      security: [
        {
          'Authorization-Code-Token': [
            'sandbox-uk-account-info-api-v1 offline_access',
            'accounts offline_access',
          ],
          'Client-Id': [],
        },
      ],
    },
  })
  .post('/sandbox', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SandboxRequest',
    response: {
      201: 'Sandbox',
      400: 'ErrorResponse',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      406: t.Void(),
      415: t.Void(),
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Sandbox'],
      summary: 'Create Sandbox',
      description: 'Create Sandbox',
      operationId: 'postSandbox',
      security: [
        {
          'Authorization-Code-Token': [
            'sandbox-uk-account-info-api-v1 offline_access',
            'accounts offline_access',
          ],
          'Client-Id': [],
        },
      ],
    },
  })
  .get('/sandbox/:sandboxId', ({ params }) => { throw new Error('Not implemented') }, {
    params: SandboxModel.getSandboxBySandboxIdParams,
    response: {
      200: 'Sandbox',
      400: 'ErrorResponse',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      406: t.Void(),
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Sandbox'],
      summary: 'Export Sandbox',
      description: 'Export Sandbox',
      operationId: 'getSandboxBySandboxId',
      security: [
        {
          'Authorization-Code-Token': [
            'sandbox-uk-account-info-api-v1 offline_access',
            'accounts offline_access',
          ],
          'Client-Id': [],
        },
      ],
    },
  })
  .delete('/sandbox/:sandboxId', ({ params }) => { throw new Error('Not implemented') }, {
    params: SandboxModel.deleteSandboxBySandboxIdParams,
    response: {
      204: t.Void(),
      400: 'ErrorResponse',
      401: t.Void(),
      403: t.Void(),
      404: t.Void(),
      405: t.Void(),
      406: t.Void(),
      500: 'ErrorResponse',
    },
    detail: {
      tags: ['Sandbox'],
      summary: 'Delete Sandbox',
      description: 'Delete Sandbox',
      operationId: 'deleteSandboxBySandboxId',
      security: [
        {
          'Authorization-Code-Token': [
            'sandbox-uk-account-info-api-v1 offline_access',
            'accounts offline_access',
          ],
          'Client-Id': [],
        },
      ],
    },
  })
