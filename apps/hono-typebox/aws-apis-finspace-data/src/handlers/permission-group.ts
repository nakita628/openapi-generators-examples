import { Hono } from 'hono'
import { tbValidator } from '@hono/typebox-validator'
import { Type, Codec } from 'typebox'
import { ApplicationPermissionSchema } from '../components'

export const permissionGroupHandler = new Hono()
  .post(
    '/permission-group/:permissionGroupId/users/:userId',
    tbValidator(
      'param',
      Type.Object({
        permissionGroupId: Type.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 26 }),
        userId: Type.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 26 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        clientToken: Type.Optional(
          Type.String({
            pattern: '.*\\S.*',
            minLength: 1,
            maxLength: 128,
            description: 'Idempotence Token for API operations',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/permission-group/:permissionGroupId/users/:userId',
    tbValidator(
      'param',
      Type.Object({
        permissionGroupId: Type.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 26 }),
        userId: Type.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 26 }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        clientToken: Type.Optional(
          Type.String({
            pattern: '.*\\S.*',
            minLength: 1,
            maxLength: 128,
            description: 'Idempotence Token for API operations',
          }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/permission-group',
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        name: Type.String({
          pattern: '.*\\S.*',
          minLength: 1,
          maxLength: 255,
          description: 'The name of the permission group.',
        }),
        description: Type.Optional(
          Type.String({
            pattern: '[\\s\\S]*',
            minLength: 1,
            maxLength: 4000,
            description: 'A brief description for the permission group.',
          }),
        ),
        applicationPermissions: Type.Array(ApplicationPermissionSchema, {
          description:
            "<p>The option to indicate FinSpace application permissions that are granted to a specific group.</p> <important> <p>When assigning application permissions, be aware that the permission <code>ManageUsersAndGroups</code> allows users to grant themselves or others access to any functionality in their FinSpace environment's application. It should only be granted to trusted users.</p> </important> <ul> <li> <p> <code>CreateDataset</code> – Group members can create new datasets.</p> </li> <li> <p> <code>ManageClusters</code> – Group members can manage Apache Spark clusters from FinSpace notebooks.</p> </li> <li> <p> <code>ManageUsersAndGroups</code> – Group members can manage users and permission groups. This is a privileged permission that allows users to grant themselves or others access to any functionality in the application. It should only be granted to trusted users.</p> </li> <li> <p> <code>ManageAttributeSets</code> – Group members can manage attribute sets.</p> </li> <li> <p> <code>ViewAuditData</code> – Group members can view audit data.</p> </li> <li> <p> <code>AccessNotebooks</code> – Group members will have access to FinSpace notebooks.</p> </li> <li> <p> <code>GetTemporaryCredentials</code> – Group members can get temporary API credentials.</p> </li> </ul>",
        }),
        clientToken: Type.Optional(
          Type.String({
            pattern: '.*\\S.*',
            minLength: 1,
            maxLength: 128,
            description: 'Idempotence Token for API operations',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/permission-group/:permissionGroupId',
    tbValidator(
      'param',
      Type.Object({
        permissionGroupId: Type.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 26 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/permission-group/:permissionGroupId',
    tbValidator(
      'param',
      Type.Object({
        permissionGroupId: Type.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 26 }),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    tbValidator(
      'json',
      Type.Object({
        name: Type.Optional(
          Type.String({
            pattern: '.*\\S.*',
            minLength: 1,
            maxLength: 255,
            description: 'The name of the permission group.',
          }),
        ),
        description: Type.Optional(
          Type.String({
            pattern: '[\\s\\S]*',
            minLength: 1,
            maxLength: 4000,
            description: 'A brief description for the permission group.',
          }),
        ),
        applicationPermissions: Type.Optional(
          Type.Array(ApplicationPermissionSchema, {
            description:
              "<p>The permissions that are granted to a specific group for accessing the FinSpace application.</p> <important> <p>When assigning application permissions, be aware that the permission <code>ManageUsersAndGroups</code> allows users to grant themselves or others access to any functionality in their FinSpace environment's application. It should only be granted to trusted users.</p> </important> <ul> <li> <p> <code>CreateDataset</code> – Group members can create new datasets.</p> </li> <li> <p> <code>ManageClusters</code> – Group members can manage Apache Spark clusters from FinSpace notebooks.</p> </li> <li> <p> <code>ManageUsersAndGroups</code> – Group members can manage users and permission groups. This is a privileged permission that allows users to grant themselves or others access to any functionality in the application. It should only be granted to trusted users.</p> </li> <li> <p> <code>ManageAttributeSets</code> – Group members can manage attribute sets.</p> </li> <li> <p> <code>ViewAuditData</code> – Group members can view audit data.</p> </li> <li> <p> <code>AccessNotebooks</code> – Group members will have access to FinSpace notebooks.</p> </li> <li> <p> <code>GetTemporaryCredentials</code> – Group members can get temporary API credentials.</p> </li> </ul>",
          }),
        ),
        clientToken: Type.Optional(
          Type.String({
            pattern: '.*\\S.*',
            minLength: 1,
            maxLength: 128,
            description: 'Idempotence Token for API operations',
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/permission-group/:permissionGroupId',
    tbValidator(
      'param',
      Type.Object({
        permissionGroupId: Type.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 26 }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        clientToken: Type.Optional(
          Type.String({
            pattern: '.*\\S.*',
            minLength: 1,
            maxLength: 128,
            description: 'Idempotence Token for API operations',
          }),
        ),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/permission-group/:permissionGroupId/users#maxResults',
    tbValidator(
      'param',
      Type.Object({
        permissionGroupId: Type.String({ pattern: '.*\\S.*', minLength: 1, maxLength: 26 }),
      }),
    ),
    tbValidator(
      'query',
      Type.Object({
        nextToken: Type.Optional(Type.String()),
        maxResults: Codec(
          Type.Refine(
            Type.Refine(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
              (value) => Number(value) >= 1,
              () => 'must be >= 1',
            ),
            (value) => Number(value) <= 100,
            () => 'must be <= 100',
          ),
        )
          .Decode((value) => Number(value))
          .Encode((value) => String(value)),
      }),
    ),
    tbValidator(
      'header',
      Type.Object({
        'x-amz-content-sha256': Type.Optional(Type.String()),
        'x-amz-date': Type.Optional(Type.String()),
        'x-amz-algorithm': Type.Optional(Type.String()),
        'x-amz-credential': Type.Optional(Type.String()),
        'x-amz-security-token': Type.Optional(Type.String()),
        'x-amz-signature': Type.Optional(Type.String()),
        'x-amz-signedheaders': Type.Optional(Type.String()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
