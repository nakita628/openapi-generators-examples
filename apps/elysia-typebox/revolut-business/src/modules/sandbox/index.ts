import { Elysia } from 'elysia'
import { CurrencySchema, ErrorSchema } from '../../components/schemas'
import { SandboxModel } from './model'

export const sandbox = new Elysia()
  .model({ Currency: CurrencySchema, Error: ErrorSchema })
  .post('/sandbox/transactions/:id/:action', ({ params, headers }) => { throw new Error('Not implemented') }, {
    params: SandboxModel.simulateTransferStateUpdateParams,
    headers: SandboxModel.simulateTransferStateUpdateHeaders,
    response: { 200: SandboxModel.simulateTransferStateUpdateResponse200, default: 'Error' },
    detail: {
      tags: ['Simulations'],
      summary: 'Simulate a transfer state update (Sandbox only)',
      description:
        'Simulate a transfer state change in the Sandbox environment. \n\nFor example, after you make a transfer in Sandbox, you can change its state to `completed`. The resulting state is final and cannot be changed.\n\nFor more information, see the guides: [Test your flows with simulations (Sandbox only)](https://developer.revolut.com/docs/guides/manage-accounts/api-usage-and-testing/test-flows-with-simulations).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Sandbox simulations** | Simulations | Write | `simulations:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      operationId: 'simulateTransferStateUpdate',
      security: [{ ApiKey: [] }, { AccessToken: ['WRITE'] }],
    },
  })
  .post('/sandbox/topup', ({ headers, body }) => { throw new Error('Not implemented') }, {
    headers: SandboxModel.simulateTopUpHeaders,
    body: SandboxModel.simulateTopUpBody,
    response: { 200: SandboxModel.simulateTopUpResponse200, default: 'Error' },
    detail: {
      tags: ['Simulations'],
      summary: 'Simulate an account top-up (Sandbox only)',
      description:
        'Simulate a top-up of your account in the Sandbox environment. \n\nThis is useful during testing, when you run out of money in your test account and need to add more.\n\nFor more information, see the guides: [Test your flows with simulations (Sandbox only)](https://developer.revolut.com/docs/guides/manage-accounts/api-usage-and-testing/test-flows-with-simulations).\n\n### Required API key permissions\nTo call this endpoint, your API key must have the following permissions (scopes):\n\n| Product | Resource | Permission | Mapped scope |\n|---------|----------|-------------|--------------|\n| **Sandbox simulations** | Simulations | Write | `simulations:write` |\n\nFor more information, see: [Authentication](https://developer.revolut.com/docs/api/business#authentication).',
      operationId: 'simulateTopUp',
      security: [{ ApiKey: [] }, { AccessToken: ['WRITE'] }],
    },
  })
