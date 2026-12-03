import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Schema } from 'effect'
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
} from '../components'

export const simulationsHandler = new Hono()
  .post(
    '/simulations/account_statements',
    describeRoute({
      description:
        'Simulates an [Account Statement](#account-statements) being created for an account. In production, Account Statements are generated once per month.',
      operationId: 'simulate_an_account_statement_being_created',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccountStatementSchema)),
            },
          },
          description: 'Account Statement',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error',
        },
      },
      summary: 'Simulate an Account Statement being created',
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(SimulateAnAccountStatementBeingCreatedParametersSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/simulations/account_transfers/:account_transfer_id/complete',
    describeRoute({
      description:
        'If your account is configured to require approval for each transfer, this endpoint simulates the approval of an [Account Transfer](#account-transfers). You can also approve sandbox Account Transfers in the dashboard. This transfer must first have a `status` of `pending_approval`.',
      operationId: 'complete_a_sandbox_account_transfer',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(AccountTransferSchema)),
            },
          },
          description: 'Account Transfer',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error',
        },
      },
      summary: 'Complete a Sandbox Account Transfer',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          account_transfer_id: Schema.String.annotate({
            description: 'The identifier of the Account Transfer you wish to complete.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/simulations/ach_transfers/:ach_transfer_id/return',
    describeRoute({
      description:
        'Simulates the return of an [ACH Transfer](#ach-transfers) by the Federal Reserve due to an error condition. This will also create a Transaction to account for the returned funds. This transfer must first have a `status` of `submitted`.',
      operationId: 'return_a_sandbox_ach_transfer',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(AchTransferSchema)) },
          },
          description: 'ACH Transfer',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error',
        },
      },
      summary: 'Return a Sandbox ACH Transfer',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ach_transfer_id: Schema.String.annotate({
            description: 'The identifier of the ACH Transfer you wish to return.',
          }),
        }),
      ),
    ),
    validator('json', Schema.toStandardSchemaV1(ReturnASandboxAchTransferParametersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/simulations/ach_transfers/:ach_transfer_id/submit',
    describeRoute({
      description:
        'Simulates the submission of an [ACH Transfer](#ach-transfers) to the Federal Reserve. This transfer must first have a `status` of `pending_approval` or `pending_submission`. In production, Increase submits ACH Transfers to the Federal Reserve three times per day on weekdays. Since sandbox ACH Transfers are not submitted to the Federal Reserve, this endpoint allows you to skip that delay and transition the ACH Transfer to a status of `submitted`.',
      operationId: 'submit_a_sandbox_ach_transfer',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(AchTransferSchema)) },
          },
          description: 'ACH Transfer',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error',
        },
      },
      summary: 'Submit a Sandbox ACH Transfer',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ach_transfer_id: Schema.String.annotate({
            description: 'The identifier of the ACH Transfer you wish to submit.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/simulations/card_authorizations',
    describeRoute({
      description:
        'Simulates a purchase authorization on a [Card](#cards). Depending on the balance available to the card and the `amount` submitted, the authorization activity will result in a [Pending Transaction](#pending-transactions) of type `card_authorization` or a [Declined Transaction](#declined-transactions) of type `card_decline`. You can pass either a Card id or a [Digital Wallet Token](#digital-wallet-tokens) id to simulate the two different ways purchases can be made.',
      operationId: 'simulate_an_authorization_on_a_card',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(InboundCardAuthorizationSimulationResultSchema),
              ),
            },
          },
          description: 'Inbound Card Authorization Simulation Result',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error',
        },
      },
      summary: 'Simulate an authorization on a Card',
    }),
    validator('json', Schema.toStandardSchemaV1(SimulateAnAuthorizationOnACardParametersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/simulations/card_disputes/:card_dispute_id/action',
    describeRoute({
      description:
        'After a [Card Dispute](#card-disputes) is created in production, the dispute will be reviewed. Since no review happens in sandbox, this endpoint simulates moving a Card Dispute into a rejected or accepted state. A Card Dispute can only be actioned one time and must have a status of `pending_reviewing`.',
      operationId: 'simulates_advancing_the_state_of_a_card_dispute',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(CardDisputeSchema)) },
          },
          description: 'Card Dispute',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error',
        },
      },
      summary: 'Simulates advancing the state of a card dispute',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          card_dispute_id: Schema.String.annotate({
            description: 'The dispute you would like to action.',
          }),
        }),
      ),
    ),
    validator(
      'json',
      Schema.toStandardSchemaV1(SimulatesAdvancingTheStateOfACardDisputeParametersSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/simulations/card_refunds',
    describeRoute({
      description:
        'Simulates refunding a card transaction. The full value of the original sandbox transaction is refunded.',
      operationId: 'simulate_a_refund_on_a_card',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(TransactionSchema)) },
          },
          description: 'Transaction',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error',
        },
      },
      summary: 'Simulate a refund on a card',
    }),
    validator('json', Schema.toStandardSchemaV1(SimulateARefundOnACardParametersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/simulations/card_settlements',
    describeRoute({
      description:
        'Simulates the settlement of an authorization by a card acquirer. After a card authorization is created, the merchant will eventually send a settlement. This simulates that event, which may occur many days after the purchase in production. The amount settled can be different from the amount originally authorized, for example, when adding a tip to a restaurant bill.',
      operationId: 'simulate_settling_a_card_authorization',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(TransactionSchema)) },
          },
          description: 'Transaction',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error',
        },
      },
      summary: 'Simulate settling a card authorization',
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(SimulateSettlingACardAuthorizationParametersSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/simulations/check_deposits/:check_deposit_id/reject',
    describeRoute({
      description:
        'Simulates the rejection of a [Check Deposit](#check-deposits) by Increase due to factors like poor image quality. This Check Deposit must first have a `status` of `pending`.',
      operationId: 'reject_a_sandbox_check_deposit',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(CheckDepositSchema)) },
          },
          description: 'Check Deposit',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error',
        },
      },
      summary: 'Reject a Sandbox Check Deposit',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          check_deposit_id: Schema.String.annotate({
            description: 'The identifier of the Check Deposit you wish to reject.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/simulations/check_deposits/:check_deposit_id/return',
    describeRoute({
      description:
        'Simulates the return of a [Check Deposit](#check-deposits). This Check Deposit must first have a `status` of `submitted`.',
      operationId: 'return_a_sandbox_check_deposit',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(CheckDepositSchema)) },
          },
          description: 'Check Deposit',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error',
        },
      },
      summary: 'Return a Sandbox Check Deposit',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          check_deposit_id: Schema.String.annotate({
            description: 'The identifier of the Check Deposit you wish to return.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/simulations/check_deposits/:check_deposit_id/submit',
    describeRoute({
      description:
        'Simulates the submission of a [Check Deposit](#check-deposits) to the Federal Reserve. This Check Deposit must first have a `status` of `pending`.',
      operationId: 'submit_a_sandbox_check_deposit',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(CheckDepositSchema)) },
          },
          description: 'Check Deposit',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error',
        },
      },
      summary: 'Submit a Sandbox Check Deposit',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          check_deposit_id: Schema.String.annotate({
            description: 'The identifier of the Check Deposit you wish to submit.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/simulations/check_transfers/:check_transfer_id/deposit',
    describeRoute({
      description:
        'Simulates a [Check Transfer](#check-transfers) being deposited at a bank. This transfer must first have a `status` of `mailed`.',
      operationId: 'deposit_a_sandbox_check_transfer',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CheckTransferSchema)),
            },
          },
          description: 'Check Transfer',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error',
        },
      },
      summary: 'Deposit a Sandbox Check Transfer',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          check_transfer_id: Schema.String.annotate({
            description: 'The identifier of the Check Transfer you wish to mark deposited.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/simulations/check_transfers/:check_transfer_id/mail',
    describeRoute({
      description:
        'Simulates the mailing of a [Check Transfer](#check-transfers), which happens once per weekday in production but can be sped up in sandbox. This transfer must first have a `status` of `pending_approval` or `pending_submission`.',
      operationId: 'mail_a_sandbox_check_transfer',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(CheckTransferSchema)),
            },
          },
          description: 'Check Transfer',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error',
        },
      },
      summary: 'Mail a Sandbox Check Transfer',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          check_transfer_id: Schema.String.annotate({
            description: 'The identifier of the Check Transfer you wish to mail.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/simulations/digital_wallet_token_requests',
    describeRoute({
      description:
        'Simulates a user attempting add a [Card](#cards) to a digital wallet such as Apple Pay.',
      operationId: 'simulate_digital_wallet_provisioning_for_a_card',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(InboundDigitalWalletTokenRequestSimulationResultSchema),
              ),
            },
          },
          description: 'Inbound Digital Wallet Token Request Simulation Result',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error',
        },
      },
      summary: 'Simulate digital wallet provisioning for a card',
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(SimulateDigitalWalletProvisioningForACardParametersSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/simulations/documents',
    describeRoute({
      description: 'Simulates an tax document being created for an account.',
      operationId: 'simulate_a_tax_document_being_created',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(DocumentSchema)) },
          },
          description: 'Document',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error',
        },
      },
      summary: 'Simulate a tax document being created',
    }),
    validator('json', Schema.toStandardSchemaV1(SimulateATaxDocumentBeingCreatedParametersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/simulations/inbound_ach_transfers',
    describeRoute({
      description:
        'Simulates an inbound ACH transfer to your account. This imitates initiating a transaction to an Increase account from a different financial institution. The transfer may be either a credit or a debit depending on if the `amount` is positive or negative. The result of calling this API will be either a [Transaction](#transactions) or a [Declined Transaction](#declined-transactions) depending on whether or not the transfer is allowed.',
      operationId: 'simulate_an_ach_transfer_to_your_account',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InboundAchTransferSimulationResultSchema)),
            },
          },
          description: 'Inbound ACH Transfer Simulation Result',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error',
        },
      },
      summary: 'Simulate an ACH Transfer to your account',
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(SimulateAnAchTransferToYourAccountParametersSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/simulations/inbound_real_time_payments_transfers',
    describeRoute({
      description:
        'Simulates an inbound Real Time Payments transfer to your account. Real Time Payments are a beta feature.',
      operationId: 'simulate_a_real_time_payments_transfer_to_your_account',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(InboundRealTimePaymentsTransferSimulationResultSchema),
              ),
            },
          },
          description: 'Inbound Real Time Payments Transfer Simulation Result',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error',
        },
      },
      summary: 'Simulate a Real Time Payments Transfer to your account',
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(SimulateARealTimePaymentsTransferToYourAccountParametersSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/simulations/inbound_wire_drawdown_requests',
    describeRoute({
      description:
        'Simulates the receival of an [Inbound Wire Drawdown Request](#inbound-wire-drawdown-requests).',
      operationId: 'simulate_an_inbound_wire_drawdown_request_being_created',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(Schema.toStandardSchemaV1(InboundWireDrawdownRequestSchema)),
            },
          },
          description: 'Inbound Wire Drawdown Request',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error',
        },
      },
      summary: 'Simulate an Inbound Wire Drawdown request being created',
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(SimulateAnInboundWireDrawdownRequestBeingCreatedParametersSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/simulations/inbound_wire_transfers',
    describeRoute({
      description: 'Simulates an inbound Wire Transfer to your account.',
      operationId: 'simulate_a_wire_transfer_to_your_account',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                Schema.toStandardSchemaV1(InboundWireTransferSimulationResultSchema),
              ),
            },
          },
          description: 'Inbound Wire Transfer Simulation Result',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error',
        },
      },
      summary: 'Simulate a Wire Transfer to your account',
    }),
    validator(
      'json',
      Schema.toStandardSchemaV1(SimulateAWireTransferToYourAccountParametersSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/simulations/wire_transfers/:wire_transfer_id/reverse',
    describeRoute({
      description:
        "Simulates the reversal of a [Wire Transfer](#wire-transfers) by the Federal Reserve due to error conditions. This will also create a [Transaction](#transaction) to account for the returned funds. This Wire Transfer must first have a `status` of `complete`.'",
      operationId: 'reverse_a_sandbox_wire_transfer',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(WireTransferSchema)) },
          },
          description: 'Wire Transfer',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error',
        },
      },
      summary: 'Reverse a Sandbox Wire Transfer',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          wire_transfer_id: Schema.String.annotate({
            description: 'The identifier of the Wire Transfer you wish to reverse.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/simulations/wire_transfers/:wire_transfer_id/submit',
    describeRoute({
      description:
        'Simulates the submission of a [Wire Transfer](#wire-transfers) to the Federal Reserve. This transfer must first have a `status` of `pending_approval` or `pending_creating`.',
      operationId: 'submit_a_sandbox_wire_transfer',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(WireTransferSchema)) },
          },
          description: 'Wire Transfer',
        },
        default: {
          content: {
            'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) },
          },
          description: 'Error',
        },
      },
      summary: 'Submit a Sandbox Wire Transfer',
    }),
    validator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          wire_transfer_id: Schema.String.annotate({
            description: 'The identifier of the Wire Transfer you wish to submit.',
          }),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
