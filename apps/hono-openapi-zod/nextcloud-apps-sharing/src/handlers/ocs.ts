import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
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
                z.object({
                  ocs: z.object({ meta: OCSMetaSchema, data: z.array(RecipientSchema) }),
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
                z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.string() }) }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '404': {
          description: 'Share used for filtering existing recipients does not exist',
          content: {
            'application/json': {
              schema: resolver(
                z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.string() }) }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        'filterRecipientTypeClasses[]': z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string().min(1)),
              )
              .nullable(),
          )
          .exactOptional(),
        query: z.string(),
        limit: z.coerce.bigint().pipe(z.int64().min(1n).max(100n)).default(10n).exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64().min(0n)).default(0n).exactOptional(),
        id: z.string().nullable().default(null).exactOptional(),
      }),
    ),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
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
                z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.string() }) }),
              ),
            },
          },
        },
      },
    }),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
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
                z.object({ ocs: z.object({ meta: OCSMetaSchema, data: ShareSchema }) }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
      },
    }),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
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
                z.object({ ocs: z.object({ meta: OCSMetaSchema, data: ShareSchema }) }),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid share state',
          content: {
            'application/json': {
              schema: resolver(
                z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.string() }) }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '403': {
          description: 'Updating the share state is not allowed',
          content: {
            'application/json': {
              schema: resolver(
                z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.string() }) }),
              ),
            },
          },
        },
        '404': {
          description: 'Share not found',
          content: {
            'application/json': {
              schema: resolver(
                z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.string() }) }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ id: z.string() })),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    validator(
      'json',
      z.object({ state: StateSchema.meta({ description: 'New state of the share' }) }),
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
                z.object({ ocs: z.object({ meta: OCSMetaSchema, data: ShareSchema }) }),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid share user status',
          content: {
            'application/json': {
              schema: resolver(
                z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.string() }) }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '404': {
          description: 'Share not found',
          content: {
            'application/json': {
              schema: resolver(
                z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.string() }) }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ id: z.string() })),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    validator(
      'json',
      z.object({
        userStatus: UserStatusSchema.meta({ description: 'New user status for the share' }),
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
                z.object({ ocs: z.object({ meta: OCSMetaSchema, data: ShareSchema }) }),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid share source',
          content: {
            'application/json': {
              schema: resolver(
                z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.string() }) }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '403': {
          description: 'Adding the share source is not allowed',
          content: {
            'application/json': {
              schema: resolver(
                z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.string() }) }),
              ),
            },
          },
        },
        '404': {
          description: 'Share not found',
          content: {
            'application/json': {
              schema: resolver(
                z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.string() }) }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ id: z.string() })),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    validator(
      'json',
      z.object({
        class: z.string().min(1).meta({ description: 'Type class of the source' }),
        value: z.string().min(1).meta({ description: 'Value of the source' }),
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
                z.object({ ocs: z.object({ meta: OCSMetaSchema, data: ShareSchema }) }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '403': {
          description: 'Removing the share source is not allowed',
          content: {
            'application/json': {
              schema: resolver(
                z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.string() }) }),
              ),
            },
          },
        },
        '404': {
          description: 'Share not found',
          content: {
            'application/json': {
              schema: resolver(
                z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.string() }) }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ id: z.string() })),
    validator('query', z.object({ class: z.string().min(1), value: z.string().min(1) })),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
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
                z.object({ ocs: z.object({ meta: OCSMetaSchema, data: ShareSchema }) }),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid share recipient',
          content: {
            'application/json': {
              schema: resolver(
                z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.string() }) }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '403': {
          description: 'Adding the share recipient is not allowed',
          content: {
            'application/json': {
              schema: resolver(
                z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.string() }) }),
              ),
            },
          },
        },
        '404': {
          description: 'Share not found',
          content: {
            'application/json': {
              schema: resolver(
                z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.string() }) }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ id: z.string() })),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    validator(
      'json',
      z.object({
        class: z.string().min(1).meta({ description: 'Type class of the recipient' }),
        value: z.string().min(1).meta({ description: 'Value of the recipient' }),
        instance: z
          .string()
          .min(1)
          .nullable()
          .meta({ description: 'Instance of the recipient' })
          .exactOptional(),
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
                z.object({ ocs: z.object({ meta: OCSMetaSchema, data: ShareSchema }) }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '403': {
          description: 'Removing the share recipient is not allowed',
          content: {
            'application/json': {
              schema: resolver(
                z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.string() }) }),
              ),
            },
          },
        },
        '404': {
          description: 'Share not found',
          content: {
            'application/json': {
              schema: resolver(
                z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.string() }) }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ id: z.string() })),
    validator(
      'query',
      z.object({
        class: z.string().min(1),
        value: z.string().min(1),
        instance: z.string().min(1).nullable().exactOptional(),
      }),
    ),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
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
                z.object({ ocs: z.object({ meta: OCSMetaSchema, data: ShareSchema }) }),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid secret',
          content: {
            'application/json': {
              schema: resolver(
                z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.string() }) }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '403': {
          description: 'Updating the share recipient secret is not allowed',
          content: {
            'application/json': {
              schema: resolver(
                z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.string() }) }),
              ),
            },
          },
        },
        '404': {
          description: 'Share not found',
          content: {
            'application/json': {
              schema: resolver(
                z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.string() }) }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ id: z.string() })),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    validator(
      'json',
      z.object({
        class: z.string().min(1).meta({ description: 'Type class of the recipient' }),
        value: z.string().min(1).meta({ description: 'Value of the recipient' }),
        instance: z
          .string()
          .min(1)
          .nullable()
          .meta({ description: 'Instance of the recipient' })
          .exactOptional(),
        secret: z.string().min(1).meta({ description: 'Secret of the recipient' }),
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
                z.object({ ocs: z.object({ meta: OCSMetaSchema, data: ShareSchema }) }),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid share property',
          content: {
            'application/json': {
              schema: resolver(
                z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.string() }) }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '403': {
          description: 'Updating the share property is not allowed',
          content: {
            'application/json': {
              schema: resolver(
                z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.string() }) }),
              ),
            },
          },
        },
        '404': {
          description: 'Share not found',
          content: {
            'application/json': {
              schema: resolver(
                z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.string() }) }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ id: z.string() })),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    validator(
      'json',
      z.object({
        class: z.string().min(1).meta({ description: 'Type class of the property' }),
        value: z.string().nullable().meta({ description: 'Value of the property' }).exactOptional(),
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
                z.object({ ocs: z.object({ meta: OCSMetaSchema, data: ShareSchema }) }),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid share permission',
          content: {
            'application/json': {
              schema: resolver(
                z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.string() }) }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '403': {
          description: 'Updating the share permission is not allowed',
          content: {
            'application/json': {
              schema: resolver(
                z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.string() }) }),
              ),
            },
          },
        },
        '404': {
          description: 'Share not found',
          content: {
            'application/json': {
              schema: resolver(
                z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.string() }) }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ id: z.string() })),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    validator(
      'json',
      z.object({
        class: z.string().min(1).meta({ description: 'Type class of the permission' }),
        enabled: z.boolean().meta({ description: 'Enabled state of the permission' }),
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
                z.object({ ocs: z.object({ meta: OCSMetaSchema, data: ShareSchema }) }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '403': {
          description: 'Updating the share recipient permission is not allowed',
          content: {
            'application/json': {
              schema: resolver(
                z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.string() }) }),
              ),
            },
          },
        },
        '404': {
          description: 'Share not found',
          content: {
            'application/json': {
              schema: resolver(
                z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.string() }) }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ id: z.string() })),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    validator(
      'json',
      z.object({
        recipientClass: z.string().min(1).meta({ description: 'Type class of the recipient' }),
        recipientValue: z.string().min(1).meta({ description: 'Value of the recipient' }),
        recipientInstance: z
          .string()
          .min(1)
          .nullable()
          .meta({ description: 'Instance of the recipient' })
          .exactOptional(),
        permissionClass: z.string().min(1).meta({ description: 'Type class of the permission' }),
        enabled: z.boolean().meta({ description: 'Enabled state of the permission' }),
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
                z.object({ ocs: z.object({ meta: OCSMetaSchema, data: ShareSchema }) }),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid share permission preset',
          content: {
            'application/json': {
              schema: resolver(
                z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.string() }) }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '403': {
          description: 'Selecting the share permission preset is not allowed',
          content: {
            'application/json': {
              schema: resolver(
                z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.string() }) }),
              ),
            },
          },
        },
        '404': {
          description: 'Share not found',
          content: {
            'application/json': {
              schema: resolver(
                z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.string() }) }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ id: z.string() })),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    validator(
      'json',
      z.object({
        permissionPresetClass: z
          .string()
          .min(1)
          .meta({ description: 'New permission preset of the share' }),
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
                z.object({ ocs: z.object({ meta: OCSMetaSchema, data: ShareSchema }) }),
              ),
            },
          },
        },
        '404': {
          description: 'Share not found',
          content: {
            'application/json': {
              schema: resolver(
                z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.string() }) }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ id: z.string() })),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    validator(
      'json',
      z.object({
        secret: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'Secret of the share' })
          .exactOptional(),
        arguments: z
          .record(z.string(), z.object({}))
          .default({})
          .meta({ description: 'Arguments for accessing the share' })
          .exactOptional(),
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
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '403': {
          description: 'Deleting the share is not allowed',
          content: {
            'application/json': {
              schema: resolver(
                z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.string() }) }),
              ),
            },
          },
        },
        '404': {
          description: 'Share not found',
          content: {
            'application/json': {
              schema: resolver(
                z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.string() }) }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ id: z.string() })),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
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
                z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.array(ShareSchema) }) }),
              ),
            },
          },
        },
        '400': {
          description: 'Invalid parameters',
          content: {
            'application/json': {
              schema: resolver(
                z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.string() }) }),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        filterSourceTypeClass: z.string().min(1).nullable().exactOptional(),
        filterSourceTypeValue: z.string().min(1).nullable().exactOptional(),
        filterState: z
          .preprocess((val) => (val === 'null' ? null : val), StateSchema.nullable())
          .exactOptional(),
        filterUserStatus: z
          .preprocess((val) => (val === 'null' ? null : val), UserStatusSchema.nullable())
          .exactOptional(),
        lastShareID: z.string().nullable().exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().min(1n).max(100n)).default(100n).exactOptional(),
      }),
    ),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
