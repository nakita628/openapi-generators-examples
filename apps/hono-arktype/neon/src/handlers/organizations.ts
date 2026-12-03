import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  OrgApiKeyCreateRequestSchema,
  VPCEndpointAssignmentSchema,
  OrganizationInvitesCreateRequestSchema,
  OrganizationMemberUpdateRequestSchema,
} from '../components'

export const organizationsHandler = new Hono()
  .get(
    '/organizations/:org_id',
    sValidator('param', type({ org_id: type('string').and(/^[a-z0-9-]{1,60}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:org_id/api_keys',
    sValidator('param', type({ org_id: type('string').and(/^[a-z0-9-]{1,60}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:org_id/api_keys',
    sValidator('param', type({ org_id: type('string').and(/^[a-z0-9-]{1,60}$/) })),
    sValidator('json', OrgApiKeyCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:org_id/api_keys/:key_id',
    sValidator(
      'param',
      type({
        org_id: type('string').and(/^[a-z0-9-]{1,60}$/),
        key_id: type('string')
          .pipe((data, ctx) => (/^-?\d+$/.test(data) ? BigInt(data) : ctx.error('an integer')))
          .narrow(
            (data, ctx) =>
              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
              ctx.mustBe('an int64'),
          ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:org_id/members',
    sValidator('param', type({ org_id: type('string').and(/^[a-z0-9-]{1,60}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:org_id/members/:member_id',
    sValidator(
      'param',
      type({ org_id: type('string').and(/^[a-z0-9-]{1,60}$/), member_id: 'string.uuid' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:org_id/members/:member_id',
    sValidator(
      'param',
      type({ org_id: type('string').and(/^[a-z0-9-]{1,60}$/), member_id: 'string.uuid' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organizations/:org_id/members/:member_id',
    sValidator(
      'param',
      type({ org_id: type('string').and(/^[a-z0-9-]{1,60}$/), member_id: 'string.uuid' }),
    ),
    sValidator('json', OrganizationMemberUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:org_id/invitations',
    sValidator('param', type({ org_id: type('string').and(/^[a-z0-9-]{1,60}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:org_id/invitations',
    sValidator('param', type({ org_id: type('string').and(/^[a-z0-9-]{1,60}$/) })),
    sValidator('json', OrganizationInvitesCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:org_id/vpc/region/:region_id/vpc_endpoints',
    sValidator(
      'param',
      type({ org_id: type('string').and(/^[a-z0-9-]{1,60}$/), region_id: 'string' }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:org_id/vpc/region/:region_id/vpc_endpoints/:vpc_endpoint_id',
    sValidator(
      'param',
      type({
        org_id: type('string').and(/^[a-z0-9-]{1,60}$/),
        region_id: 'string',
        vpc_endpoint_id: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:org_id/vpc/region/:region_id/vpc_endpoints/:vpc_endpoint_id',
    sValidator(
      'param',
      type({
        org_id: type('string').and(/^[a-z0-9-]{1,60}$/),
        region_id: 'string',
        vpc_endpoint_id: 'string',
      }),
    ),
    sValidator('json', VPCEndpointAssignmentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:org_id/vpc/region/:region_id/vpc_endpoints/:vpc_endpoint_id',
    sValidator(
      'param',
      type({
        org_id: type('string').and(/^[a-z0-9-]{1,60}$/),
        region_id: 'string',
        vpc_endpoint_id: 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
