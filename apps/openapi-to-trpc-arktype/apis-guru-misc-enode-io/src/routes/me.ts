import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const meRouter = t.router({
  getMe: t.procedure
    .output(
      type({
        'id?': type('string').narrow(
          (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
        ),
        'linkedVendors?': type(
          type({
            'isValid?': type('boolean').describe(
              'Whether the provided credentials are currently valid. A `false` value here indicates that a credential has become invalidated, and [Link User](#operation/postUsersUseridLink) should be used to get new credentials from this user.',
            ),
            'vendor?': Paths1me1vendors1VendorDeleteParameters0Schema,
          }),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMeVendorsVendor: t.procedure
    .input(
      type({
        vendor: type(
          "'TESLA' | 'BMW' | 'AUDI' | 'VOLKSWAGEN' | 'HYUNDAI' | 'PEUGEOT' | 'NISSAN'",
        ).describe('Vendor ID'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
