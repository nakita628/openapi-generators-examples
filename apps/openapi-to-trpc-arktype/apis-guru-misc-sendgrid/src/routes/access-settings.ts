import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { IpAccessResponseSchema } from '../components'

const t = initTRPC.create()

export const accessSettingsRouter = t.router({
  getAccessSettingsActivity: t.procedure
    .input(type({ 'limit?': 'number.integer' }))
    .output(
      type({
        result: type(
          type({
            allowed: type('boolean').describe(
              'Indicates if the IP address was granted access to the account.',
            ),
            auth_method: type('string').describe(
              'The authentication method used when attempting access.',
            ),
            first_at: type('number.integer').describe(
              'A Unix timestamp indicating when the first access attempt was made.',
            ),
            ip: type('string').describe('The IP addressed used during the access attempt.'),
            last_at: type('number.integer').describe(
              'A Unix timestamp indicating when the most recent access attempt was made',
            ),
            location: type('string').describe(
              'The geographic location from which the access attempt originated.',
            ),
          }),
        )
          .array()
          .describe('An array containing the IPs that recently attempted to access your account.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccessSettingsWhitelist: t.procedure.output(IpAccessResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postAccessSettingsWhitelist: t.procedure
    .input(
      type({
        ips: type(type({ ip: type('string').describe('An IP address that you want to allow.') }))
          .array()
          .describe('An array containing the IP(s) you want to allow.'),
      }),
    )
    .output(IpAccessResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccessSettingsWhitelist: t.procedure
    .input(
      type({
        'ids?': type('number.integer[]').describe(
          'An array of the IDs of the IP address that you want to remove from your allow list.',
        ),
      }),
    )
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAccessSettingsWhitelistRuleId: t.procedure
    .input(type({ rule_id: 'string' }))
    .output(IpAccessResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAccessSettingsWhitelistRuleId: t.procedure
    .input(type({ rule_id: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
