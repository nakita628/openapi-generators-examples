import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  OCSMetaSchema,
  RecipientSchema,
  ShareSchema,
  StateSchema,
  UserStatusSchema,
} from '../components'

export const ocsHandler = new Hono()
  .get(
    '/ocs/v2.php/apps/sharing/api/v1/recipients',
    describeRoute({
      operationId: 'api_v1-search-recipients',
      summary: 'Search for recipients that can be added to a share.',
      tags: ['api_v1'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Recipients returned',
          headers: { Link: { schema: { type: 'string' } } },
          content: {
            'application/json': {
              schema: resolver(
                v.object({
                  ocs: v.object({ meta: OCSMetaSchema, data: v.array(RecipientSchema) }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid recipient search parameters',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.string() }) }),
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
          description: 'Share used for filtering existing recipients does not exist',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.string() }) }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      v.object({
        'filterRecipientTypeClasses[]': v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(
              v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.pipe(v.string(), v.minCodePoints(1))),
              ),
            ),
          ),
        ),
        query: v.string(),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(100n),
          ),
          '10',
        ),
        offset: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(0n),
          ),
          '0',
        ),
        id: v.optional(v.nullable(v.string()), null),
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
    '/ocs/v2.php/apps/sharing/api/v1/secret',
    describeRoute({
      operationId: 'api_v1-generate-secret',
      summary: 'Generate a new secret.',
      tags: ['api_v1'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Generated secret returned',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.string() }) }),
              ),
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
    '/ocs/v2.php/apps/sharing/api/v1/share',
    describeRoute({
      operationId: 'api_v1-create-share',
      summary: 'Create a new share.',
      tags: ['api_v1'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '201': {
          description: 'Share created successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: ShareSchema }) }),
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
  .put(
    '/ocs/v2.php/apps/sharing/api/v1/share/:id/state',
    describeRoute({
      operationId: 'api_v1-update-share-state',
      summary: 'Update the state of a share.',
      tags: ['api_v1'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Share state updated successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: ShareSchema }) }),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid share state',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.string() }) }),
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
        '403': {
          description: 'Updating the share state is not allowed',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.string() }) }),
              ),
            },
          },
        },
        '404': {
          description: 'Share not found',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.string() }) }),
              ),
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
      v.object({ state: v.pipe(StateSchema, v.description('New state of the share')) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ocs/v2.php/apps/sharing/api/v1/share/:id/user-status',
    describeRoute({
      operationId: 'api_v1-update-share-user-status',
      summary: 'Update the user status for a share.',
      tags: ['api_v1'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'User status for share updated successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: ShareSchema }) }),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid share user status',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.string() }) }),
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
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.string() }) }),
              ),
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
        userStatus: v.pipe(UserStatusSchema, v.description('New user status for the share')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/sharing/api/v1/share/:id/source',
    describeRoute({
      operationId: 'api_v1-add-share-source',
      summary: 'Add a new source to a share.',
      tags: ['api_v1'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Share source added successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: ShareSchema }) }),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid share source',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.string() }) }),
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
        '403': {
          description: 'Adding the share source is not allowed',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.string() }) }),
              ),
            },
          },
        },
        '404': {
          description: 'Share not found',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.string() }) }),
              ),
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
        class: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('Type class of the source'),
        ),
        value: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Value of the source')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/sharing/api/v1/share/:id/source',
    describeRoute({
      operationId: 'api_v1-remove-share-source',
      summary: 'Remove an existing source from a share.',
      tags: ['api_v1'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Share source removed successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: ShareSchema }) }),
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
        '403': {
          description: 'Removing the share source is not allowed',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.string() }) }),
              ),
            },
          },
        },
        '404': {
          description: 'Share not found',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.string() }) }),
              ),
            },
          },
        },
      },
    }),
    validator('param', v.object({ id: v.string() })),
    validator(
      'query',
      v.object({
        class: v.pipe(v.string(), v.minCodePoints(1)),
        value: v.pipe(v.string(), v.minCodePoints(1)),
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
    '/ocs/v2.php/apps/sharing/api/v1/share/:id/recipient',
    describeRoute({
      operationId: 'api_v1-add-share-recipient',
      summary: 'Add a new recipient to a share.',
      tags: ['api_v1'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Share recipient added successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: ShareSchema }) }),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid share recipient',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.string() }) }),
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
        '403': {
          description: 'Adding the share recipient is not allowed',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.string() }) }),
              ),
            },
          },
        },
        '404': {
          description: 'Share not found',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.string() }) }),
              ),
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
        class: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('Type class of the recipient'),
        ),
        value: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('Value of the recipient'),
        ),
        instance: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.minCodePoints(1))),
            v.description('Instance of the recipient'),
          ),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/sharing/api/v1/share/:id/recipient',
    describeRoute({
      operationId: 'api_v1-remove-share-recipient',
      summary: 'Remove an existing recipient from a share.',
      tags: ['api_v1'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Share recipient removed successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: ShareSchema }) }),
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
        '403': {
          description: 'Removing the share recipient is not allowed',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.string() }) }),
              ),
            },
          },
        },
        '404': {
          description: 'Share not found',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.string() }) }),
              ),
            },
          },
        },
      },
    }),
    validator('param', v.object({ id: v.string() })),
    validator(
      'query',
      v.object({
        class: v.pipe(v.string(), v.minCodePoints(1)),
        value: v.pipe(v.string(), v.minCodePoints(1)),
        instance: v.optional(v.nullable(v.pipe(v.string(), v.minCodePoints(1)))),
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
    '/ocs/v2.php/apps/sharing/api/v1/share/:id/recipient/secret',
    describeRoute({
      operationId: 'api_v1-update-share-recipient-secret',
      summary: 'Update the secret of a recipient.',
      tags: ['api_v1'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Share recipient secret updated successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: ShareSchema }) }),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid secret',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.string() }) }),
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
        '403': {
          description: 'Updating the share recipient secret is not allowed',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.string() }) }),
              ),
            },
          },
        },
        '404': {
          description: 'Share not found',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.string() }) }),
              ),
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
        class: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('Type class of the recipient'),
        ),
        value: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('Value of the recipient'),
        ),
        instance: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.minCodePoints(1))),
            v.description('Instance of the recipient'),
          ),
        ),
        secret: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('Secret of the recipient'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ocs/v2.php/apps/sharing/api/v1/share/:id/property',
    describeRoute({
      operationId: 'api_v1-update-share-property',
      summary: 'Update a property of a share.',
      tags: ['api_v1'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Share property updated successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: ShareSchema }) }),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid share property',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.string() }) }),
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
        '403': {
          description: 'Updating the share property is not allowed',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.string() }) }),
              ),
            },
          },
        },
        '404': {
          description: 'Share not found',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.string() }) }),
              ),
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
        class: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('Type class of the property'),
        ),
        value: v.optional(v.pipe(v.nullable(v.string()), v.description('Value of the property'))),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ocs/v2.php/apps/sharing/api/v1/share/:id/permission',
    describeRoute({
      operationId: 'api_v1-update-share-permission',
      summary: 'Update a permission of a share.',
      tags: ['api_v1'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Share permission updated successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: ShareSchema }) }),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid share permission',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.string() }) }),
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
        '403': {
          description: 'Updating the share permission is not allowed',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.string() }) }),
              ),
            },
          },
        },
        '404': {
          description: 'Share not found',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.string() }) }),
              ),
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
        class: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('Type class of the permission'),
        ),
        enabled: v.pipe(v.boolean(), v.description('Enabled state of the permission')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ocs/v2.php/apps/sharing/api/v1/share/:id/recipient/permission',
    describeRoute({
      operationId: 'api_v1-update-share-recipient-permission',
      summary: 'Update a permission for a recipient of a share.',
      tags: ['api_v1'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Share recipient permission updated successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: ShareSchema }) }),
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
        '403': {
          description: 'Updating the share recipient permission is not allowed',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.string() }) }),
              ),
            },
          },
        },
        '404': {
          description: 'Share not found',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.string() }) }),
              ),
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
        recipientClass: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('Type class of the recipient'),
        ),
        recipientValue: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('Value of the recipient'),
        ),
        recipientInstance: v.optional(
          v.pipe(
            v.nullable(v.pipe(v.string(), v.minCodePoints(1))),
            v.description('Instance of the recipient'),
          ),
        ),
        permissionClass: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('Type class of the permission'),
        ),
        enabled: v.pipe(v.boolean(), v.description('Enabled state of the permission')),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ocs/v2.php/apps/sharing/api/v1/share/:id/permission/preset',
    describeRoute({
      operationId: 'api_v1-select-share-permission-preset',
      summary: 'Select a permission preset for a share.',
      tags: ['api_v1'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Share permission preset selected successfully',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: ShareSchema }) }),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid share permission preset',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.string() }) }),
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
        '403': {
          description: 'Selecting the share permission preset is not allowed',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.string() }) }),
              ),
            },
          },
        },
        '404': {
          description: 'Share not found',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.string() }) }),
              ),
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
        permissionPresetClass: v.pipe(
          v.pipe(v.string(), v.minCodePoints(1)),
          v.description('New permission preset of the share'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/apps/sharing/api/v1/share/:id',
    describeRoute({
      operationId: 'api_v1-get-share',
      summary: 'Get a share.',
      tags: ['api_v1'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Share returned',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: ShareSchema }) }),
              ),
            },
          },
        },
        '404': {
          description: 'Share not found',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.string() }) }),
              ),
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
        secret: v.pipe(
          v.optional(v.nullable(v.string()), null),
          v.description('Secret of the share'),
        ),
        arguments: v.pipe(
          v.optional(v.record(v.string(), v.object({})), {}),
          v.description('Arguments for accessing the share'),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/apps/sharing/api/v1/share/:id',
    describeRoute({
      operationId: 'api_v1-delete-share',
      summary: 'Delete a share.',
      tags: ['api_v1'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '204': { description: 'Share deleted' },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.any() }) })),
            },
          },
        },
        '403': {
          description: 'Deleting the share is not allowed',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.string() }) }),
              ),
            },
          },
        },
        '404': {
          description: 'Share not found',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.string() }) }),
              ),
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
    '/ocs/v2.php/apps/sharing/api/v1/shares',
    describeRoute({
      operationId: 'api_v1-get-shares',
      summary: 'Get multiple shares.',
      tags: ['api_v1'],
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
        '400': {
          description: 'Invalid parameters',
          content: {
            'application/json': {
              schema: resolver(
                v.object({ ocs: v.object({ meta: OCSMetaSchema, data: v.string() }) }),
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
        filterSourceTypeClass: v.optional(v.nullable(v.pipe(v.string(), v.minCodePoints(1)))),
        filterSourceTypeValue: v.optional(v.nullable(v.pipe(v.string(), v.minCodePoints(1)))),
        filterState: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(StateSchema),
          ),
        ),
        filterUserStatus: v.optional(
          v.pipe(
            v.unknown(),
            v.transform((input) => (input === 'null' ? null : input)),
            v.nullable(UserStatusSchema),
          ),
        ),
        lastShareID: v.optional(v.nullable(v.string())),
        limit: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?\d+$/),
            v.transform((input) => BigInt(input)),
            v.minValue(-9223372036854775808n),
            v.maxValue(9223372036854775807n),
            v.minValue(1n),
            v.maxValue(100n),
          ),
          '100',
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
