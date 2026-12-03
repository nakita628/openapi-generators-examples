import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
import {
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
} from '../components'

export const simulationsHandler = new Hono()
  .post(
    '/simulations/account_statements',
    tbValidator('json', SimulateAnAccountStatementBeingCreatedParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/simulations/account_transfers/:account_transfer_id/complete',
    tbValidator(
      'param',
      Type.Object({
        account_transfer_id: Type.String({
          description: 'The identifier of the Account Transfer you wish to complete.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/simulations/ach_transfers/:ach_transfer_id/return',
    tbValidator(
      'param',
      Type.Object({
        ach_transfer_id: Type.String({
          description: 'The identifier of the ACH Transfer you wish to return.',
        }),
      }),
    ),
    tbValidator('json', ReturnASandboxAchTransferParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/simulations/ach_transfers/:ach_transfer_id/submit',
    tbValidator(
      'param',
      Type.Object({
        ach_transfer_id: Type.String({
          description: 'The identifier of the ACH Transfer you wish to submit.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/simulations/card_authorizations',
    tbValidator('json', SimulateAnAuthorizationOnACardParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/simulations/card_disputes/:card_dispute_id/action',
    tbValidator(
      'param',
      Type.Object({
        card_dispute_id: Type.String({ description: 'The dispute you would like to action.' }),
      }),
    ),
    tbValidator('json', SimulatesAdvancingTheStateOfACardDisputeParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/simulations/card_refunds',
    tbValidator('json', SimulateARefundOnACardParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/simulations/card_settlements',
    tbValidator('json', SimulateSettlingACardAuthorizationParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/simulations/check_deposits/:check_deposit_id/reject',
    tbValidator(
      'param',
      Type.Object({
        check_deposit_id: Type.String({
          description: 'The identifier of the Check Deposit you wish to reject.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/simulations/check_deposits/:check_deposit_id/return',
    tbValidator(
      'param',
      Type.Object({
        check_deposit_id: Type.String({
          description: 'The identifier of the Check Deposit you wish to return.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/simulations/check_deposits/:check_deposit_id/submit',
    tbValidator(
      'param',
      Type.Object({
        check_deposit_id: Type.String({
          description: 'The identifier of the Check Deposit you wish to submit.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/simulations/check_transfers/:check_transfer_id/deposit',
    tbValidator(
      'param',
      Type.Object({
        check_transfer_id: Type.String({
          description: 'The identifier of the Check Transfer you wish to mark deposited.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/simulations/check_transfers/:check_transfer_id/mail',
    tbValidator(
      'param',
      Type.Object({
        check_transfer_id: Type.String({
          description: 'The identifier of the Check Transfer you wish to mail.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/simulations/digital_wallet_token_requests',
    tbValidator('json', SimulateDigitalWalletProvisioningForACardParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/simulations/documents',
    tbValidator('json', SimulateATaxDocumentBeingCreatedParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/simulations/inbound_ach_transfers',
    tbValidator('json', SimulateAnAchTransferToYourAccountParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/simulations/inbound_real_time_payments_transfers',
    tbValidator('json', SimulateARealTimePaymentsTransferToYourAccountParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/simulations/inbound_wire_drawdown_requests',
    tbValidator('json', SimulateAnInboundWireDrawdownRequestBeingCreatedParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/simulations/inbound_wire_transfers',
    tbValidator('json', SimulateAWireTransferToYourAccountParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/simulations/wire_transfers/:wire_transfer_id/reverse',
    tbValidator(
      'param',
      Type.Object({
        wire_transfer_id: Type.String({
          description: 'The identifier of the Wire Transfer you wish to reverse.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/simulations/wire_transfers/:wire_transfer_id/submit',
    tbValidator(
      'param',
      Type.Object({
        wire_transfer_id: Type.String({
          description: 'The identifier of the Wire Transfer you wish to submit.',
        }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
