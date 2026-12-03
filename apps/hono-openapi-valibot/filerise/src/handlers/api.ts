import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  SimpleSuccessSchema,
  SimpleErrorSchema,
  ShareLinksMapSchema,
  ShareFolderLinksMapSchema,
  AdminGetConfigPublicSchema,
  AdminGetConfigAdminSchema,
  AdminUpdateConfigRequestSchema,
  UnauthorizedResponse,
  ForbiddenResponse,
} from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/admin/acl/getGrants.php',
    describeRoute({
      tags: ['Admin'],
      summary: 'Get ACL grants for a user',
      description: 'Returns explicit and inherited folder grants for a user.',
      operationId: 'adminGetAclGrants',
      responses: {
        '200': {
          description: 'Grants map',
          content: {
            'application/json': { schema: resolver(v.partial(v.object({ grants: v.object({}) }))) },
          },
        },
        '400': { description: 'Invalid user' },
        '401': { description: 'Unauthorized' },
        '500': { description: 'Server error' },
      },
      security: [{ cookieAuth: [] }],
    }),
    validator('query', v.object({ user: v.string(), sourceId: v.optional(v.string()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/acl/saveGrants.php',
    describeRoute({
      tags: ['Admin'],
      summary: 'Save ACL grants',
      description: 'Saves per-folder ACL grants for one user or a batch of users.',
      operationId: 'adminSaveAclGrants',
      responses: {
        '200': { description: 'Save result (model-defined JSON)' },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Invalid CSRF token' },
        '500': { description: 'Server error' },
      },
      security: [{ cookieAuth: [] }],
    }),
    validator('header', v.object({ 'x-csrf-token': v.string() })),
    validator(
      'json',
      v.union([
        v.object({
          user: v.pipe(v.string(), v.metadata({ examples: ['johndoe'] })),
          sourceId: v.optional(v.pipe(v.string(), v.metadata({ examples: ['local'] }))),
          grants: v.pipe(v.object({}), v.description('Map of folder -> capabilities')),
        }),
        v.object({
          sourceId: v.optional(v.pipe(v.string(), v.metadata({ examples: ['local'] }))),
          changes: v.array(
            v.object({
              user: v.pipe(v.string(), v.metadata({ examples: ['johndoe'] })),
              grants: v.object({}),
            }),
          ),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/addUser.php',
    describeRoute({
      tags: ['Users'],
      summary: 'Add a new user',
      description:
        'Adds a new user to the system. In setup mode (setup=1 with no users), auth/CSRF is not required and the new user is automatically made admin.',
      operationId: 'addUser',
      responses: {
        '200': {
          description: 'User added successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    success: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['User added successfully'] }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '405': { description: 'Method not allowed' },
      },
      security: [{ cookieAuth: [] }],
    }),
    validator('query', v.partial(v.object({ setup: v.string() }))),
    validator('header', v.partial(v.object({ 'x-csrf-token': v.string() }))),
    validator(
      'json',
      v.object({
        username: v.pipe(v.string(), v.metadata({ examples: ['johndoe'] })),
        password: v.pipe(v.string(), v.metadata({ examples: ['securepassword'] })),
        isAdmin: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/changeUserPassword.php',
    describeRoute({
      tags: ['Admin'],
      summary: 'Admin reset user password',
      description: "Resets a user's password (admin only).",
      operationId: 'adminChangeUserPassword',
      responses: {
        '200': { description: 'Password updated' },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '405': { description: 'Method not allowed' },
        '422': { description: 'Validation error' },
      },
      security: [{ cookieAuth: [] }],
    }),
    validator('header', v.object({ 'x-csrf-token': v.string() })),
    validator(
      'json',
      v.object({
        username: v.pipe(v.string(), v.metadata({ examples: ['johndoe'] })),
        newPassword: v.pipe(v.string(), v.metadata({ examples: ['newpass123'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/clamavTest.php',
    describeRoute({
      tags: ['Admin'],
      summary: 'Run ClamAV connectivity test',
      description: 'Runs a test scan of a temporary file and returns engine info.',
      operationId: 'adminClamavTest',
      responses: {
        '200': {
          description: 'Test result',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    success: v.boolean(),
                    command: v.string(),
                    engine: v.nullable(v.string()),
                    details: v.string(),
                    error: v.string(),
                  }),
                ),
              ),
            },
          },
        },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '405': { description: 'Method not allowed' },
        '500': { description: 'Server error' },
      },
      security: [{ cookieAuth: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/diskUsageDeleteSnapshot.php',
    describeRoute({
      tags: ['Admin'],
      summary: 'Delete disk usage snapshot',
      description: 'Deletes the cached disk usage snapshot file.',
      operationId: 'adminDiskUsageDeleteSnapshot',
      responses: {
        '200': { description: 'Snapshot deleted' },
        '400': { description: 'CSRF mismatch' },
        '403': { description: 'Forbidden' },
        '500': { description: 'Server error' },
      },
      security: [{ cookieAuth: [] }],
    }),
    validator('header', v.partial(v.object({ 'x-csrf-token': v.string() }))),
    validator(
      'json',
      v.partial(v.object({ sourceId: v.pipe(v.string(), v.metadata({ examples: ['local'] })) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/diskUsageSummary.php',
    describeRoute({
      tags: ['Admin'],
      summary: 'Get disk usage snapshot summary',
      description: 'Returns snapshot summary and optional scan log tail.',
      operationId: 'adminDiskUsageSummary',
      responses: {
        '200': { description: 'Summary payload' },
        '401': { description: 'Unauthorized' },
        '404': { description: 'Snapshot not found' },
        '500': { description: 'Server error' },
      },
      security: [{ cookieAuth: [] }],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          topFolders: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
          topFiles: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 0 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(0),
          ),
          sourceId: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/diskUsageTriggerScan.php',
    describeRoute({
      tags: ['Admin'],
      summary: 'Trigger disk usage scan',
      description: 'Starts a background disk usage scan to build a new snapshot.',
      operationId: 'adminDiskUsageTriggerScan',
      responses: {
        '200': { description: 'Scan started' },
        '403': { description: 'Forbidden' },
        '500': { description: 'Server error' },
      },
      security: [{ cookieAuth: [] }],
    }),
    validator(
      'json',
      v.partial(v.object({ sourceId: v.pipe(v.string(), v.metadata({ examples: ['local'] })) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/downloadProBundle.php',
    describeRoute({
      tags: ['Admin'],
      summary: 'Download and install latest Pro bundle',
      description: 'Downloads the latest FileRise Pro bundle from filerise.net and installs it.',
      operationId: 'adminDownloadProBundle',
      responses: {
        '200': { description: 'Install result' },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '405': { description: 'Method not allowed' },
        '413': { description: 'Bundle too large' },
        '500': { description: 'Server error' },
        '502': { description: 'Remote download failed' },
      },
      security: [{ cookieAuth: [] }],
    }),
    validator('header', v.object({ 'x-csrf-token': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/getConfig.php',
    describeRoute({
      tags: ['Admin'],
      summary: 'Get UI configuration',
      description:
        'Returns a public subset for everyone; authenticated admins receive additional loginOptions fields.',
      operationId: 'getAdminConfig',
      responses: {
        '200': {
          description: 'Configuration loaded',
          content: {
            'application/json': {
              schema: resolver(v.union([AdminGetConfigPublicSchema, AdminGetConfigAdminSchema])),
            },
          },
        },
        '500': { description: 'Server error' },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/getUsers.php',
    describeRoute({
      tags: ['Users'],
      summary: 'Retrieve a list of users',
      description: 'Returns a JSON array of users. Only available to authenticated admin users.',
      operationId: 'getUsers',
      responses: {
        '200': {
          description: 'Successful response with an array of users',
          content: {
            'application/json': {
              schema: resolver(
                v.array(
                  v.partial(
                    v.object({
                      username: v.pipe(v.string(), v.metadata({ examples: ['johndoe'] })),
                      role: v.pipe(v.string(), v.metadata({ examples: ['admin'] })),
                    }),
                  ),
                ),
              ),
            },
          },
        },
        '401': { description: 'Unauthorized: the user is not authenticated or is not an admin' },
      },
      security: [{ cookieAuth: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/installProBundle.php',
    describeRoute({
      tags: ['Admin'],
      summary: 'Install Pro bundle',
      description: 'Uploads and installs a FileRise Pro bundle zip.',
      operationId: 'adminInstallProBundle',
      responses: {
        '200': { description: 'Install result' },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '405': { description: 'Method not allowed' },
        '413': { description: 'Bundle too large' },
        '500': { description: 'Server error' },
      },
      security: [{ cookieAuth: [] }],
    }),
    validator('header', v.object({ 'x-csrf-token': v.string() })),
    validator('form', v.object({ bundle: v.file() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/oidcDebugInfo.php',
    describeRoute({
      tags: ['Admin'],
      summary: 'Get OIDC debug info',
      description: 'Returns OIDC diagnostics for admins.',
      operationId: 'adminOidcDebugInfo',
      responses: {
        '200': { description: 'Debug info' },
        '403': { description: 'Forbidden' },
        '500': { description: 'Server error' },
      },
      security: [{ cookieAuth: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/oidcTest.php',
    describeRoute({
      tags: ['Admin'],
      summary: 'Test OIDC discovery',
      description: 'Fetches the discovery document for a provider URL.',
      operationId: 'adminOidcTest',
      responses: {
        '200': { description: 'Discovery result' },
        '500': { description: 'Server error' },
      },
    }),
    validator(
      'json',
      v.partial(
        v.object({
          providerUrl: v.pipe(v.string(), v.metadata({ examples: ['https://issuer.example.com'] })),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/readMetadata.php',
    describeRoute({
      tags: ['Admin'],
      summary: 'Read share metadata JSON',
      description: 'Admin-only: returns the cleaned metadata for file or folder share links.',
      operationId: 'readMetadata',
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(v.union([ShareLinksMapSchema, ShareFolderLinksMapSchema])),
            },
          },
        },
        '400': { description: 'Missing or invalid file param' },
        '403': { description: 'Forbidden (admin only)' },
        '500': { description: 'Corrupted JSON' },
      },
      security: [{ cookieAuth: [] }],
    }),
    validator(
      'query',
      v.object({ file: v.picklist(['share_links.json', 'share_folder_links.json']) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/admin/removeUser.php',
    describeRoute({
      tags: ['Users'],
      summary: 'Remove a user',
      description:
        'Removes the specified user from the system. Cannot remove the currently logged-in user. Accepts DELETE or POST.',
      operationId: 'removeUser',
      responses: {
        '200': {
          description: 'User removed successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    success: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['User removed successfully'] }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Invalid CSRF token' },
        '405': { description: 'Method not allowed' },
      },
      security: [{ cookieAuth: [] }],
    }),
    validator('header', v.object({ 'x-csrf-token': v.string() })),
    validator(
      'json',
      v.object({ username: v.pipe(v.string(), v.metadata({ examples: ['johndoe'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/resumableCleanup.php',
    describeRoute({
      tags: ['Admin'],
      summary: 'Run resumable upload cleanup sweep',
      description: 'Deletes expired resumable upload temp folders using the configured TTL.',
      operationId: 'adminResumableCleanup',
      responses: {
        '200': {
          description: 'Cleanup results',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    success: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
                    checked: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.metadata({ examples: [12] }),
                    ),
                    removed: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [3] })),
                    remaining: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.metadata({ examples: [2] }),
                    ),
                    sources: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [1] })),
                  }),
                ),
              ),
            },
          },
        },
        '400': { description: 'Bad request' },
        '403': { description: 'Forbidden' },
        '405': { description: 'Method not allowed' },
        '500': { description: 'Server error' },
      },
      security: [{ cookieAuth: [], CsrfHeader: [] }],
    }),
    validator(
      'json',
      v.partial(
        v.object({
          all: v.pipe(
            v.boolean(),
            v.description('Sweep all sources when supported'),
            v.metadata({ examples: [true] }),
          ),
          purgeAll: v.pipe(
            v.boolean(),
            v.description('Remove all resumable temp folders, ignoring TTL'),
            v.metadata({ examples: [true] }),
          ),
          sourceId: v.pipe(
            v.string(),
            v.description('Optional source id to sweep'),
            v.metadata({ examples: ['local'] }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/setEncryptionKey.php',
    describeRoute({
      tags: ['Admin'],
      summary: 'Configure encryption master key',
      description: 'Generates or clears the encryption master key file.',
      operationId: 'adminSetEncryptionKey',
      responses: {
        '200': { description: 'Operation result' },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '409': { description: 'Conflict' },
        '500': { description: 'Server error' },
      },
      security: [{ cookieAuth: [] }],
    }),
    validator('header', v.object({ 'x-csrf-token': v.string() })),
    validator(
      'json',
      v.object({
        action: v.picklist(['generate', 'clear']),
        force: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/admin/setLicense.php',
    describeRoute({
      tags: ['Admin'],
      summary: 'Set Pro license key',
      description: 'Stores the FileRise Pro license key.',
      operationId: 'adminSetLicense',
      responses: {
        '200': { description: 'License stored' },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '500': { description: 'Server error' },
      },
      security: [{ cookieAuth: [] }],
    }),
    validator('header', v.object({ 'x-csrf-token': v.string() })),
    validator(
      'json',
      v.object({ license: v.pipe(v.string(), v.metadata({ examples: ['FRPRO-XXXX-XXXX'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/updateConfig.php',
    describeRoute({
      tags: ['Admin'],
      summary: 'Update admin configuration',
      description:
        'Merges the provided settings into the on-disk configuration and persists them. Requires an authenticated admin session and a valid CSRF token. When OIDC is enabled (disableOIDCLogin=false), `providerUrl`, `redirectUri`, and `clientId` are required and must be HTTPS (HTTP allowed only for localhost).',
      operationId: 'updateAdminConfig',
      responses: {
        '200': {
          description: 'Configuration updated',
          content: { 'application/json': { schema: resolver(SimpleSuccessSchema) } },
        },
        '400': {
          description:
            'Validation error (e.g., bad authHeaderName, missing OIDC fields when enabled, or negative upload limit)',
          content: { 'application/json': { schema: resolver(SimpleErrorSchema) } },
        },
        '403': {
          description: 'Unauthorized access or invalid CSRF token',
          content: { 'application/json': { schema: resolver(SimpleErrorSchema) } },
        },
        '500': {
          description: 'Server error while loading or saving configuration',
          content: { 'application/json': { schema: resolver(SimpleErrorSchema) } },
        },
      },
      security: [{ cookieAuth: [], CsrfHeader: [] }],
    }),
    validator('json', AdminUpdateConfigRequestSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/admin/updateUserPermissions.php',
    describeRoute({
      tags: ['Users'],
      summary: 'Update user permissions',
      description:
        'Updates permissions for users. Only available to authenticated admin users. Accepts PUT or POST.',
      operationId: 'updateUserPermissions',
      responses: {
        '200': {
          description: 'User permissions updated successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    success: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['User permissions updated successfully.'] }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Invalid CSRF token' },
        '405': { description: 'Method not allowed' },
      },
      security: [{ cookieAuth: [] }],
    }),
    validator('header', v.object({ 'x-csrf-token': v.string() })),
    validator(
      'json',
      v.object({
        permissions: v.array(
          v.partial(
            v.object({
              username: v.pipe(v.string(), v.metadata({ examples: ['johndoe'] })),
              folderOnly: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
              readOnly: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
              disableUpload: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
            }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/admin/virusLog.php',
    describeRoute({
      tags: ['Admin'],
      summary: 'Fetch virus detections log',
      description: 'Returns virus detections as JSON or CSV (Pro only).',
      operationId: 'adminVirusLog',
      responses: {
        '200': { description: 'Log entries or CSV' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden or Pro required' },
        '500': { description: 'Server error' },
      },
      security: [{ cookieAuth: [] }],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
          format: v.picklist(['json', 'csv']),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/auth/auth.php',
    describeRoute({
      tags: ['Auth'],
      summary: 'Authenticate user',
      description:
        'Handles user authentication via OIDC or form-based credentials. For OIDC flows, processes callbacks; otherwise, performs standard authentication with optional TOTP verification.',
      operationId: 'authUser',
      responses: {
        '200': {
          description: 'Login successful; returns user info and status',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    status: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
                    success: v.pipe(v.string(), v.metadata({ examples: ['Login successful'] })),
                    username: v.pipe(v.string(), v.metadata({ examples: ['johndoe'] })),
                    isAdmin: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
                  }),
                ),
              ),
            },
          },
        },
        '400': { description: 'Bad Request (e.g., missing credentials)' },
        '401': { description: 'Unauthorized (e.g., invalid credentials, too many attempts)' },
        '429': { description: 'Too many failed login attempts' },
      },
    }),
    validator(
      'json',
      v.object({
        username: v.pipe(v.string(), v.metadata({ examples: ['johndoe'] })),
        password: v.pipe(v.string(), v.metadata({ examples: ['secretpassword'] })),
        remember_me: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [true] }))),
        totp_code: v.optional(v.pipe(v.string(), v.metadata({ examples: ['123456'] }))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/auth/checkAuth.php',
    describeRoute({
      tags: ['Auth'],
      summary: 'Check authentication status',
      operationId: 'checkAuth',
      responses: {
        '200': {
          description: 'Authenticated status or setup flag',
          content: {
            'application/json': {
              schema: resolver(
                v.union([
                  v.partial(
                    v.object({
                      authenticated: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
                      isAdmin: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
                      totp_enabled: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                      username: v.pipe(v.string(), v.metadata({ examples: ['johndoe'] })),
                      folderOnly: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
                    }),
                  ),
                  v.partial(
                    v.object({ setup: v.pipe(v.boolean(), v.metadata({ examples: [true] })) }),
                  ),
                ]),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/auth/login_basic.php',
    describeRoute({
      tags: ['Auth'],
      summary: 'Authenticate using HTTP Basic Authentication',
      description:
        'Performs HTTP Basic authentication. If credentials are missing, sends a 401 response prompting for Basic auth. On valid credentials, optionally handles TOTP verification and finalizes session login.',
      operationId: 'loginBasic',
      responses: {
        '200': {
          description: 'Login successful; redirects to index.html',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    success: v.pipe(v.string(), v.metadata({ examples: ['Login successful'] })),
                  }),
                ),
              ),
            },
          },
        },
        '401': { description: 'Unauthorized due to missing credentials or invalid credentials.' },
        '429': { description: 'Too many failed login attempts.' },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/auth/logout.php',
    describeRoute({
      tags: ['Auth'],
      summary: 'Logout user',
      description:
        'Clears the session, removes persistent login tokens, and redirects the user to the login page.',
      operationId: 'logoutUser',
      responses: {
        '302': { description: 'Redirects to the login page with a logout flag.' },
        '401': { description: 'Unauthorized' },
      },
      security: [{ cookieAuth: [] }],
    }),
    validator('header', v.partial(v.object({ 'x-csrf-token': v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/auth/token.php',
    describeRoute({
      tags: ['Auth'],
      summary: 'Retrieve CSRF token and share URL',
      description: 'Returns the current CSRF token along with the configured share URL.',
      operationId: 'getToken',
      responses: {
        '200': {
          description: 'CSRF token and share URL',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    csrf_token: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['0123456789abcdef...'] }),
                    ),
                    share_url: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['https://yourdomain.com/share.php'] }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/file/copyFiles.php',
    describeRoute({
      tags: ['Files'],
      summary: 'Copy files between folders',
      description:
        'Requires read access on source and write access on destination. Enforces folder scope and ownership.',
      operationId: 'copyFiles',
      responses: {
        '200': { description: 'Copy result (model-defined)' },
        '400': { description: 'Invalid request or folder name' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '500': { description: 'Internal error' },
      },
      security: [{ cookieAuth: [] }],
    }),
    validator('header', v.object({ 'x-csrf-token': v.string() })),
    validator(
      'json',
      v.object({
        source: v.pipe(v.string(), v.metadata({ examples: ['root'] })),
        destination: v.pipe(v.string(), v.metadata({ examples: ['userA/projects'] })),
        files: v.pipe(v.array(v.string()), v.metadata({ examples: [['report.pdf', 'notes.txt']] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/file/createFile.php',
    describeRoute({
      tags: ['Files'],
      summary: 'Create an empty file',
      description: 'Requires write access on the target folder. Enforces folder-only scope.',
      operationId: 'createFile',
      responses: {
        '200': { description: 'Creation result (model-defined)' },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '500': { description: 'Internal error' },
      },
      security: [{ cookieAuth: [] }],
    }),
    validator(
      'json',
      v.object({
        folder: v.pipe(v.string(), v.metadata({ examples: ['root'] })),
        name: v.pipe(v.string(), v.metadata({ examples: ['new.txt'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/file/createShareLink.php',
    describeRoute({
      tags: ['Shares'],
      summary: 'Create a share link for a file',
      description:
        'Requires share permission on the folder. Non-admins must own the file unless bypassOwnership.',
      operationId: 'createShareLink',
      responses: {
        '200': {
          description: 'Share link created',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    token: v.pipe(v.string(), v.metadata({ examples: ['abc123'] })),
                    url: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['/api/file/share.php?token=abc123'] }),
                    ),
                    expires: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.metadata({ examples: [1700000000] }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '500': { description: 'Internal error' },
      },
      security: [{ cookieAuth: [] }],
    }),
    validator(
      'json',
      v.object({
        folder: v.pipe(v.string(), v.metadata({ examples: ['root'] })),
        file: v.pipe(v.string(), v.metadata({ examples: ['invoice.pdf'] })),
        expirationValue: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [60] })),
        ),
        expirationUnit: v.optional(
          v.pipe(
            v.picklist(['seconds', 'minutes', 'hours', 'days']),
            v.metadata({ examples: ['minutes'] }),
          ),
        ),
        password: v.optional(v.pipe(v.string(), v.metadata({ examples: [''] }))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/file/deleteFiles.php',
    describeRoute({
      tags: ['Files'],
      summary: 'Delete files to Trash',
      description:
        'Requires write access on the folder and (for non-admins) ownership of the files.',
      operationId: 'deleteFiles',
      responses: {
        '200': { description: 'Delete result (model-defined)' },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '500': { description: 'Internal error' },
      },
      security: [{ cookieAuth: [] }],
    }),
    validator('header', v.object({ 'x-csrf-token': v.string() })),
    validator(
      'json',
      v.object({
        folder: v.pipe(v.string(), v.metadata({ examples: ['root'] })),
        files: v.pipe(v.array(v.string()), v.metadata({ examples: [['old.docx', 'draft.md']] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/file/deleteShareLink.php',
    describeRoute({
      tags: ['Shares'],
      summary: 'Delete a share link by token',
      description:
        'Deletes a share token. Requires an authenticated admin session and a valid CSRF token.',
      operationId: 'deleteShareLink',
      responses: {
        '200': { description: 'Deletion result (success or not found)' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ cookieAuth: [] }],
    }),
    validator(
      'form',
      v.object({ token: v.pipe(v.string(), v.metadata({ examples: ['abc123'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/file/deleteTrashFiles.php',
    describeRoute({
      tags: ['Trash'],
      summary: 'Permanently delete Trash items (admin only)',
      operationId: 'deleteTrashFiles',
      responses: {
        '200': { description: 'Deletion result (model-defined)' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Admin only' },
        '500': { description: 'Internal error' },
      },
      security: [{ cookieAuth: [] }],
    }),
    validator('header', v.object({ 'x-csrf-token': v.string() })),
    validator(
      'json',
      v.union([
        v.object({ deleteAll: v.pipe(v.boolean(), v.metadata({ examples: [true] })) }),
        v.object({
          files: v.pipe(
            v.array(v.string()),
            v.metadata({ examples: [['trash/abc', 'trash/def']] }),
          ),
        }),
      ]),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/file/download.php',
    describeRoute({
      tags: ['Files'],
      summary: 'Download a file',
      description:
        'Requires view access (or own-only with ownership). Streams the file with appropriate Content-Type.',
      operationId: 'downloadFile',
      responses: {
        '200': {
          description: 'Binary file',
          content: { 'application/octet-stream': { schema: resolver(v.file()) } },
        },
        '400': { description: 'Invalid folder/file' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not found' },
      },
      security: [{ cookieAuth: [] }],
    }),
    validator('query', v.object({ folder: v.string(), file: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/file/downloadZip.php',
    describeRoute({
      tags: ['Files'],
      summary: 'Queue an archive download',
      description:
        'Queues a background archive build. Requires view access (or own-only with ownership). May be gated by account flag.',
      operationId: 'downloadZip',
      responses: {
        '200': {
          description: 'Archive job queued',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    ok: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
                    token: v.string(),
                    statusUrl: v.string(),
                    downloadUrl: v.string(),
                  }),
                ),
              ),
            },
          },
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '500': { description: 'Internal error' },
      },
      security: [{ cookieAuth: [] }],
    }),
    validator('header', v.object({ 'x-csrf-token': v.string() })),
    validator(
      'json',
      v.object({
        folder: v.pipe(v.string(), v.metadata({ examples: ['root'] })),
        files: v.pipe(v.array(v.string()), v.metadata({ examples: [['a.jpg', 'b.png']] })),
        format: v.optional(
          v.pipe(
            v.picklist(['zip', '7z']),
            v.description('Archive format'),
            v.metadata({ examples: ['zip'] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/file/downloadZipFile.php',
    describeRoute({
      tags: ['Files'],
      summary: 'Download a finished archive by token',
      description: 'Streams the archive once; token is one-shot.',
      operationId: 'downloadZipFile',
      responses: {
        '200': { description: 'Archive stream' },
        '401': { description: 'Unauthorized' },
        '404': { description: 'Not found' },
      },
      security: [{ cookieAuth: [] }],
    }),
    validator('query', v.object({ k: v.string(), name: v.optional(v.string()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/file/extractZip.php',
    describeRoute({
      tags: ['Files'],
      summary: 'Extract archive file(s) into a folder',
      description:
        'Supports ZIP/7Z and RAR extraction via server tools. Requires write access on the target folder.',
      operationId: 'extractZip',
      responses: {
        '200': { description: 'Extraction result (model-defined)' },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '500': { description: 'Internal error' },
      },
      security: [{ cookieAuth: [] }],
    }),
    validator('header', v.object({ 'x-csrf-token': v.string() })),
    validator(
      'json',
      v.object({
        folder: v.pipe(v.string(), v.metadata({ examples: ['root'] })),
        files: v.pipe(
          v.array(v.string()),
          v.metadata({ examples: [['archive.zip', 'archive.7z']] }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/file/getFileList.php',
    describeRoute({
      tags: ['Files'],
      summary: 'List files in a folder',
      description: 'Requires view access (full) or read_own (own-only results).',
      operationId: 'getFileList',
      responses: {
        '200': { description: 'Listing result (model-defined JSON)' },
        '400': { description: 'Invalid folder' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '500': { description: 'Internal error' },
      },
      security: [{ cookieAuth: [] }],
    }),
    validator('query', v.object({ folder: v.string(), sourceId: v.optional(v.string()) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/file/getFileTag.php',
    describeRoute({
      tags: ['Tags'],
      summary: 'Get global file tags',
      description: 'Returns tag metadata for the authenticated session.',
      operationId: 'getFileTag',
      responses: { '200': { description: 'Tags map (model-defined JSON)' } },
    }),
    validator('query', v.partial(v.object({ sourceId: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/file/getShareLinks.php',
    describeRoute({
      tags: ['Shares'],
      summary: 'Get (raw) share links file',
      description: 'Returns the full share links JSON. Requires an authenticated admin session.',
      operationId: 'getShareLinks',
      responses: {
        '200': { description: 'Share links (model-defined JSON)' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ cookieAuth: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/file/getTrashItems.php',
    describeRoute({
      tags: ['Trash'],
      summary: 'List items in Trash (admin only)',
      operationId: 'getTrashItems',
      responses: {
        '200': { description: 'Trash contents (model-defined JSON)' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Admin only' },
        '500': { description: 'Internal error' },
      },
      security: [{ cookieAuth: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/file/moveFiles.php',
    describeRoute({
      tags: ['Files'],
      operationId: 'moveFiles',
      responses: {
        '200': { description: 'Moved' },
        '400': { description: 'Bad Request' },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
      },
      security: [{ cookieAuth: [] }],
    }),
    validator(
      'json',
      v.object({
        source: v.pipe(v.string(), v.metadata({ examples: ['inbox'] })),
        destination: v.pipe(v.string(), v.metadata({ examples: ['archive'] })),
        files: v.array(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/file/renameFile.php',
    describeRoute({
      tags: ['Files'],
      summary: 'Rename a file',
      description: 'Requires write access; non-admins must own the file.',
      operationId: 'renameFile',
      responses: {
        '200': { description: 'Rename result (model-defined)' },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '500': { description: 'Internal error' },
      },
      security: [{ cookieAuth: [] }],
    }),
    validator('header', v.object({ 'x-csrf-token': v.string() })),
    validator(
      'json',
      v.object({
        folder: v.pipe(v.string(), v.metadata({ examples: ['root'] })),
        oldName: v.pipe(v.string(), v.metadata({ examples: ['old.pdf'] })),
        newName: v.pipe(v.string(), v.metadata({ examples: ['new.pdf'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/file/restoreFiles.php',
    describeRoute({
      tags: ['Trash'],
      summary: 'Restore files from Trash (admin only)',
      operationId: 'restoreFiles',
      responses: {
        '200': { description: 'Restore result (model-defined)' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Admin only' },
        '500': { description: 'Internal error' },
      },
      security: [{ cookieAuth: [] }],
    }),
    validator('header', v.object({ 'x-csrf-token': v.string() })),
    validator(
      'json',
      v.object({
        files: v.pipe(v.array(v.string()), v.metadata({ examples: [['trash/12345.json']] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/file/saveFile.php',
    describeRoute({
      tags: ['Files'],
      summary: 'Create or overwrite a file’s content',
      description:
        'Requires write access. Overwrite enforces ownership for non-admins. Certain executable extensions are denied.',
      operationId: 'saveFile',
      responses: {
        '200': { description: 'Save result (model-defined)' },
        '400': { description: 'Invalid input or disallowed extension' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '500': { description: 'Internal error' },
      },
      security: [{ cookieAuth: [] }],
    }),
    validator('header', v.object({ 'x-csrf-token': v.string() })),
    validator(
      'json',
      v.object({
        folder: v.pipe(v.string(), v.metadata({ examples: ['root'] })),
        fileName: v.pipe(v.string(), v.metadata({ examples: ['readme.txt'] })),
        content: v.pipe(v.string(), v.metadata({ examples: ['Hello world'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/file/saveFileTag.php',
    describeRoute({
      tags: ['Tags'],
      summary: 'Save tags for a file (or delete one)',
      description: 'Requires write access and (for non-admins) ownership when modifying.',
      operationId: 'saveFileTag',
      responses: {
        '200': { description: 'Save result (model-defined)' },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '500': { description: 'Internal error' },
      },
      security: [{ cookieAuth: [] }],
    }),
    validator('header', v.object({ 'x-csrf-token': v.string() })),
    validator(
      'json',
      v.object({
        folder: v.pipe(v.string(), v.metadata({ examples: ['root'] })),
        file: v.pipe(v.string(), v.metadata({ examples: ['doc.md'] })),
        sourceId: v.optional(v.pipe(v.string(), v.metadata({ examples: ['local'] }))),
        tags: v.optional(
          v.pipe(
            v.array(
              v.partial(
                v.object({
                  name: v.pipe(v.string(), v.metadata({ examples: ['work'] })),
                  color: v.pipe(v.string(), v.metadata({ examples: ['#ff0000'] })),
                }),
              ),
            ),
            v.metadata({
              examples: [
                [
                  { name: 'work', color: '#ff0000' },
                  { name: 'urgent', color: '#00ff00' },
                ],
              ],
            }),
          ),
        ),
        deleteGlobal: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
        tagToDelete: v.optional(v.pipe(v.nullable(v.string()), v.metadata({ examples: [null] }))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/file/share.php',
    describeRoute({
      tags: ['Shares'],
      summary: 'Download a shared file',
      description:
        'Returns a shared file stream. If a password is required, an HTML prompt is returned.',
      operationId: 'shareFileDownload',
      responses: {
        '200': {
          description: 'File stream or password prompt',
          content: { 'application/octet-stream': {}, 'text/html': {} },
        },
        '400': { description: 'Missing/invalid token' },
        '403': { description: 'Forbidden or expired' },
        '404': { description: 'Not found' },
      },
    }),
    validator(
      'query',
      v.object({
        token: v.string(),
        pass: v.optional(v.string()),
        view: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', enum: [0, 1] }),
            v.transform((input) => Number(input)),
            v.union([v.literal(0), v.literal(1)]),
          ),
        ),
        inline: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', enum: [0, 1] }),
            v.transform((input) => Number(input)),
            v.union([v.literal(0), v.literal(1)]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/file/snippet.php',
    describeRoute({
      tags: ['Files'],
      summary: 'Get a small text snippet from a file for hover previews',
      description:
        'Returns a short UTF-8 text snippet from supported file types (txt, md, csv, code, DOCX, XLSX, PPTX, etc.) for use in quick previews.',
      operationId: 'getFileSnippet',
      responses: {
        '200': {
          description: 'Snippet JSON',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(v.object({ snippet: v.string(), truncated: v.boolean() })),
              ),
            },
          },
        },
        '400': { description: 'Missing/invalid input' },
        '403': { description: 'Forbidden' },
        '404': { description: 'File not found' },
        '500': { description: 'Internal error' },
      },
      security: [{ cookieAuth: [] }],
    }),
    validator('query', v.object({ folder: v.optional(v.string()), file: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/file/thumbnail.php',
    describeRoute({
      tags: ['Files'],
      summary: 'Get a video thumbnail image',
      description: 'Returns a cached JPEG thumbnail for supported video files.',
      operationId: 'getVideoThumbnail',
      responses: {
        '200': {
          description: 'Thumbnail image',
          content: { 'image/jpeg': { schema: resolver(v.file()) } },
        },
        '400': { description: 'Invalid folder/file' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not found' },
      },
      security: [{ cookieAuth: [] }],
    }),
    validator('query', v.object({ folder: v.string(), file: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/file/zipStatus.php',
    describeRoute({
      tags: ['Files'],
      summary: 'Check status of a background archive build',
      description: "Returns status for the authenticated user's token.",
      operationId: 'zipStatus',
      responses: {
        '200': { description: 'Status payload' },
        '401': { description: 'Unauthorized' },
        '404': { description: 'Not found' },
      },
      security: [{ cookieAuth: [] }],
    }),
    validator('query', v.object({ k: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/folder/capabilities.php',
    describeRoute({
      tags: ['Folders'],
      summary: 'Get folder capabilities',
      description: 'Returns effective permissions and capability flags for a folder.',
      operationId: 'getFolderCapabilities',
      responses: {
        '200': { description: 'Capabilities payload' },
        '401': { description: 'Unauthorized' },
      },
      security: [{ cookieAuth: [] }],
    }),
    validator('query', v.partial(v.object({ folder: v.string(), sourceId: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/folder/createFolder.php',
    describeRoute({
      tags: ['Folders'],
      summary: 'Create a new folder',
      description:
        'Requires authentication, CSRF token, and write access to the parent folder. Seeds ACL owner.',
      operationId: 'createFolder',
      responses: {
        '200': { description: 'Creation result (model-defined JSON)' },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '405': { description: 'Method not allowed' },
      },
      security: [{ cookieAuth: [] }],
    }),
    validator('header', v.object({ 'x-csrf-token': v.string() })),
    validator(
      'json',
      v.object({
        folderName: v.pipe(v.string(), v.metadata({ examples: ['reports'] })),
        parent: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Parent folder (default root)'),
            v.metadata({ examples: ['root'] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/folder/createShareFolderLink.php',
    describeRoute({
      tags: ['Shared Folders'],
      summary: 'Create a share link for a folder',
      description:
        'Requires authentication, CSRF token, and share permission. Non-admins must own the folder (unless bypass) and cannot share root.',
      operationId: 'createShareFolderLink',
      responses: {
        '200': {
          description: 'Share folder link created',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    token: v.pipe(v.string(), v.metadata({ examples: ['sf_abc123'] })),
                    link: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['/api/folder/shareFolder.php?token=sf_abc123'] }),
                    ),
                    expires: v.pipe(
                      v.pipe(v.number(), v.integer()),
                      v.metadata({ examples: [1700000000] }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
      },
      security: [{ cookieAuth: [] }],
    }),
    validator('header', v.object({ 'x-csrf-token': v.string() })),
    validator(
      'json',
      v.object({
        folder: v.pipe(v.string(), v.metadata({ examples: ['team/reports'] })),
        expirationValue: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [60] })),
        ),
        expirationUnit: v.optional(
          v.pipe(
            v.picklist(['seconds', 'minutes', 'hours', 'days']),
            v.metadata({ examples: ['minutes'] }),
          ),
        ),
        password: v.optional(v.pipe(v.string(), v.metadata({ examples: [''] }))),
        allowUpload: v.optional(
          v.pipe(v.union([v.literal(0), v.literal(1)]), v.metadata({ examples: [0] })),
        ),
        allowSubfolders: v.optional(
          v.pipe(v.union([v.literal(0), v.literal(1)]), v.metadata({ examples: [0] })),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/folder/deleteFolder.php',
    describeRoute({
      tags: ['Folders'],
      summary: 'Delete a folder',
      description:
        'Requires authentication, CSRF token, write scope, and (for non-admins) folder ownership.',
      operationId: 'deleteFolder',
      responses: {
        '200': { description: 'Deletion result (model-defined JSON)' },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '405': { description: 'Method not allowed' },
      },
      security: [{ cookieAuth: [] }],
    }),
    validator('header', v.object({ 'x-csrf-token': v.string() })),
    validator(
      'json',
      v.object({
        folder: v.pipe(v.string(), v.metadata({ examples: ['userA/reports'] })),
        sourceId: v.optional(v.pipe(v.string(), v.metadata({ examples: ['local'] }))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/folder/deleteShareFolderLink.php',
    describeRoute({
      tags: ['Shared Folders', 'Admin'],
      summary: 'Delete a shared-folder link by token (admin only)',
      description: 'Requires authentication, CSRF token, and admin privileges.',
      operationId: 'deleteShareFolderLink',
      responses: {
        '200': { description: 'Deleted' },
        '400': { description: 'No token provided' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Admin only' },
        '404': { description: 'Not found' },
      },
      security: [{ cookieAuth: [] }],
    }),
    validator('header', v.object({ 'x-csrf-token': v.string() })),
    validator(
      'json',
      v.object({ token: v.pipe(v.string(), v.metadata({ examples: ['sf_abc123'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/folder/downloadSharedFile.php',
    describeRoute({
      tags: ['Shared Folders'],
      summary: 'Download a file from a shared folder (by token)',
      description: 'Public endpoint; validates token and file name, then streams the file.',
      operationId: 'downloadSharedFile',
      responses: {
        '200': {
          description: 'Binary file',
          content: { 'application/octet-stream': { schema: resolver(v.file()) } },
        },
        '400': { description: 'Invalid input' },
        '403': { description: 'Password required' },
        '404': { description: 'Not found' },
      },
    }),
    validator(
      'query',
      v.object({
        token: v.string(),
        pass: v.optional(v.string()),
        file: v.optional(v.string()),
        path: v.optional(v.string()),
        inline: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', enum: [0, 1] }),
            v.transform((input) => Number(input)),
            v.union([v.literal(0), v.literal(1)]),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/folder/downloadSharedFolder.php',
    describeRoute({
      tags: ['Shared Folders'],
      summary: 'Download a shared folder as a ZIP',
      description: 'Public endpoint; validates token/path and streams a ZIP archive.',
      operationId: 'downloadSharedFolder',
      responses: {
        '200': {
          description: 'ZIP archive',
          content: { 'application/zip': { schema: resolver(v.file()) } },
        },
        '400': { description: 'Invalid input' },
        '403': { description: 'Password required' },
        '404': { description: 'Not found' },
      },
    }),
    validator(
      'query',
      v.object({ token: v.string(), pass: v.optional(v.string()), path: v.optional(v.string()) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/folder/encryptionJobStart.php',
    describeRoute({
      tags: ['Folders'],
      summary: 'Start folder encryption/decryption job',
      description: 'Queues an encryption or decryption job for a folder.',
      operationId: 'startFolderEncryptionJob',
      responses: {
        '200': { description: 'Job started' },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '405': { description: 'Method not allowed' },
        '409': { description: 'Conflict' },
        '500': { description: 'Server error' },
      },
      security: [{ cookieAuth: [] }],
    }),
    validator('header', v.object({ 'x-csrf-token': v.string() })),
    validator(
      'json',
      v.object({
        folder: v.pipe(v.string(), v.metadata({ examples: ['team/reports'] })),
        mode: v.picklist(['encrypt', 'decrypt']),
        totalFiles: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
        ),
        totalBytes: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/folder/encryptionJobStatus.php',
    describeRoute({
      tags: ['Folders'],
      summary: 'Get folder encryption job status',
      operationId: 'getFolderEncryptionJobStatus',
      responses: {
        '200': { description: 'Job status' },
        '400': { description: 'Invalid job id' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Job not found' },
        '500': { description: 'Server error' },
      },
      security: [{ cookieAuth: [] }],
    }),
    validator('query', v.object({ jobId: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/folder/encryptionJobTick.php',
    describeRoute({
      tags: ['Folders'],
      summary: 'Process encryption job tick',
      description: 'Processes a small batch for an active encryption/decryption job.',
      operationId: 'tickFolderEncryptionJob',
      responses: {
        '200': { description: 'Tick result' },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Job not found' },
        '405': { description: 'Method not allowed' },
        '500': { description: 'Server error' },
      },
      security: [{ cookieAuth: [] }],
    }),
    validator('header', v.object({ 'x-csrf-token': v.string() })),
    validator(
      'json',
      v.object({
        jobId: v.pipe(v.string(), v.metadata({ examples: ['a1b2c3d4e5f6'] })),
        maxFiles: v.optional(
          v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [2] })),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/folder/encryptionPlan.php',
    describeRoute({
      tags: ['Folders'],
      summary: 'Plan folder encryption/decryption',
      description: 'Scans a folder to estimate file/byte counts for encryption jobs.',
      operationId: 'planFolderEncryption',
      responses: {
        '200': { description: 'Plan result' },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '409': { description: 'Conflict' },
        '500': { description: 'Server error' },
      },
      security: [{ cookieAuth: [] }],
    }),
    validator(
      'query',
      v.partial(v.object({ folder: v.string(), mode: v.picklist(['encrypt', 'decrypt']) })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/folder/getFolderColors.php',
    describeRoute({
      tags: ['Folders'],
      summary: 'Get folder color map',
      operationId: 'getFolderColors',
      responses: {
        '200': { description: 'Folder color map' },
        '401': { description: 'Unauthorized' },
        '500': { description: 'Server error' },
      },
      security: [{ cookieAuth: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/folder/getFolderEncryption.php',
    describeRoute({
      tags: ['Folders'],
      summary: 'Get folder encryption capabilities',
      operationId: 'getFolderEncryption',
      responses: {
        '200': { description: 'Encryption capability payload' },
        '401': { description: 'Unauthorized' },
      },
      security: [{ cookieAuth: [] }],
    }),
    validator('query', v.partial(v.object({ folder: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/folder/getFolderList.php',
    describeRoute({
      tags: ['Folders'],
      summary: 'List folders (optionally under a parent)',
      description:
        'Requires authentication. Non-admins see folders for which they have full view or own-only access.',
      operationId: 'getFolderList',
      responses: {
        '200': {
          description: 'List of folders',
          content: {
            'application/json': {
              schema: resolver(
                v.array(
                  v.partial(
                    v.object({
                      folder: v.pipe(v.string(), v.metadata({ examples: ['team/reports'] })),
                      fileCount: v.pipe(
                        v.pipe(v.number(), v.integer()),
                        v.metadata({ examples: [12] }),
                      ),
                      metadataFile: v.pipe(
                        v.string(),
                        v.metadata({ examples: ['/path/to/meta.json'] }),
                      ),
                    }),
                  ),
                ),
              ),
            },
          },
        },
        '400': { description: 'Invalid folder' },
        '401': { description: 'Unauthorized' },
      },
      security: [{ cookieAuth: [] }],
    }),
    validator('query', v.partial(v.object({ folder: v.string(), sourceId: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/folder/getShareFolderLinks.php',
    describeRoute({
      tags: ['Shared Folders', 'Admin'],
      summary: 'List active shared-folder links (admin only)',
      description: 'Returns all non-expired shared-folder links. Admin-only.',
      operationId: 'getShareFolderLinks',
      responses: {
        '200': { description: 'Active share-folder links (model-defined JSON)' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Admin only' },
      },
      security: [{ cookieAuth: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/folder/isEmpty.php',
    describeRoute({
      tags: ['Folders'],
      summary: 'Check if folder is empty',
      description: 'ACL-aware check used for folder tree icons.',
      operationId: 'folderIsEmpty',
      responses: {
        '200': { description: 'Stats payload' },
        '401': { description: 'Unauthorized' },
      },
      security: [{ cookieAuth: [] }],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          folder: v.string(),
          sourceId: v.string(),
          deep: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
          depth: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/folder/listChildren.php',
    describeRoute({
      tags: ['Folders'],
      summary: 'List folder children',
      description: 'Returns a paged list of child folders for tree navigation.',
      operationId: 'listFolderChildren',
      responses: {
        '200': { description: 'Child list payload' },
        '401': { description: 'Unauthorized' },
      },
      security: [{ cookieAuth: [] }],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          folder: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 2000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(2000),
          ),
          cursor: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/folder/moveFolder.php',
    describeRoute({
      tags: ['Folders'],
      summary: 'Move or copy a folder',
      description: 'Moves (default) or copies a folder into a destination folder.',
      operationId: 'moveFolder',
      responses: {
        '200': { description: 'Move result (model-defined JSON)' },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '405': { description: 'Method not allowed' },
        '500': { description: 'Server error' },
      },
      security: [{ cookieAuth: [] }],
    }),
    validator('header', v.object({ 'x-csrf-token': v.string() })),
    validator(
      'json',
      v.object({
        source: v.pipe(v.string(), v.metadata({ examples: ['team/q1'] })),
        destination: v.pipe(v.string(), v.metadata({ examples: ['archive'] })),
        mode: v.optional(v.pipe(v.string(), v.metadata({ examples: ['move'] }))),
        sourceId: v.optional(v.pipe(v.string(), v.metadata({ examples: ['local'] }))),
        destSourceId: v.optional(v.pipe(v.string(), v.metadata({ examples: ['s3-main'] }))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/folder/renameFolder.php',
    describeRoute({
      tags: ['Folders'],
      summary: 'Rename or move a folder',
      description:
        'Requires authentication, CSRF token, scope checks on old and new paths, and (for non-admins) ownership of the source folder.',
      operationId: 'renameFolder',
      responses: {
        '200': { description: 'Rename result (model-defined JSON)' },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '405': { description: 'Method not allowed' },
      },
      security: [{ cookieAuth: [] }],
    }),
    validator('header', v.object({ 'x-csrf-token': v.string() })),
    validator(
      'json',
      v.object({
        oldFolder: v.pipe(v.string(), v.metadata({ examples: ['team/q1'] })),
        newFolder: v.pipe(v.string(), v.metadata({ examples: ['team/quarter-1'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/folder/saveFolderColor.php',
    describeRoute({
      tags: ['Folders'],
      summary: 'Save folder color',
      description: 'Sets or clears a custom folder color.',
      operationId: 'saveFolderColor',
      responses: {
        '200': { description: 'Save result' },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '405': { description: 'Method not allowed' },
        '500': { description: 'Server error' },
      },
      security: [{ cookieAuth: [] }],
    }),
    validator('header', v.object({ 'x-csrf-token': v.string() })),
    validator(
      'json',
      v.object({
        folder: v.pipe(v.string(), v.metadata({ examples: ['team/reports'] })),
        color: v.optional(
          v.pipe(
            v.nullable(v.string()),
            v.description('Empty string clears'),
            v.metadata({ examples: ['#ff9900'] }),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/folder/setFolderEncryption.php',
    describeRoute({
      tags: ['Folders'],
      summary: 'Set folder encryption state',
      description: 'Enables or disables folder encryption (v1 compatibility).',
      operationId: 'setFolderEncryption',
      responses: {
        '200': { description: 'Update result' },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Folder not found' },
        '409': { description: 'Conflict' },
        '500': { description: 'Server error' },
      },
      security: [{ cookieAuth: [] }],
    }),
    validator('header', v.object({ 'x-csrf-token': v.string() })),
    validator(
      'json',
      v.object({
        folder: v.pipe(v.string(), v.metadata({ examples: ['team/reports'] })),
        encrypted: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/folder/shareFolder.php',
    describeRoute({
      tags: ['Shared Folders'],
      summary: 'Open a shared folder by token (HTML UI)',
      description:
        'If the share is password-protected and no password is supplied, an HTML password form is returned. Otherwise renders an HTML listing with optional upload form.',
      operationId: 'shareFolder',
      responses: {
        '200': {
          description: 'HTML page (password form or folder listing)',
          content: { 'text/html': {} },
        },
        '400': { description: 'Missing/invalid token' },
        '403': { description: 'Forbidden or wrong password' },
      },
    }),
    validator(
      'query',
      v.object({
        token: v.string(),
        pass: v.optional(v.string()),
        path: v.optional(v.string()),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/folder/uploadToSharedFolder.php',
    describeRoute({
      tags: ['Shared Folders'],
      summary: 'Upload a file into a shared folder (by token)',
      description:
        'Public form-upload endpoint. Only allowed when the share link has uploads enabled. On success responds with a redirect to the share page.',
      operationId: 'uploadToSharedFolder',
      responses: {
        '302': { description: 'Redirect to /api/folder/shareFolder.php?token=...' },
        '400': { description: 'Upload error or invalid input' },
        '405': { description: 'Method not allowed' },
      },
    }),
    validator(
      'form',
      v.object({
        token: v.pipe(v.string(), v.description('Share token')),
        pass: v.optional(v.pipe(v.string(), v.description('Share password (if required)'))),
        path: v.optional(
          v.pipe(v.string(), v.description('Optional subfolder path within the shared folder')),
        ),
        fileToUpload: v.pipe(v.file(), v.description('File to upload')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/media/getProgress.php',
    describeRoute({
      tags: ['Media'],
      summary: 'Get media playback progress',
      operationId: 'getMediaProgress',
      responses: {
        '200': { description: 'Progress state' },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '500': { description: 'Server error' },
      },
      security: [{ cookieAuth: [] }],
    }),
    validator('query', v.object({ folder: v.string(), file: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/media/getViewedMap.php',
    describeRoute({
      tags: ['Media'],
      summary: 'Get viewed media map',
      operationId: 'getViewedMediaMap',
      responses: {
        '200': { description: 'Viewed map' },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '500': { description: 'Server error' },
      },
      security: [{ cookieAuth: [] }],
    }),
    validator('query', v.partial(v.object({ folder: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/media/updateProgress.php',
    describeRoute({
      tags: ['Media'],
      summary: 'Update media playback progress',
      operationId: 'updateMediaProgress',
      responses: {
        '200': { description: 'Update result' },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '500': { description: 'Server error' },
      },
      security: [{ cookieAuth: [] }],
    }),
    validator('header', v.object({ 'x-csrf-token': v.string() })),
    validator(
      'json',
      v.object({
        folder: v.pipe(v.string(), v.metadata({ examples: ['root'] })),
        file: v.pipe(v.string(), v.metadata({ examples: ['video.mp4'] })),
        seconds: v.optional(
          v.pipe(
            v.pipe(
              v.number(),
              v.minValue(-3.4028234663852886e38),
              v.maxValue(3.4028234663852886e38),
            ),
            v.metadata({ examples: [42.5] }),
          ),
        ),
        duration: v.optional(
          v.pipe(
            v.nullable(
              v.pipe(
                v.number(),
                v.minValue(-3.4028234663852886e38),
                v.maxValue(3.4028234663852886e38),
              ),
            ),
            v.metadata({ examples: [3600] }),
          ),
        ),
        completed: v.optional(v.nullable(v.boolean())),
        clear: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/onlyoffice/callback.php',
    describeRoute({
      tags: ['ONLYOFFICE'],
      summary: 'ONLYOFFICE save callback',
      responses: { '200': { description: 'OK / error JSON' } },
    }),
    validator('query', v.partial(v.object({ sourceId: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/onlyoffice/config.php',
    describeRoute({
      tags: ['ONLYOFFICE'],
      summary: 'Get editor config for a file (signed URLs, callback)',
      responses: {
        '200': { description: 'Editor config' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Disabled / Not found' },
      },
    }),
    validator(
      'query',
      v.partial(v.object({ folder: v.string(), file: v.string(), sourceId: v.string() })),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/onlyoffice/signed-download.php',
    describeRoute({
      tags: ['ONLYOFFICE'],
      summary: 'Serve a signed file blob to ONLYOFFICE',
      responses: {
        '200': { description: 'File stream' },
        '403': { description: 'Signature/expiry invalid' },
      },
    }),
    validator('query', v.object({ tok: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/onlyoffice/status.php',
    describeRoute({
      tags: ['ONLYOFFICE'],
      summary: 'ONLYOFFICE availability & supported extensions',
      responses: { '200': { description: 'Status JSON' } },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pro/audit/exportCsv.php',
    describeRoute({
      tags: ['Pro'],
      summary: 'Export audit log as CSV',
      description: 'Exports audit log entries as CSV.',
      operationId: 'proAuditExportCsv',
      responses: {
        '200': { description: 'CSV stream', content: { 'text/csv': {} } },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden or Pro required' },
        '500': { description: 'Server error' },
      },
      security: [{ cookieAuth: [] }],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          folder: v.string(),
          user: v.string(),
          action: v.string(),
          source: v.string(),
          storage: v.string(),
          from: v.string(),
          to: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 5000 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(5000),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pro/audit/list.php',
    describeRoute({
      tags: ['Pro'],
      summary: 'List audit log entries',
      description: 'Returns audit log entries for admins, or for a specific folder when non-admin.',
      operationId: 'proAuditList',
      responses: {
        '200': { description: 'Audit list payload' },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden or Pro required' },
      },
      security: [{ cookieAuth: [] }],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          folder: v.string(),
          user: v.string(),
          action: v.string(),
          source: v.string(),
          storage: v.string(),
          from: v.string(),
          to: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1, maximum: 500 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
            v.maxValue(500),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pro/diskUsageChildren.php',
    describeRoute({
      tags: ['Pro'],
      summary: 'Get disk usage children',
      description: 'Returns per-folder usage children for the storage explorer (Pro).',
      operationId: 'proDiskUsageChildren',
      responses: {
        '200': { description: 'Children payload' },
        '403': { description: 'Forbidden or Pro required' },
        '404': { description: 'Snapshot not found' },
        '500': { description: 'Server error' },
      },
      security: [{ cookieAuth: [] }],
    }),
    validator('query', v.partial(v.object({ folder: v.string(), sourceId: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pro/diskUsageDeleteFilePermanent.php',
    describeRoute({
      tags: ['Pro'],
      summary: 'Permanently delete a file',
      description: 'Deletes a single file from storage explorer (Pro, admin).',
      operationId: 'proDiskUsageDeleteFilePermanent',
      responses: {
        '200': { description: 'Delete result' },
        '400': { description: 'Invalid input' },
        '403': { description: 'Forbidden or Pro required' },
        '405': { description: 'Method not allowed' },
        '500': { description: 'Server error' },
      },
      security: [{ cookieAuth: [] }],
    }),
    validator('header', v.object({ 'x-csrf-token': v.string() })),
    validator(
      'json',
      v.object({
        folder: v.optional(v.pipe(v.string(), v.metadata({ examples: ['root'] }))),
        name: v.pipe(v.string(), v.metadata({ examples: ['large.zip'] })),
        sourceId: v.optional(v.pipe(v.string(), v.metadata({ examples: ['local'] }))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pro/diskUsageDeleteFolderRecursive.php',
    describeRoute({
      tags: ['Pro'],
      summary: 'Permanently delete a folder',
      description: 'Recursively deletes a folder from storage explorer (Pro, admin).',
      operationId: 'proDiskUsageDeleteFolderRecursive',
      responses: {
        '200': { description: 'Delete result' },
        '400': { description: 'Invalid input' },
        '403': { description: 'Forbidden or Pro required' },
        '405': { description: 'Method not allowed' },
        '500': { description: 'Server error' },
      },
      security: [{ cookieAuth: [] }],
    }),
    validator('header', v.object({ 'x-csrf-token': v.string() })),
    validator(
      'json',
      v.object({
        folder: v.pipe(v.string(), v.metadata({ examples: ['team/archive'] })),
        sourceId: v.optional(v.pipe(v.string(), v.metadata({ examples: ['local'] }))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pro/diskUsageTopFiles.php',
    describeRoute({
      tags: ['Pro'],
      summary: 'Get top files by size',
      description: 'Returns the largest files across the instance (Pro).',
      operationId: 'proDiskUsageTopFiles',
      responses: {
        '200': { description: 'Top files payload' },
        '403': { description: 'Forbidden or Pro required' },
        '404': { description: 'Snapshot not found' },
        '500': { description: 'Server error' },
      },
      security: [{ cookieAuth: [] }],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
          sourceId: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pro/groups/list.php',
    describeRoute({
      tags: ['Pro'],
      summary: 'List Pro groups',
      description: 'Returns user groups defined in FileRise Pro.',
      operationId: 'proGroupsList',
      responses: {
        '200': { description: 'Groups payload' },
        '400': { description: 'Invalid input' },
        '403': { description: 'Forbidden or Pro required' },
        '500': { description: 'Server error' },
      },
      security: [{ cookieAuth: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pro/groups/save.php',
    describeRoute({
      tags: ['Pro'],
      summary: 'Save Pro groups',
      description: 'Saves group definitions in FileRise Pro.',
      operationId: 'proGroupsSave',
      responses: {
        '200': { description: 'Save result' },
        '400': { description: 'Invalid input' },
        '403': { description: 'Forbidden or Pro required' },
        '405': { description: 'Method not allowed' },
        '500': { description: 'Server error' },
      },
      security: [{ cookieAuth: [] }],
    }),
    validator('header', v.object({ 'x-csrf-token': v.string() })),
    validator('json', v.object({ groups: v.object({}) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pro/portals/get.php',
    describeRoute({
      tags: ['Pro'],
      summary: 'Get portal by slug',
      description: 'Returns portal metadata (public).',
      operationId: 'proPortalsGet',
      responses: {
        '200': { description: 'Portal payload' },
        '404': { description: 'Portal not found' },
      },
    }),
    validator('query', v.object({ slug: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pro/portals/list.php',
    describeRoute({
      tags: ['Pro'],
      summary: 'List portals',
      description: 'Returns all portals (admin only, Pro).',
      operationId: 'proPortalsList',
      responses: {
        '200': { description: 'Portals payload' },
        '400': { description: 'Invalid input' },
        '403': { description: 'Forbidden or Pro required' },
        '500': { description: 'Server error' },
      },
      security: [{ cookieAuth: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pro/portals/publicMeta.php',
    describeRoute({
      tags: ['Pro'],
      summary: 'Get public portal metadata',
      description: 'Returns the public metadata needed for the portal login page.',
      operationId: 'proPortalsPublicMeta',
      responses: {
        '200': { description: 'Public portal payload' },
        '400': { description: 'Missing slug' },
        '404': { description: 'Portal not found or Pro inactive' },
        '410': { description: 'Portal expired' },
        '500': { description: 'Server error' },
      },
    }),
    validator('query', v.object({ slug: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pro/portals/save.php',
    describeRoute({
      tags: ['Pro'],
      summary: 'Save portals',
      description: 'Saves portal definitions (admin only, Pro).',
      operationId: 'proPortalsSave',
      responses: {
        '200': { description: 'Save result' },
        '400': { description: 'Invalid input' },
        '403': { description: 'Forbidden or Pro required' },
        '405': { description: 'Method not allowed' },
        '500': { description: 'Server error' },
      },
      security: [{ cookieAuth: [] }],
    }),
    validator('header', v.object({ 'x-csrf-token': v.string() })),
    validator('json', v.object({ portals: v.object({}) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pro/portals/submissions.php',
    describeRoute({
      tags: ['Pro'],
      summary: 'List portal submissions',
      description: 'Returns submissions for a portal (admin only, Pro).',
      operationId: 'proPortalsSubmissions',
      responses: {
        '200': { description: 'Submissions payload' },
        '400': { description: 'Missing slug' },
        '403': { description: 'Forbidden or Pro required' },
        '500': { description: 'Server error' },
      },
      security: [{ cookieAuth: [] }],
    }),
    validator('query', v.object({ slug: v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pro/portals/submitForm.php',
    describeRoute({
      tags: ['Pro'],
      summary: 'Submit portal form',
      description: 'Submits a portal form payload (requires auth, Pro).',
      operationId: 'proPortalsSubmitForm',
      responses: {
        '200': { description: 'Submission saved' },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden or Pro required' },
        '405': { description: 'Method not allowed' },
        '500': { description: 'Server error' },
      },
      security: [{ cookieAuth: [] }],
    }),
    validator('header', v.object({ 'x-csrf-token': v.string() })),
    validator(
      'json',
      v.object({
        slug: v.pipe(v.string(), v.metadata({ examples: ['client-portal'] })),
        form: v.partial(
          v.object({
            name: v.pipe(v.string(), v.metadata({ examples: ['Jane Doe'] })),
            email: v.pipe(v.string(), v.metadata({ examples: ['jane@example.com'] })),
            reference: v.pipe(v.string(), v.metadata({ examples: ['PO-123'] })),
            notes: v.pipe(v.string(), v.metadata({ examples: ['Please review'] })),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pro/portals/uploadLogo.php',
    describeRoute({
      tags: ['Pro'],
      summary: 'Upload portal logo',
      description: 'Uploads a portal logo image (admin only, Pro).',
      operationId: 'proPortalsUploadLogo',
      responses: {
        '200': { description: 'Upload result' },
        '400': { description: 'Invalid input' },
        '403': { description: 'Forbidden or Pro required' },
        '500': { description: 'Server error' },
      },
      security: [{ cookieAuth: [] }],
    }),
    validator('header', v.object({ 'x-csrf-token': v.string() })),
    validator(
      'form',
      v.object({
        portal_logo: v.file(),
        slug: v.optional(v.pipe(v.string(), v.metadata({ examples: ['client-portal'] }))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/pro/search/query.php',
    describeRoute({
      tags: ['Pro'],
      summary: 'Search files (Pro)',
      description: 'Searches across folders using the Pro search index.',
      operationId: 'proSearchQuery',
      responses: {
        '200': { description: 'Search results' },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden or Pro required' },
        '503': { description: 'Search disabled' },
      },
      security: [{ cookieAuth: [] }],
    }),
    validator(
      'query',
      v.partial(
        v.object({
          q: v.string(),
          limit: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer', minimum: 1 }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(1),
          ),
          sourceId: v.string(),
          force: v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/pro/uploadBrandLogo.php',
    describeRoute({
      tags: ['Pro'],
      summary: 'Upload branding logo',
      description: 'Uploads a branding logo image (admin only, Pro).',
      operationId: 'proUploadBrandLogo',
      responses: {
        '200': { description: 'Upload result' },
        '400': { description: 'Invalid input' },
        '403': { description: 'Forbidden or Pro required' },
        '500': { description: 'Server error' },
      },
      security: [{ cookieAuth: [] }],
    }),
    validator('header', v.object({ 'x-csrf-token': v.string() })),
    validator('form', v.object({ brand_logo: v.file() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/profile/changePassword.php',
    describeRoute({
      tags: ['Users'],
      summary: 'Change user password',
      description:
        'Allows an authenticated user to change their password by verifying the old password and updating to a new one.',
      operationId: 'changePassword',
      responses: {
        '200': {
          description: 'Password updated successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    success: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['Password updated successfully.'] }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Invalid CSRF token' },
        '405': { description: 'Method not allowed' },
      },
      security: [{ cookieAuth: [] }],
    }),
    validator('header', v.object({ 'x-csrf-token': v.string() })),
    validator(
      'json',
      v.object({
        oldPassword: v.pipe(v.string(), v.metadata({ examples: ['oldpass123'] })),
        newPassword: v.pipe(v.string(), v.metadata({ examples: ['newpass456'] })),
        confirmPassword: v.pipe(v.string(), v.metadata({ examples: ['newpass456'] })),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/profile/getCurrentUser.php',
    describeRoute({
      tags: ['Users'],
      operationId: 'getCurrentUser',
      responses: {
        '200': {
          description: 'Current user',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  username: v.pipe(v.string(), v.metadata({ examples: ['ryan'] })),
                  isAdmin: v.boolean(),
                  totp_enabled: v.boolean(),
                  profile_picture: v.pipe(
                    v.string(),
                    v.metadata({ examples: ['/api/public/profilePic.php?file=ryan.png'] }),
                  ),
                }),
              ),
            },
          },
        },
        '401': UnauthorizedResponse,
      },
      security: [{ cookieAuth: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/profile/getUserPermissions.php',
    describeRoute({
      tags: ['Users'],
      summary: 'Retrieve user permissions',
      description:
        'Returns the permissions for the current user, or all permissions if the user is an admin.',
      operationId: 'getUserPermissions',
      responses: {
        '200': {
          description: 'Successful response with user permissions',
          content: { 'application/json': { schema: resolver(v.object({})) } },
        },
        '401': { description: 'Unauthorized' },
      },
      security: [{ cookieAuth: [] }],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/profile/totp_disable.php',
    describeRoute({
      tags: ['TOTP'],
      summary: 'Disable TOTP for the authenticated user',
      description:
        'Clears the TOTP secret from the users file for the current user. Accepts PUT or POST.',
      operationId: 'disableTOTP',
      responses: {
        '200': {
          description: 'TOTP disabled successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    success: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
                    message: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['TOTP disabled successfully.'] }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': { description: 'Missing username' },
        '403': { description: 'Not authenticated or invalid CSRF token' },
        '405': { description: 'Method not allowed' },
        '500': { description: 'Failed to disable TOTP' },
      },
      security: [{ cookieAuth: [] }],
    }),
    validator('header', v.object({ 'x-csrf-token': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/profile/totp_recover.php',
    describeRoute({
      tags: ['TOTP'],
      summary: 'Recover TOTP',
      description: 'Verifies a recovery code to disable TOTP and finalize login.',
      operationId: 'recoverTOTP',
      responses: {
        '200': {
          description: 'Recovery successful',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({ status: v.pipe(v.string(), v.metadata({ examples: ['ok'] })) }),
                ),
              ),
            },
          },
        },
        '400': { description: 'Invalid input or recovery code' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Invalid CSRF token' },
        '405': { description: 'Method not allowed' },
        '429': { description: 'Too many attempts' },
      },
      security: [{ cookieAuth: [] }],
    }),
    validator('header', v.object({ 'x-csrf-token': v.string() })),
    validator(
      'json',
      v.object({ recovery_code: v.pipe(v.string(), v.metadata({ examples: ['ABC123DEF456'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/profile/totp_saveCode.php',
    describeRoute({
      tags: ['TOTP'],
      summary: 'Generate and save a new TOTP recovery code',
      description:
        'Generates a new TOTP recovery code for the authenticated user, stores its hash, and returns the plain text recovery code.',
      operationId: 'totpSaveCode',
      responses: {
        '200': {
          description: 'Recovery code generated successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    status: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
                    recoveryCode: v.pipe(v.string(), v.metadata({ examples: ['ABC123DEF456'] })),
                  }),
                ),
              ),
            },
          },
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Invalid CSRF token or unauthorized' },
        '405': { description: 'Method not allowed' },
        '500': { description: 'Server error' },
      },
      security: [{ cookieAuth: [] }],
    }),
    validator('header', v.object({ 'x-csrf-token': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/profile/totp_setup.php',
    describeRoute({
      tags: ['TOTP'],
      summary: 'Set up TOTP and generate a QR code',
      description:
        'Generates (or retrieves) the TOTP secret for the user and builds a QR code image for scanning.',
      operationId: 'setupTOTP',
      responses: {
        '200': { description: 'QR code image for TOTP setup', content: { 'image/png': {} } },
        '400': { description: 'Missing username' },
        '403': { description: 'Not authorized or invalid CSRF token' },
        '500': { description: 'Server error' },
      },
      security: [{ cookieAuth: [] }],
    }),
    validator('header', v.object({ 'x-csrf-token': v.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/profile/totp_verify.php',
    describeRoute({
      tags: ['TOTP'],
      summary: 'Verify TOTP code',
      description:
        'Verifies a TOTP code and completes login for pending users or validates TOTP for setup verification.',
      operationId: 'verifyTOTP',
      responses: {
        '200': {
          description: 'TOTP successfully verified',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    status: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
                    message: v.pipe(v.string(), v.metadata({ examples: ['Login successful'] })),
                  }),
                ),
              ),
            },
          },
        },
        '400': { description: 'Bad Request (e.g., invalid input)' },
        '403': { description: 'Not authenticated or invalid CSRF token' },
        '429': { description: 'Too many attempts. Try again later.' },
      },
      security: [{ cookieAuth: [] }],
    }),
    validator('header', v.object({ 'x-csrf-token': v.string() })),
    validator(
      'json',
      v.object({ totp_code: v.pipe(v.string(), v.metadata({ examples: ['123456'] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/profile/updateUserPanel.php',
    describeRoute({
      tags: ['Users'],
      summary: 'Update user panel settings',
      description:
        'Updates user panel settings. Accessible to authenticated users. Accepts PUT or POST.',
      operationId: 'updateUserPanel',
      responses: {
        '200': {
          description: 'User panel updated successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    success: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['User panel updated: TOTP disabled'] }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Invalid CSRF token' },
        '405': { description: 'Method not allowed' },
      },
      security: [{ cookieAuth: [] }],
    }),
    validator('header', v.object({ 'x-csrf-token': v.string() })),
    validator(
      'json',
      v.object({ totp_enabled: v.pipe(v.boolean(), v.metadata({ examples: [false] })) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/profile/uploadPicture.php',
    describeRoute({
      tags: ['Users'],
      summary: "Upload or replace the current user's profile picture",
      description:
        'Accepts a single image file (JPEG, PNG, or GIF) up to 2&nbsp;MB. Requires a valid session cookie and CSRF token.',
      operationId: 'uploadProfilePicture',
      responses: {
        '200': {
          description: 'Profile picture updated.',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  success: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
                  url: v.pipe(
                    v.string(),
                    v.metadata({
                      examples: ['/api/public/profilePic.php?file=alice_9f3c2e1a8bcd.png'],
                    }),
                  ),
                }),
              ),
            },
          },
        },
        '400': { description: 'No file uploaded, invalid file type, or file too large.' },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '500': { description: 'Server error while saving the picture.' },
      },
      security: [{ cookieAuth: [] }],
    }),
    validator('header', v.object({ 'x-csrf-token': v.string() })),
    validator(
      'form',
      v.object({
        profile_picture: v.pipe(
          v.file(),
          v.description('JPEG, PNG, or GIF image. Max size: 2 MB.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/public/siteConfig.php',
    describeRoute({
      tags: ['Config'],
      summary: 'Get public site configuration',
      description: 'Returns the public site configuration used by the frontend.',
      operationId: 'getSiteConfig',
      responses: {
        '200': { description: 'Site config payload' },
        '500': { description: 'Server error' },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/upload/checkExisting.php',
    describeRoute({
      tags: ['Uploads'],
      summary: 'Check for existing files before upload',
      description: 'Checks whether the provided relative paths already exist in the target folder.',
      operationId: 'checkUploadExisting',
      responses: {
        '200': {
          description: 'Existing files',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    existing: v.array(
                      v.partial(
                        v.object({
                          path: v.string(),
                          size: v.nullable(
                            v.pipe(
                              v.union([
                                v.bigint(),
                                v.pipe(v.number(), v.integer()),
                                v.pipe(v.string(), v.regex(/^-?\d+$/)),
                              ]),
                              v.transform((input) => BigInt(input)),
                              v.minValue(-9223372036854775808n),
                              v.maxValue(9223372036854775807n),
                            ),
                          ),
                          sameSize: v.nullable(v.boolean()),
                        }),
                      ),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': { description: 'Invalid input' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Invalid CSRF token' },
      },
      security: [{ cookieAuth: [] }],
    }),
    validator(
      'json',
      v.object({
        folder: v.pipe(v.string(), v.metadata({ examples: ['root'] })),
        sourceId: v.optional(v.pipe(v.string(), v.metadata({ examples: ['local'] }))),
        files: v.array(
          v.object({
            path: v.pipe(v.string(), v.metadata({ examples: ['team/reports/report.pdf'] })),
            size: v.optional(
              v.pipe(
                v.pipe(
                  v.union([
                    v.bigint(),
                    v.pipe(v.number(), v.integer()),
                    v.pipe(v.string(), v.regex(/^-?\d+$/)),
                  ]),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.metadata({ examples: [123456] }),
              ),
            ),
          }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/upload/removeChunks.php',
    describeRoute({
      tags: ['Uploads'],
      summary: 'Remove temporary chunk directory',
      description:
        'Deletes the temporary directory used for a chunked upload. Requires a valid CSRF token in the form field.',
      operationId: 'removeChunks',
      responses: {
        '200': {
          description: 'Removal result',
          content: {
            'application/json': {
              schema: resolver(
                v.partial(
                  v.object({
                    success: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
                    message: v.pipe(
                      v.string(),
                      v.metadata({ examples: ['Temporary folder removed.'] }),
                    ),
                  }),
                ),
              ),
            },
          },
        },
        '400': { description: 'Invalid input' },
        '403': { description: 'Invalid CSRF token' },
      },
      security: [{ cookieAuth: [] }],
    }),
    validator(
      'form',
      v.object({
        folder: v.pipe(v.string(), v.metadata({ examples: ['resumable_myupload123'] })),
        csrf_token: v.pipe(v.string(), v.description('CSRF token for this session')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/upload/upload.php',
    describeRoute({
      tags: ['Uploads'],
      summary: 'Upload a file (supports chunked + full uploads)',
      description:
        'Requires a session (cookie) and a CSRF token (header preferred; falls back to form field). Checks user/account flags and folder-level WRITE ACL, then delegates to the model. Returns JSON for chunked uploads; full uploads may redirect after success.',
      operationId: 'handleUpload',
      responses: {
        '200': {
          description: 'JSON result (success, chunk status, or CSRF refresh).',
          content: {
            'application/json': {
              schema: resolver(
                v.union([
                  v.partial(
                    v.object({
                      success: v.pipe(
                        v.string(),
                        v.metadata({ examples: ['File uploaded successfully'] }),
                      ),
                      newFilename: v.pipe(
                        v.string(),
                        v.metadata({ examples: ['5f2d7c123a_example.png'] }),
                      ),
                    }),
                  ),
                  v.partial(
                    v.object({
                      status: v.pipe(v.string(), v.metadata({ examples: ['chunk uploaded'] })),
                    }),
                  ),
                  v.partial(
                    v.object({
                      csrf_expired: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
                      csrf_token: v.pipe(v.string(), v.metadata({ examples: ['b1c2...f9'] })),
                    }),
                  ),
                ]),
              ),
            },
          },
        },
        '302': {
          description: 'Redirect after a successful full upload.',
          headers: {
            Location: { description: 'Where the client is redirected', schema: { type: 'string' } },
          },
        },
        '400': { description: 'Bad request (missing/invalid fields, model error)' },
        '401': { description: 'Unauthorized (no session)' },
        '403': { description: 'Forbidden (upload disabled or no WRITE to folder)' },
        '500': { description: 'Server error while processing upload' },
      },
      security: [{ cookieAuth: [] }],
    }),
    validator('header', v.partial(v.object({ 'x-csrf-token': v.string() }))),
    validator(
      'form',
      v.object({
        fileToUpload: v.pipe(v.file(), v.description('File or chunk payload.')),
        folder: v.optional(
          v.pipe(
            v.string(),
            v.description("Target folder (defaults to 'root' if omitted)."),
            v.metadata({ examples: ['root'] }),
          ),
        ),
        csrf_token: v.optional(v.pipe(v.string(), v.description('CSRF token (form fallback).'))),
        upload_token: v.optional(
          v.pipe(v.string(), v.description('Legacy alias for CSRF token (accepted by server).')),
        ),
        resumableChunkNumber: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        resumableTotalChunks: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        resumableChunkSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        resumableCurrentChunkSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        resumableTotalSize: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({ type: 'integer' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
          ),
        ),
        resumableType: v.optional(v.string()),
        resumableIdentifier: v.optional(v.string()),
        resumableFilename: v.optional(v.string()),
        resumableRelativePath: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
