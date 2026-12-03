import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ListPhoneNumbersResponseSchema,
  PhoneNumberCountryCodeSchema,
  PhoneNumberTypeSchema,
} from '../components'

const t = initTRPC.create()

export const phoneNumbersSummaryRouter = t.router({
  getPhoneNumbersSummaryInstanceId: t.procedure
    .input(
      type({
        InstanceId: type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
        'phoneNumberTypes?': type(type(PhoneNumberTypeSchema).array()).and(type('unknown[] <= 2')),
        'phoneNumberCountryCodes?': type(type(PhoneNumberCountryCodeSchema).array()).and(
          type('unknown[] <= 10'),
        ),
        'nextToken?': 'string',
        'maxResults?': 'number.integer >= 1 & number.integer <= 1000',
        'MaxResults?': 'string',
        'NextToken?': 'string',
      }),
    )
    .output(ListPhoneNumbersResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
