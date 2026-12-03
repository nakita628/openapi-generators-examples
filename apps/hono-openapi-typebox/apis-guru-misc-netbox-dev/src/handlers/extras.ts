import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { Type, Codec, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'
import {
  ConfigContextSchema,
  ContentTypeSchema,
  CustomFieldSchema,
  CustomLinkSchema,
  ExportTemplateSchema,
  ImageAttachmentSchema,
  JobResultSchema,
  JournalEntrySchema,
  ObjectChangeSchema,
  SavedFilterSchema,
  TagSchema,
  WebhookSchema,
  WritableConfigContextSchema,
  WritableCustomFieldSchema,
  WritableJournalEntrySchema,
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

export const extrasHandler = new Hono()
  .get(
    '/extras/config-contexts/',
    describeRoute({
      description: '',
      operationId: 'extras_config-contexts_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    count: Type.Integer(),
                    next: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
                    previous: Type.Optional(
                      Type.Union([Type.String({ format: 'uri' }), Type.Null()]),
                    ),
                    results: Type.Array(ConfigContextSchema),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['extras'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          is_active: Type.Optional(Type.String()),
          created: Type.Optional(Type.String()),
          last_updated: Type.Optional(Type.String()),
          q: Type.Optional(Type.String()),
          region_id: Type.Optional(Type.String()),
          region: Type.Optional(Type.String()),
          site_group: Type.Optional(Type.String()),
          site_group_id: Type.Optional(Type.String()),
          site_id: Type.Optional(Type.String()),
          site: Type.Optional(Type.String()),
          location_id: Type.Optional(Type.String()),
          location: Type.Optional(Type.String()),
          device_type_id: Type.Optional(Type.String()),
          role_id: Type.Optional(Type.String()),
          role: Type.Optional(Type.String()),
          platform_id: Type.Optional(Type.String()),
          platform: Type.Optional(Type.String()),
          cluster_type_id: Type.Optional(Type.String()),
          cluster_type: Type.Optional(Type.String()),
          cluster_group_id: Type.Optional(Type.String()),
          cluster_group: Type.Optional(Type.String()),
          cluster_id: Type.Optional(Type.String()),
          tenant_group_id: Type.Optional(Type.String()),
          tenant_group: Type.Optional(Type.String()),
          tenant_id: Type.Optional(Type.String()),
          tenant: Type.Optional(Type.String()),
          tag_id: Type.Optional(Type.String()),
          tag: Type.Optional(Type.String()),
          id__n: Type.Optional(Type.String()),
          id__lte: Type.Optional(Type.String()),
          id__lt: Type.Optional(Type.String()),
          id__gte: Type.Optional(Type.String()),
          id__gt: Type.Optional(Type.String()),
          name__n: Type.Optional(Type.String()),
          name__ic: Type.Optional(Type.String()),
          name__nic: Type.Optional(Type.String()),
          name__iew: Type.Optional(Type.String()),
          name__niew: Type.Optional(Type.String()),
          name__isw: Type.Optional(Type.String()),
          name__nisw: Type.Optional(Type.String()),
          name__ie: Type.Optional(Type.String()),
          name__nie: Type.Optional(Type.String()),
          name__empty: Type.Optional(Type.String()),
          created__n: Type.Optional(Type.String()),
          created__lte: Type.Optional(Type.String()),
          created__lt: Type.Optional(Type.String()),
          created__gte: Type.Optional(Type.String()),
          created__gt: Type.Optional(Type.String()),
          last_updated__n: Type.Optional(Type.String()),
          last_updated__lte: Type.Optional(Type.String()),
          last_updated__lt: Type.Optional(Type.String()),
          last_updated__gte: Type.Optional(Type.String()),
          last_updated__gt: Type.Optional(Type.String()),
          region_id__n: Type.Optional(Type.String()),
          region__n: Type.Optional(Type.String()),
          site_group__n: Type.Optional(Type.String()),
          site_group_id__n: Type.Optional(Type.String()),
          site_id__n: Type.Optional(Type.String()),
          site__n: Type.Optional(Type.String()),
          location_id__n: Type.Optional(Type.String()),
          location__n: Type.Optional(Type.String()),
          device_type_id__n: Type.Optional(Type.String()),
          role_id__n: Type.Optional(Type.String()),
          role__n: Type.Optional(Type.String()),
          platform_id__n: Type.Optional(Type.String()),
          platform__n: Type.Optional(Type.String()),
          cluster_type_id__n: Type.Optional(Type.String()),
          cluster_type__n: Type.Optional(Type.String()),
          cluster_group_id__n: Type.Optional(Type.String()),
          cluster_group__n: Type.Optional(Type.String()),
          cluster_id__n: Type.Optional(Type.String()),
          tenant_group_id__n: Type.Optional(Type.String()),
          tenant_group__n: Type.Optional(Type.String()),
          tenant_id__n: Type.Optional(Type.String()),
          tenant__n: Type.Optional(Type.String()),
          tag_id__n: Type.Optional(Type.String()),
          tag__n: Type.Optional(Type.String()),
          ordering: Type.Optional(Type.String()),
          limit: Type.Optional(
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
          offset: Type.Optional(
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
  .put(
    '/extras/config-contexts/',
    describeRoute({
      description: '',
      operationId: 'extras_config-contexts_bulk_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConfigContextSchema)) },
          },
          description: '',
        },
      },
      tags: ['extras'],
    }),
    validator('json', toStandardSchemaV1(WritableConfigContextSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/extras/config-contexts/',
    describeRoute({
      description: '',
      operationId: 'extras_config-contexts_create',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConfigContextSchema)) },
          },
          description: '',
        },
      },
      tags: ['extras'],
    }),
    validator('json', toStandardSchemaV1(WritableConfigContextSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/extras/config-contexts/',
    describeRoute({
      description: '',
      operationId: 'extras_config-contexts_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['extras'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/extras/config-contexts/',
    describeRoute({
      description: '',
      operationId: 'extras_config-contexts_bulk_partial_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConfigContextSchema)) },
          },
          description: '',
        },
      },
      tags: ['extras'],
    }),
    validator('json', toStandardSchemaV1(WritableConfigContextSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/extras/config-contexts/:id/',
    describeRoute({
      description: '',
      operationId: 'extras_config-contexts_read',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConfigContextSchema)) },
          },
          description: '',
        },
      },
      tags: ['extras'],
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/extras/config-contexts/:id/',
    describeRoute({
      description: '',
      operationId: 'extras_config-contexts_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConfigContextSchema)) },
          },
          description: '',
        },
      },
      tags: ['extras'],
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
    validator('json', toStandardSchemaV1(WritableConfigContextSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/extras/config-contexts/:id/',
    describeRoute({
      description: '',
      operationId: 'extras_config-contexts_delete',
      responses: { '204': { description: '' } },
      tags: ['extras'],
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
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/extras/config-contexts/:id/',
    describeRoute({
      description: '',
      operationId: 'extras_config-contexts_partial_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ConfigContextSchema)) },
          },
          description: '',
        },
      },
      tags: ['extras'],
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
    validator('json', toStandardSchemaV1(WritableConfigContextSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/extras/content-types/',
    describeRoute({
      description:
        'Read-only list of ContentTypes. Limit results to ContentTypes pertinent to NetBox objects.',
      operationId: 'extras_content-types_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    count: Type.Integer(),
                    next: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
                    previous: Type.Optional(
                      Type.Union([Type.String({ format: 'uri' }), Type.Null()]),
                    ),
                    results: Type.Array(ContentTypeSchema),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['extras'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Optional(
            Codec(
              Type.Refine(
                Type.String({ pattern: '^-?(?:0|[1-9]\\d*)(?:\\.\\d+)?(?:[eE][+-]?\\d+)?$' }),
                (value) => Number.isFinite(Number(value)),
                () => 'must be a finite number',
              ),
            )
              .Decode((value) => Number(value))
              .Encode((value) => String(value)),
          ),
          app_label: Type.Optional(Type.String()),
          model: Type.Optional(Type.String()),
          q: Type.Optional(Type.String()),
          ordering: Type.Optional(Type.String()),
          limit: Type.Optional(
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
          offset: Type.Optional(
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
    '/extras/content-types/:id/',
    describeRoute({
      description:
        'Read-only list of ContentTypes. Limit results to ContentTypes pertinent to NetBox objects.',
      operationId: 'extras_content-types_read',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ContentTypeSchema)) },
          },
          description: '',
        },
      },
      tags: ['extras'],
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/extras/custom-fields/',
    describeRoute({
      description: '',
      operationId: 'extras_custom-fields_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    count: Type.Integer(),
                    next: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
                    previous: Type.Optional(
                      Type.Union([Type.String({ format: 'uri' }), Type.Null()]),
                    ),
                    results: Type.Array(CustomFieldSchema),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['extras'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Optional(Type.String()),
          content_types: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          group_name: Type.Optional(Type.String()),
          required: Type.Optional(Type.String()),
          search_weight: Type.Optional(Type.String()),
          filter_logic: Type.Optional(Type.String()),
          ui_visibility: Type.Optional(Type.String()),
          weight: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          q: Type.Optional(Type.String()),
          type: Type.Optional(Type.String()),
          content_type_id: Type.Optional(Type.String()),
          id__n: Type.Optional(Type.String()),
          id__lte: Type.Optional(Type.String()),
          id__lt: Type.Optional(Type.String()),
          id__gte: Type.Optional(Type.String()),
          id__gt: Type.Optional(Type.String()),
          content_types__n: Type.Optional(Type.String()),
          content_types__ic: Type.Optional(Type.String()),
          content_types__nic: Type.Optional(Type.String()),
          content_types__iew: Type.Optional(Type.String()),
          content_types__niew: Type.Optional(Type.String()),
          content_types__isw: Type.Optional(Type.String()),
          content_types__nisw: Type.Optional(Type.String()),
          content_types__ie: Type.Optional(Type.String()),
          content_types__nie: Type.Optional(Type.String()),
          name__n: Type.Optional(Type.String()),
          name__ic: Type.Optional(Type.String()),
          name__nic: Type.Optional(Type.String()),
          name__iew: Type.Optional(Type.String()),
          name__niew: Type.Optional(Type.String()),
          name__isw: Type.Optional(Type.String()),
          name__nisw: Type.Optional(Type.String()),
          name__ie: Type.Optional(Type.String()),
          name__nie: Type.Optional(Type.String()),
          name__empty: Type.Optional(Type.String()),
          group_name__n: Type.Optional(Type.String()),
          group_name__ic: Type.Optional(Type.String()),
          group_name__nic: Type.Optional(Type.String()),
          group_name__iew: Type.Optional(Type.String()),
          group_name__niew: Type.Optional(Type.String()),
          group_name__isw: Type.Optional(Type.String()),
          group_name__nisw: Type.Optional(Type.String()),
          group_name__ie: Type.Optional(Type.String()),
          group_name__nie: Type.Optional(Type.String()),
          group_name__empty: Type.Optional(Type.String()),
          search_weight__n: Type.Optional(Type.String()),
          search_weight__lte: Type.Optional(Type.String()),
          search_weight__lt: Type.Optional(Type.String()),
          search_weight__gte: Type.Optional(Type.String()),
          search_weight__gt: Type.Optional(Type.String()),
          filter_logic__n: Type.Optional(Type.String()),
          ui_visibility__n: Type.Optional(Type.String()),
          weight__n: Type.Optional(Type.String()),
          weight__lte: Type.Optional(Type.String()),
          weight__lt: Type.Optional(Type.String()),
          weight__gte: Type.Optional(Type.String()),
          weight__gt: Type.Optional(Type.String()),
          description__n: Type.Optional(Type.String()),
          description__ic: Type.Optional(Type.String()),
          description__nic: Type.Optional(Type.String()),
          description__iew: Type.Optional(Type.String()),
          description__niew: Type.Optional(Type.String()),
          description__isw: Type.Optional(Type.String()),
          description__nisw: Type.Optional(Type.String()),
          description__ie: Type.Optional(Type.String()),
          description__nie: Type.Optional(Type.String()),
          description__empty: Type.Optional(Type.String()),
          type__n: Type.Optional(Type.String()),
          content_type_id__n: Type.Optional(Type.String()),
          content_type_id__lte: Type.Optional(Type.String()),
          content_type_id__lt: Type.Optional(Type.String()),
          content_type_id__gte: Type.Optional(Type.String()),
          content_type_id__gt: Type.Optional(Type.String()),
          ordering: Type.Optional(Type.String()),
          limit: Type.Optional(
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
          offset: Type.Optional(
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
  .put(
    '/extras/custom-fields/',
    describeRoute({
      description: '',
      operationId: 'extras_custom-fields_bulk_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CustomFieldSchema)) },
          },
          description: '',
        },
      },
      tags: ['extras'],
    }),
    validator('json', toStandardSchemaV1(WritableCustomFieldSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/extras/custom-fields/',
    describeRoute({
      description: '',
      operationId: 'extras_custom-fields_create',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CustomFieldSchema)) },
          },
          description: '',
        },
      },
      tags: ['extras'],
    }),
    validator('json', toStandardSchemaV1(WritableCustomFieldSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/extras/custom-fields/',
    describeRoute({
      description: '',
      operationId: 'extras_custom-fields_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['extras'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/extras/custom-fields/',
    describeRoute({
      description: '',
      operationId: 'extras_custom-fields_bulk_partial_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CustomFieldSchema)) },
          },
          description: '',
        },
      },
      tags: ['extras'],
    }),
    validator('json', toStandardSchemaV1(WritableCustomFieldSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/extras/custom-fields/:id/',
    describeRoute({
      description: '',
      operationId: 'extras_custom-fields_read',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CustomFieldSchema)) },
          },
          description: '',
        },
      },
      tags: ['extras'],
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/extras/custom-fields/:id/',
    describeRoute({
      description: '',
      operationId: 'extras_custom-fields_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CustomFieldSchema)) },
          },
          description: '',
        },
      },
      tags: ['extras'],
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
    validator('json', toStandardSchemaV1(WritableCustomFieldSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/extras/custom-fields/:id/',
    describeRoute({
      description: '',
      operationId: 'extras_custom-fields_delete',
      responses: { '204': { description: '' } },
      tags: ['extras'],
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
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/extras/custom-fields/:id/',
    describeRoute({
      description: '',
      operationId: 'extras_custom-fields_partial_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CustomFieldSchema)) },
          },
          description: '',
        },
      },
      tags: ['extras'],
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
    validator('json', toStandardSchemaV1(WritableCustomFieldSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/extras/custom-links/',
    describeRoute({
      description: '',
      operationId: 'extras_custom-links_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    count: Type.Integer(),
                    next: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
                    previous: Type.Optional(
                      Type.Union([Type.String({ format: 'uri' }), Type.Null()]),
                    ),
                    results: Type.Array(CustomLinkSchema),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['extras'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Optional(Type.String()),
          content_types: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          enabled: Type.Optional(Type.String()),
          link_text: Type.Optional(Type.String()),
          link_url: Type.Optional(Type.String()),
          weight: Type.Optional(Type.String()),
          group_name: Type.Optional(Type.String()),
          new_window: Type.Optional(Type.String()),
          q: Type.Optional(Type.String()),
          content_type_id: Type.Optional(Type.String()),
          id__n: Type.Optional(Type.String()),
          id__lte: Type.Optional(Type.String()),
          id__lt: Type.Optional(Type.String()),
          id__gte: Type.Optional(Type.String()),
          id__gt: Type.Optional(Type.String()),
          content_types__n: Type.Optional(Type.String()),
          content_types__ic: Type.Optional(Type.String()),
          content_types__nic: Type.Optional(Type.String()),
          content_types__iew: Type.Optional(Type.String()),
          content_types__niew: Type.Optional(Type.String()),
          content_types__isw: Type.Optional(Type.String()),
          content_types__nisw: Type.Optional(Type.String()),
          content_types__ie: Type.Optional(Type.String()),
          content_types__nie: Type.Optional(Type.String()),
          name__n: Type.Optional(Type.String()),
          name__ic: Type.Optional(Type.String()),
          name__nic: Type.Optional(Type.String()),
          name__iew: Type.Optional(Type.String()),
          name__niew: Type.Optional(Type.String()),
          name__isw: Type.Optional(Type.String()),
          name__nisw: Type.Optional(Type.String()),
          name__ie: Type.Optional(Type.String()),
          name__nie: Type.Optional(Type.String()),
          name__empty: Type.Optional(Type.String()),
          link_text__n: Type.Optional(Type.String()),
          link_text__ic: Type.Optional(Type.String()),
          link_text__nic: Type.Optional(Type.String()),
          link_text__iew: Type.Optional(Type.String()),
          link_text__niew: Type.Optional(Type.String()),
          link_text__isw: Type.Optional(Type.String()),
          link_text__nisw: Type.Optional(Type.String()),
          link_text__ie: Type.Optional(Type.String()),
          link_text__nie: Type.Optional(Type.String()),
          link_url__n: Type.Optional(Type.String()),
          link_url__ic: Type.Optional(Type.String()),
          link_url__nic: Type.Optional(Type.String()),
          link_url__iew: Type.Optional(Type.String()),
          link_url__niew: Type.Optional(Type.String()),
          link_url__isw: Type.Optional(Type.String()),
          link_url__nisw: Type.Optional(Type.String()),
          link_url__ie: Type.Optional(Type.String()),
          link_url__nie: Type.Optional(Type.String()),
          weight__n: Type.Optional(Type.String()),
          weight__lte: Type.Optional(Type.String()),
          weight__lt: Type.Optional(Type.String()),
          weight__gte: Type.Optional(Type.String()),
          weight__gt: Type.Optional(Type.String()),
          group_name__n: Type.Optional(Type.String()),
          group_name__ic: Type.Optional(Type.String()),
          group_name__nic: Type.Optional(Type.String()),
          group_name__iew: Type.Optional(Type.String()),
          group_name__niew: Type.Optional(Type.String()),
          group_name__isw: Type.Optional(Type.String()),
          group_name__nisw: Type.Optional(Type.String()),
          group_name__ie: Type.Optional(Type.String()),
          group_name__nie: Type.Optional(Type.String()),
          group_name__empty: Type.Optional(Type.String()),
          content_type_id__n: Type.Optional(Type.String()),
          content_type_id__lte: Type.Optional(Type.String()),
          content_type_id__lt: Type.Optional(Type.String()),
          content_type_id__gte: Type.Optional(Type.String()),
          content_type_id__gt: Type.Optional(Type.String()),
          ordering: Type.Optional(Type.String()),
          limit: Type.Optional(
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
          offset: Type.Optional(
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
  .put(
    '/extras/custom-links/',
    describeRoute({
      description: '',
      operationId: 'extras_custom-links_bulk_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CustomLinkSchema)) },
          },
          description: '',
        },
      },
      tags: ['extras'],
    }),
    validator('json', toStandardSchemaV1(CustomLinkSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/extras/custom-links/',
    describeRoute({
      description: '',
      operationId: 'extras_custom-links_create',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CustomLinkSchema)) },
          },
          description: '',
        },
      },
      tags: ['extras'],
    }),
    validator('json', toStandardSchemaV1(CustomLinkSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/extras/custom-links/',
    describeRoute({
      description: '',
      operationId: 'extras_custom-links_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['extras'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/extras/custom-links/',
    describeRoute({
      description: '',
      operationId: 'extras_custom-links_bulk_partial_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CustomLinkSchema)) },
          },
          description: '',
        },
      },
      tags: ['extras'],
    }),
    validator('json', toStandardSchemaV1(CustomLinkSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/extras/custom-links/:id/',
    describeRoute({
      description: '',
      operationId: 'extras_custom-links_read',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CustomLinkSchema)) },
          },
          description: '',
        },
      },
      tags: ['extras'],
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/extras/custom-links/:id/',
    describeRoute({
      description: '',
      operationId: 'extras_custom-links_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CustomLinkSchema)) },
          },
          description: '',
        },
      },
      tags: ['extras'],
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
    validator('json', toStandardSchemaV1(CustomLinkSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/extras/custom-links/:id/',
    describeRoute({
      description: '',
      operationId: 'extras_custom-links_delete',
      responses: { '204': { description: '' } },
      tags: ['extras'],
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
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/extras/custom-links/:id/',
    describeRoute({
      description: '',
      operationId: 'extras_custom-links_partial_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(CustomLinkSchema)) },
          },
          description: '',
        },
      },
      tags: ['extras'],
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
    validator('json', toStandardSchemaV1(CustomLinkSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/extras/export-templates/',
    describeRoute({
      description: '',
      operationId: 'extras_export-templates_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    count: Type.Integer(),
                    next: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
                    previous: Type.Optional(
                      Type.Union([Type.String({ format: 'uri' }), Type.Null()]),
                    ),
                    results: Type.Array(ExportTemplateSchema),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['extras'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Optional(Type.String()),
          content_types: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          q: Type.Optional(Type.String()),
          content_type_id: Type.Optional(Type.String()),
          id__n: Type.Optional(Type.String()),
          id__lte: Type.Optional(Type.String()),
          id__lt: Type.Optional(Type.String()),
          id__gte: Type.Optional(Type.String()),
          id__gt: Type.Optional(Type.String()),
          content_types__n: Type.Optional(Type.String()),
          content_types__ic: Type.Optional(Type.String()),
          content_types__nic: Type.Optional(Type.String()),
          content_types__iew: Type.Optional(Type.String()),
          content_types__niew: Type.Optional(Type.String()),
          content_types__isw: Type.Optional(Type.String()),
          content_types__nisw: Type.Optional(Type.String()),
          content_types__ie: Type.Optional(Type.String()),
          content_types__nie: Type.Optional(Type.String()),
          name__n: Type.Optional(Type.String()),
          name__ic: Type.Optional(Type.String()),
          name__nic: Type.Optional(Type.String()),
          name__iew: Type.Optional(Type.String()),
          name__niew: Type.Optional(Type.String()),
          name__isw: Type.Optional(Type.String()),
          name__nisw: Type.Optional(Type.String()),
          name__ie: Type.Optional(Type.String()),
          name__nie: Type.Optional(Type.String()),
          name__empty: Type.Optional(Type.String()),
          description__n: Type.Optional(Type.String()),
          description__ic: Type.Optional(Type.String()),
          description__nic: Type.Optional(Type.String()),
          description__iew: Type.Optional(Type.String()),
          description__niew: Type.Optional(Type.String()),
          description__isw: Type.Optional(Type.String()),
          description__nisw: Type.Optional(Type.String()),
          description__ie: Type.Optional(Type.String()),
          description__nie: Type.Optional(Type.String()),
          description__empty: Type.Optional(Type.String()),
          content_type_id__n: Type.Optional(Type.String()),
          content_type_id__lte: Type.Optional(Type.String()),
          content_type_id__lt: Type.Optional(Type.String()),
          content_type_id__gte: Type.Optional(Type.String()),
          content_type_id__gt: Type.Optional(Type.String()),
          ordering: Type.Optional(Type.String()),
          limit: Type.Optional(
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
          offset: Type.Optional(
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
  .put(
    '/extras/export-templates/',
    describeRoute({
      description: '',
      operationId: 'extras_export-templates_bulk_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ExportTemplateSchema)) },
          },
          description: '',
        },
      },
      tags: ['extras'],
    }),
    validator('json', toStandardSchemaV1(ExportTemplateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/extras/export-templates/',
    describeRoute({
      description: '',
      operationId: 'extras_export-templates_create',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ExportTemplateSchema)) },
          },
          description: '',
        },
      },
      tags: ['extras'],
    }),
    validator('json', toStandardSchemaV1(ExportTemplateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/extras/export-templates/',
    describeRoute({
      description: '',
      operationId: 'extras_export-templates_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['extras'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/extras/export-templates/',
    describeRoute({
      description: '',
      operationId: 'extras_export-templates_bulk_partial_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ExportTemplateSchema)) },
          },
          description: '',
        },
      },
      tags: ['extras'],
    }),
    validator('json', toStandardSchemaV1(ExportTemplateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/extras/export-templates/:id/',
    describeRoute({
      description: '',
      operationId: 'extras_export-templates_read',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ExportTemplateSchema)) },
          },
          description: '',
        },
      },
      tags: ['extras'],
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/extras/export-templates/:id/',
    describeRoute({
      description: '',
      operationId: 'extras_export-templates_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ExportTemplateSchema)) },
          },
          description: '',
        },
      },
      tags: ['extras'],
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
    validator('json', toStandardSchemaV1(ExportTemplateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/extras/export-templates/:id/',
    describeRoute({
      description: '',
      operationId: 'extras_export-templates_delete',
      responses: { '204': { description: '' } },
      tags: ['extras'],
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
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/extras/export-templates/:id/',
    describeRoute({
      description: '',
      operationId: 'extras_export-templates_partial_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ExportTemplateSchema)) },
          },
          description: '',
        },
      },
      tags: ['extras'],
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
    validator('json', toStandardSchemaV1(ExportTemplateSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/extras/image-attachments/',
    describeRoute({
      description: '',
      operationId: 'extras_image-attachments_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    count: Type.Integer(),
                    next: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
                    previous: Type.Optional(
                      Type.Union([Type.String({ format: 'uri' }), Type.Null()]),
                    ),
                    results: Type.Array(ImageAttachmentSchema),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['extras'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Optional(Type.String()),
          content_type_id: Type.Optional(Type.String()),
          object_id: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          q: Type.Optional(Type.String()),
          created: Type.Optional(Type.String()),
          content_type: Type.Optional(Type.String()),
          id__n: Type.Optional(Type.String()),
          id__lte: Type.Optional(Type.String()),
          id__lt: Type.Optional(Type.String()),
          id__gte: Type.Optional(Type.String()),
          id__gt: Type.Optional(Type.String()),
          content_type_id__n: Type.Optional(Type.String()),
          object_id__n: Type.Optional(Type.String()),
          object_id__lte: Type.Optional(Type.String()),
          object_id__lt: Type.Optional(Type.String()),
          object_id__gte: Type.Optional(Type.String()),
          object_id__gt: Type.Optional(Type.String()),
          name__n: Type.Optional(Type.String()),
          name__ic: Type.Optional(Type.String()),
          name__nic: Type.Optional(Type.String()),
          name__iew: Type.Optional(Type.String()),
          name__niew: Type.Optional(Type.String()),
          name__isw: Type.Optional(Type.String()),
          name__nisw: Type.Optional(Type.String()),
          name__ie: Type.Optional(Type.String()),
          name__nie: Type.Optional(Type.String()),
          name__empty: Type.Optional(Type.String()),
          content_type__n: Type.Optional(Type.String()),
          ordering: Type.Optional(Type.String()),
          limit: Type.Optional(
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
          offset: Type.Optional(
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
  .put(
    '/extras/image-attachments/',
    describeRoute({
      description: '',
      operationId: 'extras_image-attachments_bulk_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ImageAttachmentSchema)) },
          },
          description: '',
        },
      },
      tags: ['extras'],
    }),
    validator('json', toStandardSchemaV1(ImageAttachmentSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/extras/image-attachments/',
    describeRoute({
      description: '',
      operationId: 'extras_image-attachments_create',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ImageAttachmentSchema)) },
          },
          description: '',
        },
      },
      tags: ['extras'],
    }),
    validator('json', toStandardSchemaV1(ImageAttachmentSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/extras/image-attachments/',
    describeRoute({
      description: '',
      operationId: 'extras_image-attachments_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['extras'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/extras/image-attachments/',
    describeRoute({
      description: '',
      operationId: 'extras_image-attachments_bulk_partial_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ImageAttachmentSchema)) },
          },
          description: '',
        },
      },
      tags: ['extras'],
    }),
    validator('json', toStandardSchemaV1(ImageAttachmentSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/extras/image-attachments/:id/',
    describeRoute({
      description: '',
      operationId: 'extras_image-attachments_read',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ImageAttachmentSchema)) },
          },
          description: '',
        },
      },
      tags: ['extras'],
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/extras/image-attachments/:id/',
    describeRoute({
      description: '',
      operationId: 'extras_image-attachments_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ImageAttachmentSchema)) },
          },
          description: '',
        },
      },
      tags: ['extras'],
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
    validator('json', toStandardSchemaV1(ImageAttachmentSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/extras/image-attachments/:id/',
    describeRoute({
      description: '',
      operationId: 'extras_image-attachments_delete',
      responses: { '204': { description: '' } },
      tags: ['extras'],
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
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/extras/image-attachments/:id/',
    describeRoute({
      description: '',
      operationId: 'extras_image-attachments_partial_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ImageAttachmentSchema)) },
          },
          description: '',
        },
      },
      tags: ['extras'],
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
    validator('json', toStandardSchemaV1(ImageAttachmentSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/extras/job-results/',
    describeRoute({
      description: 'Retrieve a list of job results',
      operationId: 'extras_job-results_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    count: Type.Integer(),
                    next: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
                    previous: Type.Optional(
                      Type.Union([Type.String({ format: 'uri' }), Type.Null()]),
                    ),
                    results: Type.Array(JobResultSchema),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['extras'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Optional(Type.String()),
          interval: Type.Optional(Type.String()),
          status: Type.Optional(Type.String()),
          user: Type.Optional(Type.String()),
          obj_type: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          q: Type.Optional(Type.String()),
          created: Type.Optional(Type.String()),
          created__before: Type.Optional(Type.String()),
          created__after: Type.Optional(Type.String()),
          scheduled: Type.Optional(Type.String()),
          scheduled__before: Type.Optional(Type.String()),
          scheduled__after: Type.Optional(Type.String()),
          started: Type.Optional(Type.String()),
          started__before: Type.Optional(Type.String()),
          started__after: Type.Optional(Type.String()),
          completed: Type.Optional(Type.String()),
          completed__before: Type.Optional(Type.String()),
          completed__after: Type.Optional(Type.String()),
          id__n: Type.Optional(Type.String()),
          id__lte: Type.Optional(Type.String()),
          id__lt: Type.Optional(Type.String()),
          id__gte: Type.Optional(Type.String()),
          id__gt: Type.Optional(Type.String()),
          interval__n: Type.Optional(Type.String()),
          interval__lte: Type.Optional(Type.String()),
          interval__lt: Type.Optional(Type.String()),
          interval__gte: Type.Optional(Type.String()),
          interval__gt: Type.Optional(Type.String()),
          status__n: Type.Optional(Type.String()),
          user__n: Type.Optional(Type.String()),
          obj_type__n: Type.Optional(Type.String()),
          name__n: Type.Optional(Type.String()),
          name__ic: Type.Optional(Type.String()),
          name__nic: Type.Optional(Type.String()),
          name__iew: Type.Optional(Type.String()),
          name__niew: Type.Optional(Type.String()),
          name__isw: Type.Optional(Type.String()),
          name__nisw: Type.Optional(Type.String()),
          name__ie: Type.Optional(Type.String()),
          name__nie: Type.Optional(Type.String()),
          name__empty: Type.Optional(Type.String()),
          ordering: Type.Optional(Type.String()),
          limit: Type.Optional(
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
          offset: Type.Optional(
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
    '/extras/job-results/:id/',
    describeRoute({
      description: 'Retrieve a list of job results',
      operationId: 'extras_job-results_read',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(JobResultSchema)) },
          },
          description: '',
        },
      },
      tags: ['extras'],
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/extras/journal-entries/',
    describeRoute({
      description: '',
      operationId: 'extras_journal-entries_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    count: Type.Integer(),
                    next: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
                    previous: Type.Optional(
                      Type.Union([Type.String({ format: 'uri' }), Type.Null()]),
                    ),
                    results: Type.Array(JournalEntrySchema),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['extras'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Optional(Type.String()),
          assigned_object_type_id: Type.Optional(Type.String()),
          assigned_object_id: Type.Optional(Type.String()),
          created: Type.Optional(Type.String()),
          kind: Type.Optional(Type.String()),
          last_updated: Type.Optional(Type.String()),
          q: Type.Optional(Type.String()),
          tag: Type.Optional(Type.String()),
          assigned_object_type: Type.Optional(Type.String()),
          created_by_id: Type.Optional(Type.String()),
          created_by: Type.Optional(Type.String()),
          id__n: Type.Optional(Type.String()),
          id__lte: Type.Optional(Type.String()),
          id__lt: Type.Optional(Type.String()),
          id__gte: Type.Optional(Type.String()),
          id__gt: Type.Optional(Type.String()),
          assigned_object_type_id__n: Type.Optional(Type.String()),
          assigned_object_id__n: Type.Optional(Type.String()),
          assigned_object_id__lte: Type.Optional(Type.String()),
          assigned_object_id__lt: Type.Optional(Type.String()),
          assigned_object_id__gte: Type.Optional(Type.String()),
          assigned_object_id__gt: Type.Optional(Type.String()),
          kind__n: Type.Optional(Type.String()),
          last_updated__n: Type.Optional(Type.String()),
          last_updated__lte: Type.Optional(Type.String()),
          last_updated__lt: Type.Optional(Type.String()),
          last_updated__gte: Type.Optional(Type.String()),
          last_updated__gt: Type.Optional(Type.String()),
          tag__n: Type.Optional(Type.String()),
          assigned_object_type__n: Type.Optional(Type.String()),
          created_by_id__n: Type.Optional(Type.String()),
          created_by__n: Type.Optional(Type.String()),
          ordering: Type.Optional(Type.String()),
          limit: Type.Optional(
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
          offset: Type.Optional(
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
  .put(
    '/extras/journal-entries/',
    describeRoute({
      description: '',
      operationId: 'extras_journal-entries_bulk_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(JournalEntrySchema)) },
          },
          description: '',
        },
      },
      tags: ['extras'],
    }),
    validator('json', toStandardSchemaV1(WritableJournalEntrySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/extras/journal-entries/',
    describeRoute({
      description: '',
      operationId: 'extras_journal-entries_create',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(JournalEntrySchema)) },
          },
          description: '',
        },
      },
      tags: ['extras'],
    }),
    validator('json', toStandardSchemaV1(WritableJournalEntrySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/extras/journal-entries/',
    describeRoute({
      description: '',
      operationId: 'extras_journal-entries_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['extras'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/extras/journal-entries/',
    describeRoute({
      description: '',
      operationId: 'extras_journal-entries_bulk_partial_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(JournalEntrySchema)) },
          },
          description: '',
        },
      },
      tags: ['extras'],
    }),
    validator('json', toStandardSchemaV1(WritableJournalEntrySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/extras/journal-entries/:id/',
    describeRoute({
      description: '',
      operationId: 'extras_journal-entries_read',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(JournalEntrySchema)) },
          },
          description: '',
        },
      },
      tags: ['extras'],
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/extras/journal-entries/:id/',
    describeRoute({
      description: '',
      operationId: 'extras_journal-entries_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(JournalEntrySchema)) },
          },
          description: '',
        },
      },
      tags: ['extras'],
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
    validator('json', toStandardSchemaV1(WritableJournalEntrySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/extras/journal-entries/:id/',
    describeRoute({
      description: '',
      operationId: 'extras_journal-entries_delete',
      responses: { '204': { description: '' } },
      tags: ['extras'],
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
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/extras/journal-entries/:id/',
    describeRoute({
      description: '',
      operationId: 'extras_journal-entries_partial_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(JournalEntrySchema)) },
          },
          description: '',
        },
      },
      tags: ['extras'],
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
    validator('json', toStandardSchemaV1(WritableJournalEntrySchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/extras/object-changes/',
    describeRoute({
      description: 'Retrieve a list of recent changes.',
      operationId: 'extras_object-changes_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    count: Type.Integer(),
                    next: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
                    previous: Type.Optional(
                      Type.Union([Type.String({ format: 'uri' }), Type.Null()]),
                    ),
                    results: Type.Array(ObjectChangeSchema),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['extras'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Optional(Type.String()),
          user: Type.Optional(Type.String()),
          user_name: Type.Optional(Type.String()),
          request_id: Type.Optional(Type.String()),
          action: Type.Optional(Type.String()),
          changed_object_type_id: Type.Optional(Type.String()),
          changed_object_id: Type.Optional(Type.String()),
          object_repr: Type.Optional(Type.String()),
          q: Type.Optional(Type.String()),
          time: Type.Optional(Type.String()),
          changed_object_type: Type.Optional(Type.String()),
          user_id: Type.Optional(Type.String()),
          id__n: Type.Optional(Type.String()),
          id__lte: Type.Optional(Type.String()),
          id__lt: Type.Optional(Type.String()),
          id__gte: Type.Optional(Type.String()),
          id__gt: Type.Optional(Type.String()),
          user__n: Type.Optional(Type.String()),
          user_name__n: Type.Optional(Type.String()),
          user_name__ic: Type.Optional(Type.String()),
          user_name__nic: Type.Optional(Type.String()),
          user_name__iew: Type.Optional(Type.String()),
          user_name__niew: Type.Optional(Type.String()),
          user_name__isw: Type.Optional(Type.String()),
          user_name__nisw: Type.Optional(Type.String()),
          user_name__ie: Type.Optional(Type.String()),
          user_name__nie: Type.Optional(Type.String()),
          user_name__empty: Type.Optional(Type.String()),
          action__n: Type.Optional(Type.String()),
          changed_object_type_id__n: Type.Optional(Type.String()),
          changed_object_id__n: Type.Optional(Type.String()),
          changed_object_id__lte: Type.Optional(Type.String()),
          changed_object_id__lt: Type.Optional(Type.String()),
          changed_object_id__gte: Type.Optional(Type.String()),
          changed_object_id__gt: Type.Optional(Type.String()),
          object_repr__n: Type.Optional(Type.String()),
          object_repr__ic: Type.Optional(Type.String()),
          object_repr__nic: Type.Optional(Type.String()),
          object_repr__iew: Type.Optional(Type.String()),
          object_repr__niew: Type.Optional(Type.String()),
          object_repr__isw: Type.Optional(Type.String()),
          object_repr__nisw: Type.Optional(Type.String()),
          object_repr__ie: Type.Optional(Type.String()),
          object_repr__nie: Type.Optional(Type.String()),
          object_repr__empty: Type.Optional(Type.String()),
          changed_object_type__n: Type.Optional(Type.String()),
          user_id__n: Type.Optional(Type.String()),
          ordering: Type.Optional(Type.String()),
          limit: Type.Optional(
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
          offset: Type.Optional(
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
    '/extras/object-changes/:id/',
    describeRoute({
      description: 'Retrieve a list of recent changes.',
      operationId: 'extras_object-changes_read',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(ObjectChangeSchema)) },
          },
          description: '',
        },
      },
      tags: ['extras'],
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/extras/reports/',
    describeRoute({
      description:
        'Compile all reports and their related results (if any). Result data is deferred in the list view.',
      operationId: 'extras_reports_list',
      responses: { '200': { description: '' } },
      tags: ['extras'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/extras/reports/:id/',
    describeRoute({
      description: 'Retrieve a single Report identified as "<module>.<report>".',
      operationId: 'extras_reports_read',
      responses: { '200': { description: '' } },
      tags: ['extras'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/extras/reports/:id/run/',
    describeRoute({
      description:
        'Run a Report identified as "<module>.<script>" and return the pending JobResult as the result',
      operationId: 'extras_reports_run',
      responses: { '201': { description: '' } },
      tags: ['extras'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/extras/saved-filters/',
    describeRoute({
      description: '',
      operationId: 'extras_saved-filters_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    count: Type.Integer(),
                    next: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
                    previous: Type.Optional(
                      Type.Union([Type.String({ format: 'uri' }), Type.Null()]),
                    ),
                    results: Type.Array(SavedFilterSchema),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['extras'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Optional(Type.String()),
          content_types: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          slug: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          enabled: Type.Optional(Type.String()),
          shared: Type.Optional(Type.String()),
          weight: Type.Optional(Type.String()),
          q: Type.Optional(Type.String()),
          content_type_id: Type.Optional(Type.String()),
          user_id: Type.Optional(Type.String()),
          user: Type.Optional(Type.String()),
          usable: Type.Optional(Type.String()),
          id__n: Type.Optional(Type.String()),
          id__lte: Type.Optional(Type.String()),
          id__lt: Type.Optional(Type.String()),
          id__gte: Type.Optional(Type.String()),
          id__gt: Type.Optional(Type.String()),
          content_types__n: Type.Optional(Type.String()),
          content_types__ic: Type.Optional(Type.String()),
          content_types__nic: Type.Optional(Type.String()),
          content_types__iew: Type.Optional(Type.String()),
          content_types__niew: Type.Optional(Type.String()),
          content_types__isw: Type.Optional(Type.String()),
          content_types__nisw: Type.Optional(Type.String()),
          content_types__ie: Type.Optional(Type.String()),
          content_types__nie: Type.Optional(Type.String()),
          name__n: Type.Optional(Type.String()),
          name__ic: Type.Optional(Type.String()),
          name__nic: Type.Optional(Type.String()),
          name__iew: Type.Optional(Type.String()),
          name__niew: Type.Optional(Type.String()),
          name__isw: Type.Optional(Type.String()),
          name__nisw: Type.Optional(Type.String()),
          name__ie: Type.Optional(Type.String()),
          name__nie: Type.Optional(Type.String()),
          name__empty: Type.Optional(Type.String()),
          slug__n: Type.Optional(Type.String()),
          slug__ic: Type.Optional(Type.String()),
          slug__nic: Type.Optional(Type.String()),
          slug__iew: Type.Optional(Type.String()),
          slug__niew: Type.Optional(Type.String()),
          slug__isw: Type.Optional(Type.String()),
          slug__nisw: Type.Optional(Type.String()),
          slug__ie: Type.Optional(Type.String()),
          slug__nie: Type.Optional(Type.String()),
          slug__empty: Type.Optional(Type.String()),
          description__n: Type.Optional(Type.String()),
          description__ic: Type.Optional(Type.String()),
          description__nic: Type.Optional(Type.String()),
          description__iew: Type.Optional(Type.String()),
          description__niew: Type.Optional(Type.String()),
          description__isw: Type.Optional(Type.String()),
          description__nisw: Type.Optional(Type.String()),
          description__ie: Type.Optional(Type.String()),
          description__nie: Type.Optional(Type.String()),
          description__empty: Type.Optional(Type.String()),
          weight__n: Type.Optional(Type.String()),
          weight__lte: Type.Optional(Type.String()),
          weight__lt: Type.Optional(Type.String()),
          weight__gte: Type.Optional(Type.String()),
          weight__gt: Type.Optional(Type.String()),
          content_type_id__n: Type.Optional(Type.String()),
          content_type_id__lte: Type.Optional(Type.String()),
          content_type_id__lt: Type.Optional(Type.String()),
          content_type_id__gte: Type.Optional(Type.String()),
          content_type_id__gt: Type.Optional(Type.String()),
          user_id__n: Type.Optional(Type.String()),
          user__n: Type.Optional(Type.String()),
          ordering: Type.Optional(Type.String()),
          limit: Type.Optional(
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
          offset: Type.Optional(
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
  .put(
    '/extras/saved-filters/',
    describeRoute({
      description: '',
      operationId: 'extras_saved-filters_bulk_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SavedFilterSchema)) },
          },
          description: '',
        },
      },
      tags: ['extras'],
    }),
    validator('json', toStandardSchemaV1(SavedFilterSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/extras/saved-filters/',
    describeRoute({
      description: '',
      operationId: 'extras_saved-filters_create',
      responses: {
        '201': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SavedFilterSchema)) },
          },
          description: '',
        },
      },
      tags: ['extras'],
    }),
    validator('json', toStandardSchemaV1(SavedFilterSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/extras/saved-filters/',
    describeRoute({
      description: '',
      operationId: 'extras_saved-filters_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['extras'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/extras/saved-filters/',
    describeRoute({
      description: '',
      operationId: 'extras_saved-filters_bulk_partial_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SavedFilterSchema)) },
          },
          description: '',
        },
      },
      tags: ['extras'],
    }),
    validator('json', toStandardSchemaV1(SavedFilterSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/extras/saved-filters/:id/',
    describeRoute({
      description: '',
      operationId: 'extras_saved-filters_read',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SavedFilterSchema)) },
          },
          description: '',
        },
      },
      tags: ['extras'],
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/extras/saved-filters/:id/',
    describeRoute({
      description: '',
      operationId: 'extras_saved-filters_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SavedFilterSchema)) },
          },
          description: '',
        },
      },
      tags: ['extras'],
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
    validator('json', toStandardSchemaV1(SavedFilterSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/extras/saved-filters/:id/',
    describeRoute({
      description: '',
      operationId: 'extras_saved-filters_delete',
      responses: { '204': { description: '' } },
      tags: ['extras'],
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
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/extras/saved-filters/:id/',
    describeRoute({
      description: '',
      operationId: 'extras_saved-filters_partial_update',
      responses: {
        '200': {
          content: {
            'application/json': { schema: resolver(toStandardSchemaV1(SavedFilterSchema)) },
          },
          description: '',
        },
      },
      tags: ['extras'],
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
    validator('json', toStandardSchemaV1(SavedFilterSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/extras/scripts/',
    describeRoute({
      description: '',
      operationId: 'extras_scripts_list',
      responses: { '200': { description: '' } },
      tags: ['extras'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/extras/scripts/:id/',
    describeRoute({
      description: '',
      operationId: 'extras_scripts_read',
      responses: { '200': { description: '' } },
      tags: ['extras'],
    }),
    validator('param', toStandardSchemaV1(Type.Object({ id: Type.String() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/extras/tags/',
    describeRoute({
      description: '',
      operationId: 'extras_tags_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    count: Type.Integer(),
                    next: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
                    previous: Type.Optional(
                      Type.Union([Type.String({ format: 'uri' }), Type.Null()]),
                    ),
                    results: Type.Array(TagSchema),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['extras'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          slug: Type.Optional(Type.String()),
          color: Type.Optional(Type.String()),
          description: Type.Optional(Type.String()),
          created: Type.Optional(Type.String()),
          last_updated: Type.Optional(Type.String()),
          q: Type.Optional(Type.String()),
          content_type: Type.Optional(Type.String()),
          content_type_id: Type.Optional(Type.String()),
          id__n: Type.Optional(Type.String()),
          id__lte: Type.Optional(Type.String()),
          id__lt: Type.Optional(Type.String()),
          id__gte: Type.Optional(Type.String()),
          id__gt: Type.Optional(Type.String()),
          name__n: Type.Optional(Type.String()),
          name__ic: Type.Optional(Type.String()),
          name__nic: Type.Optional(Type.String()),
          name__iew: Type.Optional(Type.String()),
          name__niew: Type.Optional(Type.String()),
          name__isw: Type.Optional(Type.String()),
          name__nisw: Type.Optional(Type.String()),
          name__ie: Type.Optional(Type.String()),
          name__nie: Type.Optional(Type.String()),
          name__empty: Type.Optional(Type.String()),
          slug__n: Type.Optional(Type.String()),
          slug__ic: Type.Optional(Type.String()),
          slug__nic: Type.Optional(Type.String()),
          slug__iew: Type.Optional(Type.String()),
          slug__niew: Type.Optional(Type.String()),
          slug__isw: Type.Optional(Type.String()),
          slug__nisw: Type.Optional(Type.String()),
          slug__ie: Type.Optional(Type.String()),
          slug__nie: Type.Optional(Type.String()),
          slug__empty: Type.Optional(Type.String()),
          color__n: Type.Optional(Type.String()),
          color__ic: Type.Optional(Type.String()),
          color__nic: Type.Optional(Type.String()),
          color__iew: Type.Optional(Type.String()),
          color__niew: Type.Optional(Type.String()),
          color__isw: Type.Optional(Type.String()),
          color__nisw: Type.Optional(Type.String()),
          color__ie: Type.Optional(Type.String()),
          color__nie: Type.Optional(Type.String()),
          color__empty: Type.Optional(Type.String()),
          description__n: Type.Optional(Type.String()),
          description__ic: Type.Optional(Type.String()),
          description__nic: Type.Optional(Type.String()),
          description__iew: Type.Optional(Type.String()),
          description__niew: Type.Optional(Type.String()),
          description__isw: Type.Optional(Type.String()),
          description__nisw: Type.Optional(Type.String()),
          description__ie: Type.Optional(Type.String()),
          description__nie: Type.Optional(Type.String()),
          description__empty: Type.Optional(Type.String()),
          created__n: Type.Optional(Type.String()),
          created__lte: Type.Optional(Type.String()),
          created__lt: Type.Optional(Type.String()),
          created__gte: Type.Optional(Type.String()),
          created__gt: Type.Optional(Type.String()),
          last_updated__n: Type.Optional(Type.String()),
          last_updated__lte: Type.Optional(Type.String()),
          last_updated__lt: Type.Optional(Type.String()),
          last_updated__gte: Type.Optional(Type.String()),
          last_updated__gt: Type.Optional(Type.String()),
          ordering: Type.Optional(Type.String()),
          limit: Type.Optional(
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
          offset: Type.Optional(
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
  .put(
    '/extras/tags/',
    describeRoute({
      description: '',
      operationId: 'extras_tags_bulk_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(TagSchema)) } },
          description: '',
        },
      },
      tags: ['extras'],
    }),
    validator('json', toStandardSchemaV1(TagSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/extras/tags/',
    describeRoute({
      description: '',
      operationId: 'extras_tags_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(TagSchema)) } },
          description: '',
        },
      },
      tags: ['extras'],
    }),
    validator('json', toStandardSchemaV1(TagSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/extras/tags/',
    describeRoute({
      description: '',
      operationId: 'extras_tags_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['extras'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/extras/tags/',
    describeRoute({
      description: '',
      operationId: 'extras_tags_bulk_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(TagSchema)) } },
          description: '',
        },
      },
      tags: ['extras'],
    }),
    validator('json', toStandardSchemaV1(TagSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/extras/tags/:id/',
    describeRoute({
      description: '',
      operationId: 'extras_tags_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(TagSchema)) } },
          description: '',
        },
      },
      tags: ['extras'],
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/extras/tags/:id/',
    describeRoute({
      description: '',
      operationId: 'extras_tags_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(TagSchema)) } },
          description: '',
        },
      },
      tags: ['extras'],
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
    validator('json', toStandardSchemaV1(TagSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/extras/tags/:id/',
    describeRoute({
      description: '',
      operationId: 'extras_tags_delete',
      responses: { '204': { description: '' } },
      tags: ['extras'],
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
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/extras/tags/:id/',
    describeRoute({
      description: '',
      operationId: 'extras_tags_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(TagSchema)) } },
          description: '',
        },
      },
      tags: ['extras'],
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
    validator('json', toStandardSchemaV1(TagSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/extras/webhooks/',
    describeRoute({
      description: '',
      operationId: 'extras_webhooks_list',
      responses: {
        '200': {
          content: {
            'application/json': {
              schema: resolver(
                toStandardSchemaV1(
                  Type.Object({
                    count: Type.Integer(),
                    next: Type.Optional(Type.Union([Type.String({ format: 'uri' }), Type.Null()])),
                    previous: Type.Optional(
                      Type.Union([Type.String({ format: 'uri' }), Type.Null()]),
                    ),
                    results: Type.Array(WebhookSchema),
                  }),
                ),
              ),
            },
          },
          description: '',
        },
      },
      tags: ['extras'],
    }),
    validator(
      'query',
      toStandardSchemaV1(
        Type.Object({
          id: Type.Optional(Type.String()),
          name: Type.Optional(Type.String()),
          type_create: Type.Optional(Type.String()),
          type_update: Type.Optional(Type.String()),
          type_delete: Type.Optional(Type.String()),
          payload_url: Type.Optional(Type.String()),
          enabled: Type.Optional(Type.String()),
          http_method: Type.Optional(Type.String()),
          http_content_type: Type.Optional(Type.String()),
          secret: Type.Optional(Type.String()),
          ssl_verification: Type.Optional(Type.String()),
          ca_file_path: Type.Optional(Type.String()),
          q: Type.Optional(Type.String()),
          content_type_id: Type.Optional(Type.String()),
          content_types: Type.Optional(Type.String()),
          id__n: Type.Optional(Type.String()),
          id__lte: Type.Optional(Type.String()),
          id__lt: Type.Optional(Type.String()),
          id__gte: Type.Optional(Type.String()),
          id__gt: Type.Optional(Type.String()),
          name__n: Type.Optional(Type.String()),
          name__ic: Type.Optional(Type.String()),
          name__nic: Type.Optional(Type.String()),
          name__iew: Type.Optional(Type.String()),
          name__niew: Type.Optional(Type.String()),
          name__isw: Type.Optional(Type.String()),
          name__nisw: Type.Optional(Type.String()),
          name__ie: Type.Optional(Type.String()),
          name__nie: Type.Optional(Type.String()),
          name__empty: Type.Optional(Type.String()),
          payload_url__n: Type.Optional(Type.String()),
          payload_url__ic: Type.Optional(Type.String()),
          payload_url__nic: Type.Optional(Type.String()),
          payload_url__iew: Type.Optional(Type.String()),
          payload_url__niew: Type.Optional(Type.String()),
          payload_url__isw: Type.Optional(Type.String()),
          payload_url__nisw: Type.Optional(Type.String()),
          payload_url__ie: Type.Optional(Type.String()),
          payload_url__nie: Type.Optional(Type.String()),
          payload_url__empty: Type.Optional(Type.String()),
          http_method__n: Type.Optional(Type.String()),
          http_content_type__n: Type.Optional(Type.String()),
          http_content_type__ic: Type.Optional(Type.String()),
          http_content_type__nic: Type.Optional(Type.String()),
          http_content_type__iew: Type.Optional(Type.String()),
          http_content_type__niew: Type.Optional(Type.String()),
          http_content_type__isw: Type.Optional(Type.String()),
          http_content_type__nisw: Type.Optional(Type.String()),
          http_content_type__ie: Type.Optional(Type.String()),
          http_content_type__nie: Type.Optional(Type.String()),
          http_content_type__empty: Type.Optional(Type.String()),
          secret__n: Type.Optional(Type.String()),
          secret__ic: Type.Optional(Type.String()),
          secret__nic: Type.Optional(Type.String()),
          secret__iew: Type.Optional(Type.String()),
          secret__niew: Type.Optional(Type.String()),
          secret__isw: Type.Optional(Type.String()),
          secret__nisw: Type.Optional(Type.String()),
          secret__ie: Type.Optional(Type.String()),
          secret__nie: Type.Optional(Type.String()),
          secret__empty: Type.Optional(Type.String()),
          ca_file_path__n: Type.Optional(Type.String()),
          ca_file_path__ic: Type.Optional(Type.String()),
          ca_file_path__nic: Type.Optional(Type.String()),
          ca_file_path__iew: Type.Optional(Type.String()),
          ca_file_path__niew: Type.Optional(Type.String()),
          ca_file_path__isw: Type.Optional(Type.String()),
          ca_file_path__nisw: Type.Optional(Type.String()),
          ca_file_path__ie: Type.Optional(Type.String()),
          ca_file_path__nie: Type.Optional(Type.String()),
          ca_file_path__empty: Type.Optional(Type.String()),
          content_type_id__n: Type.Optional(Type.String()),
          content_type_id__lte: Type.Optional(Type.String()),
          content_type_id__lt: Type.Optional(Type.String()),
          content_type_id__gte: Type.Optional(Type.String()),
          content_type_id__gt: Type.Optional(Type.String()),
          content_types__n: Type.Optional(Type.String()),
          content_types__ic: Type.Optional(Type.String()),
          content_types__nic: Type.Optional(Type.String()),
          content_types__iew: Type.Optional(Type.String()),
          content_types__niew: Type.Optional(Type.String()),
          content_types__isw: Type.Optional(Type.String()),
          content_types__nisw: Type.Optional(Type.String()),
          content_types__ie: Type.Optional(Type.String()),
          content_types__nie: Type.Optional(Type.String()),
          ordering: Type.Optional(Type.String()),
          limit: Type.Optional(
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
          offset: Type.Optional(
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
  .put(
    '/extras/webhooks/',
    describeRoute({
      description: '',
      operationId: 'extras_webhooks_bulk_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(WebhookSchema)) } },
          description: '',
        },
      },
      tags: ['extras'],
    }),
    validator('json', toStandardSchemaV1(WebhookSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/extras/webhooks/',
    describeRoute({
      description: '',
      operationId: 'extras_webhooks_create',
      responses: {
        '201': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(WebhookSchema)) } },
          description: '',
        },
      },
      tags: ['extras'],
    }),
    validator('json', toStandardSchemaV1(WebhookSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/extras/webhooks/',
    describeRoute({
      description: '',
      operationId: 'extras_webhooks_bulk_delete',
      responses: { '204': { description: '' } },
      tags: ['extras'],
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/extras/webhooks/',
    describeRoute({
      description: '',
      operationId: 'extras_webhooks_bulk_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(WebhookSchema)) } },
          description: '',
        },
      },
      tags: ['extras'],
    }),
    validator('json', toStandardSchemaV1(WebhookSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/extras/webhooks/:id/',
    describeRoute({
      description: '',
      operationId: 'extras_webhooks_read',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(WebhookSchema)) } },
          description: '',
        },
      },
      tags: ['extras'],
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
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/extras/webhooks/:id/',
    describeRoute({
      description: '',
      operationId: 'extras_webhooks_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(WebhookSchema)) } },
          description: '',
        },
      },
      tags: ['extras'],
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
    validator('json', toStandardSchemaV1(WebhookSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/extras/webhooks/:id/',
    describeRoute({
      description: '',
      operationId: 'extras_webhooks_delete',
      responses: { '204': { description: '' } },
      tags: ['extras'],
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
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/extras/webhooks/:id/',
    describeRoute({
      description: '',
      operationId: 'extras_webhooks_partial_update',
      responses: {
        '200': {
          content: { 'application/json': { schema: resolver(toStandardSchemaV1(WebhookSchema)) } },
          description: '',
        },
      },
      tags: ['extras'],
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
    validator('json', toStandardSchemaV1(WebhookSchema)),
    (c) => { throw new Error('Not implemented') },
  )
