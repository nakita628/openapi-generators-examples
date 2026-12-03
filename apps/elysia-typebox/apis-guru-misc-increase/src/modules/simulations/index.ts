import { Elysia } from 'elysia'
import {
  AccountStatementSchema,
  AccountTransferSchema,
  AchTransferSchema,
  CardDisputeSchema,
  CheckDepositSchema,
  CheckTransferSchema,
  DocumentSchema,
  ErrorSchema,
  InboundAchTransferSimulationResultSchema,
  InboundCardAuthorizationSimulationResultSchema,
  InboundDigitalWalletTokenRequestSimulationResultSchema,
  InboundRealTimePaymentsTransferSimulationResultSchema,
  InboundWireDrawdownRequestSchema,
  InboundWireTransferSimulationResultSchema,
  ReturnASandboxAchTransferParametersSchema,
  SimulateARealTimePaymentsTransferToYourAccountParametersSchema,
  SimulateARefundOnACardParametersSchema,
  SimulateATaxDocumentBeingCreatedParametersSchema,
  SimulateAWireTransferToYourAccountParametersSchema,
  SimulateAnAccountStatementBeingCreatedParametersSchema,
  SimulateAnAchTransferToYourAccountParametersSchema,
  SimulateAnAuthorizationOnACardParametersSchema,
  SimulateAnInboundWireDrawdownRequestBeingCreatedParametersSchema,
  SimulateDigitalWalletProvisioningForACardParametersSchema,
  SimulateSettlingACardAuthorizationParametersSchema,
  SimulatesAdvancingTheStateOfACardDisputeParametersSchema,
  TransactionSchema,
  WireTransferSchema,
} from '../../components/schemas'
import { SimulationsModel } from './model'

