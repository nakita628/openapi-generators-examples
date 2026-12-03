import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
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
    sValidator('param', v.object({ invitationId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/invitations/:invitationId/decline',
    sValidator('param', v.object({ invitationId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/organizations', (c) => { throw new Error('Not implemented') })
  .post('/organizations', sValidator('json', CreateOrganizationSchema), (c) => { throw new Error('Not implemented') })
  .patch(
    '/organizations/:organizationId/default-region',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator('json', UpdateOrganizationDefaultRegionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId',
    sValidator('param', v.object({ organizationId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId',
    sValidator('param', v.object({ organizationId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/usage',
    sValidator('param', v.object({ organizationId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organizations/:organizationId/quota',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator('json', UpdateOrganizationQuotaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organizations/:organizationId/quota/:regionId',
    sValidator('param', v.object({ organizationId: v.string(), regionId: v.string() })),
    sValidator('json', UpdateOrganizationRegionQuotaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/leave',
    sValidator('param', v.object({ organizationId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/suspend',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator('json', OrganizationSuspensionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/unsuspend',
    sValidator('param', v.object({ organizationId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/otel-config/by-sandbox-auth-token/:authToken',
    sValidator('param', v.object({ authToken: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/otel-config',
    sValidator('param', v.object({ organizationId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/otel-config',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator('json', OtelConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/otel-config',
    sValidator('param', v.object({ organizationId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/sandbox-default-limited-network-egress',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator('json', OrganizationSandboxDefaultLimitedNetworkEgressSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/experimental-config',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator(
      'json',
      v.pipe(
        v.any(),
        v.metadata({
          examples: [
            { otel: { endpoint: 'http://otel-collector:4317', headers: { 'api-key': 'XXX' } } },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/roles',
    sValidator('param', v.object({ organizationId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/roles',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator('json', CreateOrganizationRoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/roles/:roleId',
    sValidator('param', v.object({ organizationId: v.string(), roleId: v.string() })),
    sValidator('json', UpdateOrganizationRoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/roles/:roleId',
    sValidator('param', v.object({ organizationId: v.string(), roleId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/users',
    sValidator('param', v.object({ organizationId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/users/:userId/access',
    sValidator('param', v.object({ organizationId: v.string(), userId: v.string() })),
    sValidator('json', UpdateOrganizationMemberAccessSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/users/:userId',
    sValidator('param', v.object({ organizationId: v.string(), userId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/invitations',
    sValidator('param', v.object({ organizationId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/invitations',
    sValidator('param', v.object({ organizationId: v.string() })),
    sValidator('json', CreateOrganizationInvitationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/invitations/:invitationId',
    sValidator('param', v.object({ organizationId: v.string(), invitationId: v.string() })),
    sValidator('json', UpdateOrganizationInvitationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/invitations/:invitationId/cancel',
    sValidator('param', v.object({ organizationId: v.string(), invitationId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
