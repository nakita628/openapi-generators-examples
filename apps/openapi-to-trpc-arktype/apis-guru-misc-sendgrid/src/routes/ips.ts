import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { IpPoolResponseSchema, IpWarmupResponseSchema } from '../components'

const t = initTRPC.create()

export const ipsRouter = t.router({
  getIps: t.procedure
    .input(
      type({
        'ip?': 'string',
        'exclude_whitelabels?': 'boolean',
        'limit?': 'number.integer',
        'offset?': 'number.integer',
        'subuser?': 'string',
        'sort_by_direction?': "'desc' | 'asc'",
      }),
    )
    .output(
      type(
        type({
          assigned_at: type('number.integer | null').describe(
            'The date that the IP address was assigned to the user.',
          ),
          ip: type('string').describe('An IP address.'),
          pools: type('string[]').describe('The IP pools that this IP has been added to.'),
          'rdns?': type('string').describe('The reverse DNS record for this IP address.'),
          start_date: type('number | null').describe(
            'The date that the IP address was entered into warmup.',
          ),
          subusers: type('string[]').describe(
            'The subusers that are able to send email from this IP.',
          ),
          warmup: type('boolean').describe('Indicates if this IP address is currently warming up.'),
          whitelabeled: type('boolean').describe(
            'Indicates if this IP address is associated with a reverse DNS record.',
          ),
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIps: t.procedure
    .input(
      type({
        count: type('number.integer').describe('The amount of IPs to add to the account.'),
        'subusers?': type('string[]').describe('Array of usernames to be assigned a send IP.'),
        'warmup?': type('boolean').describe('Whether or not to warmup the IPs being added.'),
      }),
    )
    .output(
      type({
        ips: type(
          type({
            ip: type('string').describe('IP added to account.'),
            subusers: type('string[]').describe('Array of usernames assigned a send IP.'),
          }),
        )
          .array()
          .describe('List of IP objects.'),
        remaining_ips: type('number.integer').describe(
          'The number of IPs that can still be added to the user.',
        ),
        warmup: type('boolean').describe('Whether or not the IPs are being warmed up.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpsAssigned: t.procedure
    .output(
      type(
        type({
          ip: type('string').describe('The IP address.'),
          pools: type('string[]').describe('The IP pools that this IP address has been added to.'),
          start_date: type('number.integer').describe(
            'The start date that this IP address was entered into warmup.',
          ),
          warmup: type('boolean').describe('Indicates if this IP address is currently warming up.'),
        }),
      ).array(),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpsPools: t.procedure.output(type(IpPoolResponseSchema).array()).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postIpsPools: t.procedure
    .input(
      type({
        name: type('string')
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The name of your new IP pool.'),
      }),
    )
    .output(IpPoolResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpsPoolsPoolName: t.procedure
    .input(type({ pool_name: 'string' }))
    .output(
      type({
        'ips?': type('string[]').describe('The IP addresses that belong to this pool.'),
        'pool_name?': type('string')
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The name of the IP pool.'),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putIpsPoolsPoolName: t.procedure
    .input(
      type({
        pool_name: 'string',
        'name?': type('string')
          .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
          .describe('The new name for your IP pool.'),
      }),
    )
    .output(IpPoolResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIpsPoolsPoolName: t.procedure
    .input(type({ pool_name: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postIpsPoolsPoolNameIps: t.procedure
    .input(
      type({
        pool_name: 'string',
        'ip?': type('string').describe('The IP address that you want to add to the named pool.'),
      }),
    )
    .output(
      type({
        ip: type('string').describe('The IP address.'),
        pools: type('string[]').describe('The IP pools that this IP address has been added to.'),
        start_date: type('number.integer').describe(
          'A Unix timestamp indicating when the warmup process began for the added IP address.',
        ),
        warmup: type('boolean').describe('Indicates if the IP address is in warmup.'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIpsPoolsPoolNameIpsIp: t.procedure
    .input(type({ pool_name: 'string', ip: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpsRemaining: t.procedure
    .output(
      type({
        results: type(
          type({
            period: type('string').describe('The length of time until user can add more IPs.'),
            price_per_ip: type('number').describe('The current cost to add an IP.'),
            remaining: type('number.integer').describe(
              'The number of IPs that can still be added to the user.',
            ),
          }),
        ).array(),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpsWarmup: t.procedure.output(IpWarmupResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postIpsWarmup: t.procedure
    .input(
      type({ 'ip?': type('string').describe('The IP address that you want to begin warming up.') }),
    )
    .output(IpWarmupResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpsWarmupIpAddress: t.procedure
    .input(type({ ip_address: 'string' }))
    .output(IpWarmupResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteIpsWarmupIpAddress: t.procedure
    .input(type({ ip_address: 'string' }))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getIpsIpAddress: t.procedure
    .input(type({ ip_address: 'string' }))
    .output(
      type({
        ip: type('string').describe('The IP address.'),
        pools: type('string[]').describe('The list of IP pools that this IP address belongs to.'),
        rdns: type('string').describe('The reverse DNS record for this IP address.'),
        start_date: type('number.integer | null').describe(
          'The date that the IP address was entered into warmup.',
        ),
        subusers: type('string[]').describe(
          'The subusers that can send email using this IP address.',
        ),
        warmup: type('boolean').describe('Indicates if this IP address is currently warming up.'),
        whitelabeled: type('boolean').describe(
          'Indicates if this IP address is associated with a reverse DNS record.',
        ),
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
