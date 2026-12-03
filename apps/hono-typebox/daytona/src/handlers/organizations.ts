import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type } from 'typebox'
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
    tbValidator('param', Type.Object({ invitationId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/invitations/:invitationId/decline',
    tbValidator('param', Type.Object({ invitationId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/organizations', (c) => { throw new Error('Not implemented') })
  .post('/organizations', tbValidator('json', CreateOrganizationSchema), (c) => { throw new Error('Not implemented') })
  .patch(
    '/organizations/:organizationId/default-region',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator('json', UpdateOrganizationDefaultRegionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/usage',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organizations/:organizationId/quota',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator('json', UpdateOrganizationQuotaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organizations/:organizationId/quota/:regionId',
    tbValidator('param', Type.Object({ organizationId: Type.String(), regionId: Type.String() })),
    tbValidator('json', UpdateOrganizationRegionQuotaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/leave',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/suspend',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator('json', OrganizationSuspensionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/unsuspend',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/otel-config/by-sandbox-auth-token/:authToken',
    tbValidator('param', Type.Object({ authToken: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/otel-config',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/otel-config',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator('json', OtelConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/otel-config',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/sandbox-default-limited-network-egress',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator('json', OrganizationSandboxDefaultLimitedNetworkEgressSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/experimental-config',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator(
      'json',
      Type.Any({
        examples: [
          { otel: { endpoint: 'http://otel-collector:4317', headers: { 'api-key': 'XXX' } } },
        ],
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/roles',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/roles',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator('json', CreateOrganizationRoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/roles/:roleId',
    tbValidator('param', Type.Object({ organizationId: Type.String(), roleId: Type.String() })),
    tbValidator('json', UpdateOrganizationRoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/roles/:roleId',
    tbValidator('param', Type.Object({ organizationId: Type.String(), roleId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/users',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/users/:userId/access',
    tbValidator('param', Type.Object({ organizationId: Type.String(), userId: Type.String() })),
    tbValidator('json', UpdateOrganizationMemberAccessSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/users/:userId',
    tbValidator('param', Type.Object({ organizationId: Type.String(), userId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/invitations',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/invitations',
    tbValidator('param', Type.Object({ organizationId: Type.String() })),
    tbValidator('json', CreateOrganizationInvitationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/invitations/:invitationId',
    tbValidator(
      'param',
      Type.Object({ organizationId: Type.String(), invitationId: Type.String() }),
    ),
    tbValidator('json', UpdateOrganizationInvitationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/invitations/:invitationId/cancel',
    tbValidator(
      'param',
      Type.Object({ organizationId: Type.String(), invitationId: Type.String() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
