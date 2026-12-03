import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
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
    sValidator('param', z.object({ invitationId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/invitations/:invitationId/decline',
    sValidator('param', z.object({ invitationId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/organizations', (c) => { throw new Error('Not implemented') })
  .post('/organizations', sValidator('json', CreateOrganizationSchema), (c) => { throw new Error('Not implemented') })
  .patch(
    '/organizations/:organizationId/default-region',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator('json', UpdateOrganizationDefaultRegionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId',
    sValidator('param', z.object({ organizationId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId',
    sValidator('param', z.object({ organizationId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/usage',
    sValidator('param', z.object({ organizationId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organizations/:organizationId/quota',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator('json', UpdateOrganizationQuotaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organizations/:organizationId/quota/:regionId',
    sValidator('param', z.object({ organizationId: z.string(), regionId: z.string() })),
    sValidator('json', UpdateOrganizationRegionQuotaSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/leave',
    sValidator('param', z.object({ organizationId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/suspend',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator('json', OrganizationSuspensionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/unsuspend',
    sValidator('param', z.object({ organizationId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/otel-config/by-sandbox-auth-token/:authToken',
    sValidator('param', z.object({ authToken: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/otel-config',
    sValidator('param', z.object({ organizationId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/otel-config',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator('json', OtelConfigSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/otel-config',
    sValidator('param', z.object({ organizationId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/sandbox-default-limited-network-egress',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator('json', OrganizationSandboxDefaultLimitedNetworkEgressSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/experimental-config',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator(
      'json',
      z
        .any()
        .meta({
          examples: [
            { otel: { endpoint: 'http://otel-collector:4317', headers: { 'api-key': 'XXX' } } },
          ],
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/roles',
    sValidator('param', z.object({ organizationId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/roles',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator('json', CreateOrganizationRoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/roles/:roleId',
    sValidator('param', z.object({ organizationId: z.string(), roleId: z.string() })),
    sValidator('json', UpdateOrganizationRoleSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/roles/:roleId',
    sValidator('param', z.object({ organizationId: z.string(), roleId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/users',
    sValidator('param', z.object({ organizationId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/users/:userId/access',
    sValidator('param', z.object({ organizationId: z.string(), userId: z.string() })),
    sValidator('json', UpdateOrganizationMemberAccessSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/users/:userId',
    sValidator('param', z.object({ organizationId: z.string(), userId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/invitations',
    sValidator('param', z.object({ organizationId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/invitations',
    sValidator('param', z.object({ organizationId: z.string() })),
    sValidator('json', CreateOrganizationInvitationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/invitations/:invitationId',
    sValidator('param', z.object({ organizationId: z.string(), invitationId: z.string() })),
    sValidator('json', UpdateOrganizationInvitationSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/invitations/:invitationId/cancel',
    sValidator('param', z.object({ organizationId: z.string(), invitationId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
