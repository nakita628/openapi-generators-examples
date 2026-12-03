import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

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
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(Type.Object({ grants: Type.Optional(Type.Object({})) })),
              ),
            },
          },
        },
        '400': { description: 'Invalid user' },
        '401': { description: 'Unauthorized' },
        '500': { description: 'Server error' },
      },
      security: [{ cookieAuth: [] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ user: Type.String(), sourceId: Type.Optional(Type.String()) }),
      ),
    ),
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
    validator('header', toStandardSchemaV1(Type.Object({ 'x-csrf-token': Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Union([
          Type.Object({
            user: Type.String({ examples: ['johndoe'] }),
            sourceId: Type.Optional(Type.String({ examples: ['local'] })),
            grants: Type.Object({}, { description: 'Map of folder -> capabilities' }),
          }),
          Type.Object({
            sourceId: Type.Optional(Type.String({ examples: ['local'] })),
            changes: Type.Array(
              Type.Object({
                user: Type.String({ examples: ['johndoe'] }),
                grants: Type.Object({}),
              }),
            ),
          }),
        ]),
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
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.String({ examples: ['User added successfully'] })),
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
    validator('query', toStandardSchemaV1(Type.Object({ setup: Type.Optional(Type.String()) }))),
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-csrf-token': Type.Optional(Type.String()) })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          username: Type.String({ examples: ['johndoe'] }),
          password: Type.String({ examples: ['securepassword'] }),
          isAdmin: Type.Optional(Type.Boolean({ examples: [true] })),
        }),
      ),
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
    validator('header', toStandardSchemaV1(Type.Object({ 'x-csrf-token': Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          username: Type.String({ examples: ['johndoe'] }),
          newPassword: Type.String({ examples: ['newpass123'] }),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean()),
                    command: Type.Optional(Type.String()),
                    engine: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                    details: Type.Optional(Type.String()),
                    error: Type.Optional(Type.String()),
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
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-csrf-token': Type.Optional(Type.String()) })),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({ sourceId: Type.Optional(Type.String({ examples: ['local'] })) }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          topFolders: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          topFiles: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 0,
                () => 'must be >= 0',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sourceId: Type.Optional(Type.String()),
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
      toStandardSchemaV1(
        Type.Object({ sourceId: Type.Optional(Type.String({ examples: ['local'] })) }),
      ),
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
    validator('header', toStandardSchemaV1(Type.Object({ 'x-csrf-token': Type.String() }))),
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
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([AdminGetConfigPublicSchema, AdminGetConfigAdminSchema]),
                ),
              ),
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
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      username: Type.Optional(Type.String({ examples: ['johndoe'] })),
                      role: Type.Optional(Type.String({ examples: ['admin'] })),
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
    validator('header', toStandardSchemaV1(Type.Object({ 'x-csrf-token': Type.String() }))),
    validator('form', toStandardSchemaV1(Type.Object({ bundle: Type.String() }))),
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
      toStandardSchemaV1(
        Type.Object({
          providerUrl: Type.Optional(Type.String({ examples: ['https://issuer.example.com'] })),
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
              schema: resolver(
                toStandardSchemaV1(Type.Union([ShareLinksMapSchema, ShareFolderLinksMapSchema])),
              ),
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
      toStandardSchemaV1(
        Type.Object({
          file: Type.Union([
            Type.Literal('share_links.json'),
            Type.Literal('share_folder_links.json'),
          ]),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(
                      Type.String({ examples: ['User removed successfully'] }),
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
    validator('header', toStandardSchemaV1(Type.Object({ 'x-csrf-token': Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ username: Type.String({ examples: ['johndoe'] }) })),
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
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean({ examples: [true] })),
                    checked: Type.Optional(Type.Integer({ examples: [12] })),
                    removed: Type.Optional(Type.Integer({ examples: [3] })),
                    remaining: Type.Optional(Type.Integer({ examples: [2] })),
                    sources: Type.Optional(Type.Integer({ examples: [1] })),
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
      toStandardSchemaV1(
        Type.Object({
          all: Type.Optional(
            Type.Boolean({ description: 'Sweep all sources when supported', examples: [true] }),
          ),
          purgeAll: Type.Optional(
            Type.Boolean({
              description: 'Remove all resumable temp folders, ignoring TTL',
              examples: [true],
            }),
          ),
          sourceId: Type.Optional(
            Type.String({ description: 'Optional source id to sweep', examples: ['local'] }),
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
    validator('header', toStandardSchemaV1(Type.Object({ 'x-csrf-token': Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          action: Type.Union([Type.Literal('generate'), Type.Literal('clear')]),
          force: Type.Optional(Type.Boolean({ examples: [false] })),
        }),
      ),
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
    validator('header', toStandardSchemaV1(Type.Object({ 'x-csrf-token': Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ license: Type.String({ examples: ['FRPRO-XXXX-XXXX'] }) })),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SimpleSuccessSchema)) },
          },
        },
        '400': {
          description:
            'Validation error (e.g., bad authHeaderName, missing OIDC fields when enabled, or negative upload limit)',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SimpleErrorSchema)) },
          },
        },
        '403': {
          description: 'Unauthorized access or invalid CSRF token',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SimpleErrorSchema)) },
          },
        },
        '500': {
          description: 'Server error while loading or saving configuration',
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SimpleErrorSchema)) },
          },
        },
      },
      security: [{ cookieAuth: [], CsrfHeader: [] }],
    }),
    validator('json', toStandardSchemaV1(AdminUpdateConfigRequestSchema)),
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
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(
                      Type.String({ examples: ['User permissions updated successfully.'] }),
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
    validator('header', toStandardSchemaV1(Type.Object({ 'x-csrf-token': Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          permissions: Type.Array(
            Type.Object({
              username: Type.Optional(Type.String({ examples: ['johndoe'] })),
              folderOnly: Type.Optional(Type.Boolean({ examples: [true] })),
              readOnly: Type.Optional(Type.Boolean({ examples: [false] })),
              disableUpload: Type.Optional(Type.Boolean({ examples: [false] })),
            }),
          ),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          format: Type.Optional(Type.Union([Type.Literal('json'), Type.Literal('csv')])),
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
                toStandardSchemaV1(
                  Type.Object({
                    status: Type.Optional(Type.String({ examples: ['ok'] })),
                    success: Type.Optional(Type.String({ examples: ['Login successful'] })),
                    username: Type.Optional(Type.String({ examples: ['johndoe'] })),
                    isAdmin: Type.Optional(Type.Boolean({ examples: [true] })),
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
      toStandardSchemaV1(
        Type.Object({
          username: Type.String({ examples: ['johndoe'] }),
          password: Type.String({ examples: ['secretpassword'] }),
          remember_me: Type.Optional(Type.Boolean({ examples: [true] })),
          totp_code: Type.Optional(Type.String({ examples: ['123456'] })),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({
                      authenticated: Type.Optional(Type.Boolean({ examples: [true] })),
                      isAdmin: Type.Optional(Type.Boolean({ examples: [true] })),
                      totp_enabled: Type.Optional(Type.Boolean({ examples: [false] })),
                      username: Type.Optional(Type.String({ examples: ['johndoe'] })),
                      folderOnly: Type.Optional(Type.Boolean({ examples: [false] })),
                    }),
                    Type.Object({ setup: Type.Optional(Type.Boolean({ examples: [true] })) }),
                  ]),
                ),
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
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.String({ examples: ['Login successful'] })),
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
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-csrf-token': Type.Optional(Type.String()) })),
    ),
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
                toStandardSchemaV1(
                  Type.Object({
                    csrf_token: Type.Optional(Type.String({ examples: ['0123456789abcdef...'] })),
                    share_url: Type.Optional(
                      Type.String({ examples: ['https://yourdomain.com/share.php'] }),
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
    validator('header', toStandardSchemaV1(Type.Object({ 'x-csrf-token': Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          source: Type.String({ examples: ['root'] }),
          destination: Type.String({ examples: ['userA/projects'] }),
          files: Type.Array(Type.String(), { examples: [['report.pdf', 'notes.txt']] }),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          folder: Type.String({ examples: ['root'] }),
          name: Type.String({ examples: ['new.txt'] }),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    token: Type.Optional(Type.String({ examples: ['abc123'] })),
                    url: Type.Optional(
                      Type.String({ examples: ['/api/file/share.php?token=abc123'] }),
                    ),
                    expires: Type.Optional(Type.Integer({ examples: [1700000000] })),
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
      toStandardSchemaV1(
        Type.Object({
          folder: Type.String({ examples: ['root'] }),
          file: Type.String({ examples: ['invoice.pdf'] }),
          expirationValue: Type.Optional(Type.Integer({ examples: [60] })),
          expirationUnit: Type.Optional(
            Type.Union(
              [
                Type.Literal('seconds'),
                Type.Literal('minutes'),
                Type.Literal('hours'),
                Type.Literal('days'),
              ],
              { examples: ['minutes'] },
            ),
          ),
          password: Type.Optional(Type.String({ examples: [''] })),
        }),
      ),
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
    validator('header', toStandardSchemaV1(Type.Object({ 'x-csrf-token': Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          folder: Type.String({ examples: ['root'] }),
          files: Type.Array(Type.String(), { examples: [['old.docx', 'draft.md']] }),
        }),
      ),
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
      toStandardSchemaV1(Type.Object({ token: Type.String({ examples: ['abc123'] }) })),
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
    validator('header', toStandardSchemaV1(Type.Object({ 'x-csrf-token': Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Union([
          Type.Object({ deleteAll: Type.Boolean({ examples: [true] }) }),
          Type.Object({
            files: Type.Array(Type.String(), { examples: [['trash/abc', 'trash/def']] }),
          }),
        ]),
      ),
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
          content: {
            'application/octet-stream': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
        },
        '400': { description: 'Invalid folder/file' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not found' },
      },
      security: [{ cookieAuth: [] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ folder: Type.String(), file: Type.String() })),
    ),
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
                toStandardSchemaV1(
                  Type.Object({
                    ok: Type.Optional(Type.Boolean({ examples: [true] })),
                    token: Type.Optional(Type.String()),
                    statusUrl: Type.Optional(Type.String()),
                    downloadUrl: Type.Optional(Type.String()),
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
    validator('header', toStandardSchemaV1(Type.Object({ 'x-csrf-token': Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          folder: Type.String({ examples: ['root'] }),
          files: Type.Array(Type.String(), { examples: [['a.jpg', 'b.png']] }),
          format: Type.Optional(
            Type.Union([Type.Literal('zip'), Type.Literal('7z')], {
              description: 'Archive format',
              examples: ['zip'],
            }),
          ),
        }),
      ),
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
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ k: Type.String(), name: Type.Optional(Type.String()) })),
    ),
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
    validator('header', toStandardSchemaV1(Type.Object({ 'x-csrf-token': Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          folder: Type.String({ examples: ['root'] }),
          files: Type.Array(Type.String(), { examples: [['archive.zip', 'archive.7z']] }),
        }),
      ),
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
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ folder: Type.String(), sourceId: Type.Optional(Type.String()) }),
      ),
    ),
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
    validator('query', toStandardSchemaV1(Type.Object({ sourceId: Type.Optional(Type.String()) }))),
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
      toStandardSchemaV1(
        Type.Object({
          source: Type.String({ examples: ['inbox'] }),
          destination: Type.String({ examples: ['archive'] }),
          files: Type.Array(Type.String()),
        }),
      ),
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
    validator('header', toStandardSchemaV1(Type.Object({ 'x-csrf-token': Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          folder: Type.String({ examples: ['root'] }),
          oldName: Type.String({ examples: ['old.pdf'] }),
          newName: Type.String({ examples: ['new.pdf'] }),
        }),
      ),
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
    validator('header', toStandardSchemaV1(Type.Object({ 'x-csrf-token': Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({ files: Type.Array(Type.String(), { examples: [['trash/12345.json']] }) }),
      ),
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
    validator('header', toStandardSchemaV1(Type.Object({ 'x-csrf-token': Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          folder: Type.String({ examples: ['root'] }),
          fileName: Type.String({ examples: ['readme.txt'] }),
          content: Type.String({ examples: ['Hello world'] }),
        }),
      ),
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
    validator('header', toStandardSchemaV1(Type.Object({ 'x-csrf-token': Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          folder: Type.String({ examples: ['root'] }),
          file: Type.String({ examples: ['doc.md'] }),
          sourceId: Type.Optional(Type.String({ examples: ['local'] })),
          tags: Type.Optional(
            Type.Array(
              Type.Object({
                name: Type.Optional(Type.String({ examples: ['work'] })),
                color: Type.Optional(Type.String({ examples: ['#ff0000'] })),
              }),
              {
                examples: [
                  [
                    { name: 'work', color: '#ff0000' },
                    { name: 'urgent', color: '#00ff00' },
                  ],
                ],
              },
            ),
          ),
          deleteGlobal: Type.Optional(Type.Boolean({ examples: [false] })),
          tagToDelete: Type.Optional(Type.Union([Type.String({ examples: [null] }), Type.Null()])),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          token: Type.String(),
          pass: Type.Optional(Type.String()),
          view: Type.Optional(Type.Union([Type.Literal(0), Type.Literal(1)])),
          inline: Type.Optional(Type.Union([Type.Literal(0), Type.Literal(1)])),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    snippet: Type.Optional(Type.String()),
                    truncated: Type.Optional(Type.Boolean()),
                  }),
                ),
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
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ folder: Type.Optional(Type.String()), file: Type.String() }),
      ),
    ),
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
          content: { 'image/jpeg': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
        '400': { description: 'Invalid folder/file' },
        '401': { description: 'Unauthorized' },
        '403': { description: 'Forbidden' },
        '404': { description: 'Not found' },
      },
      security: [{ cookieAuth: [] }],
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ folder: Type.String(), file: Type.String() })),
    ),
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
    validator('query', toStandardSchemaV1(Type.Object({ k: Type.String() }))),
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
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          folder: Type.Optional(Type.String()),
          sourceId: Type.Optional(Type.String()),
        }),
      ),
    ),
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
    validator('header', toStandardSchemaV1(Type.Object({ 'x-csrf-token': Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          folderName: Type.String({ examples: ['reports'] }),
          parent: Type.Optional(
            Type.Union([
              Type.String({ description: 'Parent folder (default root)', examples: ['root'] }),
              Type.Null(),
            ]),
          ),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    token: Type.Optional(Type.String({ examples: ['sf_abc123'] })),
                    link: Type.Optional(
                      Type.String({ examples: ['/api/folder/shareFolder.php?token=sf_abc123'] }),
                    ),
                    expires: Type.Optional(Type.Integer({ examples: [1700000000] })),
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
    validator('header', toStandardSchemaV1(Type.Object({ 'x-csrf-token': Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          folder: Type.String({ examples: ['team/reports'] }),
          expirationValue: Type.Optional(Type.Integer({ examples: [60] })),
          expirationUnit: Type.Optional(
            Type.Union(
              [
                Type.Literal('seconds'),
                Type.Literal('minutes'),
                Type.Literal('hours'),
                Type.Literal('days'),
              ],
              { examples: ['minutes'] },
            ),
          ),
          password: Type.Optional(Type.String({ examples: [''] })),
          allowUpload: Type.Optional(
            Type.Union([Type.Literal(0), Type.Literal(1)], { examples: [0] }),
          ),
          allowSubfolders: Type.Optional(
            Type.Union([Type.Literal(0), Type.Literal(1)], { examples: [0] }),
          ),
        }),
      ),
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
    validator('header', toStandardSchemaV1(Type.Object({ 'x-csrf-token': Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          folder: Type.String({ examples: ['userA/reports'] }),
          sourceId: Type.Optional(Type.String({ examples: ['local'] })),
        }),
      ),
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
    validator('header', toStandardSchemaV1(Type.Object({ 'x-csrf-token': Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ token: Type.String({ examples: ['sf_abc123'] }) })),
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
          content: {
            'application/octet-stream': { schema: resolver(toStandardSchemaV1(Type.String())) },
          },
        },
        '400': { description: 'Invalid input' },
        '403': { description: 'Password required' },
        '404': { description: 'Not found' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          token: Type.String(),
          pass: Type.Optional(Type.String()),
          file: Type.Optional(Type.String()),
          path: Type.Optional(Type.String()),
          inline: Type.Optional(Type.Union([Type.Literal(0), Type.Literal(1)])),
        }),
      ),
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
          content: { 'application/zip': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
        '400': { description: 'Invalid input' },
        '403': { description: 'Password required' },
        '404': { description: 'Not found' },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          token: Type.String(),
          pass: Type.Optional(Type.String()),
          path: Type.Optional(Type.String()),
        }),
      ),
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
    validator('header', toStandardSchemaV1(Type.Object({ 'x-csrf-token': Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          folder: Type.String({ examples: ['team/reports'] }),
          mode: Type.Union([Type.Literal('encrypt'), Type.Literal('decrypt')]),
          totalFiles: Type.Optional(Type.Integer({ examples: [0] })),
          totalBytes: Type.Optional(Type.Integer({ examples: [0] })),
        }),
      ),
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
    validator('query', toStandardSchemaV1(Type.Object({ jobId: Type.String() }))),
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
    validator('header', toStandardSchemaV1(Type.Object({ 'x-csrf-token': Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          jobId: Type.String({ examples: ['a1b2c3d4e5f6'] }),
          maxFiles: Type.Optional(Type.Integer({ examples: [2] })),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          folder: Type.Optional(Type.String()),
          mode: Type.Optional(Type.Union([Type.Literal('encrypt'), Type.Literal('decrypt')])),
        }),
      ),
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
    validator('query', toStandardSchemaV1(Type.Object({ folder: Type.Optional(Type.String()) }))),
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
                toStandardSchemaV1(
                  Type.Array(
                    Type.Object({
                      folder: Type.Optional(Type.String({ examples: ['team/reports'] })),
                      fileCount: Type.Optional(Type.Integer({ examples: [12] })),
                      metadataFile: Type.Optional(
                        Type.String({ examples: ['/path/to/meta.json'] }),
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
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          folder: Type.Optional(Type.String()),
          sourceId: Type.Optional(Type.String()),
        }),
      ),
    ),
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
      toStandardSchemaV1(
        Type.Object({
          folder: Type.Optional(Type.String()),
          sourceId: Type.Optional(Type.String()),
          deep: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          depth: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
      toStandardSchemaV1(
        Type.Object({
          folder: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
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
                (value) => Number(value) <= 2000,
                () => 'must be <= 2000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          cursor: Type.Optional(Type.String()),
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
    validator('header', toStandardSchemaV1(Type.Object({ 'x-csrf-token': Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          source: Type.String({ examples: ['team/q1'] }),
          destination: Type.String({ examples: ['archive'] }),
          mode: Type.Optional(Type.String({ examples: ['move'] })),
          sourceId: Type.Optional(Type.String({ examples: ['local'] })),
          destSourceId: Type.Optional(Type.String({ examples: ['s3-main'] })),
        }),
      ),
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
    validator('header', toStandardSchemaV1(Type.Object({ 'x-csrf-token': Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          oldFolder: Type.String({ examples: ['team/q1'] }),
          newFolder: Type.String({ examples: ['team/quarter-1'] }),
        }),
      ),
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
    validator('header', toStandardSchemaV1(Type.Object({ 'x-csrf-token': Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          folder: Type.String({ examples: ['team/reports'] }),
          color: Type.Optional(
            Type.Union([
              Type.String({ description: 'Empty string clears', examples: ['#ff9900'] }),
              Type.Null(),
            ]),
          ),
        }),
      ),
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
    validator('header', toStandardSchemaV1(Type.Object({ 'x-csrf-token': Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          folder: Type.String({ examples: ['team/reports'] }),
          encrypted: Type.Boolean({ examples: [true] }),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          token: Type.String(),
          pass: Type.Optional(Type.String()),
          path: Type.Optional(Type.String()),
          page: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          token: Type.String({ description: 'Share token' }),
          pass: Type.Optional(Type.String({ description: 'Share password (if required)' })),
          path: Type.Optional(
            Type.String({ description: 'Optional subfolder path within the shared folder' }),
          ),
          fileToUpload: Type.String({ description: 'File to upload' }),
        }),
      ),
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
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ folder: Type.String(), file: Type.String() })),
    ),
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
    validator('query', toStandardSchemaV1(Type.Object({ folder: Type.Optional(Type.String()) }))),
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
    validator('header', toStandardSchemaV1(Type.Object({ 'x-csrf-token': Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          folder: Type.String({ examples: ['root'] }),
          file: Type.String({ examples: ['video.mp4'] }),
          seconds: Type.Optional(Type.Number({ examples: [42.5] })),
          duration: Type.Optional(Type.Union([Type.Number({ examples: [3600] }), Type.Null()])),
          completed: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
          clear: Type.Optional(Type.Boolean({ examples: [false] })),
        }),
      ),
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
    validator('query', toStandardSchemaV1(Type.Object({ sourceId: Type.Optional(Type.String()) }))),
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
      toStandardSchemaV1(
        Type.Object({
          folder: Type.Optional(Type.String()),
          file: Type.Optional(Type.String()),
          sourceId: Type.Optional(Type.String()),
        }),
      ),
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
    validator('query', toStandardSchemaV1(Type.Object({ tok: Type.String() }))),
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
      toStandardSchemaV1(
        Type.Object({
          folder: Type.Optional(Type.String()),
          user: Type.Optional(Type.String()),
          action: Type.Optional(Type.String()),
          source: Type.Optional(Type.String()),
          storage: Type.Optional(Type.String()),
          from: Type.Optional(Type.String()),
          to: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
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
                (value) => Number(value) <= 5000,
                () => 'must be <= 5000',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
      toStandardSchemaV1(
        Type.Object({
          folder: Type.Optional(Type.String()),
          user: Type.Optional(Type.String()),
          action: Type.Optional(Type.String()),
          source: Type.Optional(Type.String()),
          storage: Type.Optional(Type.String()),
          from: Type.Optional(Type.String()),
          to: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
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
                (value) => Number(value) <= 500,
                () => 'must be <= 500',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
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
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          folder: Type.Optional(Type.String()),
          sourceId: Type.Optional(Type.String()),
        }),
      ),
    ),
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
    validator('header', toStandardSchemaV1(Type.Object({ 'x-csrf-token': Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          folder: Type.Optional(Type.String({ examples: ['root'] })),
          name: Type.String({ examples: ['large.zip'] }),
          sourceId: Type.Optional(Type.String({ examples: ['local'] })),
        }),
      ),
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
    validator('header', toStandardSchemaV1(Type.Object({ 'x-csrf-token': Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          folder: Type.String({ examples: ['team/archive'] }),
          sourceId: Type.Optional(Type.String({ examples: ['local'] })),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sourceId: Type.Optional(Type.String()),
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
    validator('header', toStandardSchemaV1(Type.Object({ 'x-csrf-token': Type.String() }))),
    validator('json', toStandardSchemaV1(Type.Object({ groups: Type.Object({}) }))),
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
    validator('query', toStandardSchemaV1(Type.Object({ slug: Type.String() }))),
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
    validator('query', toStandardSchemaV1(Type.Object({ slug: Type.String() }))),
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
    validator('header', toStandardSchemaV1(Type.Object({ 'x-csrf-token': Type.String() }))),
    validator('json', toStandardSchemaV1(Type.Object({ portals: Type.Object({}) }))),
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
    validator('query', toStandardSchemaV1(Type.Object({ slug: Type.String() }))),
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
    validator('header', toStandardSchemaV1(Type.Object({ 'x-csrf-token': Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          slug: Type.String({ examples: ['client-portal'] }),
          form: Type.Object({
            name: Type.Optional(Type.String({ examples: ['Jane Doe'] })),
            email: Type.Optional(Type.String({ examples: ['jane@example.com'] })),
            reference: Type.Optional(Type.String({ examples: ['PO-123'] })),
            notes: Type.Optional(Type.String({ examples: ['Please review'] })),
          }),
        }),
      ),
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
    validator('header', toStandardSchemaV1(Type.Object({ 'x-csrf-token': Type.String() }))),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          portal_logo: Type.String(),
          slug: Type.Optional(Type.String({ examples: ['client-portal'] })),
        }),
      ),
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
      toStandardSchemaV1(
        Type.Object({
          q: Type.Optional(Type.String()),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
                (value) => Number(value) >= 1,
                () => 'must be >= 1',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          sourceId: Type.Optional(Type.String()),
          force: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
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
    validator('header', toStandardSchemaV1(Type.Object({ 'x-csrf-token': Type.String() }))),
    validator('form', toStandardSchemaV1(Type.Object({ brand_logo: Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(
                      Type.String({ examples: ['Password updated successfully.'] }),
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
    validator('header', toStandardSchemaV1(Type.Object({ 'x-csrf-token': Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          oldPassword: Type.String({ examples: ['oldpass123'] }),
          newPassword: Type.String({ examples: ['newpass456'] }),
          confirmPassword: Type.String({ examples: ['newpass456'] }),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    username: Type.String({ examples: ['ryan'] }),
                    isAdmin: Type.Boolean(),
                    totp_enabled: Type.Boolean(),
                    profile_picture: Type.String({
                      examples: ['/api/public/profilePic.php?file=ryan.png'],
                    }),
                  }),
                ),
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
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(Type.Object({}))) },
          },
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
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean({ examples: [true] })),
                    message: Type.Optional(
                      Type.String({ examples: ['TOTP disabled successfully.'] }),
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
    validator('header', toStandardSchemaV1(Type.Object({ 'x-csrf-token': Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Object({ status: Type.Optional(Type.String({ examples: ['ok'] })) }),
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
    validator('header', toStandardSchemaV1(Type.Object({ 'x-csrf-token': Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({ recovery_code: Type.String({ examples: ['ABC123DEF456'] }) }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    status: Type.Optional(Type.String({ examples: ['ok'] })),
                    recoveryCode: Type.Optional(Type.String({ examples: ['ABC123DEF456'] })),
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
    validator('header', toStandardSchemaV1(Type.Object({ 'x-csrf-token': Type.String() }))),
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
    validator('header', toStandardSchemaV1(Type.Object({ 'x-csrf-token': Type.String() }))),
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
                toStandardSchemaV1(
                  Type.Object({
                    status: Type.Optional(Type.String({ examples: ['ok'] })),
                    message: Type.Optional(Type.String({ examples: ['Login successful'] })),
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
    validator('header', toStandardSchemaV1(Type.Object({ 'x-csrf-token': Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ totp_code: Type.String({ examples: ['123456'] }) })),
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
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(
                      Type.String({ examples: ['User panel updated: TOTP disabled'] }),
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
    validator('header', toStandardSchemaV1(Type.Object({ 'x-csrf-token': Type.String() }))),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ totp_enabled: Type.Boolean({ examples: [false] }) })),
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
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Boolean({ examples: [true] }),
                    url: Type.String({
                      examples: ['/api/public/profilePic.php?file=alice_9f3c2e1a8bcd.png'],
                    }),
                  }),
                ),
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
    validator('header', toStandardSchemaV1(Type.Object({ 'x-csrf-token': Type.String() }))),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          profile_picture: Type.String({ description: 'JPEG, PNG, or GIF image. Max size: 2 MB.' }),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    existing: Type.Optional(
                      Type.Array(
                        Type.Object({
                          path: Type.Optional(Type.String()),
                          size: Type.Optional(Type.Union([Type.Integer(), Type.Null()])),
                          sameSize: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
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
      toStandardSchemaV1(
        Type.Object({
          folder: Type.String({ examples: ['root'] }),
          sourceId: Type.Optional(Type.String({ examples: ['local'] })),
          files: Type.Array(
            Type.Object({
              path: Type.String({ examples: ['team/reports/report.pdf'] }),
              size: Type.Optional(Type.Integer({ examples: [123456] })),
            }),
          ),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    success: Type.Optional(Type.Boolean({ examples: [true] })),
                    message: Type.Optional(
                      Type.String({ examples: ['Temporary folder removed.'] }),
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
      toStandardSchemaV1(
        Type.Object({
          folder: Type.String({ examples: ['resumable_myupload123'] }),
          csrf_token: Type.String({ description: 'CSRF token for this session' }),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({
                      success: Type.Optional(
                        Type.String({ examples: ['File uploaded successfully'] }),
                      ),
                      newFilename: Type.Optional(
                        Type.String({ examples: ['5f2d7c123a_example.png'] }),
                      ),
                    }),
                    Type.Object({
                      status: Type.Optional(Type.String({ examples: ['chunk uploaded'] })),
                    }),
                    Type.Object({
                      csrf_expired: Type.Optional(Type.Boolean({ examples: [true] })),
                      csrf_token: Type.Optional(Type.String({ examples: ['b1c2...f9'] })),
                    }),
                  ]),
                ),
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
    validator(
      'header',
      toStandardSchemaV1(Type.Object({ 'x-csrf-token': Type.Optional(Type.String()) })),
    ),
    validator(
      'form',
      toStandardSchemaV1(
        Type.Object({
          fileToUpload: Type.String({ description: 'File or chunk payload.' }),
          folder: Type.Optional(
            Type.String({
              description: "Target folder (defaults to 'root' if omitted).",
              examples: ['root'],
            }),
          ),
          csrf_token: Type.Optional(Type.String({ description: 'CSRF token (form fallback).' })),
          upload_token: Type.Optional(
            Type.String({ description: 'Legacy alias for CSRF token (accepted by server).' }),
          ),
          resumableChunkNumber: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          resumableTotalChunks: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          resumableChunkSize: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          resumableCurrentChunkSize: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          resumableTotalSize: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                (value) => Number.isSafeInteger(Number(value)),
                () => 'must be a safe integer',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          resumableType: Type.Optional(Type.String()),
          resumableIdentifier: Type.Optional(Type.String()),
          resumableFilename: Type.Optional(Type.String()),
          resumableRelativePath: Type.Optional(Type.String()),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
