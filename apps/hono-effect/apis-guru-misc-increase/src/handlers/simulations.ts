import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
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
    sValidator(
      'json',
      Schema.toStandardSchemaV1(SimulateAnAccountStatementBeingCreatedParametersSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/simulations/account_transfers/:account_transfer_id/complete',
    sValidator(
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
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          ach_transfer_id: Schema.String.annotate({
            description: 'The identifier of the ACH Transfer you wish to return.',
          }),
        }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(ReturnASandboxAchTransferParametersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/simulations/ach_transfers/:ach_transfer_id/submit',
    sValidator(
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
    sValidator('json', Schema.toStandardSchemaV1(SimulateAnAuthorizationOnACardParametersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/simulations/card_disputes/:card_dispute_id/action',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({
          card_dispute_id: Schema.String.annotate({
            description: 'The dispute you would like to action.',
          }),
        }),
      ),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(SimulatesAdvancingTheStateOfACardDisputeParametersSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/simulations/card_refunds',
    sValidator('json', Schema.toStandardSchemaV1(SimulateARefundOnACardParametersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/simulations/card_settlements',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(SimulateSettlingACardAuthorizationParametersSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/simulations/check_deposits/:check_deposit_id/reject',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
      'json',
      Schema.toStandardSchemaV1(SimulateDigitalWalletProvisioningForACardParametersSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/simulations/documents',
    sValidator('json', Schema.toStandardSchemaV1(SimulateATaxDocumentBeingCreatedParametersSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/simulations/inbound_ach_transfers',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(SimulateAnAchTransferToYourAccountParametersSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/simulations/inbound_real_time_payments_transfers',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(SimulateARealTimePaymentsTransferToYourAccountParametersSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/simulations/inbound_wire_drawdown_requests',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(SimulateAnInboundWireDrawdownRequestBeingCreatedParametersSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/simulations/inbound_wire_transfers',
    sValidator(
      'json',
      Schema.toStandardSchemaV1(SimulateAWireTransferToYourAccountParametersSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/simulations/wire_transfers/:wire_transfer_id/reverse',
    sValidator(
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
    sValidator(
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
