import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  AutocompleteResultSchema,
  CollectionSchema,
  ContactsActionSchema,
  NavigationEntrySchema,
  NavigationSettingsEntrySchema,
  OCSMetaSchema,
  ProfileDataSchema,
  ReferenceSchema,
  ReferenceProviderSchema,
  TaskProcessingTaskSchema,
  TaskProcessingTaskTypeSchema,
  TeamResourceSchema,
  TeamWithResourcesSchema,
  TextProcessingTaskSchema,
  TextToImageTaskSchema,
  UnifiedSearchProviderSchema,
  UnifiedSearchResultSchema,
} from '../components'

export const ocsHandler = new Hono()
  .get(
    '/ocs/v2.php/core/getapppassword',
    describeRoute({
      operationId: 'app_password-get-app-password',
      summary: 'Create app password',
      description: 'This endpoint requires password confirmation',
      tags: ['app_password'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'App password returned',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({
                    meta: OCSMetaSchema,
                    data: z.object({ apppassword: z.string() }),
                  }),
                }),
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
          description: 'Creating app password is not allowed',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
      },
    }),
    validator(
      'header',
      z.object({
        'user-agent': z.string().exactOptional(),
        'ocs-apirequest': z.stringbool().default(true),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/core/apppassword',
    describeRoute({
      operationId: 'app_password-delete-app-password',
      summary: 'Delete app password',
      tags: ['app_password'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'App password deleted successfully',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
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
          description: 'Deleting app password is not allowed',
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
  .post(
    '/ocs/v2.php/core/apppassword/rotate',
    describeRoute({
      operationId: 'app_password-rotate-app-password',
      summary: 'Rotate app password',
      tags: ['app_password'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'App password returned',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({
                    meta: OCSMetaSchema,
                    data: z.object({ apppassword: z.string() }),
                  }),
                }),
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
          description: 'Rotating app password is not allowed',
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
    '/ocs/v2.php/core/apppassword/confirm',
    describeRoute({
      operationId: 'app_password-confirm-user-password',
      summary: 'Confirm the user password',
      tags: ['app_password'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Password confirmation succeeded',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({
                    meta: OCSMetaSchema,
                    data: z.object({
                      lastLogin: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64().min(1n)),
                    }),
                  }),
                }),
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
          description: 'Password confirmation failed',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
      },
    }),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    validator(
      'json',
      z.object({ password: z.string().min(1).meta({ description: 'The password of the user' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/core/getapppassword-onetime',
    describeRoute({
      operationId: 'app_password-get-app-password-with-one-time-password',
      summary: 'Get app password with one-time password',
      tags: ['app_password'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'App password returned',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({
                    meta: OCSMetaSchema,
                    data: z.object({ apppassword: z.string().min(1) }),
                  }),
                }),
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
          description: 'Creating app password is not allowed',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
      },
    }),
    validator(
      'header',
      z.object({
        'user-agent': z.string().exactOptional(),
        'ocs-apirequest': z.stringbool().default(true),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/core/autocomplete/get',
    describeRoute({
      operationId: 'auto_complete-get',
      summary: 'Autocomplete a query',
      tags: ['auto_complete'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Autocomplete results returned',
          headers: { Link: { schema: { type: 'string' } } },
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({ meta: OCSMetaSchema, data: z.array(AutocompleteResultSchema) }),
                }),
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
        search: z.string(),
        itemType: z.string().nullable().exactOptional(),
        itemId: z.string().nullable().exactOptional(),
        sorter: z.string().nullable().default(null).exactOptional(),
        'shareTypes[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.coerce.bigint().pipe(z.int64().min(0n))),
          )
          .default([])
          .exactOptional(),
        limit: z.coerce.bigint().pipe(z.int64().min(1n)).default(10n).exactOptional(),
        offset: z.coerce.bigint().pipe(z.int64().min(0n)).default(0n).exactOptional(),
      }),
    ),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/collaboration/resources/collections/:collectionId',
    describeRoute({
      operationId: 'collaboration_resources-list-collection',
      summary: 'Get a collection',
      tags: ['collaboration_resources'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Collection returned',
          content: {
            'application/json': {
              schema: resolver(
                z.object({ ocs: z.object({ meta: OCSMetaSchema, data: CollectionSchema }) }),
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
          description: 'Collection not found',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
      },
    }),
    validator('param', z.object({ collectionId: z.coerce.bigint().pipe(z.int64()) })),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ocs/v2.php/collaboration/resources/collections/:collectionId',
    describeRoute({
      operationId: 'collaboration_resources-rename-collection',
      summary: 'Rename a collection',
      tags: ['collaboration_resources'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Collection returned',
          content: {
            'application/json': {
              schema: resolver(
                z.object({ ocs: z.object({ meta: OCSMetaSchema, data: CollectionSchema }) }),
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
          description: 'Collection not found',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
      },
    }),
    validator('param', z.object({ collectionId: z.coerce.bigint().pipe(z.int64()) })),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    validator('json', z.object({ collectionName: z.string().meta({ description: 'New name' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/collaboration/resources/collections/:collectionId',
    describeRoute({
      operationId: 'collaboration_resources-add-resource',
      summary: 'Add a resource to a collection',
      tags: ['collaboration_resources'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Collection returned',
          content: {
            'application/json': {
              schema: resolver(
                z.object({ ocs: z.object({ meta: OCSMetaSchema, data: CollectionSchema }) }),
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
          description: 'Collection not found or resource inaccessible',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
      },
    }),
    validator('param', z.object({ collectionId: z.coerce.bigint().pipe(z.int64()) })),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    validator(
      'json',
      z.object({
        resourceType: z.string().meta({ description: 'Name of the resource' }),
        resourceId: z.string().meta({ description: 'ID of the resource' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/collaboration/resources/collections/:collectionId',
    describeRoute({
      operationId: 'collaboration_resources-remove-resource',
      summary: 'Remove a resource from a collection',
      tags: ['collaboration_resources'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Collection returned',
          content: {
            'application/json': {
              schema: resolver(
                z.object({ ocs: z.object({ meta: OCSMetaSchema, data: CollectionSchema }) }),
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
          description: 'Collection or resource not found',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
      },
    }),
    validator('param', z.object({ collectionId: z.coerce.bigint().pipe(z.int64()) })),
    validator('query', z.object({ resourceType: z.string(), resourceId: z.string() })),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/collaboration/resources/collections/search/:filter',
    describeRoute({
      operationId: 'collaboration_resources-search-collections',
      summary: 'Search for collections',
      tags: ['collaboration_resources'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Collections returned',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({ meta: OCSMetaSchema, data: z.array(CollectionSchema) }),
                }),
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
          description: 'Collection not found',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
      },
    }),
    validator('param', z.object({ filter: z.string() })),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/collaboration/resources/:resourceType/:resourceId',
    describeRoute({
      operationId: 'collaboration_resources-get-collections-by-resource',
      summary: 'Get collections by resource',
      tags: ['collaboration_resources'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Collections returned',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({ meta: OCSMetaSchema, data: z.array(CollectionSchema) }),
                }),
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
          description: 'Resource not accessible',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
      },
    }),
    validator('param', z.object({ resourceType: z.string(), resourceId: z.string() })),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/collaboration/resources/:baseResourceType/:baseResourceId',
    describeRoute({
      operationId: 'collaboration_resources-create-collection-on-resource',
      summary: 'Create a collection for a resource',
      tags: ['collaboration_resources'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Collection returned',
          content: {
            'application/json': {
              schema: resolver(
                z.object({ ocs: z.object({ meta: OCSMetaSchema, data: CollectionSchema }) }),
              ),
            },
          },
        },
        '400': {
          description: 'Creating collection is not possible',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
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
          description: 'Resource inaccessible',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
      },
    }),
    validator('param', z.object({ baseResourceType: z.string(), baseResourceId: z.string() })),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    validator(
      'json',
      z.object({ name: z.string().meta({ description: 'Name of the collection' }) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/hovercard/v1/:userId',
    describeRoute({
      operationId: 'hover_card-get-user',
      summary: 'Get the account details for a hovercard',
      tags: ['hover_card'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Account details returned',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({
                    meta: OCSMetaSchema,
                    data: z.object({
                      userId: z.string(),
                      displayName: z.string(),
                      actions: z.array(ContactsActionSchema),
                    }),
                  }),
                }),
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
          description: 'Account not found',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
      },
    }),
    validator('param', z.object({ userId: z.string() })),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/core/navigation/apps',
    describeRoute({
      operationId: 'navigation-get-apps-navigation',
      summary: 'Get the apps navigation',
      tags: ['navigation'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Apps navigation returned',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({ meta: OCSMetaSchema, data: z.array(NavigationEntrySchema) }),
                }),
              ),
            },
          },
        },
        '304': { description: 'No apps navigation changed' },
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
    validator('query', z.object({ absolute: z.stringbool().default(false).exactOptional() })),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/core/navigation/settings',
    describeRoute({
      operationId: 'navigation-get-settings-navigation',
      summary: 'Get the settings navigation',
      tags: ['navigation'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Apps navigation returned',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({
                    meta: OCSMetaSchema,
                    data: z.array(NavigationSettingsEntrySchema),
                  }),
                }),
              ),
            },
          },
        },
        '304': { description: 'No apps navigation changed' },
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
    validator('query', z.object({ absolute: z.stringbool().default(false).exactOptional() })),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/cloud/capabilities',
    describeRoute({
      operationId: 'ocs-get-capabilities',
      summary: 'Get the capabilities',
      tags: ['ocs'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Capabilities returned',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({
                    meta: OCSMetaSchema,
                    data: z.object({
                      version: z.object({
                        major: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64()),
                        minor: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64()),
                        micro: z
                          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                          .transform((val) => BigInt(val))
                          .pipe(z.int64()),
                        string: z.string(),
                        edition: z.string(),
                        extendedSupport: z.boolean(),
                      }),
                      capabilities: z.record(z.string(), z.object({})),
                    }),
                  }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/profile/:targetUserId',
    describeRoute({
      operationId: 'profile_api-get-profile-fields',
      summary: 'Get profile fields for another user',
      tags: ['profile_api'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Profile data returned successfully',
          content: {
            'application/json': {
              schema: resolver(
                z.object({ ocs: z.object({ meta: OCSMetaSchema, data: ProfileDataSchema }) }),
              ),
            },
          },
        },
        '400': {
          description: 'Profile is disabled',
          content: {
            'application/json': {
              schema: resolver(
                z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }),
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
          description: 'Account not found or disabled',
          content: {
            'application/json': {
              schema: resolver(
                z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ targetUserId: z.string() })),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/ocs/v2.php/profile/:targetUserId',
    describeRoute({
      operationId: 'profile_api-set-visibility',
      summary: 'Update the visibility of a parameter',
      description: 'This endpoint requires password confirmation',
      tags: ['profile_api'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Visibility updated successfully',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '400': {
          description: 'Updating visibility is not possible',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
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
          description: 'Not allowed to edit other users visibility',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '404': {
          description: 'Account not found',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
      },
    }),
    validator('param', z.object({ targetUserId: z.string() })),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    validator(
      'json',
      z.object({
        paramId: z.string().meta({ description: 'ID of the parameter' }),
        visibility: z.string().meta({ description: 'New visibility' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/references/extract',
    describeRoute({
      operationId: 'reference_api-extract',
      summary: 'Extract references from a text',
      tags: ['reference_api'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'References returned',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({
                    meta: OCSMetaSchema,
                    data: z.object({
                      references: z.record(z.string(), ReferenceSchema.nullable()),
                    }),
                  }),
                }),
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
    validator(
      'json',
      z.object({
        text: z.string().meta({ description: 'Text to extract from' }),
        resolve: z
          .boolean()
          .default(false)
          .meta({ description: 'Resolve the references' })
          .exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(1n)
          .meta({ description: 'Maximum amount of references to extract' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/references/extractPublic',
    describeRoute({
      operationId: 'reference_api-extract-public',
      summary: 'Extract references from a text',
      tags: ['reference_api'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'References returned',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({
                    meta: OCSMetaSchema,
                    data: z.object({
                      references: z.record(z.string(), ReferenceSchema.nullable()),
                    }),
                  }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    validator(
      'json',
      z.object({
        text: z.string().meta({ description: 'Text to extract from' }),
        sharingToken: z.string().meta({ description: 'Token of the public share' }),
        resolve: z
          .boolean()
          .default(false)
          .meta({ description: 'Resolve the references' })
          .exactOptional(),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(1n)
          .meta({ description: 'Maximum amount of references to extract, limited to 15' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/references/resolve',
    describeRoute({
      operationId: 'reference_api-resolve-one',
      summary: 'Resolve a reference',
      tags: ['reference_api'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Reference returned',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({
                    meta: OCSMetaSchema,
                    data: z.object({
                      references: z.record(z.string(), ReferenceSchema.nullable()),
                    }),
                  }),
                }),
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
    validator('query', z.object({ reference: z.string() })),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/references/resolve',
    describeRoute({
      operationId: 'reference_api-resolve',
      summary: 'Resolve multiple references',
      tags: ['reference_api'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'References returned',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({
                    meta: OCSMetaSchema,
                    data: z.object({
                      references: z.record(z.string(), ReferenceSchema.nullable()),
                    }),
                  }),
                }),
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
    validator(
      'json',
      z.object({
        references: z.array(z.string()).meta({ description: 'References to resolve' }),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(1n)
          .meta({ description: 'Maximum amount of references to resolve' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/references/resolvePublic',
    describeRoute({
      operationId: 'reference_api-resolve-one-public',
      summary: 'Resolve from a public page',
      tags: ['reference_api'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Reference returned',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({
                    meta: OCSMetaSchema,
                    data: z.object({
                      references: z.record(z.string(), ReferenceSchema.nullable()),
                    }),
                  }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('query', z.object({ reference: z.string(), sharingToken: z.string() })),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/references/resolvePublic',
    describeRoute({
      operationId: 'reference_api-resolve-public',
      summary: 'Resolve multiple references from a public page',
      tags: ['reference_api'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'References returned',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({
                    meta: OCSMetaSchema,
                    data: z.object({
                      references: z.record(z.string(), ReferenceSchema.nullable()),
                    }),
                  }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    validator(
      'json',
      z.object({
        references: z.array(z.string()).meta({ description: 'References to resolve' }),
        sharingToken: z.string().meta({ description: 'Token of the public share' }),
        limit: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(1n)
          .meta({ description: 'Maximum amount of references to resolve, limited to 15' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/references/providers',
    describeRoute({
      operationId: 'reference_api-get-providers-info',
      summary: 'Get the providers',
      tags: ['reference_api'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Providers returned',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({ meta: OCSMetaSchema, data: z.array(ReferenceProviderSchema) }),
                }),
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
    '/ocs/v2.php/references/provider/:providerId',
    describeRoute({
      operationId: 'reference_api-touch-provider',
      summary: 'Touch a provider',
      tags: ['reference_api'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Provider touched',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({ meta: OCSMetaSchema, data: z.object({ success: z.boolean() }) }),
                }),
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
    validator('param', z.object({ providerId: z.string() })),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    validator(
      'json',
      z.object({
        timestamp: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .nullable()
          .default(null)
          .meta({ description: 'Timestamp of the last usage' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/taskprocessing/tasktypes',
    describeRoute({
      operationId: 'task_processing_api-task-types',
      summary: 'Returns all available TaskProcessing task types',
      tags: ['task_processing_api'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Task types returned',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({
                    meta: OCSMetaSchema,
                    data: z.object({ types: z.record(z.string(), TaskProcessingTaskTypeSchema) }),
                  }),
                }),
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
  .post(
    '/ocs/v2.php/taskprocessing/schedule',
    describeRoute({
      operationId: 'task_processing_api-schedule',
      summary: 'Schedules a task',
      tags: ['task_processing_api'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Task scheduled successfully',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({
                    meta: OCSMetaSchema,
                    data: z.object({ task: TaskProcessingTaskSchema }),
                  }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Scheduling task is not possible',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({ meta: OCSMetaSchema, data: z.object({ message: z.string() }) }),
                }),
              ),
            },
          },
        },
        '401': {
          description:
            "Cannot schedule task because it references files in its input that the user doesn't have access to",
          content: {
            'application/json': {
              schema: resolver(
                z.union([
                  z.object({
                    ocs: z.object({ meta: OCSMetaSchema, data: z.object({ message: z.string() }) }),
                  }),
                  z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }),
                ]),
              ),
            },
          },
        },
        '412': {
          description: 'Scheduling task is not possible',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({ meta: OCSMetaSchema, data: z.object({ message: z.string() }) }),
                }),
              ),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({ meta: OCSMetaSchema, data: z.object({ message: z.string() }) }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    validator(
      'json',
      z.object({
        input: z.record(z.string(), z.object({})).meta({ description: "Task's input parameters" }),
        type: z.string().meta({ description: 'Type of the task' }),
        appId: z.string().meta({ description: 'ID of the app that will execute the task' }),
        customId: z
          .string()
          .default('')
          .meta({ description: 'An arbitrary identifier for the task' })
          .exactOptional(),
        webhookUri: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'URI to be requested when the task finishes' })
          .exactOptional(),
        webhookMethod: z
          .string()
          .nullable()
          .default(null)
          .meta({
            description:
              'Method used for the webhook request (HTTP:GET, HTTP:POST, HTTP:PUT, HTTP:DELETE or AppAPI:APP_ID:GET, AppAPI:APP_ID:POST...)',
          })
          .exactOptional(),
        includeWatermark: z
          .boolean()
          .default(true)
          .meta({ description: 'Whether to include a watermark in the output file or not' })
          .exactOptional(),
        preferStreaming: z
          .boolean()
          .default(false)
          .meta({
            description: 'Whether to prefer getting a progressive output from the provider or not',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/taskprocessing/task/:id',
    describeRoute({
      operationId: 'task_processing_api-get-task',
      summary: 'Gets a task including status and result',
      description: 'Tasks are removed 1 week after receiving their last update',
      tags: ['task_processing_api'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Task returned',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({
                    meta: OCSMetaSchema,
                    data: z.object({ task: TaskProcessingTaskSchema }),
                  }),
                }),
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
          description: 'Task not found',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({ meta: OCSMetaSchema, data: z.object({ message: z.string() }) }),
                }),
              ),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({ meta: OCSMetaSchema, data: z.object({ message: z.string() }) }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/taskprocessing/task/:id',
    describeRoute({
      operationId: 'task_processing_api-delete-task',
      summary: 'Deletes a task',
      tags: ['task_processing_api'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Task deleted',
          content: {
            'application/json': {
              schema: resolver(
                z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }),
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
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({ meta: OCSMetaSchema, data: z.object({ message: z.string() }) }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/taskprocessing/tasks/app/:appId',
    describeRoute({
      operationId: 'task_processing_api-list-tasks-by-app',
      summary: 'Returns tasks for the current user filtered by the appId and optional customId',
      tags: ['task_processing_api'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Tasks returned',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({
                    meta: OCSMetaSchema,
                    data: z.object({ tasks: z.array(TaskProcessingTaskSchema) }),
                  }),
                }),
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
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({ meta: OCSMetaSchema, data: z.object({ message: z.string() }) }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ appId: z.string() })),
    validator('query', z.object({ customId: z.string().nullable().default(null).exactOptional() })),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/taskprocessing/tasks',
    describeRoute({
      operationId: 'task_processing_api-list-tasks',
      summary:
        'Returns tasks for the current user filtered by the optional taskType and optional customId',
      tags: ['task_processing_api'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Tasks returned',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({
                    meta: OCSMetaSchema,
                    data: z.object({ tasks: z.array(TaskProcessingTaskSchema) }),
                  }),
                }),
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
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({ meta: OCSMetaSchema, data: z.object({ message: z.string() }) }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        taskType: z.string().nullable().exactOptional(),
        customId: z.string().nullable().default(null).exactOptional(),
      }),
    ),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/taskprocessing/tasks/:taskId/file/:fileId',
    describeRoute({
      operationId: 'task_processing_api-get-file-contents',
      summary: 'Returns the contents of a file referenced in a task',
      tags: ['task_processing_api'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'File content returned',
          content: { '*/*': { schema: resolver(z.file()) } },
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
          description: 'Task or file not found',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({ meta: OCSMetaSchema, data: z.object({ message: z.string() }) }),
                }),
              ),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({ meta: OCSMetaSchema, data: z.object({ message: z.string() }) }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        taskId: z.coerce.bigint().pipe(z.int64()),
        fileId: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/taskprocessing/tasks/:taskId/cancel',
    describeRoute({
      operationId: 'task_processing_api-cancel-task',
      summary: 'Cancels a task',
      tags: ['task_processing_api'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Task canceled successfully',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({
                    meta: OCSMetaSchema,
                    data: z.object({ task: TaskProcessingTaskSchema }),
                  }),
                }),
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
          description: 'Task not found',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({ meta: OCSMetaSchema, data: z.object({ message: z.string() }) }),
                }),
              ),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({ meta: OCSMetaSchema, data: z.object({ message: z.string() }) }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ taskId: z.coerce.bigint().pipe(z.int64()) })),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/taskprocessing/tasks/:taskId/queue_position',
    describeRoute({
      operationId: 'task_processing_api-get-task-queue-position',
      summary: "Get a task's position in the queue",
      tags: ['task_processing_api'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'The position was found',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({
                    meta: OCSMetaSchema,
                    data: z
                      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                      .transform((val) => BigInt(val))
                      .pipe(z.int64()),
                  }),
                }),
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
          description: 'Task not found',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({ meta: OCSMetaSchema, data: z.object({ message: z.string() }) }),
                }),
              ),
            },
          },
        },
        '412': {
          description: 'The task is not scheduled',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({ meta: OCSMetaSchema, data: z.object({ message: z.string() }) }),
                }),
              ),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({ meta: OCSMetaSchema, data: z.object({ message: z.string() }) }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ taskId: z.coerce.bigint().pipe(z.int64()) })),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/teams/:teamId/resources',
    describeRoute({
      operationId: 'teams_api-resolve-one',
      summary: 'Get all resources of a team',
      tags: ['teams_api'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Resources returned',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({
                    meta: OCSMetaSchema,
                    data: z.object({ resources: z.array(TeamResourceSchema) }),
                  }),
                }),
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
    validator('param', z.object({ teamId: z.string() })),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/teams/resources/:providerId/:resourceId',
    describeRoute({
      operationId: 'teams_api-list-teams',
      summary: 'Get all teams of a resource',
      tags: ['teams_api'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Teams returned',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({
                    meta: OCSMetaSchema,
                    data: z.object({ teams: z.array(TeamWithResourcesSchema) }),
                  }),
                }),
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
    validator('param', z.object({ providerId: z.string(), resourceId: z.string() })),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/textprocessing/tasktypes',
    describeRoute({
      operationId: 'text_processing_api-task-types',
      summary: 'This endpoint returns all available LanguageModel task types',
      tags: ['text_processing_api'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Task types returned',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({
                    meta: OCSMetaSchema,
                    data: z.object({
                      types: z.array(
                        z.object({ id: z.string(), name: z.string(), description: z.string() }),
                      ),
                    }),
                  }),
                }),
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
    '/ocs/v2.php/textprocessing/schedule',
    describeRoute({
      operationId: 'text_processing_api-schedule',
      summary: 'This endpoint allows scheduling a language model task',
      tags: ['text_processing_api'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Task scheduled successfully',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({
                    meta: OCSMetaSchema,
                    data: z.object({ task: TextProcessingTaskSchema }),
                  }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Scheduling task is not possible',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({ meta: OCSMetaSchema, data: z.object({ message: z.string() }) }),
                }),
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
        '412': {
          description: 'Scheduling task is not possible',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({ meta: OCSMetaSchema, data: z.object({ message: z.string() }) }),
                }),
              ),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({ meta: OCSMetaSchema, data: z.object({ message: z.string() }) }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    validator(
      'json',
      z.object({
        input: z.string().meta({ description: 'Input text' }),
        type: z.string().meta({ description: 'Type of the task' }),
        appId: z.string().meta({ description: 'ID of the app that will execute the task' }),
        identifier: z
          .string()
          .default('')
          .meta({ description: 'An arbitrary identifier for the task' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/textprocessing/task/:id',
    describeRoute({
      operationId: 'text_processing_api-get-task',
      summary:
        'This endpoint allows checking the status and results of a task. Tasks are removed 1 week after receiving their last update.',
      tags: ['text_processing_api'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Task returned',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({
                    meta: OCSMetaSchema,
                    data: z.object({ task: TextProcessingTaskSchema }),
                  }),
                }),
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
          description: 'Task not found',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({ meta: OCSMetaSchema, data: z.object({ message: z.string() }) }),
                }),
              ),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({ meta: OCSMetaSchema, data: z.object({ message: z.string() }) }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/textprocessing/task/:id',
    describeRoute({
      operationId: 'text_processing_api-delete-task',
      summary: 'This endpoint allows to delete a scheduled task for a user',
      tags: ['text_processing_api'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Task returned',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({
                    meta: OCSMetaSchema,
                    data: z.object({ task: TextProcessingTaskSchema }),
                  }),
                }),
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
          description: 'Task not found',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({ meta: OCSMetaSchema, data: z.object({ message: z.string() }) }),
                }),
              ),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({ meta: OCSMetaSchema, data: z.object({ message: z.string() }) }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/textprocessing/tasks/app/:appId',
    describeRoute({
      operationId: 'text_processing_api-list-tasks-by-app',
      summary:
        'This endpoint returns a list of tasks of a user that are related with a specific appId and optionally with an identifier',
      tags: ['text_processing_api'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Task list returned',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({
                    meta: OCSMetaSchema,
                    data: z.object({ tasks: z.array(TextProcessingTaskSchema) }),
                  }),
                }),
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
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({ meta: OCSMetaSchema, data: z.object({ message: z.string() }) }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ appId: z.string() })),
    validator(
      'query',
      z.object({ identifier: z.string().nullable().default(null).exactOptional() }),
    ),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/text2image/is_available',
    describeRoute({
      operationId: 'text_to_image_api-is-available',
      summary: 'Check whether this feature is available',
      tags: ['text_to_image_api'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Returns availability status',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({
                    meta: OCSMetaSchema,
                    data: z.object({ isAvailable: z.boolean() }),
                  }),
                }),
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
  .post(
    '/ocs/v2.php/text2image/schedule',
    describeRoute({
      operationId: 'text_to_image_api-schedule',
      summary: 'This endpoint allows scheduling a text to image task',
      tags: ['text_to_image_api'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Task scheduled successfully',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({
                    meta: OCSMetaSchema,
                    data: z.object({ task: TextToImageTaskSchema }),
                  }),
                }),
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
        '412': {
          description: 'Scheduling task is not possible',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({ meta: OCSMetaSchema, data: z.object({ message: z.string() }) }),
                }),
              ),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({ meta: OCSMetaSchema, data: z.object({ message: z.string() }) }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    validator(
      'json',
      z.object({
        input: z.string().meta({ description: 'Input text' }),
        appId: z.string().meta({ description: 'ID of the app that will execute the task' }),
        identifier: z
          .string()
          .default('')
          .meta({ description: 'An arbitrary identifier for the task' })
          .exactOptional(),
        numberOfImages: z
          .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
          .transform((val) => BigInt(val))
          .pipe(z.int64())
          .default(8n)
          .meta({ description: 'The number of images to generate' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/text2image/task/:id',
    describeRoute({
      operationId: 'text_to_image_api-get-task',
      summary:
        'This endpoint allows checking the status and results of a task. Tasks are removed 1 week after receiving their last update.',
      tags: ['text_to_image_api'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Task returned',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({
                    meta: OCSMetaSchema,
                    data: z.object({ task: TextToImageTaskSchema }),
                  }),
                }),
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
          description: 'Task not found',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({ meta: OCSMetaSchema, data: z.object({ message: z.string() }) }),
                }),
              ),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({ meta: OCSMetaSchema, data: z.object({ message: z.string() }) }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/text2image/task/:id',
    describeRoute({
      operationId: 'text_to_image_api-delete-task',
      summary: 'This endpoint allows to delete a scheduled task for a user',
      tags: ['text_to_image_api'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Task returned',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({
                    meta: OCSMetaSchema,
                    data: z.object({ task: TextToImageTaskSchema }),
                  }),
                }),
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
          description: 'Task not found',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({ meta: OCSMetaSchema, data: z.object({ message: z.string() }) }),
                }),
              ),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({ meta: OCSMetaSchema, data: z.object({ message: z.string() }) }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/text2image/task/:id/image/:index',
    describeRoute({
      operationId: 'text_to_image_api-get-image',
      summary: 'This endpoint allows downloading the resulting image of a task',
      tags: ['text_to_image_api'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Image returned',
          content: { '*/*': { schema: resolver(z.file()) } },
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
          description: 'Task or image not found',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({ meta: OCSMetaSchema, data: z.object({ message: z.string() }) }),
                }),
              ),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({ meta: OCSMetaSchema, data: z.object({ message: z.string() }) }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({ id: z.coerce.bigint().pipe(z.int64()), index: z.coerce.bigint().pipe(z.int64()) }),
    ),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/text2image/tasks/app/:appId',
    describeRoute({
      operationId: 'text_to_image_api-list-tasks-by-app',
      summary:
        'This endpoint returns a list of tasks of a user that are related with a specific appId and optionally with an identifier',
      tags: ['text_to_image_api'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Task list returned',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({
                    meta: OCSMetaSchema,
                    data: z.object({ tasks: z.array(TextToImageTaskSchema) }),
                  }),
                }),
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
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({ meta: OCSMetaSchema, data: z.object({ message: z.string() }) }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ appId: z.string() })),
    validator(
      'query',
      z.object({ identifier: z.string().nullable().default(null).exactOptional() }),
    ),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/translation/languages',
    describeRoute({
      operationId: 'translation_api-languages',
      summary: 'Get the list of supported languages',
      tags: ['translation_api'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Supported languages returned',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({
                    meta: OCSMetaSchema,
                    data: z.object({
                      languages: z.array(
                        z.object({
                          from: z.string(),
                          fromLabel: z.string(),
                          to: z.string(),
                          toLabel: z.string(),
                        }),
                      ),
                      languageDetection: z.boolean(),
                    }),
                  }),
                }),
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
    '/ocs/v2.php/translation/translate',
    describeRoute({
      operationId: 'translation_api-translate',
      summary: 'Translate a text',
      tags: ['translation_api'],
      security: [{}, { bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Translated text returned',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({
                    meta: OCSMetaSchema,
                    data: z.object({ text: z.string(), from: z.string().nullable() }),
                  }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Language not detected or unable to translate',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({
                    meta: OCSMetaSchema,
                    data: z.object({
                      message: z.string(),
                      from: z.string().nullable().exactOptional(),
                    }),
                  }),
                }),
              ),
            },
          },
        },
        '412': {
          description: 'Translating is not possible',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({
                    meta: OCSMetaSchema,
                    data: z.object({
                      message: z.string(),
                      from: z.string().nullable().exactOptional(),
                    }),
                  }),
                }),
              ),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({
                    meta: OCSMetaSchema,
                    data: z.object({
                      message: z.string(),
                      from: z.string().nullable().exactOptional(),
                    }),
                  }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    validator(
      'json',
      z.object({
        text: z.string().meta({ description: 'Text to be translated' }),
        fromLanguage: z
          .string()
          .nullable()
          .meta({ description: 'Language to translate from' })
          .exactOptional(),
        toLanguage: z.string().meta({ description: 'Language to translate to' }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/search/providers',
    describeRoute({
      operationId: 'unified_search-get-providers',
      summary: 'Get the providers for unified search',
      tags: ['unified_search'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Providers returned',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({
                    meta: OCSMetaSchema,
                    data: z.array(UnifiedSearchProviderSchema),
                  }),
                }),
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
    validator('query', z.object({ from: z.string().default('').exactOptional() })),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/search/providers/:providerId/search',
    describeRoute({
      operationId: 'unified_search-search',
      summary: 'Launch a search for a specific search provider.',
      description:
        'Additional filters are available for each provider. Send a request to /providers endpoint to list providers with their available filters.',
      tags: ['unified_search'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Search entries returned',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({ meta: OCSMetaSchema, data: UnifiedSearchResultSchema }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Searching is not possible',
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
    validator('param', z.object({ providerId: z.string() })),
    validator(
      'query',
      z.object({
        term: z.string().default('').exactOptional(),
        sortOrder: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce.bigint().pipe(z.int64()).nullable().default(null),
          )
          .exactOptional(),
        limit: z
          .preprocess(
            (val) => (val === 'null' ? null : val),
            z.coerce.bigint().pipe(z.int64()).nullable().default(null),
          )
          .exactOptional(),
        cursor: z
          .union([z.coerce.bigint().pipe(z.int64()), z.string()])
          .nullable()
          .default(null)
          .exactOptional(),
        from: z.string().default('').exactOptional(),
      }),
    ),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/taskprocessing/tasks_consumer/tasktypes',
    describeRoute({
      operationId: 'task_processing_api-task-types-ex-app-endpoint',
      summary: 'Returns all available TaskProcessing task types',
      description:
        'Endpoint for ExApp usage without user context\nThis endpoint requires admin access',
      tags: ['task_processing_api'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Task types returned',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({
                    meta: OCSMetaSchema,
                    data: z.object({ types: z.record(z.string(), TaskProcessingTaskTypeSchema) }),
                  }),
                }),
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
          description: 'Logged in account must be an admin',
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
  .post(
    '/ocs/v2.php/taskprocessing/tasks_consumer/schedule',
    describeRoute({
      operationId: 'task_processing_api-schedule-ex-app-endpoint',
      summary: 'Schedules a task',
      description:
        'Endpoint for ExApp usage without user context. Files cannot be referenced in this case.\nThis endpoint requires admin access',
      tags: ['task_processing_api'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Task scheduled successfully',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({
                    meta: OCSMetaSchema,
                    data: z.object({ task: TaskProcessingTaskSchema }),
                  }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'Scheduling task is not possible',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({ meta: OCSMetaSchema, data: z.object({ message: z.string() }) }),
                }),
              ),
            },
          },
        },
        '401': {
          description: 'Cannot schedule task because it references files in its input',
          content: {
            'application/json': {
              schema: resolver(
                z.union([
                  z.object({
                    ocs: z.object({ meta: OCSMetaSchema, data: z.object({ message: z.string() }) }),
                  }),
                  z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) }),
                ]),
              ),
            },
          },
        },
        '403': {
          description: 'Logged in account must be an admin',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '412': {
          description: 'Scheduling task is not possible',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({ meta: OCSMetaSchema, data: z.object({ message: z.string() }) }),
                }),
              ),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({ meta: OCSMetaSchema, data: z.object({ message: z.string() }) }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    validator(
      'json',
      z.object({
        input: z.record(z.string(), z.object({})).meta({ description: "Task's input parameters" }),
        type: z.string().meta({ description: 'Type of the task' }),
        appId: z.string().meta({ description: 'ID of the app that will execute the task' }),
        customId: z
          .string()
          .default('')
          .meta({ description: 'An arbitrary identifier for the task' })
          .exactOptional(),
        webhookUri: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'URI to be requested when the task finishes' })
          .exactOptional(),
        webhookMethod: z
          .string()
          .nullable()
          .default(null)
          .meta({
            description:
              'Method used for the webhook request (HTTP:GET, HTTP:POST, HTTP:PUT, HTTP:DELETE or AppAPI:APP_ID:GET, AppAPI:APP_ID:POST...)',
          })
          .exactOptional(),
        includeWatermark: z
          .boolean()
          .default(true)
          .meta({ description: 'Whether to include a watermark in the output file or not' })
          .exactOptional(),
        preferStreaming: z
          .boolean()
          .default(false)
          .meta({
            description: 'Whether to prefer getting a progressive output from the provider or not',
          })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/taskprocessing/tasks_consumer/task/:id',
    describeRoute({
      operationId: 'task_processing_api-get-task-ex-app-endpoint',
      summary: 'Gets a task including status and result',
      description:
        'Endpoint for ExApp usage without user context\nTasks are removed 1 week after receiving their last update\nThis endpoint requires admin access',
      tags: ['task_processing_api'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Task returned',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({
                    meta: OCSMetaSchema,
                    data: z.object({ task: TaskProcessingTaskSchema }),
                  }),
                }),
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
          description: 'Logged in account must be an admin',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '404': {
          description: 'Task not found',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({ meta: OCSMetaSchema, data: z.object({ message: z.string() }) }),
                }),
              ),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({ meta: OCSMetaSchema, data: z.object({ message: z.string() }) }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/ocs/v2.php/taskprocessing/tasks_consumer/task/:id',
    describeRoute({
      operationId: 'task_processing_api-delete-task-ex-app-endpoint',
      summary: 'Deletes a task',
      description:
        'Endpoint for ExApp usage without user context\nThis endpoint requires admin access',
      tags: ['task_processing_api'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Task deleted',
          content: {
            'application/json': {
              schema: resolver(
                z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }),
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
          description: 'Logged in account must be an admin',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({ meta: OCSMetaSchema, data: z.object({ message: z.string() }) }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ id: z.coerce.bigint().pipe(z.int64()) })),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/taskprocessing/tasks_provider/:taskId/file/:fileId',
    describeRoute({
      operationId: 'task_processing_api-get-file-contents-ex-app',
      summary: 'Returns the contents of a file referenced in a task(ExApp route version)',
      description: 'This endpoint requires admin access',
      tags: ['task_processing_api'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'File content returned',
          content: { '*/*': { schema: resolver(z.file()) } },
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
          description: 'Logged in account must be an admin',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '404': {
          description: 'Task or file not found',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({ meta: OCSMetaSchema, data: z.object({ message: z.string() }) }),
                }),
              ),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({ meta: OCSMetaSchema, data: z.object({ message: z.string() }) }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        taskId: z.coerce.bigint().pipe(z.int64()),
        fileId: z.coerce.bigint().pipe(z.int64()),
      }),
    ),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/taskprocessing/tasks_provider/:taskId/file',
    describeRoute({
      operationId: 'task_processing_api-set-file-contents-ex-app',
      summary: 'Upload a file so it can be referenced in a task result (ExApp route version)',
      description: "Use field 'file' for the file upload\nThis endpoint requires admin access",
      tags: ['task_processing_api'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '201': {
          description: 'File created',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({
                    meta: OCSMetaSchema,
                    data: z.object({
                      fileId: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64()),
                    }),
                  }),
                }),
              ),
            },
          },
        },
        '400': {
          description: 'File upload failed or no file was uploaded',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({ meta: OCSMetaSchema, data: z.object({ message: z.string() }) }),
                }),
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
          description: 'Logged in account must be an admin',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '404': {
          description: 'Task not found',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({ meta: OCSMetaSchema, data: z.object({ message: z.string() }) }),
                }),
              ),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({ meta: OCSMetaSchema, data: z.object({ message: z.string() }) }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ taskId: z.coerce.bigint().pipe(z.int64()) })),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/taskprocessing/tasks_provider/:taskId/progress',
    describeRoute({
      operationId: 'task_processing_api-set-progress',
      summary: 'Sets the task progress',
      description: 'This endpoint requires admin access',
      tags: ['task_processing_api'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Progress updated successfully',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({
                    meta: OCSMetaSchema,
                    data: z.object({ task: TaskProcessingTaskSchema }),
                  }),
                }),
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
          description: 'Logged in account must be an admin',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '404': {
          description: 'Task not found',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({ meta: OCSMetaSchema, data: z.object({ message: z.string() }) }),
                }),
              ),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({ meta: OCSMetaSchema, data: z.object({ message: z.string() }) }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ taskId: z.coerce.bigint().pipe(z.int64()) })),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    validator('json', z.object({ progress: z.number().meta({ description: 'The progress' }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/taskprocessing/tasks_provider/:taskId/result',
    describeRoute({
      operationId: 'task_processing_api-set-result',
      summary: 'Sets the task result',
      description: 'This endpoint requires admin access',
      tags: ['task_processing_api'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Result updated successfully',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({
                    meta: OCSMetaSchema,
                    data: z.object({ task: TaskProcessingTaskSchema }),
                  }),
                }),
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
          description: 'Logged in account must be an admin',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '404': {
          description: 'Task not found',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({ meta: OCSMetaSchema, data: z.object({ message: z.string() }) }),
                }),
              ),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({ meta: OCSMetaSchema, data: z.object({ message: z.string() }) }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ taskId: z.coerce.bigint().pipe(z.int64()) })),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    validator(
      'json',
      z.object({
        output: z
          .record(z.string(), z.object({}))
          .nullable()
          .default(null)
          .meta({ description: 'The resulting task output, files are represented by their IDs' })
          .exactOptional(),
        errorMessage: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'An error message if the task failed' })
          .exactOptional(),
        userFacingErrorMessage: z
          .string()
          .nullable()
          .default(null)
          .meta({ description: 'An error message that will be shown to the user' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/taskprocessing/tasks_provider/:taskId/stream-result',
    describeRoute({
      operationId: 'task_processing_api-set-intermediate-result',
      summary: 'Sets the task intermediate result while it is running',
      description: 'This endpoint requires admin access',
      tags: ['task_processing_api'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Result updated successfully',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({
                    meta: OCSMetaSchema,
                    data: z.object({ task: TaskProcessingTaskSchema }),
                  }),
                }),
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
          description: 'Logged in account must be an admin',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '404': {
          description: 'Task not found',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({ meta: OCSMetaSchema, data: z.object({ message: z.string() }) }),
                }),
              ),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({ meta: OCSMetaSchema, data: z.object({ message: z.string() }) }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ taskId: z.coerce.bigint().pipe(z.int64()) })),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    validator(
      'json',
      z.object({
        output: z
          .record(z.string(), z.object({}))
          .meta({
            description: 'The intermediate task output, files are represented by their IDs',
          }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/taskprocessing/tasks_consumer/tasks/:taskId/cancel',
    describeRoute({
      operationId: 'task_processing_api-cancel-task-ex-app-endpoint',
      summary: 'Cancels a task',
      description:
        'Endpoint for ExApp usage without user context\nThis endpoint requires admin access',
      tags: ['task_processing_api'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Task canceled successfully',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({
                    meta: OCSMetaSchema,
                    data: z.object({ task: TaskProcessingTaskSchema }),
                  }),
                }),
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
          description: 'Logged in account must be an admin',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '404': {
          description: 'Task not found',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({ meta: OCSMetaSchema, data: z.object({ message: z.string() }) }),
                }),
              ),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({ meta: OCSMetaSchema, data: z.object({ message: z.string() }) }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator('param', z.object({ taskId: z.coerce.bigint().pipe(z.int64()) })),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/taskprocessing/tasks_provider/next',
    describeRoute({
      operationId: 'task_processing_api-get-next-scheduled-task',
      summary: 'Returns the next scheduled task for the taskTypeId',
      description: 'This endpoint requires admin access',
      tags: ['task_processing_api'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Task returned',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({
                    meta: OCSMetaSchema,
                    data: z.object({
                      task: TaskProcessingTaskSchema,
                      provider: z.object({ name: z.string() }),
                    }),
                  }),
                }),
              ),
            },
          },
        },
        '204': { description: 'No task found' },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '403': {
          description: 'Logged in account must be an admin',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({ meta: OCSMetaSchema, data: z.object({ message: z.string() }) }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        'providerIds[]': z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        'taskTypeIds[]': z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
      }),
    ),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/taskprocessing/tasks_provider/next_batch',
    describeRoute({
      operationId: 'task_processing_api-get-next-scheduled-task-batch',
      summary:
        'Returns the next n scheduled tasks for the specified set of taskTypes and providers The returned tasks are capped at ~50MiB',
      description: 'This endpoint requires admin access',
      tags: ['task_processing_api'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Tasks returned',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({
                    meta: OCSMetaSchema,
                    data: z.object({
                      tasks: z.array(
                        z.object({ task: TaskProcessingTaskSchema, provider: z.string() }),
                      ),
                      has_more: z.boolean(),
                    }),
                  }),
                }),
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
          description: 'Logged in account must be an admin',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({ meta: OCSMetaSchema, data: z.object({ message: z.string() }) }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        'providerIds[]': z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        'taskTypeIds[]': z.preprocess(
          (val) => (val === undefined || Array.isArray(val) ? val : [val]),
          z.array(z.string()),
        ),
        numberOfTasks: z.coerce.bigint().pipe(z.int64()).default(1n).exactOptional(),
      }),
    ),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/taskprocessing/queue_stats',
    describeRoute({
      operationId: 'task_processing_api-queue-stats',
      summary: 'Returns queue statistics for task processing',
      description:
        'Returns the count of scheduled and running tasks, optionally filtered by task type(s). Designed for external scalers (e.g. KEDA) to poll for task queue depth. Admin-only endpoint authenticated via app_password.\nThis endpoint requires admin access',
      tags: ['task_processing_api'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'Queue stats returned',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({
                    meta: OCSMetaSchema,
                    data: z.object({
                      scheduled_count: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64()),
                      running_count: z
                        .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
                        .transform((val) => BigInt(val))
                        .pipe(z.int64()),
                    }),
                  }),
                }),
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
          description: 'Logged in account must be an admin',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({ meta: OCSMetaSchema, data: z.object({ message: z.string() }) }),
                }),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        'taskTypeIds[]': z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .default([])
          .exactOptional(),
      }),
    ),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/ocs/v2.php/twofactor/state',
    describeRoute({
      operationId: 'two_factor_api-state',
      summary: 'Get two factor authentication provider states',
      description: 'This endpoint requires admin access',
      tags: ['two_factor_api'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'provider states',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({ meta: OCSMetaSchema, data: z.record(z.string(), z.boolean()) }),
                }),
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
          description: 'Logged in account must be an admin',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '404': {
          description: 'user not found',
          content: {
            'application/json': {
              schema: resolver(
                z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }),
              ),
            },
          },
        },
      },
    }),
    validator('query', z.object({ user: z.string() })),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/twofactor/enable',
    describeRoute({
      operationId: 'two_factor_api-enable',
      summary: 'Enable two factor authentication providers for specific user',
      description:
        'This endpoint requires admin access\nThis endpoint requires password confirmation',
      tags: ['two_factor_api'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'provider states',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({ meta: OCSMetaSchema, data: z.record(z.string(), z.boolean()) }),
                }),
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
          description: 'Logged in account must be an admin',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '404': {
          description: 'user not found',
          content: {
            'application/json': {
              schema: resolver(
                z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }),
              ),
            },
          },
        },
      },
    }),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    validator(
      'json',
      z.object({
        user: z.string().meta({ description: 'system user identifier' }),
        providers: z
          .array(z.string())
          .default([])
          .meta({ description: 'collection of TFA provider ids' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/ocs/v2.php/twofactor/disable',
    describeRoute({
      operationId: 'two_factor_api-disable',
      summary: 'Disable two factor authentication providers for specific user',
      description:
        'This endpoint requires admin access\nThis endpoint requires password confirmation',
      tags: ['two_factor_api'],
      security: [{ bearer_auth: [] }, { basic_auth: [] }],
      responses: {
        '200': {
          description: 'provider states',
          content: {
            'application/json': {
              schema: resolver(
                z.object({
                  ocs: z.object({ meta: OCSMetaSchema, data: z.record(z.string(), z.boolean()) }),
                }),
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
          description: 'Logged in account must be an admin',
          content: {
            'application/json': {
              schema: resolver(z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any() }) })),
            },
          },
        },
        '404': {
          description: 'user not found',
          content: {
            'application/json': {
              schema: resolver(
                z.object({ ocs: z.object({ meta: OCSMetaSchema, data: z.any().nullable() }) }),
              ),
            },
          },
        },
      },
    }),
    validator('header', z.object({ 'ocs-apirequest': z.stringbool().default(true) })),
    validator(
      'json',
      z.object({
        user: z.string().meta({ description: 'system user identifier' }),
        providers: z
          .array(z.string())
          .default([])
          .meta({ description: 'collection of TFA provider ids' })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
