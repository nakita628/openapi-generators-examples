import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CartSchema, ConfigurationSchema, NotificationSchema } from '../components'

const t = initTRPC.create()

export const paymentsRouter = t.router({
  postPaymentsRequests: t.procedure
    .input(
      type({
        cart: CartSchema,
        'configuration?': ConfigurationSchema,
        contactId: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Brevo ID of the contact requested to pay.\n'),
        'description?': type('string').describe('Description of payment request.\n'),
        'notification?': NotificationSchema,
        reference: type('string').describe(
          'Reference of the payment request, it will appear on the payment page.\n',
        ),
      }),
    )
    .output(
      type({
        id: type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('ID of the object created'),
        'url?': type('string').describe('URL of the payment request created'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPaymentsRequestsId: t.procedure
    .input(type({ id: 'string' }))
    .output(
      type({
        cart: CartSchema,
        'configuration?': ConfigurationSchema,
        'contactId?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('Brevo ID of the contact requested to pay.\n'),
        notification: NotificationSchema,
        'numberOfRemindersSent?': type('bigint | number.integer')
          .or(/^-?\d+$/)
          .pipe((data) => BigInt(data))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          )
          .describe('number of reminders sent.\n'),
        reference: type('string').describe(
          'Reference of the payment request, it will appear on the payment page.\n',
        ),
        status: type("'created' | 'sent' | 'reminderSent' | 'paid'").describe(
          'Status of the payment request.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deletePaymentsRequestsId: t.procedure.input(type({ id: 'string.uuid' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
