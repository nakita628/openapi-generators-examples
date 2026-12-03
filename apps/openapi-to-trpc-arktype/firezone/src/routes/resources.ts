import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DeviceMembershipCriteriaSchema,
  PoolMemberListResponseSchema,
  PoolMemberResponseSchema,
  ResourceCreateRequestSchema,
  ResourceFilterSchema,
  ResourceListResponseSchema,
  ResourceResponseSchema,
} from '../components'

const t = initTRPC.create()

export const resourcesRouter = t.router({
  getResources: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'page_cursor?': 'string',
        'name?': 'string',
        'type?': 'string',
        'site_id?': 'string',
        'address?': 'string',
        'ip_stack?': 'string',
      }),
    )
    .output(ResourceListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postResources: t.procedure
    .input(ResourceCreateRequestSchema)
    .output(ResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getResourcesId: t.procedure
    .input(type({ id: 'string' }))
    .output(ResourceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putResourcesId: t.procedure
    .input(
      type({
        id: 'string',
        resource: type({
          'address?': type('string | null').describe(
            'Resource address. Required for `cidr`, `ip` and `dns`. `device_pool` and `internet` Resources ignore it.',
          ),
          'address_description?': type('string | null').describe('Resource address description'),
          'device_membership_criteria?': DeviceMembershipCriteriaSchema,
          'filters?': type(ResourceFilterSchema)
            .array()
            .describe('Traffic filters restricting the protocols and ports the Resource exposes'),
          'ip_stack?': type("'ipv4_only' | 'ipv6_only' | 'dual' | null").describe(
            'IP stack type. Only supported for DNS resources.',
          ),
          'name?': type('string').describe('Resource name'),
          'site_id?': type('string.uuid | null').describe(
            'Site to connect the Resource to. Required for all types except `device_pool`, which takes none. The Internet Site is reserved for the Internet Resource and cannot be used.',
          ),
          'type?': type("'cidr' | 'ip' | 'dns' | 'internet' | 'device_pool'").describe(
            'Resource type. `internet` is accepted only in the Internet Site. `device_pool` takes no `site_id` and no `address`.',
          ),
        }),
      }),
    )
    .output(ResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteResourcesId: t.procedure
    .input(type({ id: 'string' }))
    .output(ResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchResourcesId: t.procedure
    .input(
      type({
        id: 'string',
        resource: type({
          'address?': type('string | null').describe(
            'Resource address. Required for `cidr`, `ip` and `dns`. `device_pool` and `internet` Resources ignore it.',
          ),
          'address_description?': type('string | null').describe('Resource address description'),
          'device_membership_criteria?': DeviceMembershipCriteriaSchema,
          'filters?': type(ResourceFilterSchema)
            .array()
            .describe('Traffic filters restricting the protocols and ports the Resource exposes'),
          'ip_stack?': type("'ipv4_only' | 'ipv6_only' | 'dual' | null").describe(
            'IP stack type. Only supported for DNS resources.',
          ),
          'name?': type('string').describe('Resource name'),
          'site_id?': type('string.uuid | null').describe(
            'Site to connect the Resource to. Required for all types except `device_pool`, which takes none. The Internet Site is reserved for the Internet Resource and cannot be used.',
          ),
          'type?': type("'cidr' | 'ip' | 'dns' | 'internet' | 'device_pool'").describe(
            'Resource type. `internet` is accepted only in the Internet Site. `device_pool` takes no `site_id` and no `address`.',
          ),
        }),
      }),
    )
    .output(ResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getResourcesResourceIdPoolMembers: t.procedure
    .input(
      type({
        resource_id: 'string',
        'limit?': 'number.integer >= 1 & number.integer <= 100',
        'page_cursor?': 'string',
      }),
    )
    .output(PoolMemberListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putResourcesResourceIdPoolMembers: t.procedure
    .input(
      type({
        resource_id: 'string',
        pool_members: type(type({ device_id: type('string.uuid').describe('Client ID') })).array(),
      }),
    )
    .output(PoolMemberResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  patchResourcesResourceIdPoolMembers: t.procedure
    .input(
      type({
        resource_id: 'string',
        pool_members: type({
          'add?': type(type('string.uuid').describe('Client ID'))
            .array()
            .describe('Client IDs to add to the pool'),
          'remove?': type(type('string.uuid').describe('Client ID'))
            .array()
            .describe('Client IDs to remove from the pool'),
        }),
      }),
    )
    .output(PoolMemberResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
