import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreatePhoneNumberOrderResponseSchema,
  E164PhoneNumberSchema,
  GetPhoneNumberOrderResponseSchema,
  ListPhoneNumberOrdersResponseSchema,
} from '../components'

const t = initTRPC.create()

export const phoneNumberOrdersRouter = t.router({
  getPhoneNumberOrders: t.procedure
    .input(
      type({
        'next-token?': 'string',
        'max-results?': 'number.integer >= 1 & number.integer <= 99',
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(ListPhoneNumberOrdersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postPhoneNumberOrders: t.procedure
    .input(
      type({
        ProductType: type(
          "'BusinessCalling' | 'VoiceConnector' | 'SipMediaApplicationDialIn'",
        ).describe('The phone number product type.'),
        E164PhoneNumbers: type(E164PhoneNumberSchema)
          .array()
          .describe('List of phone numbers, in E.164 format.'),
      }),
    )
    .output(CreatePhoneNumberOrderResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getPhoneNumberOrdersPhoneNumberOrderId: t.procedure
    .input(
      type({
        phoneNumberOrderId: type('string').and(
          /[a-fA-F0-9]{8}(?:-[a-fA-F0-9]{4}){3}-[a-fA-F0-9]{12}/,
        ),
      }),
    )
    .output(GetPhoneNumberOrderResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
