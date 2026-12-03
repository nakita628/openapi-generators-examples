import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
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
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Object({ apppassword: Type.String() }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '403': {
          description: 'Creating app password is not allowed',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'user-agent': Type.Optional(Type.String()),
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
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
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '403': {
          description: 'Deleting app password is not allowed',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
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
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Object({ apppassword: Type.String() }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '403': {
          description: 'Rotating app password is not allowed',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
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
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Object({ lastLogin: Type.Integer({ minimum: 1 }) }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '403': {
          description: 'Password confirmation failed',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          password: Type.String({ minLength: 1, description: 'The password of the user' }),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Object({ apppassword: Type.String({ minLength: 1 }) }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '403': {
          description: 'Creating app password is not allowed',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'user-agent': Type.Optional(Type.String()),
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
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
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Array(AutocompleteResultSchema),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          search: Type.String(),
          itemType: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          itemId: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          sorter: Type.Optional(Type.Union([Type.String({ default: null }), Type.Null()])),
          'shareTypes[]': Type.Optional(
            Type.Array(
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
              { default: [] },
            ),
          ),
          limit: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '10' }),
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
          offset: Type.Optional(
            Codec(
              Type.Refine(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '0' }),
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
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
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
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({ meta: OCSMetaSchema, data: CollectionSchema }),
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Collection not found',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          collectionId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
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
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({ meta: OCSMetaSchema, data: CollectionSchema }),
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Collection not found',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          collectionId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ collectionName: Type.String({ description: 'New name' }) })),
    ),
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
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({ meta: OCSMetaSchema, data: CollectionSchema }),
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Collection not found or resource inaccessible',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          collectionId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          resourceType: Type.String({ description: 'Name of the resource' }),
          resourceId: Type.String({ description: 'ID of the resource' }),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({ meta: OCSMetaSchema, data: CollectionSchema }),
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Collection or resource not found',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          collectionId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ resourceType: Type.String(), resourceId: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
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
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Array(CollectionSchema) }),
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Collection not found',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ filter: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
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
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Array(CollectionSchema) }),
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Resource not accessible',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ resourceType: Type.String(), resourceId: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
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
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({ meta: OCSMetaSchema, data: CollectionSchema }),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Creating collection is not possible',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Resource inaccessible',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({ baseResourceType: Type.String(), baseResourceId: Type.String() }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({ name: Type.String({ description: 'Name of the collection' }) }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Object({
                        userId: Type.String(),
                        displayName: Type.String(),
                        actions: Type.Array(ContactsActionSchema),
                      }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Account not found',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ userId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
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
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Array(NavigationEntrySchema),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '304': { description: 'No apps navigation changed' },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          absolute: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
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
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Array(NavigationSettingsEntrySchema),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '304': { description: 'No apps navigation changed' },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          absolute: Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'false',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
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
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Object({
                        version: Type.Object({
                          major: Type.Integer(),
                          minor: Type.Integer(),
                          micro: Type.Integer(),
                          string: Type.String(),
                          edition: Type.String(),
                          extendedSupport: Type.Boolean(),
                        }),
                        capabilities: Type.Record(Type.String(), Type.Object({})),
                      }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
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
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({ meta: OCSMetaSchema, data: ProfileDataSchema }),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Profile is disabled',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Union([Type.Any(), Type.Null()]),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Account not found or disabled',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Union([Type.Any(), Type.Null()]),
                    }),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ targetUserId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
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
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Updating visibility is not possible',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '403': {
          description: 'Not allowed to edit other users visibility',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Account not found',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ targetUserId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          paramId: Type.String({ description: 'ID of the parameter' }),
          visibility: Type.String({ description: 'New visibility' }),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Object({
                        references: Type.Record(
                          Type.String(),
                          Type.Union([ReferenceSchema, Type.Null()]),
                        ),
                      }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          text: Type.String({ description: 'Text to extract from' }),
          resolve: Type.Optional(
            Type.Boolean({ description: 'Resolve the references', default: false }),
          ),
          limit: Type.Optional(
            Type.Integer({ description: 'Maximum amount of references to extract', default: 1 }),
          ),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Object({
                        references: Type.Record(
                          Type.String(),
                          Type.Union([ReferenceSchema, Type.Null()]),
                        ),
                      }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          text: Type.String({ description: 'Text to extract from' }),
          sharingToken: Type.String({ description: 'Token of the public share' }),
          resolve: Type.Optional(
            Type.Boolean({ description: 'Resolve the references', default: false }),
          ),
          limit: Type.Optional(
            Type.Integer({
              description: 'Maximum amount of references to extract, limited to 15',
              default: 1,
            }),
          ),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Object({
                        references: Type.Record(
                          Type.String(),
                          Type.Union([ReferenceSchema, Type.Null()]),
                        ),
                      }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('query', toStandardSchemaV1(Type.Object({ reference: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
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
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Object({
                        references: Type.Record(
                          Type.String(),
                          Type.Union([ReferenceSchema, Type.Null()]),
                        ),
                      }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          references: Type.Array(Type.String(), { description: 'References to resolve' }),
          limit: Type.Optional(
            Type.Integer({ description: 'Maximum amount of references to resolve', default: 1 }),
          ),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Object({
                        references: Type.Record(
                          Type.String(),
                          Type.Union([ReferenceSchema, Type.Null()]),
                        ),
                      }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ reference: Type.String(), sharingToken: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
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
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Object({
                        references: Type.Record(
                          Type.String(),
                          Type.Union([ReferenceSchema, Type.Null()]),
                        ),
                      }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          references: Type.Array(Type.String(), { description: 'References to resolve' }),
          sharingToken: Type.String({ description: 'Token of the public share' }),
          limit: Type.Optional(
            Type.Integer({
              description: 'Maximum amount of references to resolve, limited to 15',
              default: 1,
            }),
          ),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Array(ReferenceProviderSchema),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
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
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Object({ success: Type.Boolean() }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ providerId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          timestamp: Type.Optional(
            Type.Union([
              Type.Integer({ description: 'Timestamp of the last usage', default: null }),
              Type.Null(),
            ]),
          ),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Object({
                        types: Type.Record(Type.String(), TaskProcessingTaskTypeSchema),
                      }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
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
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Object({ task: TaskProcessingTaskSchema }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Scheduling task is not possible',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Object({ message: Type.String() }),
                    }),
                  }),
                ),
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
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({
                      ocs: Type.Object({
                        meta: OCSMetaSchema,
                        data: Type.Object({ message: Type.String() }),
                      }),
                    }),
                    Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                  ]),
                ),
              ),
            },
          },
        },
        '412': {
          description: 'Scheduling task is not possible',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Object({ message: Type.String() }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Object({ message: Type.String() }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          input: Type.Record(Type.String(), Type.Object({}), {
            description: "Task's input parameters",
          }),
          type: Type.String({ description: 'Type of the task' }),
          appId: Type.String({ description: 'ID of the app that will execute the task' }),
          customId: Type.Optional(
            Type.String({ description: 'An arbitrary identifier for the task', default: '' }),
          ),
          webhookUri: Type.Optional(
            Type.Union([
              Type.String({
                description: 'URI to be requested when the task finishes',
                default: null,
              }),
              Type.Null(),
            ]),
          ),
          webhookMethod: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'Method used for the webhook request (HTTP:GET, HTTP:POST, HTTP:PUT, HTTP:DELETE or AppAPI:APP_ID:GET, AppAPI:APP_ID:POST...)',
                default: null,
              }),
              Type.Null(),
            ]),
          ),
          includeWatermark: Type.Optional(
            Type.Boolean({
              description: 'Whether to include a watermark in the output file or not',
              default: true,
            }),
          ),
          preferStreaming: Type.Optional(
            Type.Boolean({
              description:
                'Whether to prefer getting a progressive output from the provider or not',
              default: false,
            }),
          ),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Object({ task: TaskProcessingTaskSchema }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Task not found',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Object({ message: Type.String() }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Object({ message: Type.String() }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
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
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Union([Type.Any(), Type.Null()]),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Object({ message: Type.String() }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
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
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Object({ tasks: Type.Array(TaskProcessingTaskSchema) }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Object({ message: Type.String() }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ appId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          customId: Type.Optional(Type.Union([Type.String({ default: null }), Type.Null()])),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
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
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Object({ tasks: Type.Array(TaskProcessingTaskSchema) }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Object({ message: Type.String() }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          taskType: Type.Optional(Type.Union([Type.String(), Type.Null()])),
          customId: Type.Optional(Type.Union([Type.String({ default: null }), Type.Null()])),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Task or file not found',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Object({ message: Type.String() }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Object({ message: Type.String() }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          taskId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          fileId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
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
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Object({ task: TaskProcessingTaskSchema }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Task not found',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Object({ message: Type.String() }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Object({ message: Type.String() }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          taskId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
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
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Integer() }) }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Task not found',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Object({ message: Type.String() }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '412': {
          description: 'The task is not scheduled',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Object({ message: Type.String() }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Object({ message: Type.String() }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          taskId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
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
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Object({ resources: Type.Array(TeamResourceSchema) }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ teamId: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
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
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Object({ teams: Type.Array(TeamWithResourcesSchema) }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(Type.Object({ providerId: Type.String(), resourceId: Type.String() })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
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
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Object({
                        types: Type.Array(
                          Type.Object({
                            id: Type.String(),
                            name: Type.String(),
                            description: Type.String(),
                          }),
                        ),
                      }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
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
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Object({ task: TextProcessingTaskSchema }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Scheduling task is not possible',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Object({ message: Type.String() }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '412': {
          description: 'Scheduling task is not possible',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Object({ message: Type.String() }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Object({ message: Type.String() }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          input: Type.String({ description: 'Input text' }),
          type: Type.String({ description: 'Type of the task' }),
          appId: Type.String({ description: 'ID of the app that will execute the task' }),
          identifier: Type.Optional(
            Type.String({ description: 'An arbitrary identifier for the task', default: '' }),
          ),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Object({ task: TextProcessingTaskSchema }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Task not found',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Object({ message: Type.String() }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Object({ message: Type.String() }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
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
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Object({ task: TextProcessingTaskSchema }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Task not found',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Object({ message: Type.String() }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Object({ message: Type.String() }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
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
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Object({ tasks: Type.Array(TextProcessingTaskSchema) }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Object({ message: Type.String() }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ appId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          identifier: Type.Optional(Type.Union([Type.String({ default: null }), Type.Null()])),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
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
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Object({ isAvailable: Type.Boolean() }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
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
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Object({ task: TextToImageTaskSchema }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '412': {
          description: 'Scheduling task is not possible',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Object({ message: Type.String() }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Object({ message: Type.String() }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          input: Type.String({ description: 'Input text' }),
          appId: Type.String({ description: 'ID of the app that will execute the task' }),
          identifier: Type.Optional(
            Type.String({ description: 'An arbitrary identifier for the task', default: '' }),
          ),
          numberOfImages: Type.Optional(
            Type.Integer({ description: 'The number of images to generate', default: 8 }),
          ),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Object({ task: TextToImageTaskSchema }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Task not found',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Object({ message: Type.String() }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Object({ message: Type.String() }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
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
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Object({ task: TextToImageTaskSchema }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Task not found',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Object({ message: Type.String() }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Object({ message: Type.String() }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Task or image not found',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Object({ message: Type.String() }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Object({ message: Type.String() }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          index: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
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
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Object({ tasks: Type.Array(TextToImageTaskSchema) }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Object({ message: Type.String() }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ appId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          identifier: Type.Optional(Type.Union([Type.String({ default: null }), Type.Null()])),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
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
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Object({
                        languages: Type.Array(
                          Type.Object({
                            from: Type.String(),
                            fromLabel: Type.String(),
                            to: Type.String(),
                            toLabel: Type.String(),
                          }),
                        ),
                        languageDetection: Type.Boolean(),
                      }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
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
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Object({
                        text: Type.String(),
                        from: Type.Union([Type.String(), Type.Null()]),
                      }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Language not detected or unable to translate',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Object({
                        message: Type.String(),
                        from: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '412': {
          description: 'Translating is not possible',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Object({
                        message: Type.String(),
                        from: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Object({
                        message: Type.String(),
                        from: Type.Optional(Type.Union([Type.String(), Type.Null()])),
                      }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          text: Type.String({ description: 'Text to be translated' }),
          fromLanguage: Type.Optional(
            Type.Union([Type.String({ description: 'Language to translate from' }), Type.Null()]),
          ),
          toLanguage: Type.String({ description: 'Language to translate to' }),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Array(UnifiedSearchProviderSchema),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(Type.Object({ from: Type.Optional(Type.String({ default: '' })) })),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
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
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({ meta: OCSMetaSchema, data: UnifiedSearchResultSchema }),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Searching is not possible',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.String() }) }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('param', toStandardSchemaV1(Type.Object({ providerId: Type.String() }))),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          term: Type.Optional(Type.String({ default: '' })),
          sortOrder: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: 'null' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
          limit: Type.Optional(
            Type.Union([
              Codec(
                Type.Refine(
                  Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: 'null' }),
                  (value) => Number.isSafeInteger(Number(value)),
                  () => 'must be a safe integer',
                ),
              )
                .Decode((value) => Number(value))
                .Encode((value) => String(value)),
              Type.Null(),
            ]),
          ),
          cursor: Type.Optional(
            Type.Union([
              Type.Union(
                [
                  Codec(
                    Type.Refine(
                      Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
                      (value) => Number.isSafeInteger(Number(value)),
                      () => 'must be a safe integer',
                    ),
                  )
                    .Decode((value) => Number(value))
                    .Encode((value) => String(value)),
                  Type.String(),
                ],
                { default: null },
              ),
              Type.Null(),
            ]),
          ),
          from: Type.Optional(Type.String({ default: '' })),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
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
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Object({
                        types: Type.Record(Type.String(), TaskProcessingTaskTypeSchema),
                      }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '403': {
          description: 'Logged in account must be an admin',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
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
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Object({ task: TaskProcessingTaskSchema }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'Scheduling task is not possible',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Object({ message: Type.String() }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Cannot schedule task because it references files in its input',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Union([
                    Type.Object({
                      ocs: Type.Object({
                        meta: OCSMetaSchema,
                        data: Type.Object({ message: Type.String() }),
                      }),
                    }),
                    Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                  ]),
                ),
              ),
            },
          },
        },
        '403': {
          description: 'Logged in account must be an admin',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '412': {
          description: 'Scheduling task is not possible',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Object({ message: Type.String() }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Object({ message: Type.String() }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          input: Type.Record(Type.String(), Type.Object({}), {
            description: "Task's input parameters",
          }),
          type: Type.String({ description: 'Type of the task' }),
          appId: Type.String({ description: 'ID of the app that will execute the task' }),
          customId: Type.Optional(
            Type.String({ description: 'An arbitrary identifier for the task', default: '' }),
          ),
          webhookUri: Type.Optional(
            Type.Union([
              Type.String({
                description: 'URI to be requested when the task finishes',
                default: null,
              }),
              Type.Null(),
            ]),
          ),
          webhookMethod: Type.Optional(
            Type.Union([
              Type.String({
                description:
                  'Method used for the webhook request (HTTP:GET, HTTP:POST, HTTP:PUT, HTTP:DELETE or AppAPI:APP_ID:GET, AppAPI:APP_ID:POST...)',
                default: null,
              }),
              Type.Null(),
            ]),
          ),
          includeWatermark: Type.Optional(
            Type.Boolean({
              description: 'Whether to include a watermark in the output file or not',
              default: true,
            }),
          ),
          preferStreaming: Type.Optional(
            Type.Boolean({
              description:
                'Whether to prefer getting a progressive output from the provider or not',
              default: false,
            }),
          ),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Object({ task: TaskProcessingTaskSchema }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '403': {
          description: 'Logged in account must be an admin',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Task not found',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Object({ message: Type.String() }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Object({ message: Type.String() }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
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
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Union([Type.Any(), Type.Null()]),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '403': {
          description: 'Logged in account must be an admin',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Object({ message: Type.String() }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          id: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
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
          content: { '*/*': { schema: resolver(toStandardSchemaV1(Type.String())) } },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '403': {
          description: 'Logged in account must be an admin',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Task or file not found',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Object({ message: Type.String() }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Object({ message: Type.String() }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          taskId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
          fileId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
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
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Object({ fileId: Type.Integer() }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '400': {
          description: 'File upload failed or no file was uploaded',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Object({ message: Type.String() }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '403': {
          description: 'Logged in account must be an admin',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Task not found',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Object({ message: Type.String() }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Object({ message: Type.String() }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          taskId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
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
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Object({ task: TaskProcessingTaskSchema }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '403': {
          description: 'Logged in account must be an admin',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Task not found',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Object({ message: Type.String() }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Object({ message: Type.String() }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          taskId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(Type.Object({ progress: Type.Number({ description: 'The progress' }) })),
    ),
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
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Object({ task: TaskProcessingTaskSchema }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '403': {
          description: 'Logged in account must be an admin',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Task not found',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Object({ message: Type.String() }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Object({ message: Type.String() }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          taskId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          output: Type.Optional(
            Type.Union([
              Type.Record(Type.String(), Type.Object({}), {
                description: 'The resulting task output, files are represented by their IDs',
                default: null,
              }),
              Type.Null(),
            ]),
          ),
          errorMessage: Type.Optional(
            Type.Union([
              Type.String({ description: 'An error message if the task failed', default: null }),
              Type.Null(),
            ]),
          ),
          userFacingErrorMessage: Type.Optional(
            Type.Union([
              Type.String({
                description: 'An error message that will be shown to the user',
                default: null,
              }),
              Type.Null(),
            ]),
          ),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Object({ task: TaskProcessingTaskSchema }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '403': {
          description: 'Logged in account must be an admin',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Task not found',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Object({ message: Type.String() }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Object({ message: Type.String() }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          taskId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          output: Type.Record(Type.String(), Type.Object({}), {
            description: 'The intermediate task output, files are represented by their IDs',
          }),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Object({ task: TaskProcessingTaskSchema }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '403': {
          description: 'Logged in account must be an admin',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'Task not found',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Object({ message: Type.String() }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Object({ message: Type.String() }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'param',
      toStandardSchemaV1(
        Type.Object({
          taskId: Codec(
            Type.Refine(
              Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$' }),
              (value) => Number.isSafeInteger(Number(value)),
              () => 'must be a safe integer',
            ),
          )
            .Decode((value) => Number(value))
            .Encode((value) => String(value)),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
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
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Object({
                        task: TaskProcessingTaskSchema,
                        provider: Type.Object({ name: Type.String() }),
                      }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '204': { description: 'No task found' },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '403': {
          description: 'Logged in account must be an admin',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Object({ message: Type.String() }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'providerIds[]': Type.Array(Type.String()),
          'taskTypeIds[]': Type.Array(Type.String()),
        }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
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
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Object({
                        tasks: Type.Array(
                          Type.Object({ task: TaskProcessingTaskSchema, provider: Type.String() }),
                        ),
                        has_more: Type.Boolean(),
                      }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '403': {
          description: 'Logged in account must be an admin',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Object({ message: Type.String() }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          'providerIds[]': Type.Array(Type.String()),
          'taskTypeIds[]': Type.Array(Type.String()),
          numberOfTasks: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)$', default: '1' }),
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
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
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
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Object({
                        scheduled_count: Type.Integer(),
                        running_count: Type.Integer(),
                      }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '403': {
          description: 'Logged in account must be an admin',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '500': {
          description: '',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Object({ message: Type.String() }),
                    }),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({ 'taskTypeIds[]': Type.Optional(Type.Array(Type.String(), { default: [] })) }),
      ),
    ),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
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
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Record(Type.String(), Type.Boolean()),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '403': {
          description: 'Logged in account must be an admin',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'user not found',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Union([Type.Any(), Type.Null()]),
                    }),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator('query', toStandardSchemaV1(Type.Object({ user: Type.String() }))),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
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
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Record(Type.String(), Type.Boolean()),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '403': {
          description: 'Logged in account must be an admin',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'user not found',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Union([Type.Any(), Type.Null()]),
                    }),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          user: Type.String({ description: 'system user identifier' }),
          providers: Type.Optional(
            Type.Array(Type.String(), {
              description: 'collection of TFA provider ids',
              default: [],
            }),
          ),
        }),
      ),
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
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Record(Type.String(), Type.Boolean()),
                    }),
                  }),
                ),
              ),
            },
          },
        },
        '401': {
          description: 'Current user is not logged in',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '403': {
          description: 'Logged in account must be an admin',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({ ocs: Type.Object({ meta: OCSMetaSchema, data: Type.Any() }) }),
                ),
              ),
            },
          },
        },
        '404': {
          description: 'user not found',
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    ocs: Type.Object({
                      meta: OCSMetaSchema,
                      data: Type.Union([Type.Any(), Type.Null()]),
                    }),
                  }),
                ),
              ),
            },
          },
        },
      },
    }),
    validator(
      'header',
      toStandardSchemaV1(
        Type.Object({
          'ocs-apirequest': Type.Optional(
            Codec(
              Type.String({
                pattern:
                  '^(?:[Tt][Rr][Uu][Ee]|1|[Yy][Ee][Ss]|[Oo][Nn]|[Yy]|[Ee][Nn][Aa][Bb][Ll][Ee][Dd]|[Ff][Aa][Ll][Ss][Ee]|0|[Nn][Oo]|[Oo][Ff][Ff]|[Nn]|[Dd][Ii][Ss][Aa][Bb][Ll][Ee][Dd])$',
                default: 'true',
              }),
            )
              .Decode((value) => /^(?:true|1|yes|on|y|enabled)$/i.test(value))
              .Encode((value) => (value ? 'true' : 'false')),
          ),
        }),
      ),
    ),
    validator(
      'json',
      toStandardSchemaV1(
        Type.Object({
          user: Type.String({ description: 'system user identifier' }),
          providers: Type.Optional(
            Type.Array(Type.String(), {
              description: 'collection of TFA provider ids',
              default: [],
            }),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
