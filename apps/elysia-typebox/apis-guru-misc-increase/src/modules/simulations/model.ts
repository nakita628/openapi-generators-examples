import { t, type UnwrapSchema } from 'elysia'

export const SimulationsModel = {
  complete_a_sandbox_account_transferParams: t.Object({
    account_transfer_id: t.String({
      description: 'The identifier of the Account Transfer you wish to complete.',
    }),
  }),
  return_a_sandbox_ach_transferParams: t.Object({
    ach_transfer_id: t.String({
      description: 'The identifier of the ACH Transfer you wish to return.',
    }),
  }),
  submit_a_sandbox_ach_transferParams: t.Object({
    ach_transfer_id: t.String({
      description: 'The identifier of the ACH Transfer you wish to submit.',
    }),
  }),
  simulates_advancing_the_state_of_a_card_disputeParams: t.Object({
    card_dispute_id: t.String({ description: 'The dispute you would like to action.' }),
  }),
  reject_a_sandbox_check_depositParams: t.Object({
    check_deposit_id: t.String({
      description: 'The identifier of the Check Deposit you wish to reject.',
    }),
  }),
  return_a_sandbox_check_depositParams: t.Object({
    check_deposit_id: t.String({
      description: 'The identifier of the Check Deposit you wish to return.',
    }),
  }),
  submit_a_sandbox_check_depositParams: t.Object({
    check_deposit_id: t.String({
      description: 'The identifier of the Check Deposit you wish to submit.',
    }),
  }),
  deposit_a_sandbox_check_transferParams: t.Object({
    check_transfer_id: t.String({
      description: 'The identifier of the Check Transfer you wish to mark deposited.',
    }),
  }),
  mail_a_sandbox_check_transferParams: t.Object({
    check_transfer_id: t.String({
      description: 'The identifier of the Check Transfer you wish to mail.',
    }),
  }),
  reverse_a_sandbox_wire_transferParams: t.Object({
    wire_transfer_id: t.String({
      description: 'The identifier of the Wire Transfer you wish to reverse.',
    }),
  }),
  submit_a_sandbox_wire_transferParams: t.Object({
    wire_transfer_id: t.String({
      description: 'The identifier of the Wire Transfer you wish to submit.',
    }),
  }),
} as const

export type SimulationsModel = {
  [k in keyof typeof SimulationsModel]: UnwrapSchema<(typeof SimulationsModel)[k]>
}
