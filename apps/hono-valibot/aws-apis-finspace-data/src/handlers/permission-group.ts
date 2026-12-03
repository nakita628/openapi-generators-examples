import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as v from 'valibot'
import { ApplicationPermissionSchema } from '../components'

export const permissionGroupHandler = new Hono()
  .post(
    '/permission-group/:permissionGroupId/users/:userId',
    sValidator(
      'param',
      v.object({
        permissionGroupId: v.pipe(
          v.string(),
          v.regex(/.*\S.*/),
          v.minCodePoints(1),
          v.maxCodePoints(26),
        ),
        userId: v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(26)),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          clientToken: v.pipe(
            v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(128)),
            v.description('Idempotence Token for API operations'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/permission-group/:permissionGroupId/users/:userId',
    sValidator(
      'param',
      v.object({
        permissionGroupId: v.pipe(
          v.string(),
          v.regex(/.*\S.*/),
          v.minCodePoints(1),
          v.maxCodePoints(26),
        ),
        userId: v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(26)),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          clientToken: v.pipe(
            v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(128)),
            v.description('Idempotence Token for API operations'),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/permission-group',
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.object({
        name: v.pipe(
          v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(255)),
          v.description('The name of the permission group.'),
        ),
        description: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(1), v.maxCodePoints(4000)),
            v.description('A brief description for the permission group.'),
          ),
        ),
        applicationPermissions: v.pipe(
          v.array(ApplicationPermissionSchema),
          v.description(
            "<p>The option to indicate FinSpace application permissions that are granted to a specific group.</p> <important> <p>When assigning application permissions, be aware that the permission <code>ManageUsersAndGroups</code> allows users to grant themselves or others access to any functionality in their FinSpace environment's application. It should only be granted to trusted users.</p> </important> <ul> <li> <p> <code>CreateDataset</code> – Group members can create new datasets.</p> </li> <li> <p> <code>ManageClusters</code> – Group members can manage Apache Spark clusters from FinSpace notebooks.</p> </li> <li> <p> <code>ManageUsersAndGroups</code> – Group members can manage users and permission groups. This is a privileged permission that allows users to grant themselves or others access to any functionality in the application. It should only be granted to trusted users.</p> </li> <li> <p> <code>ManageAttributeSets</code> – Group members can manage attribute sets.</p> </li> <li> <p> <code>ViewAuditData</code> – Group members can view audit data.</p> </li> <li> <p> <code>AccessNotebooks</code> – Group members will have access to FinSpace notebooks.</p> </li> <li> <p> <code>GetTemporaryCredentials</code> – Group members can get temporary API credentials.</p> </li> </ul>",
          ),
        ),
        clientToken: v.optional(
          v.pipe(
            v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(128)),
            v.description('Idempotence Token for API operations'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/permission-group/:permissionGroupId',
    sValidator(
      'param',
      v.object({
        permissionGroupId: v.pipe(
          v.string(),
          v.regex(/.*\S.*/),
          v.minCodePoints(1),
          v.maxCodePoints(26),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/permission-group/:permissionGroupId',
    sValidator(
      'param',
      v.object({
        permissionGroupId: v.pipe(
          v.string(),
          v.regex(/.*\S.*/),
          v.minCodePoints(1),
          v.maxCodePoints(26),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    sValidator(
      'json',
      v.partial(
        v.object({
          name: v.pipe(
            v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(255)),
            v.description('The name of the permission group.'),
          ),
          description: v.pipe(
            v.pipe(v.string(), v.regex(/[\s\S]*/), v.minCodePoints(1), v.maxCodePoints(4000)),
            v.description('A brief description for the permission group.'),
          ),
          applicationPermissions: v.pipe(
            v.array(ApplicationPermissionSchema),
            v.description(
              "<p>The permissions that are granted to a specific group for accessing the FinSpace application.</p> <important> <p>When assigning application permissions, be aware that the permission <code>ManageUsersAndGroups</code> allows users to grant themselves or others access to any functionality in their FinSpace environment's application. It should only be granted to trusted users.</p> </important> <ul> <li> <p> <code>CreateDataset</code> – Group members can create new datasets.</p> </li> <li> <p> <code>ManageClusters</code> – Group members can manage Apache Spark clusters from FinSpace notebooks.</p> </li> <li> <p> <code>ManageUsersAndGroups</code> – Group members can manage users and permission groups. This is a privileged permission that allows users to grant themselves or others access to any functionality in the application. It should only be granted to trusted users.</p> </li> <li> <p> <code>ManageAttributeSets</code> – Group members can manage attribute sets.</p> </li> <li> <p> <code>ViewAuditData</code> – Group members can view audit data.</p> </li> <li> <p> <code>AccessNotebooks</code> – Group members will have access to FinSpace notebooks.</p> </li> <li> <p> <code>GetTemporaryCredentials</code> – Group members can get temporary API credentials.</p> </li> </ul>",
            ),
          ),
          clientToken: v.pipe(
            v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(128)),
            v.description('Idempotence Token for API operations'),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/permission-group/:permissionGroupId',
    sValidator(
      'param',
      v.object({
        permissionGroupId: v.pipe(
          v.string(),
          v.regex(/.*\S.*/),
          v.minCodePoints(1),
          v.maxCodePoints(26),
        ),
      }),
    ),
    sValidator(
      'query',
      v.partial(
        v.object({
          clientToken: v.pipe(
            v.pipe(v.string(), v.regex(/.*\S.*/), v.minCodePoints(1), v.maxCodePoints(128)),
            v.description('Idempotence Token for API operations'),
          ),
        }),
      ),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/permission-group/:permissionGroupId/users#maxResults',
    sValidator(
      'param',
      v.object({
        permissionGroupId: v.pipe(
          v.string(),
          v.regex(/.*\S.*/),
          v.minCodePoints(1),
          v.maxCodePoints(26),
        ),
      }),
    ),
    sValidator(
      'query',
      v.object({
        nextToken: v.optional(v.string()),
        maxResults: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(1),
          v.maxValue(100),
        ),
      }),
    ),
    sValidator(
      'header',
      v.partial(
        v.object({
          'x-amz-content-sha256': v.string(),
          'x-amz-date': v.string(),
          'x-amz-algorithm': v.string(),
          'x-amz-credential': v.string(),
          'x-amz-security-token': v.string(),
          'x-amz-signature': v.string(),
          'x-amz-signedheaders': v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
