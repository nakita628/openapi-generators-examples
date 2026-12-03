import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { type } from 'arktype'
import {
  CreateOrganizationSchema,
  OtelConfigSchema,
  UpdateOrganizationDefaultRegionSchema,
  UpdateOrganizationQuotaSchema,
  UpdateOrganizationRegionQuotaSchema,
  OrganizationSuspensionSchema,
  OrganizationSandboxDefaultLimitedNetworkEgressSchema,
  CreateOrganizationRoleSchema,
  UpdateOrganizationRoleSchema,
  UpdateOrganizationMemberAccessSchema,
  CreateOrganizationInvitationSchema,
  UpdateOrganizationInvitationSchema,
} from '../components'

export const organizationsHandler = new Hono()
  .get('/organizations/invitations', (c) => { throw new Error('Not implemented') })
  .get('/organizations/invitations/count', (c) => { throw new Error('Not implemented') })
  .post(
    '/organizations/invitations/:invitationId/accept',
    sValidator('param', type({ invitationId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/invitations/:invitationId/decline',
    sValidator('param', type({ invitationId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/organizations', (c) => { throw new Error('Not implemented') })
  .post('/organizations', sValidator('json', CreateOrganizationSchema), (c) => { throw new Error('Not implemented') })
  .patch(
    '/organizations/:organizationId/default-region',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator('json', UpdateOrganizationDefaultRegionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId',
    sValidator('param', type({ organizationId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId',
    sValidator('param', type({ organizationId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/usage',
    sValidator('param', type({ organizationId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organizations/:organizationId/quota',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator('json', UpdateOrganizationQuotaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organizations/:organizationId/quota/:regionId',
    sValidator('param', type({ organizationId: 'string', regionId: 'string' })),
    sValidator('json', UpdateOrganizationRegionQuotaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/leave',
    sValidator('param', type({ organizationId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/suspend',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator('json', OrganizationSuspensionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/unsuspend',
    sValidator('param', type({ organizationId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/otel-config/by-sandbox-auth-token/:authToken',
    sValidator('param', type({ authToken: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/otel-config',
    sValidator('param', type({ organizationId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/otel-config',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator('json', OtelConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/otel-config',
    sValidator('param', type({ organizationId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/sandbox-default-limited-network-egress',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator('json', OrganizationSandboxDefaultLimitedNetworkEgressSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/experimental-config',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator('json', type('unknown')),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/roles',
    sValidator('param', type({ organizationId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/roles',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator('json', CreateOrganizationRoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/roles/:roleId',
    sValidator('param', type({ organizationId: 'string', roleId: 'string' })),
    sValidator('json', UpdateOrganizationRoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/roles/:roleId',
    sValidator('param', type({ organizationId: 'string', roleId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/users',
    sValidator('param', type({ organizationId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/users/:userId/access',
    sValidator('param', type({ organizationId: 'string', userId: 'string' })),
    sValidator('json', UpdateOrganizationMemberAccessSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/users/:userId',
    sValidator('param', type({ organizationId: 'string', userId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/invitations',
    sValidator('param', type({ organizationId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/invitations',
    sValidator('param', type({ organizationId: 'string' })),
    sValidator('json', CreateOrganizationInvitationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/invitations/:invitationId',
    sValidator('param', type({ organizationId: 'string', invitationId: 'string' })),
    sValidator('json', UpdateOrganizationInvitationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/invitations/:invitationId/cancel',
    sValidator('param', type({ organizationId: 'string', invitationId: 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
