import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
          content: { 'application/json': { schema: resolver(type({ 'grants?': type({}) })) } },
        },
        '400': { description: 'Invalid user' },
        '401': { description: 'Unauthorized' },
        '500': { description: 'Server error' },
      },
      security: [{ cookieAuth: [] }],
    }),
    validator('query', type({ user: 'string', 'sourceId?': 'string' })),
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
    validator('header', type({ 'x-csrf-token': 'string' })),
    validator(
      'json',
      type(
        type({
          user: 'string',
          'sourceId?': 'string',
          grants: type({}).describe('Map of folder -> capabilities'),
        }),
      ).or(
        type({
          'sourceId?': 'string',
          changes: type(type({ user: 'string', grants: type({}) })).array(),
        }),
      ),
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
          content: { 'application/json': { schema: resolver(type({ 'success?': 'string' })) } },
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '405': { description: 'Method not allowed' },
      },
      security: [{ cookieAuth: [] }],
    }),
    validator('query', type({ 'setup?': 'string' })),
    validator('header', type({ 'x-csrf-token?': 'string' })),
    validator('json', type({ username: 'string', password: 'string', 'isAdmin?': 'boolean' })),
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
    validator('header', type({ 'x-csrf-token': 'string' })),
    validator('json', type({ username: 'string', newPassword: 'string' })),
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
                type({
                  'success?': 'boolean',
                  'command?': 'string',
                  'engine?': 'string | null',
                  'details?': 'string',
                  'error?': 'string',
                }),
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
    validator('header', type({ 'x-csrf-token?': 'string' })),
    validator('json', type({ 'sourceId?': 'string' })),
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
      type({
        'topFolders?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'topFiles?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 0'),
        'sourceId?': 'string',
      }),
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
    validator('json', type({ 'sourceId?': 'string' })),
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
    validator('header', type({ 'x-csrf-token': 'string' })),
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
              schema: resolver(type(AdminGetConfigPublicSchema).or(AdminGetConfigAdminSchema)),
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
              schema: resolver(type(type({ 'username?': 'string', 'role?': 'string' })).array()),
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
    validator('header', type({ 'x-csrf-token': 'string' })),
    validator('form', type({ bundle: 'File' })),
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
    validator('json', type({ 'providerUrl?': 'string' })),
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
              schema: resolver(type(ShareLinksMapSchema).or(ShareFolderLinksMapSchema)),
            },
          },
        },
        '400': { description: 'Missing or invalid file param' },
        '403': { description: 'Forbidden (admin only)' },
        '500': { description: 'Corrupted JSON' },
      },
      security: [{ cookieAuth: [] }],
    }),
    validator('query', type({ file: "'share_links.json' | 'share_folder_links.json'" })),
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
          content: { 'application/json': { schema: resolver(type({ 'success?': 'string' })) } },
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Invalid CSRF token' },
        '405': { description: 'Method not allowed' },
      },
      security: [{ cookieAuth: [] }],
    }),
    validator('header', type({ 'x-csrf-token': 'string' })),
    validator('json', type({ username: 'string' })),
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
                type({
                  'success?': 'boolean',
                  'checked?': 'number.integer',
                  'removed?': 'number.integer',
                  'remaining?': 'number.integer',
                  'sources?': 'number.integer',
                }),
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
      type({
        'all?': type('boolean').describe('Sweep all sources when supported'),
        'purgeAll?': type('boolean').describe('Remove all resumable temp folders, ignoring TTL'),
        'sourceId?': type('string').describe('Optional source id to sweep'),
      }),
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
    validator('header', type({ 'x-csrf-token': 'string' })),
    validator('json', type({ action: "'generate' | 'clear'", 'force?': 'boolean' })),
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
    validator('header', type({ 'x-csrf-token': 'string' })),
    validator('json', type({ license: 'string' })),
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
          content: { 'application/json': { schema: resolver(type({ 'success?': 'string' })) } },
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Invalid CSRF token' },
        '405': { description: 'Method not allowed' },
      },
      security: [{ cookieAuth: [] }],
    }),
    validator('header', type({ 'x-csrf-token': 'string' })),
    validator(
      'json',
      type({
        permissions: type(
          type({
            'username?': 'string',
            'folderOnly?': 'boolean',
            'readOnly?': 'boolean',
            'disableUpload?': 'boolean',
          }),
        ).array(),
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
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'format?': "'json' | 'csv'",
      }),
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
                type({
                  'status?': 'string',
                  'success?': 'string',
                  'username?': 'string',
                  'isAdmin?': 'boolean',
                }),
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
      type({
        username: 'string',
        password: 'string',
        'remember_me?': 'boolean',
        'totp_code?': 'string',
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
                type(
                  type({
                    'authenticated?': 'boolean',
                    'isAdmin?': 'boolean',
                    'totp_enabled?': 'boolean',
                    'username?': 'string',
                    'folderOnly?': 'boolean',
                  }),
                ).or(type({ 'setup?': 'boolean' })),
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
          content: { 'application/json': { schema: resolver(type({ 'success?': 'string' })) } },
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
    validator('header', type({ 'x-csrf-token?': 'string' })),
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
              schema: resolver(type({ 'csrf_token?': 'string', 'share_url?': 'string' })),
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
    validator('header', type({ 'x-csrf-token': 'string' })),
    validator('json', type({ source: 'string', destination: 'string', files: 'string[]' })),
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
    validator('json', type({ folder: 'string', name: 'string' })),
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
                type({ 'token?': 'string', 'url?': 'string', 'expires?': 'number.integer' }),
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
      type({
        folder: 'string',
        file: 'string',
        'expirationValue?': 'number.integer',
        'expirationUnit?': "'seconds' | 'minutes' | 'hours' | 'days'",
        'password?': 'string',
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
    validator('header', type({ 'x-csrf-token': 'string' })),
    validator('json', type({ folder: 'string', files: 'string[]' })),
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
    validator('form', type({ token: 'string' })),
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
    validator('header', type({ 'x-csrf-token': 'string' })),
    validator('json', type(type({ deleteAll: 'boolean' })).or(type({ files: 'string[]' }))),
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
          content: { 'application/octet-stream': { schema: resolver(type('File')) } },
        },
        '400': { description: 'Invalid folder/file' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not found' },
      },
      security: [{ cookieAuth: [] }],
    }),
    validator('query', type({ folder: 'string', file: 'string' })),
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
                type({
                  'ok?': 'boolean',
                  'token?': 'string',
                  'statusUrl?': 'string',
                  'downloadUrl?': 'string',
                }),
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
    validator('header', type({ 'x-csrf-token': 'string' })),
    validator(
      'json',
      type({
        folder: 'string',
        files: 'string[]',
        'format?': type("'zip' | '7z'").describe('Archive format'),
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
    validator('query', type({ k: 'string', 'name?': 'string' })),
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
    validator('header', type({ 'x-csrf-token': 'string' })),
    validator('json', type({ folder: 'string', files: 'string[]' })),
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
    validator('query', type({ folder: 'string', 'sourceId?': 'string' })),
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
    validator('query', type({ 'sourceId?': 'string' })),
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
    validator('json', type({ source: 'string', destination: 'string', files: 'string[]' })),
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
    validator('header', type({ 'x-csrf-token': 'string' })),
    validator('json', type({ folder: 'string', oldName: 'string', newName: 'string' })),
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
    validator('header', type({ 'x-csrf-token': 'string' })),
    validator('json', type({ files: 'string[]' })),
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
    validator('header', type({ 'x-csrf-token': 'string' })),
    validator('json', type({ folder: 'string', fileName: 'string', content: 'string' })),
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
    validator('header', type({ 'x-csrf-token': 'string' })),
    validator(
      'json',
      type({
        folder: 'string',
        file: 'string',
        'sourceId?': 'string',
        'tags?': type(type({ 'name?': 'string', 'color?': 'string' })).array(),
        'deleteGlobal?': 'boolean',
        'tagToDelete?': 'string | null',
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
      type({
        token: 'string',
        'pass?': 'string',
        'view?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('0 | 1'),
        'inline?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('0 | 1'),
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
              schema: resolver(type({ 'snippet?': 'string', 'truncated?': 'boolean' })),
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
    validator('query', type({ 'folder?': 'string', file: 'string' })),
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
          content: { 'image/jpeg': { schema: resolver(type('File')) } },
        },
        '400': { description: 'Invalid folder/file' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not found' },
      },
      security: [{ cookieAuth: [] }],
    }),
    validator('query', type({ folder: 'string', file: 'string' })),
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
    validator('query', type({ k: 'string' })),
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
    validator('query', type({ 'folder?': 'string', 'sourceId?': 'string' })),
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
    validator('header', type({ 'x-csrf-token': 'string' })),
    validator(
      'json',
      type({
        folderName: 'string',
        'parent?': type('string | null').describe('Parent folder (default root)'),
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
                type({ 'token?': 'string', 'link?': 'string', 'expires?': 'number.integer' }),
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
    validator('header', type({ 'x-csrf-token': 'string' })),
    validator(
      'json',
      type({
        folder: 'string',
        'expirationValue?': 'number.integer',
        'expirationUnit?': "'seconds' | 'minutes' | 'hours' | 'days'",
        'password?': 'string',
        'allowUpload?': '0 | 1',
        'allowSubfolders?': '0 | 1',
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
    validator('header', type({ 'x-csrf-token': 'string' })),
    validator('json', type({ folder: 'string', 'sourceId?': 'string' })),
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
    validator('header', type({ 'x-csrf-token': 'string' })),
    validator('json', type({ token: 'string' })),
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
          content: { 'application/octet-stream': { schema: resolver(type('File')) } },
        },
        '400': { description: 'Invalid input' },
        '403': { description: 'Password required' },
        '404': { description: 'Not found' },
      },
    }),
    validator(
      'query',
      type({
        token: 'string',
        'pass?': 'string',
        'file?': 'string',
        'path?': 'string',
        'inline?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('0 | 1'),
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
          content: { 'application/zip': { schema: resolver(type('File')) } },
        },
        '400': { description: 'Invalid input' },
        '403': { description: 'Password required' },
        '404': { description: 'Not found' },
      },
    }),
    validator('query', type({ token: 'string', 'pass?': 'string', 'path?': 'string' })),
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
    validator('header', type({ 'x-csrf-token': 'string' })),
    validator(
      'json',
      type({
        folder: 'string',
        mode: "'encrypt' | 'decrypt'",
        'totalFiles?': 'number.integer',
        'totalBytes?': 'number.integer',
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
    validator('query', type({ jobId: 'string' })),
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
    validator('header', type({ 'x-csrf-token': 'string' })),
    validator('json', type({ jobId: 'string', 'maxFiles?': 'number.integer' })),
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
    validator('query', type({ 'folder?': 'string', 'mode?': "'encrypt' | 'decrypt'" })),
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
    validator('query', type({ 'folder?': 'string' })),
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
                type(
                  type({
                    'folder?': 'string',
                    'fileCount?': 'number.integer',
                    'metadataFile?': 'string',
                  }),
                ).array(),
              ),
            },
          },
        },
        '400': { description: 'Invalid folder' },
        '401': { description: 'Unauthorized' },
      },
      security: [{ cookieAuth: [] }],
    }),
    validator('query', type({ 'folder?': 'string', 'sourceId?': 'string' })),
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
      type({
        'folder?': 'string',
        'sourceId?': 'string',
        'deep?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'depth?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
      }),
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
      type({
        'folder?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 2000'),
        'cursor?': 'string',
      }),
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
    validator('header', type({ 'x-csrf-token': 'string' })),
    validator(
      'json',
      type({
        source: 'string',
        destination: 'string',
        'mode?': 'string',
        'sourceId?': 'string',
        'destSourceId?': 'string',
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
    validator('header', type({ 'x-csrf-token': 'string' })),
    validator('json', type({ oldFolder: 'string', newFolder: 'string' })),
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
    validator('header', type({ 'x-csrf-token': 'string' })),
    validator(
      'json',
      type({ folder: 'string', 'color?': type('string | null').describe('Empty string clears') }),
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
    validator('header', type({ 'x-csrf-token': 'string' })),
    validator('json', type({ folder: 'string', encrypted: 'boolean' })),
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
      type({
        token: 'string',
        'pass?': 'string',
        'path?': 'string',
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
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
      type({
        token: type('string').describe('Share token'),
        'pass?': type('string').describe('Share password (if required)'),
        'path?': type('string').describe('Optional subfolder path within the shared folder'),
        fileToUpload: type('File').describe('File to upload'),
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
    validator('query', type({ folder: 'string', file: 'string' })),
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
    validator('query', type({ 'folder?': 'string' })),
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
    validator('header', type({ 'x-csrf-token': 'string' })),
    validator(
      'json',
      type({
        folder: 'string',
        file: 'string',
        'seconds?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        'duration?': type(
          type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
        ).or('null'),
        'completed?': 'boolean | null',
        'clear?': 'boolean',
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
    validator('query', type({ 'sourceId?': 'string' })),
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
    validator('query', type({ 'folder?': 'string', 'file?': 'string', 'sourceId?': 'string' })),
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
    validator('query', type({ tok: 'string' })),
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
      type({
        'folder?': 'string',
        'user?': 'string',
        'action?': 'string',
        'source?': 'string',
        'storage?': 'string',
        'from?': 'string',
        'to?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 5000'),
      }),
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
      type({
        'folder?': 'string',
        'user?': 'string',
        'action?': 'string',
        'source?': 'string',
        'storage?': 'string',
        'from?': 'string',
        'to?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1 & number.integer <= 500'),
      }),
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
    validator('query', type({ 'folder?': 'string', 'sourceId?': 'string' })),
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
    validator('header', type({ 'x-csrf-token': 'string' })),
    validator('json', type({ 'folder?': 'string', name: 'string', 'sourceId?': 'string' })),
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
    validator('header', type({ 'x-csrf-token': 'string' })),
    validator('json', type({ folder: 'string', 'sourceId?': 'string' })),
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
      type({
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'sourceId?': 'string',
      }),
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
    validator('header', type({ 'x-csrf-token': 'string' })),
    validator('json', type({ groups: type({}) })),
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
    validator('query', type({ slug: 'string' })),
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
    validator('query', type({ slug: 'string' })),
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
    validator('header', type({ 'x-csrf-token': 'string' })),
    validator('json', type({ portals: type({}) })),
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
    validator('query', type({ slug: 'string' })),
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
    validator('header', type({ 'x-csrf-token': 'string' })),
    validator(
      'json',
      type({
        slug: 'string',
        form: type({
          'name?': 'string',
          'email?': 'string',
          'reference?': 'string',
          'notes?': 'string',
        }),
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
    validator('header', type({ 'x-csrf-token': 'string' })),
    validator('form', type({ portal_logo: 'File', 'slug?': 'string' })),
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
      type({
        'q?': 'string',
        'limit?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= 1'),
        'sourceId?': 'string',
        'force?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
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
    validator('header', type({ 'x-csrf-token': 'string' })),
    validator('form', type({ brand_logo: 'File' })),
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
          content: { 'application/json': { schema: resolver(type({ 'success?': 'string' })) } },
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Invalid CSRF token' },
        '405': { description: 'Method not allowed' },
      },
      security: [{ cookieAuth: [] }],
    }),
    validator('header', type({ 'x-csrf-token': 'string' })),
    validator(
      'json',
      type({ oldPassword: 'string', newPassword: 'string', confirmPassword: 'string' }),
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
                type({
                  username: 'string',
                  isAdmin: 'boolean',
                  totp_enabled: 'boolean',
                  profile_picture: 'string',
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
          content: { 'application/json': { schema: resolver(type({})) } },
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
              schema: resolver(type({ 'success?': 'boolean', 'message?': 'string' })),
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
    validator('header', type({ 'x-csrf-token': 'string' })),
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
          content: { 'application/json': { schema: resolver(type({ 'status?': 'string' })) } },
        },
        '400': { description: 'Invalid input or recovery code' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Invalid CSRF token' },
        '405': { description: 'Method not allowed' },
        '429': { description: 'Too many attempts' },
      },
      security: [{ cookieAuth: [] }],
    }),
    validator('header', type({ 'x-csrf-token': 'string' })),
    validator('json', type({ recovery_code: 'string' })),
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
              schema: resolver(type({ 'status?': 'string', 'recoveryCode?': 'string' })),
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
    validator('header', type({ 'x-csrf-token': 'string' })),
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
    validator('header', type({ 'x-csrf-token': 'string' })),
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
              schema: resolver(type({ 'status?': 'string', 'message?': 'string' })),
            },
          },
        },
        '400': { description: 'Bad Request (e.g., invalid input)' },
        '403': { description: 'Not authenticated or invalid CSRF token' },
        '429': { description: 'Too many attempts. Try again later.' },
      },
      security: [{ cookieAuth: [] }],
    }),
    validator('header', type({ 'x-csrf-token': 'string' })),
    validator('json', type({ totp_code: 'string' })),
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
          content: { 'application/json': { schema: resolver(type({ 'success?': 'string' })) } },
        },
        '400': { description: 'Bad Request' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Invalid CSRF token' },
        '405': { description: 'Method not allowed' },
      },
      security: [{ cookieAuth: [] }],
    }),
    validator('header', type({ 'x-csrf-token': 'string' })),
    validator('json', type({ totp_enabled: 'boolean' })),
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
            'application/json': { schema: resolver(type({ success: 'boolean', url: 'string' })) },
          },
        },
        '400': { description: 'No file uploaded, invalid file type, or file too large.' },
        '401': UnauthorizedResponse,
        '403': ForbiddenResponse,
        '500': { description: 'Server error while saving the picture.' },
      },
      security: [{ cookieAuth: [] }],
    }),
    validator('header', type({ 'x-csrf-token': 'string' })),
    validator(
      'form',
      type({ profile_picture: type('File').describe('JPEG, PNG, or GIF image. Max size: 2 MB.') }),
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
                type({
                  'existing?': type(
                    type({
                      'path?': 'string',
                      'size?': type(
                        type('bigint | number.integer')
                          .or(/^-?\d+$/)
                          .pipe((data) => BigInt(data))
                          .narrow(
                            (data, ctx) =>
                              (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                              ctx.mustBe('an int64'),
                          ),
                      ).or('null'),
                      'sameSize?': 'boolean | null',
                    }),
                  ).array(),
                }),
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
      type({
        folder: 'string',
        'sourceId?': 'string',
        files: type(
          type({
            path: 'string',
            'size?': type('bigint | number.integer')
              .or(/^-?\d+$/)
              .pipe((data) => BigInt(data))
              .narrow(
                (data, ctx) =>
                  (data >= -9223372036854775808n && data <= 9223372036854775807n) ||
                  ctx.mustBe('an int64'),
              ),
          }),
        ).array(),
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
              schema: resolver(type({ 'success?': 'boolean', 'message?': 'string' })),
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
      type({
        folder: 'string',
        csrf_token: type('string').describe('CSRF token for this session'),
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
                type(
                  type(type({ 'success?': 'string', 'newFilename?': 'string' })).or(
                    type({ 'status?': 'string' }),
                  ),
                ).or(type({ 'csrf_expired?': 'boolean', 'csrf_token?': 'string' })),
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
    validator('header', type({ 'x-csrf-token?': 'string' })),
    validator(
      'form',
      type({
        fileToUpload: type('File').describe('File or chunk payload.'),
        'folder?': type('string').describe("Target folder (defaults to 'root' if omitted)."),
        'csrf_token?': type('string').describe('CSRF token (form fallback).'),
        'upload_token?': type('string').describe(
          'Legacy alias for CSRF token (accepted by server).',
        ),
        'resumableChunkNumber?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'resumableTotalChunks?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'resumableChunkSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'resumableCurrentChunkSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'resumableTotalSize?': type('string').pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        }),
        'resumableType?': 'string',
        'resumableIdentifier?': 'string',
        'resumableFilename?': 'string',
        'resumableRelativePath?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
