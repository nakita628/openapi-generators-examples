import { t, type UnwrapSchema } from 'elysia'
import { ApplicationPermissionSchema } from '../../components/schemas'

export const PermissionGroupModel = {
  AssociateUserToPermissionGroupParams: t.Object({
    permissionGroupId: t.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 26 }),
    userId: t.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 26 }),
  }),
  AssociateUserToPermissionGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  AssociateUserToPermissionGroupBody: t.Object({
    clientToken: t.Optional(
      t.String({
        pattern: '.*\\S.*',
        minLength: 1,
        maxLength: 128,
        description: 'Idempotence Token for API operations',
      }),
    ),
  }),
  DisassociateUserFromPermissionGroupParams: t.Object({
    permissionGroupId: t.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 26 }),
    userId: t.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 26 }),
  }),
  DisassociateUserFromPermissionGroupQuery: t.Object({
    clientToken: t.Optional(
      t.String({
        pattern: '.*\\S.*',
        minLength: 1,
        maxLength: 128,
        description: 'Idempotence Token for API operations',
      }),
    ),
  }),
  DisassociateUserFromPermissionGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreatePermissionGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  CreatePermissionGroupBody: t.Object({
    name: t.String({
      pattern: '.*\\S.*',
      minLength: 1,
      maxLength: 255,
      description: 'The name of the permission group.',
    }),
    description: t.Optional(
      t.String({
        pattern: '[\\s\\S]*',
        minLength: 1,
        maxLength: 4000,
        description: 'A brief description for the permission group.',
      }),
    ),
    applicationPermissions: t.Array(ApplicationPermissionSchema, {
      description:
        "<p>The option to indicate FinSpace application permissions that are granted to a specific group.</p> <important> <p>When assigning application permissions, be aware that the permission <code>ManageUsersAndGroups</code> allows users to grant themselves or others access to any functionality in their FinSpace environment's application. It should only be granted to trusted users.</p> </important> <ul> <li> <p> <code>CreateDataset</code> – Group members can create new datasets.</p> </li> <li> <p> <code>ManageClusters</code> – Group members can manage Apache Spark clusters from FinSpace notebooks.</p> </li> <li> <p> <code>ManageUsersAndGroups</code> – Group members can manage users and permission groups. This is a privileged permission that allows users to grant themselves or others access to any functionality in the application. It should only be granted to trusted users.</p> </li> <li> <p> <code>ManageAttributeSets</code> – Group members can manage attribute sets.</p> </li> <li> <p> <code>ViewAuditData</code> – Group members can view audit data.</p> </li> <li> <p> <code>AccessNotebooks</code> – Group members will have access to FinSpace notebooks.</p> </li> <li> <p> <code>GetTemporaryCredentials</code> – Group members can get temporary API credentials.</p> </li> </ul>",
    }),
    clientToken: t.Optional(
      t.String({
        pattern: '.*\\S.*',
        minLength: 1,
        maxLength: 128,
        description: 'Idempotence Token for API operations',
      }),
    ),
  }),
  GetPermissionGroupParams: t.Object({
    permissionGroupId: t.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 26 }),
  }),
  GetPermissionGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdatePermissionGroupParams: t.Object({
    permissionGroupId: t.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 26 }),
  }),
  UpdatePermissionGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  UpdatePermissionGroupBody: t.Object({
    name: t.Optional(
      t.String({
        pattern: '.*\\S.*',
        minLength: 1,
        maxLength: 255,
        description: 'The name of the permission group.',
      }),
    ),
    description: t.Optional(
      t.String({
        pattern: '[\\s\\S]*',
        minLength: 1,
        maxLength: 4000,
        description: 'A brief description for the permission group.',
      }),
    ),
    applicationPermissions: t.Optional(
      t.Array(ApplicationPermissionSchema, {
        description:
          "<p>The permissions that are granted to a specific group for accessing the FinSpace application.</p> <important> <p>When assigning application permissions, be aware that the permission <code>ManageUsersAndGroups</code> allows users to grant themselves or others access to any functionality in their FinSpace environment's application. It should only be granted to trusted users.</p> </important> <ul> <li> <p> <code>CreateDataset</code> – Group members can create new datasets.</p> </li> <li> <p> <code>ManageClusters</code> – Group members can manage Apache Spark clusters from FinSpace notebooks.</p> </li> <li> <p> <code>ManageUsersAndGroups</code> – Group members can manage users and permission groups. This is a privileged permission that allows users to grant themselves or others access to any functionality in the application. It should only be granted to trusted users.</p> </li> <li> <p> <code>ManageAttributeSets</code> – Group members can manage attribute sets.</p> </li> <li> <p> <code>ViewAuditData</code> – Group members can view audit data.</p> </li> <li> <p> <code>AccessNotebooks</code> – Group members will have access to FinSpace notebooks.</p> </li> <li> <p> <code>GetTemporaryCredentials</code> – Group members can get temporary API credentials.</p> </li> </ul>",
      }),
    ),
    clientToken: t.Optional(
      t.String({
        pattern: '.*\\S.*',
        minLength: 1,
        maxLength: 128,
        description: 'Idempotence Token for API operations',
      }),
    ),
  }),
  DeletePermissionGroupParams: t.Object({
    permissionGroupId: t.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 26 }),
  }),
  DeletePermissionGroupQuery: t.Object({
    clientToken: t.Optional(
      t.String({
        pattern: '.*\\S.*',
        minLength: 1,
        maxLength: 128,
        description: 'Idempotence Token for API operations',
      }),
    ),
  }),
  DeletePermissionGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
  ListUsersByPermissionGroupParams: t.Object({
    permissionGroupId: t.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 26 }),
  }),
  ListUsersByPermissionGroupQuery: t.Object({
    nextToken: t.Optional(t.String()),
    maxResults: t.Integer({ minimum: 1, maximum: 100 }),
  }),
  ListUsersByPermissionGroupHeaders: t.Object({
    'x-amz-content-sha256': t.Optional(t.String()),
    'x-amz-date': t.Optional(t.String()),
    'x-amz-algorithm': t.Optional(t.String()),
    'x-amz-credential': t.Optional(t.String()),
    'x-amz-security-token': t.Optional(t.String()),
    'x-amz-signature': t.Optional(t.String()),
    'x-amz-signedheaders': t.Optional(t.String()),
  }),
} as const

export type PermissionGroupModel = {
  [k in keyof typeof PermissionGroupModel]: UnwrapSchema<(typeof PermissionGroupModel)[k]>
}
