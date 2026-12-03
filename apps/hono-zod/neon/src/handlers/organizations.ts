import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  OrgApiKeyCreateRequestSchema,
  VPCEndpointAssignmentSchema,
  OrganizationInvitesCreateRequestSchema,
  OrganizationMemberUpdateRequestSchema,
} from '../components'

export const organizationsHandler = new Hono()
  .get(
    '/organizations/:org_id',
    sValidator('param', z.object({ org_id: z.string().regex(/^[a-z0-9-]{1,60}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:org_id/api_keys',
    sValidator('param', z.object({ org_id: z.string().regex(/^[a-z0-9-]{1,60}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:org_id/api_keys',
    sValidator('param', z.object({ org_id: z.string().regex(/^[a-z0-9-]{1,60}$/) })),
    sValidator('json', OrgApiKeyCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:org_id/api_keys/:key_id',
    sValidator(
      'param',
      z.object({
        org_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        key_id: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:org_id/members',
    sValidator('param', z.object({ org_id: z.string().regex(/^[a-z0-9-]{1,60}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:org_id/members/:member_id',
    sValidator(
      'param',
      z.object({ org_id: z.string().regex(/^[a-z0-9-]{1,60}$/), member_id: z.uuid() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:org_id/members/:member_id',
    sValidator(
      'param',
      z.object({ org_id: z.string().regex(/^[a-z0-9-]{1,60}$/), member_id: z.uuid() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organizations/:org_id/members/:member_id',
    sValidator(
      'param',
      z.object({ org_id: z.string().regex(/^[a-z0-9-]{1,60}$/), member_id: z.uuid() }),
    ),
    sValidator('json', OrganizationMemberUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:org_id/invitations',
    sValidator('param', z.object({ org_id: z.string().regex(/^[a-z0-9-]{1,60}$/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:org_id/invitations',
    sValidator('param', z.object({ org_id: z.string().regex(/^[a-z0-9-]{1,60}$/) })),
    sValidator('json', OrganizationInvitesCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:org_id/vpc/region/:region_id/vpc_endpoints',
    sValidator(
      'param',
      z.object({ org_id: z.string().regex(/^[a-z0-9-]{1,60}$/), region_id: z.string() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:org_id/vpc/region/:region_id/vpc_endpoints/:vpc_endpoint_id',
    sValidator(
      'param',
      z.object({
        org_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        region_id: z.string(),
        vpc_endpoint_id: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:org_id/vpc/region/:region_id/vpc_endpoints/:vpc_endpoint_id',
    sValidator(
      'param',
      z.object({
        org_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        region_id: z.string(),
        vpc_endpoint_id: z.string(),
      }),
    ),
    sValidator('json', VPCEndpointAssignmentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:org_id/vpc/region/:region_id/vpc_endpoints/:vpc_endpoint_id',
    sValidator(
      'param',
      z.object({
        org_id: z.string().regex(/^[a-z0-9-]{1,60}$/),
        region_id: z.string(),
        vpc_endpoint_id: z.string(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
