import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import {
  OrgApiKeyCreateRequestSchema,
  VPCEndpointAssignmentSchema,
  OrganizationInvitesCreateRequestSchema,
  OrganizationMemberUpdateRequestSchema,
} from '../components'

export const organizationsHandler = new Hono()
  .get(
    '/organizations/:org_id',
    tbValidator('param', Type.Object({ org_id: Type.String({ pattern: '^[a-z0-9-]{1,60}$' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:org_id/api_keys',
    tbValidator('param', Type.Object({ org_id: Type.String({ pattern: '^[a-z0-9-]{1,60}$' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:org_id/api_keys',
    tbValidator('param', Type.Object({ org_id: Type.String({ pattern: '^[a-z0-9-]{1,60}$' }) })),
    tbValidator('json', OrgApiKeyCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:org_id/api_keys/:key_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ pattern: '^[a-z0-9-]{1,60}$' }),
        key_id: Codec(
          Type.Refine(
            Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
            (value) => Number.isSafeInteger(Number(value)),
            () => 'must be a safe integer',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:org_id/members',
    tbValidator('param', Type.Object({ org_id: Type.String({ pattern: '^[a-z0-9-]{1,60}$' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:org_id/members/:member_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ pattern: '^[a-z0-9-]{1,60}$' }),
        member_id: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:org_id/members/:member_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ pattern: '^[a-z0-9-]{1,60}$' }),
        member_id: Type.String({ format: 'uuid' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organizations/:org_id/members/:member_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ pattern: '^[a-z0-9-]{1,60}$' }),
        member_id: Type.String({ format: 'uuid' }),
      }),
    ),
    tbValidator('json', OrganizationMemberUpdateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:org_id/invitations',
    tbValidator('param', Type.Object({ org_id: Type.String({ pattern: '^[a-z0-9-]{1,60}$' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:org_id/invitations',
    tbValidator('param', Type.Object({ org_id: Type.String({ pattern: '^[a-z0-9-]{1,60}$' }) })),
    tbValidator('json', OrganizationInvitesCreateRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:org_id/vpc/region/:region_id/vpc_endpoints',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ pattern: '^[a-z0-9-]{1,60}$' }),
        region_id: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:org_id/vpc/region/:region_id/vpc_endpoints/:vpc_endpoint_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ pattern: '^[a-z0-9-]{1,60}$' }),
        region_id: Type.String(),
        vpc_endpoint_id: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:org_id/vpc/region/:region_id/vpc_endpoints/:vpc_endpoint_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ pattern: '^[a-z0-9-]{1,60}$' }),
        region_id: Type.String(),
        vpc_endpoint_id: Type.String(),
      }),
    ),
    tbValidator('json', VPCEndpointAssignmentSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:org_id/vpc/region/:region_id/vpc_endpoints/:vpc_endpoint_id',
    tbValidator(
      'param',
      Type.Object({
        org_id: Type.String({ pattern: '^[a-z0-9-]{1,60}$' }),
        region_id: Type.String(),
        vpc_endpoint_id: Type.String(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
