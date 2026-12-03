import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  DeletedShareSchema,
  OCSMetaSchema,
  RemoteShareSchema,
  ShareSchema,
  ShareesRecommendedResultSchema,
  ShareesSearchResultSchema,
} from '../components'

export const ocsHandler = new Hono()
  .get(
    '/ocs/v2.php/apps/files_sharing/api/v1/shares',
    describeRoute({
      operationId: 'shareapi-get-shares',
      summary: 'Get shares of the current user',
      tags: ['shareapi'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Shares returned',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(ShareSchema) }) }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '404': {
          description: 'The folder was not found or is inaccessible',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator(
      'query',
      v.object({
        shared_with_me: v.optional(v.string(), 'false'),
        reshares: v.optional(v.string(), 'false'),
        subfiles: v.optional(v.string(), 'false'),
        path: v.optional(v.string(), ''),
        include_tags: v.optional(v.string(), 'false'),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/files_sharing/api/v1/shares',
    describeRoute({
      operationId: 'shareapi-create-share',
      summary: 'Create a share',
      tags: ['shareapi'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Share created',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: ShareSchema }) }),
              ),
            },
          },
        },
        '400': {
          description: 'Unknown share type',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '403': {
          description: 'Creating the share is not allowed',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '404': {
          description: 'Creating the share failed',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        path: v.pipe(v.optional(v.nullable(v.string()), null), v.description('Path of the share')),
        permissions: v.pipe(
          v.optional(
            v.nullable(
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
            null,
          ),
          v.description('Permissions for the share'),
        ),
        shareType: v.pipe(
          v.optional(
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
            -1n,
          ),
          v.description('Type of the share'),
        ),
        shareWith: v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description('The entity this should be shared with'),
        ),
        publicUpload: v.pipe(
          v.optional(v.nullable(v.picklist(['true', 'false'])), null),
          v.description('If public uploading is allowed (deprecated)'),
        ),
        password: v.pipe(v.optional(v.string(), ''), v.description('Password for the share')),
        sendPasswordByTalk: v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description('Send the password for the share over Talk'),
        ),
        expireDate: v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description(
            "The expiry date of the share in the user's timezone at 00:00. If $expireDate is not supplied or set to `null`, the system default will be used.",
          ),
        ),
        note: v.pipe(v.optional(v.string(), ''), v.description('Note for the share')),
        label: v.pipe(
          v.optional(v.string(), ''),
          v.description('Label for the share (only used in link and email)'),
        ),
        attributes: v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description('Additional attributes for the share'),
        ),
        sendMail: v.pipe(
          v.optional(v.nullable(v.picklist(['false', 'true'])), null),
          v.description('Send a mail to the recipient'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/files_sharing/api/v1/shares/inherited',
    describeRoute({
      operationId: 'shareapi-get-inherited-shares',
      summary: 'Get all shares relative to a file, including parent folders shares rights',
      tags: ['shareapi'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Shares returned',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(ShareSchema) }) }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '404': {
          description: 'The given path is invalid',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '500': { description: '', content: { 'text/plain': { schema: resolver(v.string()) } } },
      },
    }),
    validator('query', v.object({ path: v.string() })),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/files_sharing/api/v1/shares/pending',
    describeRoute({
      operationId: 'shareapi-pending-shares',
      summary: 'Get all shares that are still pending',
      tags: ['shareapi'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Pending shares returned',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(ShareSchema) }) }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/files_sharing/api/v1/shares/:id',
    describeRoute({
      operationId: 'shareapi-get-share',
      summary: 'Get a specific share by id',
      tags: ['shareapi'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Share returned',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.array(ShareSchema) }) }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '404': {
          description: 'Share not found',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator('param', v.object({ id: v.string() })),
    validator(
      'query',
      v.object({
        include_tags: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ocs/v2.php/apps/files_sharing/api/v1/shares/:id',
    describeRoute({
      operationId: 'shareapi-update-share',
      summary: 'Update a share',
      tags: ['shareapi'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Share updated successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: ShareSchema }) }),
              ),
            },
          },
        },
        '400': {
          description: 'Share could not be updated because the requested changes are invalid',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '403': {
          description: 'Missing permissions to update the share',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '404': {
          description: 'Share not found',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator('param', v.object({ id: v.string() })),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        permissions: v.pipe(
          v.optional(
            v.nullable(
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
            null,
          ),
          v.description('New permissions'),
        ),
        password: v.pipe(v.optional(v.nullable(v.string()), null), v.description('New password')),
        sendPasswordByTalk: v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description('New condition if the password should be send over Talk'),
        ),
        publicUpload: v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description('New condition if public uploading is allowed'),
        ),
        expireDate: v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description('New expiry date'),
        ),
        note: v.pipe(v.optional(v.nullable(v.string()), null), v.description('New note')),
        label: v.pipe(v.optional(v.nullable(v.string()), null), v.description('New label')),
        hideDownload: v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description('New condition if the download should be hidden'),
        ),
        attributes: v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description('New additional attributes'),
        ),
        sendMail: v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description(
            'if the share should be send by mail. Considering the share already exists, no mail will be send after the share is updated. You will have to use the sendMail action to send the mail.',
          ),
        ),
        token: v.pipe(v.optional(v.nullable(v.string()), null), v.description('New token')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/files_sharing/api/v1/shares/:id',
    describeRoute({
      operationId: 'shareapi-delete-share',
      summary: 'Delete a share',
      tags: ['shareapi'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Share deleted successfully',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '403': {
          description: 'Missing permissions to delete the share',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '404': {
          description: 'Share not found',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator('param', v.object({ id: v.string() })),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/files_sharing/api/v1/shares/:id/send-email',
    describeRoute({
      operationId: 'shareapi-send-share-email',
      summary:
        'Send a mail notification again for a share. The mail_send option must be enabled for the given share.',
      tags: ['shareapi'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'The email notification was sent successfully',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '400': {
          description: 'Invalid request or wrong password',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '403': {
          description: 'You are not allowed to send mail notifications',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '404': {
          description: 'Share not found',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator('param', v.object({ id: v.string() })),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    validator(
      'json',
      v.object({
        password: v.pipe(
          v.optional(v.string(), ''),
          v.description('the password to check against. Necessary for password protected shares.'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/files_sharing/api/v1/shares/pending/:id',
    describeRoute({
      operationId: 'shareapi-accept-share',
      summary: 'Accept a share',
      tags: ['shareapi'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Share accepted successfully',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '400': {
          description: 'Share could not be accepted',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '404': {
          description: 'Share not found',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator('param', v.object({ id: v.string() })),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/files_sharing/api/v1/deletedshares',
    describeRoute({
      operationId: 'deleted_shareapi-index',
      summary: 'Get a list of all deleted shares',
      tags: ['deleted_shareapi'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Deleted shares returned',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.array(DeletedShareSchema) }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/files_sharing/api/v1/deletedshares/:id',
    describeRoute({
      operationId: 'deleted_shareapi-undelete',
      summary: 'Undelete a deleted share',
      tags: ['deleted_shareapi'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Share undeleted successfully',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '404': {
          description: 'Share not found',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator('param', v.object({ id: v.string() })),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/files_sharing/api/v1/sharees',
    describeRoute({
      operationId: 'shareesapi-search',
      summary: 'Search for sharees',
      tags: ['shareesapi'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Sharees search result returned',
          headers: { Link: { schema: { type: 'string' } } },
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: ShareesSearchResultSchema }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid search parameters',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator(
      'query',
      v.object({
        search: v.optional(v.string(), ''),
        itemType: v.optional(v.nullable(v.string()), null),
        page: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '1',
        ),
        perPage: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
          ),
          '200',
        ),
        shareType: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.union([
                v.pipe(
                  v.string(),
                  v.regex(/^-?\d+$/),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?\d+$/),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                    ),
                  ),
                ),
              ]),
            ),
          ),
          null,
        ),
        lookup: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'false',
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/files_sharing/api/v1/sharees_recommended',
    describeRoute({
      operationId: 'shareesapi-find-recommended',
      summary: 'Find recommended sharees',
      tags: ['shareesapi'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Recommended sharees returned',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: ShareesRecommendedResultSchema }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator(
      'query',
      v.object({
        itemType: v.string(),
        shareType: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.union([
                v.pipe(
                  v.string(),
                  v.regex(/^-?\d+$/),
                  v.transform((input) => BigInt(input)),
                  v.minValue(-9223372036854775808n),
                  v.maxValue(9223372036854775807n),
                ),
                v.pipe(
                  v.unknown(),
                  v.transform((input) =>
                    input === undefined || Array.isArray(input) ? input : [input],
                  ),
                  v.array(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?\d+$/),
                      v.transform((input) => BigInt(input)),
                      v.minValue(-9223372036854775808n),
                      v.maxValue(9223372036854775807n),
                    ),
                  ),
                ),
              ]),
            ),
          ),
          null,
        ),
      }),
    ),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/files_sharing/api/v1/remote_shares',
    describeRoute({
      operationId: 'remote-get-shares',
      summary: 'Get a list of accepted remote shares',
      tags: ['remote'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Accepted remote shares returned',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.array(RemoteShareSchema) }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/files_sharing/api/v1/remote_shares/pending',
    describeRoute({
      operationId: 'remote-get-open-shares',
      summary: 'Get list of pending remote shares',
      tags: ['remote'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Pending remote shares returned',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.array(RemoteShareSchema) }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/files_sharing/api/v1/remote_shares/pending/:id',
    describeRoute({
      operationId: 'remote-accept-share',
      summary: 'Accept a remote share.',
      tags: ['remote'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Share accepted successfully',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '404': {
          description: 'Share not found',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator('param', v.object({ id: v.string() })),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/files_sharing/api/v1/remote_shares/pending/:id',
    describeRoute({
      operationId: 'remote-decline-share',
      summary: 'Decline a remote share.',
      tags: ['remote'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Share declined successfully',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '404': {
          description: 'Share not found',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator('param', v.object({ id: v.string() })),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/files_sharing/api/v1/remote_shares/:id',
    describeRoute({
      operationId: 'remote-get-share',
      summary: 'Get info of a remote share',
      tags: ['remote'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Share returned',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: RemoteShareSchema }) }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '404': {
          description: 'Share not found',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator('param', v.object({ id: v.string() })),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/files_sharing/api/v1/remote_shares/:id',
    describeRoute({
      operationId: 'remote-unshare',
      summary: 'Unshare a remote share',
      tags: ['remote'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Share unshared successfully',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '403': {
          description: 'Unsharing is not possible',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '404': {
          description: 'Share not found',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator('param', v.object({ id: v.string() })),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/apps/files_sharing/api/v1/token',
    describeRoute({
      operationId: 'shareapi-generate-token',
      summary: 'Get a unique share token',
      tags: ['shareapi'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Token generated successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.object({ token: v.string() }) }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
      },
    }),
    validator(
      'header',
      v.object({
        'ocs-apirequest': v.optional(
          v.pipe(
            v.string(),
            v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
            v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
          ),
          'true',
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
