import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
    sValidator('json', SimulateAnAccountStatementBeingCreatedParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/simulations/account_transfers/:account_transfer_id/complete',
    sValidator(
      'param',
      v.object({
        account_transfer_id: v.pipe(
          v.string(),
          v.description('The identifier of the Account Transfer you wish to complete.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/simulations/ach_transfers/:ach_transfer_id/return',
    sValidator(
      'param',
      v.object({
        ach_transfer_id: v.pipe(
          v.string(),
          v.description('The identifier of the ACH Transfer you wish to return.'),
        ),
      }),
    ),
    sValidator('json', ReturnASandboxAchTransferParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/simulations/ach_transfers/:ach_transfer_id/submit',
    sValidator(
      'param',
      v.object({
        ach_transfer_id: v.pipe(
          v.string(),
          v.description('The identifier of the ACH Transfer you wish to submit.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/simulations/card_authorizations',
    sValidator('json', SimulateAnAuthorizationOnACardParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/simulations/card_disputes/:card_dispute_id/action',
    sValidator(
      'param',
      v.object({
        card_dispute_id: v.pipe(v.string(), v.description('The dispute you would like to action.')),
      }),
    ),
    sValidator('json', SimulatesAdvancingTheStateOfACardDisputeParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/simulations/card_refunds',
    sValidator('json', SimulateARefundOnACardParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/simulations/card_settlements',
    sValidator('json', SimulateSettlingACardAuthorizationParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/simulations/check_deposits/:check_deposit_id/reject',
    sValidator(
      'param',
      v.object({
        check_deposit_id: v.pipe(
          v.string(),
          v.description('The identifier of the Check Deposit you wish to reject.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/simulations/check_deposits/:check_deposit_id/return',
    sValidator(
      'param',
      v.object({
        check_deposit_id: v.pipe(
          v.string(),
          v.description('The identifier of the Check Deposit you wish to return.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/simulations/check_deposits/:check_deposit_id/submit',
    sValidator(
      'param',
      v.object({
        check_deposit_id: v.pipe(
          v.string(),
          v.description('The identifier of the Check Deposit you wish to submit.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/simulations/check_transfers/:check_transfer_id/deposit',
    sValidator(
      'param',
      v.object({
        check_transfer_id: v.pipe(
          v.string(),
          v.description('The identifier of the Check Transfer you wish to mark deposited.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/simulations/check_transfers/:check_transfer_id/mail',
    sValidator(
      'param',
      v.object({
        check_transfer_id: v.pipe(
          v.string(),
          v.description('The identifier of the Check Transfer you wish to mail.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/simulations/digital_wallet_token_requests',
    sValidator('json', SimulateDigitalWalletProvisioningForACardParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/simulations/documents',
    sValidator('json', SimulateATaxDocumentBeingCreatedParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/simulations/inbound_ach_transfers',
    sValidator('json', SimulateAnAchTransferToYourAccountParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/simulations/inbound_real_time_payments_transfers',
    sValidator('json', SimulateARealTimePaymentsTransferToYourAccountParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/simulations/inbound_wire_drawdown_requests',
    sValidator('json', SimulateAnInboundWireDrawdownRequestBeingCreatedParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/simulations/inbound_wire_transfers',
    sValidator('json', SimulateAWireTransferToYourAccountParametersSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/simulations/wire_transfers/:wire_transfer_id/reverse',
    sValidator(
      'param',
      v.object({
        wire_transfer_id: v.pipe(
          v.string(),
          v.description('The identifier of the Wire Transfer you wish to reverse.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/simulations/wire_transfers/:wire_transfer_id/submit',
    sValidator(
      'param',
      v.object({
        wire_transfer_id: v.pipe(
          v.string(),
          v.description('The identifier of the Wire Transfer you wish to submit.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
