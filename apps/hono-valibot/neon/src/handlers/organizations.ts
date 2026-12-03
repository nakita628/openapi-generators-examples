import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import {
  OrgApiKeyCreateRequestSchema,
  VPCEndpointAssignmentSchema,
  OrganizationInvitesCreateRequestSchema,
  OrganizationMemberUpdateRequestSchema,
} from '../components'

export const organizationsHandler = new Hono()
  .get(
    '/organizations/:org_id',
    sValidator('param', v.object({ org_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:org_id/api_keys',
    sValidator('param', v.object({ org_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:org_id/api_keys',
    sValidator('param', v.object({ org_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)) })),
    sValidator('json', OrgApiKeyCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:org_id/api_keys/:key_id',
    sValidator(
      'param',
      v.object({
        org_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        key_id: v.pipe(
          v.string(),
          v.regex(/^-?\d+$/),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:org_id/members',
    sValidator('param', v.object({ org_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:org_id/members/:member_id',
    sValidator(
      'param',
      v.object({
        org_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        member_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:org_id/members/:member_id',
    sValidator(
      'param',
      v.object({
        org_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        member_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organizations/:org_id/members/:member_id',
    sValidator(
      'param',
      v.object({
        org_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        member_id: v.pipe(
          v.string(),
          v.regex(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
          ),
        ),
      }),
    ),
    sValidator('json', OrganizationMemberUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:org_id/invitations',
    sValidator('param', v.object({ org_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:org_id/invitations',
    sValidator('param', v.object({ org_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)) })),
    sValidator('json', OrganizationInvitesCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:org_id/vpc/region/:region_id/vpc_endpoints',
    sValidator(
      'param',
      v.object({ org_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)), region_id: v.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:org_id/vpc/region/:region_id/vpc_endpoints/:vpc_endpoint_id',
    sValidator(
      'param',
      v.object({
        org_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        region_id: v.string(),
        vpc_endpoint_id: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:org_id/vpc/region/:region_id/vpc_endpoints/:vpc_endpoint_id',
    sValidator(
      'param',
      v.object({
        org_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        region_id: v.string(),
        vpc_endpoint_id: v.string(),
      }),
    ),
    sValidator('json', VPCEndpointAssignmentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:org_id/vpc/region/:region_id/vpc_endpoints/:vpc_endpoint_id',
    sValidator(
      'param',
      v.object({
        org_id: v.pipe(v.string(), v.regex(/^[a-z0-9-]{1,60}$/)),
        region_id: v.string(),
        vpc_endpoint_id: v.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
