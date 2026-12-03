import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import { Schema } from 'effect'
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
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ invitationId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/invitations/:invitationId/decline',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ invitationId: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/organizations', (c) => { throw new Error('Not implemented') })
  .post(
    '/organizations',
    sValidator('json', Schema.toStandardSchemaV1(CreateOrganizationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organizations/:organizationId/default-region',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateOrganizationDefaultRegionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/usage',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organizations/:organizationId/quota',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateOrganizationQuotaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/organizations/:organizationId/quota/:regionId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, regionId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateOrganizationRegionQuotaSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/leave',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/suspend',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(OrganizationSuspensionSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/unsuspend',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/otel-config/by-sandbox-auth-token/:authToken',
    sValidator('param', Schema.toStandardSchemaV1(Schema.Struct({ authToken: Schema.String }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/otel-config',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/otel-config',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(OtelConfigSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/otel-config',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/sandbox-default-limited-network-egress',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(OrganizationSandboxDefaultLimitedNetworkEgressSchema),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/experimental-config',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator(
      'json',
      Schema.toStandardSchemaV1(
        Schema.Unknown.annotate({
          jsonSchemaExamples: [
            { otel: { endpoint: 'http://otel-collector:4317', headers: { 'api-key': 'XXX' } } },
          ],
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/roles',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/roles',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreateOrganizationRoleSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/roles/:roleId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, roleId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateOrganizationRoleSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/roles/:roleId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, roleId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/users',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/users/:userId/access',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, userId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateOrganizationMemberAccessSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/organizations/:organizationId/users/:userId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, userId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/organizations/:organizationId/invitations',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/invitations',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(Schema.Struct({ organizationId: Schema.String })),
    ),
    sValidator('json', Schema.toStandardSchemaV1(CreateOrganizationInvitationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/organizations/:organizationId/invitations/:invitationId',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, invitationId: Schema.String }),
      ),
    ),
    sValidator('json', Schema.toStandardSchemaV1(UpdateOrganizationInvitationSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/organizations/:organizationId/invitations/:invitationId/cancel',
    sValidator(
      'param',
      Schema.toStandardSchemaV1(
        Schema.Struct({ organizationId: Schema.String, invitationId: Schema.String }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
