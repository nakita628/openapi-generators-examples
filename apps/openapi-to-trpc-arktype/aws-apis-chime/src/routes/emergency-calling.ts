import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { ValidateE911AddressResponseSchema } from '../components'

const t = initTRPC.create()

export const emergencyCallingRouter = t.router({
  postEmergencyCallingAddress: t.procedure
    .input(
      type({
        AwsAccountId: type('string')
          .and(/.*\S.*/)
          .describe('The AWS account ID.'),
        StreetNumber: type('string')
          .and(/.*\S.*/)
          .describe('The address street number, such as <code>200</code> or <code>2121</code>.'),
        StreetInfo: type('string')
          .and(/.*\S.*/)
          .describe('The address street information, such as <code>8th Avenue</code>.'),
        City: type('string')
          .and(/.*\S.*/)
          .describe('The address city, such as <code>Portland</code>.'),
        State: type('string')
          .and(/.*\S.*/)
          .describe('The address state, such as <code>ME</code>.'),
        Country: type('string')
          .and(/.*\S.*/)
          .describe('The address country, such as <code>US</code>. '),
        PostalCode: type('string')
          .and(/.*\S.*/)
          .describe('The address postal code, such as <code>04352</code>.'),
      }),
    )
    .output(ValidateE911AddressResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