export const simulations = new Elysia()
  .model({
    AccountStatement: AccountStatementSchema,
    AccountTransfer: AccountTransferSchema,
    AchTransfer: AchTransferSchema,
    CardDispute: CardDisputeSchema,
    CheckDeposit: CheckDepositSchema,
    CheckTransfer: CheckTransferSchema,
    Document: DocumentSchema,
    Error: ErrorSchema,
    InboundAchTransferSimulationResult: InboundAchTransferSimulationResultSchema,
    InboundCardAuthorizationSimulationResult: InboundCardAuthorizationSimulationResultSchema,
    InboundDigitalWalletTokenRequestSimulationResult:
      InboundDigitalWalletTokenRequestSimulationResultSchema,
    InboundRealTimePaymentsTransferSimulationResult:
      InboundRealTimePaymentsTransferSimulationResultSchema,
    InboundWireDrawdownRequest: InboundWireDrawdownRequestSchema,
    InboundWireTransferSimulationResult: InboundWireTransferSimulationResultSchema,
    ReturnASandboxAchTransferParameters: ReturnASandboxAchTransferParametersSchema,
    SimulateARealTimePaymentsTransferToYourAccountParameters:
      SimulateARealTimePaymentsTransferToYourAccountParametersSchema,
    SimulateARefundOnACardParameters: SimulateARefundOnACardParametersSchema,
    SimulateATaxDocumentBeingCreatedParameters: SimulateATaxDocumentBeingCreatedParametersSchema,
    SimulateAWireTransferToYourAccountParameters:
      SimulateAWireTransferToYourAccountParametersSchema,
    SimulateAnAccountStatementBeingCreatedParameters:
      SimulateAnAccountStatementBeingCreatedParametersSchema,
    SimulateAnAchTransferToYourAccountParameters:
      SimulateAnAchTransferToYourAccountParametersSchema,
    SimulateAnAuthorizationOnACardParameters: SimulateAnAuthorizationOnACardParametersSchema,
    SimulateAnInboundWireDrawdownRequestBeingCreatedParameters:
      SimulateAnInboundWireDrawdownRequestBeingCreatedParametersSchema,
    SimulateDigitalWalletProvisioningForACardParameters:
      SimulateDigitalWalletProvisioningForACardParametersSchema,
    SimulateSettlingACardAuthorizationParameters:
      SimulateSettlingACardAuthorizationParametersSchema,
    SimulatesAdvancingTheStateOfACardDisputeParameters:
      SimulatesAdvancingTheStateOfACardDisputeParametersSchema,
    Transaction: TransactionSchema,
    WireTransfer: WireTransferSchema,
  })
  .post('/simulations/account_statements', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SimulateAnAccountStatementBeingCreatedParameters',
    response: { 200: 'AccountStatement', default: 'Error' },
    detail: {
      tags: [],
      summary: 'Simulate an Account Statement being created',
      description:
        'Simulates an [Account Statement](#account-statements) being created for an account. In production, Account Statements are generated once per month.',
      operationId: 'simulate_an_account_statement_being_created',
    },
  })
  .post('/simulations/account_transfers/:account_transfer_id/complete', ({ params }) => { throw new Error('Not implemented') }, {
    params: SimulationsModel.complete_a_sandbox_account_transferParams,
    response: { 200: 'AccountTransfer', default: 'Error' },
    detail: {
      tags: [],
      summary: 'Complete a Sandbox Account Transfer',
      description:
        'If your account is configured to require approval for each transfer, this endpoint simulates the approval of an [Account Transfer](#account-transfers). You can also approve sandbox Account Transfers in the dashboard. This transfer must first have a `status` of `pending_approval`.',
      operationId: 'complete_a_sandbox_account_transfer',
    },
  })
  .post('/simulations/ach_transfers/:ach_transfer_id/return', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SimulationsModel.return_a_sandbox_ach_transferParams,
    body: 'ReturnASandboxAchTransferParameters',
    response: { 200: 'AchTransfer', default: 'Error' },
    detail: {
      tags: [],
      summary: 'Return a Sandbox ACH Transfer',
      description:
        'Simulates the return of an [ACH Transfer](#ach-transfers) by the Federal Reserve due to an error condition. This will also create a Transaction to account for the returned funds. This transfer must first have a `status` of `submitted`.',
      operationId: 'return_a_sandbox_ach_transfer',
    },
  })
  .post('/simulations/ach_transfers/:ach_transfer_id/submit', ({ params }) => { throw new Error('Not implemented') }, {
    params: SimulationsModel.submit_a_sandbox_ach_transferParams,
    response: { 200: 'AchTransfer', default: 'Error' },
    detail: {
      tags: [],
      summary: 'Submit a Sandbox ACH Transfer',
      description:
        'Simulates the submission of an [ACH Transfer](#ach-transfers) to the Federal Reserve. This transfer must first have a `status` of `pending_approval` or `pending_submission`. In production, Increase submits ACH Transfers to the Federal Reserve three times per day on weekdays. Since sandbox ACH Transfers are not submitted to the Federal Reserve, this endpoint allows you to skip that delay and transition the ACH Transfer to a status of `submitted`.',
      operationId: 'submit_a_sandbox_ach_transfer',
    },
  })
  .post('/simulations/card_authorizations', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SimulateAnAuthorizationOnACardParameters',
    response: { 200: 'InboundCardAuthorizationSimulationResult', default: 'Error' },
    detail: {
      tags: [],
      summary: 'Simulate an authorization on a Card',
      description:
        'Simulates a purchase authorization on a [Card](#cards). Depending on the balance available to the card and the `amount` submitted, the authorization activity will result in a [Pending Transaction](#pending-transactions) of type `card_authorization` or a [Declined Transaction](#declined-transactions) of type `card_decline`. You can pass either a Card id or a [Digital Wallet Token](#digital-wallet-tokens) id to simulate the two different ways purchases can be made.',
      operationId: 'simulate_an_authorization_on_a_card',
    },
  })
  .post('/simulations/card_disputes/:card_dispute_id/action', ({ params, body }) => { throw new Error('Not implemented') }, {
    params: SimulationsModel.simulates_advancing_the_state_of_a_card_disputeParams,
    body: 'SimulatesAdvancingTheStateOfACardDisputeParameters',
    response: { 200: 'CardDispute', default: 'Error' },
    detail: {
      tags: [],
      summary: 'Simulates advancing the state of a card dispute',
      description:
        'After a [Card Dispute](#card-disputes) is created in production, the dispute will be reviewed. Since no review happens in sandbox, this endpoint simulates moving a Card Dispute into a rejected or accepted state. A Card Dispute can only be actioned one time and must have a status of `pending_reviewing`.',
      operationId: 'simulates_advancing_the_state_of_a_card_dispute',
    },
  })
  .post('/simulations/card_refunds', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SimulateARefundOnACardParameters',
    response: { 200: 'Transaction', default: 'Error' },
    detail: {
      tags: [],
      summary: 'Simulate a refund on a card',
      description:
        'Simulates refunding a card transaction. The full value of the original sandbox transaction is refunded.',
      operationId: 'simulate_a_refund_on_a_card',
    },
  })
  .post('/simulations/card_settlements', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SimulateSettlingACardAuthorizationParameters',
    response: { 200: 'Transaction', default: 'Error' },
    detail: {
      tags: [],
      summary: 'Simulate settling a card authorization',
      description:
        'Simulates the settlement of an authorization by a card acquirer. After a card authorization is created, the merchant will eventually send a settlement. This simulates that event, which may occur many days after the purchase in production. The amount settled can be different from the amount originally authorized, for example, when adding a tip to a restaurant bill.',
      operationId: 'simulate_settling_a_card_authorization',
    },
  })
  .post('/simulations/check_deposits/:check_deposit_id/reject', ({ params }) => { throw new Error('Not implemented') }, {
    params: SimulationsModel.reject_a_sandbox_check_depositParams,
    response: { 200: 'CheckDeposit', default: 'Error' },
    detail: {
      tags: [],
      summary: 'Reject a Sandbox Check Deposit',
      description:
        'Simulates the rejection of a [Check Deposit](#check-deposits) by Increase due to factors like poor image quality. This Check Deposit must first have a `status` of `pending`.',
      operationId: 'reject_a_sandbox_check_deposit',
    },
  })
  .post('/simulations/check_deposits/:check_deposit_id/return', ({ params }) => { throw new Error('Not implemented') }, {
    params: SimulationsModel.return_a_sandbox_check_depositParams,
    response: { 200: 'CheckDeposit', default: 'Error' },
    detail: {
      tags: [],
      summary: 'Return a Sandbox Check Deposit',
      description:
        'Simulates the return of a [Check Deposit](#check-deposits). This Check Deposit must first have a `status` of `submitted`.',
      operationId: 'return_a_sandbox_check_deposit',
    },
  })
  .post('/simulations/check_deposits/:check_deposit_id/submit', ({ params }) => { throw new Error('Not implemented') }, {
    params: SimulationsModel.submit_a_sandbox_check_depositParams,
    response: { 200: 'CheckDeposit', default: 'Error' },
    detail: {
      tags: [],
      summary: 'Submit a Sandbox Check Deposit',
      description:
        'Simulates the submission of a [Check Deposit](#check-deposits) to the Federal Reserve. This Check Deposit must first have a `status` of `pending`.',
      operationId: 'submit_a_sandbox_check_deposit',
    },
  })
  .post('/simulations/check_transfers/:check_transfer_id/deposit', ({ params }) => { throw new Error('Not implemented') }, {
    params: SimulationsModel.deposit_a_sandbox_check_transferParams,
    response: { 200: 'CheckTransfer', default: 'Error' },
    detail: {
      tags: [],
      summary: 'Deposit a Sandbox Check Transfer',
      description:
        'Simulates a [Check Transfer](#check-transfers) being deposited at a bank. This transfer must first have a `status` of `mailed`.',
      operationId: 'deposit_a_sandbox_check_transfer',
    },
  })
  .post('/simulations/check_transfers/:check_transfer_id/mail', ({ params }) => { throw new Error('Not implemented') }, {
    params: SimulationsModel.mail_a_sandbox_check_transferParams,
    response: { 200: 'CheckTransfer', default: 'Error' },
    detail: {
      tags: [],
      summary: 'Mail a Sandbox Check Transfer',
      description:
        'Simulates the mailing of a [Check Transfer](#check-transfers), which happens once per weekday in production but can be sped up in sandbox. This transfer must first have a `status` of `pending_approval` or `pending_submission`.',
      operationId: 'mail_a_sandbox_check_transfer',
    },
  })
  .post('/simulations/digital_wallet_token_requests', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SimulateDigitalWalletProvisioningForACardParameters',
    response: { 200: 'InboundDigitalWalletTokenRequestSimulationResult', default: 'Error' },
    detail: {
      tags: [],
      summary: 'Simulate digital wallet provisioning for a card',
      description:
        'Simulates a user attempting add a [Card](#cards) to a digital wallet such as Apple Pay.',
      operationId: 'simulate_digital_wallet_provisioning_for_a_card',
    },
  })
  .post('/simulations/documents', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SimulateATaxDocumentBeingCreatedParameters',
    response: { 200: 'Document', default: 'Error' },
    detail: {
      tags: [],
      summary: 'Simulate a tax document being created',
      description: 'Simulates an tax document being created for an account.',
      operationId: 'simulate_a_tax_document_being_created',
    },
  })
  .post('/simulations/inbound_ach_transfers', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SimulateAnAchTransferToYourAccountParameters',
    response: { 200: 'InboundAchTransferSimulationResult', default: 'Error' },
    detail: {
      tags: [],
      summary: 'Simulate an ACH Transfer to your account',
      description:
        'Simulates an inbound ACH transfer to your account. This imitates initiating a transaction to an Increase account from a different financial institution. The transfer may be either a credit or a debit depending on if the `amount` is positive or negative. The result of calling this API will be either a [Transaction](#transactions) or a [Declined Transaction](#declined-transactions) depending on whether or not the transfer is allowed.',
      operationId: 'simulate_an_ach_transfer_to_your_account',
    },
  })
  .post('/simulations/inbound_real_time_payments_transfers', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SimulateARealTimePaymentsTransferToYourAccountParameters',
    response: { 200: 'InboundRealTimePaymentsTransferSimulationResult', default: 'Error' },
    detail: {
      tags: [],
      summary: 'Simulate a Real Time Payments Transfer to your account',
      description:
        'Simulates an inbound Real Time Payments transfer to your account. Real Time Payments are a beta feature.',
      operationId: 'simulate_a_real_time_payments_transfer_to_your_account',
    },
  })
  .post('/simulations/inbound_wire_drawdown_requests', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SimulateAnInboundWireDrawdownRequestBeingCreatedParameters',
    response: { 200: 'InboundWireDrawdownRequest', default: 'Error' },
    detail: {
      tags: [],
      summary: 'Simulate an Inbound Wire Drawdown request being created',
      description:
        'Simulates the receival of an [Inbound Wire Drawdown Request](#inbound-wire-drawdown-requests).',
      operationId: 'simulate_an_inbound_wire_drawdown_request_being_created',
    },
  })
  .post('/simulations/inbound_wire_transfers', ({ body }) => { throw new Error('Not implemented') }, {
    body: 'SimulateAWireTransferToYourAccountParameters',
    response: { 200: 'InboundWireTransferSimulationResult', default: 'Error' },
    detail: {
      tags: [],
      summary: 'Simulate a Wire Transfer to your account',
      description: 'Simulates an inbound Wire Transfer to your account.',
      operationId: 'simulate_a_wire_transfer_to_your_account',
    },
  })
  .post('/simulations/wire_transfers/:wire_transfer_id/reverse', ({ params }) => { throw new Error('Not implemented') }, {
    params: SimulationsModel.reverse_a_sandbox_wire_transferParams,
    response: { 200: 'WireTransfer', default: 'Error' },
    detail: {
      tags: [],
      summary: 'Reverse a Sandbox Wire Transfer',
      description:
        "Simulates the reversal of a [Wire Transfer](#wire-transfers) by the Federal Reserve due to error conditions. This will also create a [Transaction](#transaction) to account for the returned funds. This Wire Transfer must first have a `status` of `complete`.'",
      operationId: 'reverse_a_sandbox_wire_transfer',
    },
  })
  .post('/simulations/wire_transfers/:wire_transfer_id/submit', ({ params }) => { throw new Error('Not implemented') }, {
    params: SimulationsModel.submit_a_sandbox_wire_transferParams,
    response: { 200: 'WireTransfer', default: 'Error' },
    detail: {
      tags: [],
      summary: 'Submit a Sandbox Wire Transfer',
      description:
        'Simulates the submission of a [Wire Transfer](#wire-transfers) to the Federal Reserve. This transfer must first have a `status` of `pending_approval` or `pending_creating`.',
      operationId: 'submit_a_sandbox_wire_transfer',
    },
  })
