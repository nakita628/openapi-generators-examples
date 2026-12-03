import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BlocksResponseSchema,
  BounceResponseSchema,
  InvalidEmailSchema,
  SpamReportsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const suppressionRouter = t.router({
  getSuppressionBlocks: t.procedure
    .input(
      type({
        'start_time?': 'number.integer',
        'end_time?': 'number.integer',
        'limit?': 'number.integer',
        'offset?': 'number.integer',
      }),
    )
    .output(BlocksResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSuppressionBlocks: t.procedure
    .input(
      type({
        'delete_all?': type('boolean').describe(
          'Indicates if you want to delete all blocked email addresses.',
        ),
        'emails?': type('string[]').describe(
          'The specific blocked email addresses that you want to delete.',
        ),
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSuppressionBlocksEmail: t.procedure
    .input(type({ email: 'string.email' }))
    .output(BlocksResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSuppressionBlocksEmail: t.procedure
    .input(type({ email: 'string.email' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSuppressionBounces: t.procedure
    .input(type({ 'start_time?': 'number.integer', 'end_time?': 'number.integer' }))
    .output(type(BounceResponseSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSuppressionBounces: t.procedure
    .input(
      type({
        'delete_all?': type('boolean').describe(
          'This parameter allows you to delete **every** email in your bounce list. This should not be used with the emails parameter.',
        ),
        'emails?': type('string[]').describe(
          'Delete multiple emails from your bounce list at the same time. This should not be used with the delete_all parameter.',
        ),
      }),
    )
    .output(type('unknown | null'))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSuppressionBouncesEmail: t.procedure
    .input(type({ email: 'string' }))
    .output(type(BounceResponseSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSuppressionBouncesEmail: t.procedure
    .input(type({ email: 'string', email_address: 'string.email', body: 'unknown | null' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSuppressionInvalidEmails: t.procedure
    .input(
      type({
        'start_time?': 'number.integer',
        'end_time?': 'number.integer',
        'limit?': 'number.integer',
        'offset?': 'number.integer',
      }),
    )
    .output(type(InvalidEmailSchema).array().describe('The list of invalid email addresses.'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSuppressionInvalidEmails: t.procedure
    .input(
      type({
        'delete_all?': type('boolean').describe(
          'Indicates if you want to remove all email address from the invalid emails list.',
        ),
        'emails?': type('string.email[]').describe(
          'The list of specific email addresses that you want to remove.',
        ),
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSuppressionInvalidEmailsEmail: t.procedure
    .input(type({ email: 'string' }))
    .output(
      type(type(InvalidEmailSchema).array())
        .and(type('0 <= unknown[] <= 1'))
        .describe('A specific invalid email.'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSuppressionInvalidEmailsEmail: t.procedure
    .input(type({ email: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSuppressionSpamReports: t.procedure
    .input(
      type({
        'start_time?': 'number.integer',
        'end_time?': 'number.integer',
        'limit?': 'number.integer',
        'offset?': 'number.integer',
      }),
    )
    .output(SpamReportsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSuppressionSpamReports: t.procedure
    .input(
      type({
        'delete_all?': type('boolean').describe(
          'Indicates if you want to delete all email addresses on the spam report list.',
        ),
        'emails?': type('string[]').describe(
          'A list of specific email addresses that you want to remove from the spam report list.',
        ),
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSuppressionSpamReportsEmail: t.procedure
    .input(type({ email: 'string.email' }))
    .output(SpamReportsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteSuppressionSpamReportsEmail: t.procedure
    .input(type({ email: 'string.email' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getSuppressionUnsubscribes: t.procedure
    .input(
      type({
        'start_time?': 'number.integer',
        'end_time?': 'number.integer',
        'limit?': 'number.integer',
        'offset?': 'number.integer',
      }),
    )
    .output(
      type(
        type({
          created: type('number.integer').describe(
            'A Unix timestamp indicating when the recipient was added to the global suppression list.',
          ),
          email: type('string.email').describe(
            'The email address of the recipient who is globally suppressed.',
          ),
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
