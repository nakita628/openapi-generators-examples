import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as v from 'valibot'
import {
  ApiInfoResourceSchema,
  AuthorEditorResourceSchema,
  AuthorResourceSchema,
  BackupResourceSchema,
  BlocklistBulkResourceSchema,
  BlocklistResourcePagingResourceSchema,
  BookEditorResourceSchema,
  BookFileListResourceSchema,
  BookFileResourceSchema,
  BookResourceSchema,
  BookResourcePagingResourceSchema,
  BooksMonitoredResourceSchema,
  BookshelfResourceSchema,
  CommandResourceSchema,
  CustomFilterResourceSchema,
  CustomFormatResourceSchema,
  DelayProfileResourceSchema,
  DevelopmentConfigResourceSchema,
  DiskSpaceResourceSchema,
  DownloadClientBulkResourceSchema,
  DownloadClientConfigResourceSchema,
  DownloadClientResourceSchema,
  EditionResourceSchema,
  EntityHistoryEventTypeSchema,
  HealthResourceSchema,
  HistoryResourceSchema,
  HistoryResourcePagingResourceSchema,
  HostConfigResourceSchema,
  ImportListBulkResourceSchema,
  ImportListExclusionResourceSchema,
  ImportListResourceSchema,
  IndexerBulkResourceSchema,
  IndexerConfigResourceSchema,
  IndexerFlagResourceSchema,
  IndexerResourceSchema,
  LanguageResourceSchema,
  LogFileResourceSchema,
  LogResourcePagingResourceSchema,
  ManualImportResourceSchema,
  ManualImportUpdateResourceSchema,
  MediaManagementConfigResourceSchema,
  MetadataProfileResourceSchema,
  MetadataProviderConfigResourceSchema,
  MetadataResourceSchema,
  NamingConfigResourceSchema,
  NotificationResourceSchema,
  ParseResourceSchema,
  QualityDefinitionResourceSchema,
  QualityProfileResourceSchema,
  QueueBulkResourceSchema,
  QueueResourceSchema,
  QueueResourcePagingResourceSchema,
  QueueStatusResourceSchema,
  ReleaseProfileResourceSchema,
  ReleaseResourceSchema,
  RemotePathMappingResourceSchema,
  RenameBookResourceSchema,
  RetagBookResourceSchema,
  RootFolderResourceSchema,
  SeriesResourceSchema,
  SortDirectionSchema,
  SystemResourceSchema,
  TagDetailsResourceSchema,
  TagResourceSchema,
  TaskResourceSchema,
  UiConfigResourceSchema,
  UpdateResourceSchema,
} from '../components'

export const apiHandler = new Hono()
  .get(
    '/api',
    describeRoute({
      tags: ['ApiInfo'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(ApiInfoResourceSchema) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/author',
    describeRoute({
      tags: ['Author'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(AuthorResourceSchema)) },
            'application/json': { schema: resolver(v.array(AuthorResourceSchema)) },
            'text/json': { schema: resolver(v.array(AuthorResourceSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/author',
    describeRoute({
      tags: ['Author'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(AuthorResourceSchema) },
            'application/json': { schema: resolver(AuthorResourceSchema) },
            'text/json': { schema: resolver(AuthorResourceSchema) },
          },
        },
      },
    }),
    validator('json', AuthorResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/author/:id',
    describeRoute({
      tags: ['Author'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(AuthorResourceSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/author/:id',
    describeRoute({
      tags: ['Author'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(AuthorResourceSchema) },
            'application/json': { schema: resolver(AuthorResourceSchema) },
            'text/json': { schema: resolver(AuthorResourceSchema) },
          },
        },
      },
    }),
    validator('param', v.object({ id: v.string() })),
    validator(
      'query',
      v.object({
        moveFiles: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'false',
          ),
          v.metadata({ default: false }),
        ),
      }),
    ),
    validator('json', AuthorResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/author/:id',
    describeRoute({ tags: ['Author'], responses: { '200': { description: 'OK' } } }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        deleteFiles: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'false',
          ),
          v.metadata({ default: false }),
        ),
        addImportListExclusion: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'false',
          ),
          v.metadata({ default: false }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/author/editor',
    describeRoute({ tags: ['AuthorEditor'], responses: { '200': { description: 'OK' } } }),
    validator('json', AuthorEditorResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/author/editor',
    describeRoute({ tags: ['AuthorEditor'], responses: { '200': { description: 'OK' } } }),
    validator('json', AuthorEditorResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/author/lookup',
    describeRoute({ tags: ['AuthorLookup'], responses: { '200': { description: 'OK' } } }),
    validator('query', v.partial(v.object({ term: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/system/backup',
    describeRoute({
      tags: ['Backup'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(BackupResourceSchema)) },
            'application/json': { schema: resolver(v.array(BackupResourceSchema)) },
            'text/json': { schema: resolver(v.array(BackupResourceSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/system/backup/:id',
    describeRoute({ tags: ['Backup'], responses: { '200': { description: 'OK' } } }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/system/backup/restore/:id',
    describeRoute({ tags: ['Backup'], responses: { '200': { description: 'OK' } } }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/system/backup/restore/upload',
    describeRoute({ tags: ['Backup'], responses: { '200': { description: 'OK' } } }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/blocklist',
    describeRoute({
      tags: ['Blocklist'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(BlocklistResourcePagingResourceSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        pageSize: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        sortKey: v.optional(v.string()),
        sortDirection: v.optional(SortDirectionSchema),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/blocklist/:id',
    describeRoute({ tags: ['Blocklist'], responses: { '200': { description: 'OK' } } }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/blocklist/bulk',
    describeRoute({ tags: ['Blocklist'], responses: { '200': { description: 'OK' } } }),
    validator('json', BlocklistBulkResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/book',
    describeRoute({
      tags: ['Book'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(BookResourceSchema)) },
            'application/json': { schema: resolver(v.array(BookResourceSchema)) },
            'text/json': { schema: resolver(v.array(BookResourceSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      v.object({
        authorId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({
              type: 'integer',
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        bookIds: v.optional(
          v.pipe(
            v.unknown(),
            v.metadata({ type: 'array', items: { type: 'integer', format: 'int32' } }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({
                  type: 'integer',
                  format: 'int32',
                  minimum: -2147483648,
                  maximum: 2147483647,
                }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
            ),
          ),
        ),
        titleSlug: v.optional(v.string()),
        includeAllAuthorBooks: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'false',
          ),
          v.metadata({ default: false }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/book',
    describeRoute({
      tags: ['Book'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(BookResourceSchema) },
            'application/json': { schema: resolver(BookResourceSchema) },
            'text/json': { schema: resolver(BookResourceSchema) },
          },
        },
      },
    }),
    validator('json', BookResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/book/:id/overview',
    describeRoute({ tags: ['Book'], responses: { '200': { description: 'OK' } } }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/book/:id',
    describeRoute({
      tags: ['Book'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(BookResourceSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/book/:id',
    describeRoute({
      tags: ['Book'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(BookResourceSchema) },
            'application/json': { schema: resolver(BookResourceSchema) },
            'text/json': { schema: resolver(BookResourceSchema) },
          },
        },
      },
    }),
    validator('param', v.object({ id: v.string() })),
    validator('json', BookResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/book/:id',
    describeRoute({ tags: ['Book'], responses: { '200': { description: 'OK' } } }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        deleteFiles: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'false',
          ),
          v.metadata({ default: false }),
        ),
        addImportListExclusion: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'false',
          ),
          v.metadata({ default: false }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/book/monitor',
    describeRoute({ tags: ['Book'], responses: { '200': { description: 'OK' } } }),
    validator('json', BooksMonitoredResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/book/editor',
    describeRoute({ tags: ['BookEditor'], responses: { '200': { description: 'OK' } } }),
    validator('json', BookEditorResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/book/editor',
    describeRoute({ tags: ['BookEditor'], responses: { '200': { description: 'OK' } } }),
    validator('json', BookEditorResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/bookfile',
    describeRoute({
      tags: ['BookFile'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(BookFileResourceSchema)) },
            'application/json': { schema: resolver(v.array(BookFileResourceSchema)) },
            'text/json': { schema: resolver(v.array(BookFileResourceSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          authorId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({
              type: 'integer',
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          bookFileIds: v.pipe(
            v.unknown(),
            v.metadata({ type: 'array', items: { type: 'integer', format: 'int32' } }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({
                  type: 'integer',
                  format: 'int32',
                  minimum: -2147483648,
                  maximum: 2147483647,
                }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
            ),
          ),
          bookId: v.pipe(
            v.unknown(),
            v.metadata({ type: 'array', items: { type: 'integer', format: 'int32' } }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({
                  type: 'integer',
                  format: 'int32',
                  minimum: -2147483648,
                  maximum: 2147483647,
                }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
            ),
          ),
          unmapped: v.pipe(
            v.string(),
            v.metadata({ type: 'boolean' }),
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/bookfile/:id',
    describeRoute({
      tags: ['BookFile'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(BookFileResourceSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/bookfile/:id',
    describeRoute({
      tags: ['BookFile'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(BookFileResourceSchema) },
            'application/json': { schema: resolver(BookFileResourceSchema) },
            'text/json': { schema: resolver(BookFileResourceSchema) },
          },
        },
      },
    }),
    validator('param', v.object({ id: v.string() })),
    validator('json', BookFileResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/bookfile/:id',
    describeRoute({ tags: ['BookFile'], responses: { '200': { description: 'OK' } } }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/bookfile/editor',
    describeRoute({ tags: ['BookFile'], responses: { '200': { description: 'OK' } } }),
    validator('json', BookFileListResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/bookfile/bulk',
    describeRoute({ tags: ['BookFile'], responses: { '200': { description: 'OK' } } }),
    validator('json', BookFileListResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/book/lookup',
    describeRoute({ tags: ['BookLookup'], responses: { '200': { description: 'OK' } } }),
    validator('query', v.partial(v.object({ term: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/bookshelf',
    describeRoute({ tags: ['Bookshelf'], responses: { '200': { description: 'OK' } } }),
    validator('json', BookshelfResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/calendar',
    describeRoute({
      tags: ['Calendar'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(BookResourceSchema)) },
            'application/json': { schema: resolver(v.array(BookResourceSchema)) },
            'text/json': { schema: resolver(v.array(BookResourceSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      v.object({
        start: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        end: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        unmonitored: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'false',
          ),
          v.metadata({ default: false }),
        ),
        includeAuthor: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'false',
          ),
          v.metadata({ default: false }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/calendar/:id',
    describeRoute({
      tags: ['Calendar'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(BookResourceSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/command',
    describeRoute({
      tags: ['Command'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(CommandResourceSchema)) },
            'application/json': { schema: resolver(v.array(CommandResourceSchema)) },
            'text/json': { schema: resolver(v.array(CommandResourceSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/command',
    describeRoute({
      tags: ['Command'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(CommandResourceSchema) },
            'application/json': { schema: resolver(CommandResourceSchema) },
            'text/json': { schema: resolver(CommandResourceSchema) },
          },
        },
      },
    }),
    validator('json', CommandResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/command/:id',
    describeRoute({
      tags: ['Command'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(CommandResourceSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/command/:id',
    describeRoute({ tags: ['Command'], responses: { '200': { description: 'OK' } } }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/customfilter',
    describeRoute({
      tags: ['CustomFilter'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(CustomFilterResourceSchema)) },
            'application/json': { schema: resolver(v.array(CustomFilterResourceSchema)) },
            'text/json': { schema: resolver(v.array(CustomFilterResourceSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/customfilter',
    describeRoute({
      tags: ['CustomFilter'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(CustomFilterResourceSchema) },
            'application/json': { schema: resolver(CustomFilterResourceSchema) },
            'text/json': { schema: resolver(CustomFilterResourceSchema) },
          },
        },
      },
    }),
    validator('json', CustomFilterResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/customfilter/:id',
    describeRoute({
      tags: ['CustomFilter'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(CustomFilterResourceSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/customfilter/:id',
    describeRoute({
      tags: ['CustomFilter'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(CustomFilterResourceSchema) },
            'application/json': { schema: resolver(CustomFilterResourceSchema) },
            'text/json': { schema: resolver(CustomFilterResourceSchema) },
          },
        },
      },
    }),
    validator('param', v.object({ id: v.string() })),
    validator('json', CustomFilterResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/customfilter/:id',
    describeRoute({ tags: ['CustomFilter'], responses: { '200': { description: 'OK' } } }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/customformat',
    describeRoute({
      tags: ['CustomFormat'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(v.array(CustomFormatResourceSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/customformat',
    describeRoute({
      tags: ['CustomFormat'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(CustomFormatResourceSchema) },
            'application/json': { schema: resolver(CustomFormatResourceSchema) },
            'text/json': { schema: resolver(CustomFormatResourceSchema) },
          },
        },
      },
    }),
    validator('json', CustomFormatResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/customformat/:id',
    describeRoute({
      tags: ['CustomFormat'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(CustomFormatResourceSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/customformat/:id',
    describeRoute({
      tags: ['CustomFormat'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(CustomFormatResourceSchema) },
            'application/json': { schema: resolver(CustomFormatResourceSchema) },
            'text/json': { schema: resolver(CustomFormatResourceSchema) },
          },
        },
      },
    }),
    validator('param', v.object({ id: v.string() })),
    validator('json', CustomFormatResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/customformat/:id',
    describeRoute({ tags: ['CustomFormat'], responses: { '200': { description: 'OK' } } }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/customformat/schema',
    describeRoute({ tags: ['CustomFormat'], responses: { '200': { description: 'OK' } } }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/wanted/cutoff',
    describeRoute({
      tags: ['Cutoff'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(BookResourcePagingResourceSchema) },
            'application/json': { schema: resolver(BookResourcePagingResourceSchema) },
            'text/json': { schema: resolver(BookResourcePagingResourceSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        pageSize: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        sortKey: v.optional(v.string()),
        sortDirection: v.optional(SortDirectionSchema),
        includeAuthor: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'false',
          ),
          v.metadata({ default: false }),
        ),
        monitored: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'true',
          ),
          v.metadata({ default: true }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/wanted/cutoff/:id',
    describeRoute({
      tags: ['Cutoff'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(BookResourceSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/delayprofile',
    describeRoute({
      tags: ['DelayProfile'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(DelayProfileResourceSchema)) },
            'application/json': { schema: resolver(v.array(DelayProfileResourceSchema)) },
            'text/json': { schema: resolver(v.array(DelayProfileResourceSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/delayprofile',
    describeRoute({
      tags: ['DelayProfile'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(DelayProfileResourceSchema) },
            'application/json': { schema: resolver(DelayProfileResourceSchema) },
            'text/json': { schema: resolver(DelayProfileResourceSchema) },
          },
        },
      },
    }),
    validator('json', DelayProfileResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/delayprofile/:id',
    describeRoute({
      tags: ['DelayProfile'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(DelayProfileResourceSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/delayprofile/:id',
    describeRoute({
      tags: ['DelayProfile'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(DelayProfileResourceSchema) },
            'application/json': { schema: resolver(DelayProfileResourceSchema) },
            'text/json': { schema: resolver(DelayProfileResourceSchema) },
          },
        },
      },
    }),
    validator('param', v.object({ id: v.string() })),
    validator('json', DelayProfileResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/delayprofile/:id',
    describeRoute({ tags: ['DelayProfile'], responses: { '200': { description: 'OK' } } }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/delayprofile/reorder/:id',
    describeRoute({ tags: ['DelayProfile'], responses: { '200': { description: 'OK' } } }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    validator(
      'query',
      v.partial(
        v.object({
          afterId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({
              type: 'integer',
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/config/development',
    describeRoute({
      tags: ['DevelopmentConfig'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(DevelopmentConfigResourceSchema) },
            'application/json': { schema: resolver(DevelopmentConfigResourceSchema) },
            'text/json': { schema: resolver(DevelopmentConfigResourceSchema) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/config/development/:id',
    describeRoute({
      tags: ['DevelopmentConfig'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(DevelopmentConfigResourceSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/config/development/:id',
    describeRoute({
      tags: ['DevelopmentConfig'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(DevelopmentConfigResourceSchema) },
            'application/json': { schema: resolver(DevelopmentConfigResourceSchema) },
            'text/json': { schema: resolver(DevelopmentConfigResourceSchema) },
          },
        },
      },
    }),
    validator('param', v.object({ id: v.string() })),
    validator('json', DevelopmentConfigResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/diskspace',
    describeRoute({
      tags: ['DiskSpace'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(DiskSpaceResourceSchema)) },
            'application/json': { schema: resolver(v.array(DiskSpaceResourceSchema)) },
            'text/json': { schema: resolver(v.array(DiskSpaceResourceSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/downloadclient',
    describeRoute({
      tags: ['DownloadClient'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(v.array(DownloadClientResourceSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/downloadclient',
    describeRoute({
      tags: ['DownloadClient'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(DownloadClientResourceSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        forceSave: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'false',
          ),
          v.metadata({ default: false }),
        ),
      }),
    ),
    validator('json', DownloadClientResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/downloadclient/:id',
    describeRoute({
      tags: ['DownloadClient'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(DownloadClientResourceSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/downloadclient/:id',
    describeRoute({
      tags: ['DownloadClient'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(DownloadClientResourceSchema) } },
        },
      },
    }),
    validator('param', v.object({ id: v.string() })),
    validator(
      'query',
      v.object({
        forceSave: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'false',
          ),
          v.metadata({ default: false }),
        ),
      }),
    ),
    validator('json', DownloadClientResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/downloadclient/:id',
    describeRoute({ tags: ['DownloadClient'], responses: { '200': { description: 'OK' } } }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/downloadclient/bulk',
    describeRoute({
      tags: ['DownloadClient'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(DownloadClientResourceSchema) } },
        },
      },
    }),
    validator('json', DownloadClientBulkResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/downloadclient/bulk',
    describeRoute({ tags: ['DownloadClient'], responses: { '200': { description: 'OK' } } }),
    validator('json', DownloadClientBulkResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/downloadclient/schema',
    describeRoute({
      tags: ['DownloadClient'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(v.array(DownloadClientResourceSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/downloadclient/test',
    describeRoute({ tags: ['DownloadClient'], responses: { '200': { description: 'OK' } } }),
    validator(
      'query',
      v.object({
        forceTest: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'false',
          ),
          v.metadata({ default: false }),
        ),
      }),
    ),
    validator('json', DownloadClientResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/downloadclient/testall',
    describeRoute({ tags: ['DownloadClient'], responses: { '200': { description: 'OK' } } }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/downloadclient/action/:name',
    describeRoute({ tags: ['DownloadClient'], responses: { '200': { description: 'OK' } } }),
    validator('param', v.object({ name: v.string() })),
    validator('json', DownloadClientResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/config/downloadclient',
    describeRoute({
      tags: ['DownloadClientConfig'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(DownloadClientConfigResourceSchema) },
            'application/json': { schema: resolver(DownloadClientConfigResourceSchema) },
            'text/json': { schema: resolver(DownloadClientConfigResourceSchema) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/config/downloadclient/:id',
    describeRoute({
      tags: ['DownloadClientConfig'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(DownloadClientConfigResourceSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/config/downloadclient/:id',
    describeRoute({
      tags: ['DownloadClientConfig'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(DownloadClientConfigResourceSchema) },
            'application/json': { schema: resolver(DownloadClientConfigResourceSchema) },
            'text/json': { schema: resolver(DownloadClientConfigResourceSchema) },
          },
        },
      },
    }),
    validator('param', v.object({ id: v.string() })),
    validator('json', DownloadClientConfigResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/edition',
    describeRoute({
      tags: ['Edition'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(EditionResourceSchema)) },
            'application/json': { schema: resolver(v.array(EditionResourceSchema)) },
            'text/json': { schema: resolver(v.array(EditionResourceSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          bookId: v.pipe(
            v.unknown(),
            v.metadata({ type: 'array', items: { type: 'integer', format: 'int32' } }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({
                  type: 'integer',
                  format: 'int32',
                  minimum: -2147483648,
                  maximum: 2147483647,
                }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
            ),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/filesystem',
    describeRoute({ tags: ['FileSystem'], responses: { '200': { description: 'OK' } } }),
    validator(
      'query',
      v.object({
        path: v.optional(v.string()),
        includeFiles: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'false',
          ),
          v.metadata({ default: false }),
        ),
        allowFoldersWithoutTrailingSlashes: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'false',
          ),
          v.metadata({ default: false }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/filesystem/type',
    describeRoute({ tags: ['FileSystem'], responses: { '200': { description: 'OK' } } }),
    validator('query', v.partial(v.object({ path: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/filesystem/mediafiles',
    describeRoute({ tags: ['FileSystem'], responses: { '200': { description: 'OK' } } }),
    validator('query', v.partial(v.object({ path: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/health',
    describeRoute({
      tags: ['Health'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(HealthResourceSchema)) },
            'application/json': { schema: resolver(v.array(HealthResourceSchema)) },
            'text/json': { schema: resolver(v.array(HealthResourceSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/history',
    describeRoute({
      tags: ['History'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(HistoryResourcePagingResourceSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        pageSize: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        sortKey: v.optional(v.string()),
        sortDirection: v.optional(SortDirectionSchema),
        includeAuthor: v.optional(
          v.pipe(
            v.string(),
            v.metadata({ type: 'boolean' }),
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
          ),
        ),
        includeBook: v.optional(
          v.pipe(
            v.string(),
            v.metadata({ type: 'boolean' }),
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
          ),
        ),
        eventType: v.optional(
          v.pipe(
            v.unknown(),
            v.metadata({ type: 'array', items: { type: 'integer', format: 'int32' } }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({
                  type: 'integer',
                  format: 'int32',
                  minimum: -2147483648,
                  maximum: 2147483647,
                }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
            ),
          ),
        ),
        bookId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({
              type: 'integer',
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        downloadId: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/history/since',
    describeRoute({
      tags: ['History'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(HistoryResourceSchema)) },
            'application/json': { schema: resolver(v.array(HistoryResourceSchema)) },
            'text/json': { schema: resolver(v.array(HistoryResourceSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      v.object({
        date: v.optional(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
        ),
        eventType: v.optional(EntityHistoryEventTypeSchema),
        includeAuthor: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'false',
          ),
          v.metadata({ default: false }),
        ),
        includeBook: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'false',
          ),
          v.metadata({ default: false }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/history/author',
    describeRoute({
      tags: ['History'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(HistoryResourceSchema)) },
            'application/json': { schema: resolver(v.array(HistoryResourceSchema)) },
            'text/json': { schema: resolver(v.array(HistoryResourceSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      v.object({
        authorId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({
              type: 'integer',
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        bookId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({
              type: 'integer',
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        eventType: v.optional(EntityHistoryEventTypeSchema),
        includeAuthor: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'false',
          ),
          v.metadata({ default: false }),
        ),
        includeBook: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'false',
          ),
          v.metadata({ default: false }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/history/failed/:id',
    describeRoute({ tags: ['History'], responses: { '200': { description: 'OK' } } }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/config/host',
    describeRoute({
      tags: ['HostConfig'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(HostConfigResourceSchema) },
            'application/json': { schema: resolver(HostConfigResourceSchema) },
            'text/json': { schema: resolver(HostConfigResourceSchema) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/config/host/:id',
    describeRoute({
      tags: ['HostConfig'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(HostConfigResourceSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/config/host/:id',
    describeRoute({
      tags: ['HostConfig'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(HostConfigResourceSchema) },
            'application/json': { schema: resolver(HostConfigResourceSchema) },
            'text/json': { schema: resolver(HostConfigResourceSchema) },
          },
        },
      },
    }),
    validator('param', v.object({ id: v.string() })),
    validator('json', HostConfigResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/importlist',
    describeRoute({
      tags: ['ImportList'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(v.array(ImportListResourceSchema)) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/importlist',
    describeRoute({
      tags: ['ImportList'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(ImportListResourceSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        forceSave: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'false',
          ),
          v.metadata({ default: false }),
        ),
      }),
    ),
    validator('json', ImportListResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/importlist/:id',
    describeRoute({
      tags: ['ImportList'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(ImportListResourceSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/importlist/:id',
    describeRoute({
      tags: ['ImportList'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(ImportListResourceSchema) } },
        },
      },
    }),
    validator('param', v.object({ id: v.string() })),
    validator(
      'query',
      v.object({
        forceSave: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'false',
          ),
          v.metadata({ default: false }),
        ),
      }),
    ),
    validator('json', ImportListResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/importlist/:id',
    describeRoute({ tags: ['ImportList'], responses: { '200': { description: 'OK' } } }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/importlist/bulk',
    describeRoute({
      tags: ['ImportList'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(ImportListResourceSchema) } },
        },
      },
    }),
    validator('json', ImportListBulkResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/importlist/bulk',
    describeRoute({ tags: ['ImportList'], responses: { '200': { description: 'OK' } } }),
    validator('json', ImportListBulkResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/importlist/schema',
    describeRoute({
      tags: ['ImportList'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(v.array(ImportListResourceSchema)) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/importlist/test',
    describeRoute({ tags: ['ImportList'], responses: { '200': { description: 'OK' } } }),
    validator(
      'query',
      v.object({
        forceTest: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'false',
          ),
          v.metadata({ default: false }),
        ),
      }),
    ),
    validator('json', ImportListResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/importlist/testall',
    describeRoute({ tags: ['ImportList'], responses: { '200': { description: 'OK' } } }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/importlist/action/:name',
    describeRoute({ tags: ['ImportList'], responses: { '200': { description: 'OK' } } }),
    validator('param', v.object({ name: v.string() })),
    validator('json', ImportListResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/importlistexclusion',
    describeRoute({
      tags: ['ImportListExclusion'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(ImportListExclusionResourceSchema)) },
            'application/json': { schema: resolver(v.array(ImportListExclusionResourceSchema)) },
            'text/json': { schema: resolver(v.array(ImportListExclusionResourceSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/importlistexclusion',
    describeRoute({
      tags: ['ImportListExclusion'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(ImportListExclusionResourceSchema) },
            'application/json': { schema: resolver(ImportListExclusionResourceSchema) },
            'text/json': { schema: resolver(ImportListExclusionResourceSchema) },
          },
        },
      },
    }),
    validator('json', ImportListExclusionResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/importlistexclusion/:id',
    describeRoute({
      tags: ['ImportListExclusion'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(ImportListExclusionResourceSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/importlistexclusion/:id',
    describeRoute({
      tags: ['ImportListExclusion'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(ImportListExclusionResourceSchema) },
            'application/json': { schema: resolver(ImportListExclusionResourceSchema) },
            'text/json': { schema: resolver(ImportListExclusionResourceSchema) },
          },
        },
      },
    }),
    validator('param', v.object({ id: v.string() })),
    validator('json', ImportListExclusionResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/importlistexclusion/:id',
    describeRoute({ tags: ['ImportListExclusion'], responses: { '200': { description: 'OK' } } }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/indexer',
    describeRoute({
      tags: ['Indexer'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(v.array(IndexerResourceSchema)) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/indexer',
    describeRoute({
      tags: ['Indexer'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(IndexerResourceSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        forceSave: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'false',
          ),
          v.metadata({ default: false }),
        ),
      }),
    ),
    validator('json', IndexerResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/indexer/:id',
    describeRoute({
      tags: ['Indexer'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(IndexerResourceSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/indexer/:id',
    describeRoute({
      tags: ['Indexer'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(IndexerResourceSchema) } },
        },
      },
    }),
    validator('param', v.object({ id: v.string() })),
    validator(
      'query',
      v.object({
        forceSave: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'false',
          ),
          v.metadata({ default: false }),
        ),
      }),
    ),
    validator('json', IndexerResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/indexer/:id',
    describeRoute({ tags: ['Indexer'], responses: { '200': { description: 'OK' } } }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/indexer/bulk',
    describeRoute({
      tags: ['Indexer'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(IndexerResourceSchema) } },
        },
      },
    }),
    validator('json', IndexerBulkResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/indexer/bulk',
    describeRoute({ tags: ['Indexer'], responses: { '200': { description: 'OK' } } }),
    validator('json', IndexerBulkResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/indexer/schema',
    describeRoute({
      tags: ['Indexer'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(v.array(IndexerResourceSchema)) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/indexer/test',
    describeRoute({ tags: ['Indexer'], responses: { '200': { description: 'OK' } } }),
    validator(
      'query',
      v.object({
        forceTest: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'false',
          ),
          v.metadata({ default: false }),
        ),
      }),
    ),
    validator('json', IndexerResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/indexer/testall',
    describeRoute({ tags: ['Indexer'], responses: { '200': { description: 'OK' } } }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/indexer/action/:name',
    describeRoute({ tags: ['Indexer'], responses: { '200': { description: 'OK' } } }),
    validator('param', v.object({ name: v.string() })),
    validator('json', IndexerResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/config/indexer',
    describeRoute({
      tags: ['IndexerConfig'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(IndexerConfigResourceSchema) },
            'application/json': { schema: resolver(IndexerConfigResourceSchema) },
            'text/json': { schema: resolver(IndexerConfigResourceSchema) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/config/indexer/:id',
    describeRoute({
      tags: ['IndexerConfig'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(IndexerConfigResourceSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/config/indexer/:id',
    describeRoute({
      tags: ['IndexerConfig'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(IndexerConfigResourceSchema) },
            'application/json': { schema: resolver(IndexerConfigResourceSchema) },
            'text/json': { schema: resolver(IndexerConfigResourceSchema) },
          },
        },
      },
    }),
    validator('param', v.object({ id: v.string() })),
    validator('json', IndexerConfigResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/indexerflag',
    describeRoute({
      tags: ['IndexerFlag'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(IndexerFlagResourceSchema)) },
            'application/json': { schema: resolver(v.array(IndexerFlagResourceSchema)) },
            'text/json': { schema: resolver(v.array(IndexerFlagResourceSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/language',
    describeRoute({
      tags: ['Language'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(LanguageResourceSchema)) },
            'application/json': { schema: resolver(v.array(LanguageResourceSchema)) },
            'text/json': { schema: resolver(v.array(LanguageResourceSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/language/:id',
    describeRoute({
      tags: ['Language'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(LanguageResourceSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/localization',
    describeRoute({
      tags: ['Localization'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.string()) },
            'application/json': { schema: resolver(v.string()) },
            'text/json': { schema: resolver(v.string()) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/log',
    describeRoute({
      tags: ['Log'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(LogResourcePagingResourceSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        pageSize: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        sortKey: v.optional(v.string()),
        sortDirection: v.optional(SortDirectionSchema),
        level: v.optional(v.string()),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/log/file',
    describeRoute({
      tags: ['LogFile'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(LogFileResourceSchema)) },
            'application/json': { schema: resolver(v.array(LogFileResourceSchema)) },
            'text/json': { schema: resolver(v.array(LogFileResourceSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/log/file/:filename',
    describeRoute({ tags: ['LogFile'], responses: { '200': { description: 'OK' } } }),
    validator('param', v.object({ filename: v.pipe(v.string(), v.regex(/[-.a-zA-Z0-9]+?\.txt/)) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/manualimport',
    describeRoute({
      tags: ['ManualImport'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(ManualImportResourceSchema)) },
            'application/json': { schema: resolver(v.array(ManualImportResourceSchema)) },
            'text/json': { schema: resolver(v.array(ManualImportResourceSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      v.object({
        folder: v.optional(v.string()),
        downloadId: v.optional(v.string()),
        authorId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({
              type: 'integer',
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        filterExistingFiles: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'true',
          ),
          v.metadata({ default: true }),
        ),
        replaceExistingFiles: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'true',
          ),
          v.metadata({ default: true }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/manualimport',
    describeRoute({ tags: ['ManualImport'], responses: { '200': { description: 'OK' } } }),
    validator('json', v.array(ManualImportUpdateResourceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/mediacover/author/:authorId/:filename',
    describeRoute({ tags: ['MediaCover'], responses: { '200': { description: 'OK' } } }),
    validator(
      'param',
      v.object({
        authorId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        filename: v.pipe(v.string(), v.regex(/(.+)\.(jpg|png|gif)/)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/mediacover/book/:bookId/:filename',
    describeRoute({ tags: ['MediaCover'], responses: { '200': { description: 'OK' } } }),
    validator(
      'param',
      v.object({
        bookId: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        filename: v.pipe(v.string(), v.regex(/(.+)\.(jpg|png|gif)/)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/config/mediamanagement',
    describeRoute({
      tags: ['MediaManagementConfig'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(MediaManagementConfigResourceSchema) },
            'application/json': { schema: resolver(MediaManagementConfigResourceSchema) },
            'text/json': { schema: resolver(MediaManagementConfigResourceSchema) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/config/mediamanagement/:id',
    describeRoute({
      tags: ['MediaManagementConfig'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(MediaManagementConfigResourceSchema) },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/config/mediamanagement/:id',
    describeRoute({
      tags: ['MediaManagementConfig'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(MediaManagementConfigResourceSchema) },
            'application/json': { schema: resolver(MediaManagementConfigResourceSchema) },
            'text/json': { schema: resolver(MediaManagementConfigResourceSchema) },
          },
        },
      },
    }),
    validator('param', v.object({ id: v.string() })),
    validator('json', MediaManagementConfigResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/metadata',
    describeRoute({
      tags: ['Metadata'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(v.array(MetadataResourceSchema)) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/metadata',
    describeRoute({
      tags: ['Metadata'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(MetadataResourceSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        forceSave: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'false',
          ),
          v.metadata({ default: false }),
        ),
      }),
    ),
    validator('json', MetadataResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/metadata/:id',
    describeRoute({
      tags: ['Metadata'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(MetadataResourceSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/metadata/:id',
    describeRoute({
      tags: ['Metadata'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(MetadataResourceSchema) } },
        },
      },
    }),
    validator('param', v.object({ id: v.string() })),
    validator(
      'query',
      v.object({
        forceSave: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'false',
          ),
          v.metadata({ default: false }),
        ),
      }),
    ),
    validator('json', MetadataResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/metadata/:id',
    describeRoute({ tags: ['Metadata'], responses: { '200': { description: 'OK' } } }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/metadata/schema',
    describeRoute({
      tags: ['Metadata'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(v.array(MetadataResourceSchema)) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/metadata/test',
    describeRoute({ tags: ['Metadata'], responses: { '200': { description: 'OK' } } }),
    validator(
      'query',
      v.object({
        forceTest: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'false',
          ),
          v.metadata({ default: false }),
        ),
      }),
    ),
    validator('json', MetadataResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/metadata/testall',
    describeRoute({ tags: ['Metadata'], responses: { '200': { description: 'OK' } } }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/metadata/action/:name',
    describeRoute({ tags: ['Metadata'], responses: { '200': { description: 'OK' } } }),
    validator('param', v.object({ name: v.string() })),
    validator('json', MetadataResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/metadataprofile',
    describeRoute({
      tags: ['MetadataProfile'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(MetadataProfileResourceSchema)) },
            'application/json': { schema: resolver(v.array(MetadataProfileResourceSchema)) },
            'text/json': { schema: resolver(v.array(MetadataProfileResourceSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/metadataprofile',
    describeRoute({
      tags: ['MetadataProfile'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(MetadataProfileResourceSchema) },
            'application/json': { schema: resolver(MetadataProfileResourceSchema) },
            'text/json': { schema: resolver(MetadataProfileResourceSchema) },
          },
        },
      },
    }),
    validator('json', MetadataProfileResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/metadataprofile/:id',
    describeRoute({
      tags: ['MetadataProfile'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(MetadataProfileResourceSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/metadataprofile/:id',
    describeRoute({
      tags: ['MetadataProfile'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(MetadataProfileResourceSchema) },
            'application/json': { schema: resolver(MetadataProfileResourceSchema) },
            'text/json': { schema: resolver(MetadataProfileResourceSchema) },
          },
        },
      },
    }),
    validator('param', v.object({ id: v.string() })),
    validator('json', MetadataProfileResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/metadataprofile/:id',
    describeRoute({ tags: ['MetadataProfile'], responses: { '200': { description: 'OK' } } }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/metadataprofile/schema',
    describeRoute({
      tags: ['MetadataProfileSchema'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(MetadataProfileResourceSchema) },
            'application/json': { schema: resolver(MetadataProfileResourceSchema) },
            'text/json': { schema: resolver(MetadataProfileResourceSchema) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/config/metadataprovider',
    describeRoute({
      tags: ['MetadataProviderConfig'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(MetadataProviderConfigResourceSchema) },
            'application/json': { schema: resolver(MetadataProviderConfigResourceSchema) },
            'text/json': { schema: resolver(MetadataProviderConfigResourceSchema) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/config/metadataprovider/:id',
    describeRoute({
      tags: ['MetadataProviderConfig'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(MetadataProviderConfigResourceSchema) },
          },
        },
      },
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/config/metadataprovider/:id',
    describeRoute({
      tags: ['MetadataProviderConfig'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(MetadataProviderConfigResourceSchema) },
            'application/json': { schema: resolver(MetadataProviderConfigResourceSchema) },
            'text/json': { schema: resolver(MetadataProviderConfigResourceSchema) },
          },
        },
      },
    }),
    validator('param', v.object({ id: v.string() })),
    validator('json', MetadataProviderConfigResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/wanted/missing',
    describeRoute({
      tags: ['Missing'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(BookResourcePagingResourceSchema) },
            'application/json': { schema: resolver(BookResourcePagingResourceSchema) },
            'text/json': { schema: resolver(BookResourcePagingResourceSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        pageSize: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        sortKey: v.optional(v.string()),
        sortDirection: v.optional(SortDirectionSchema),
        includeAuthor: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'false',
          ),
          v.metadata({ default: false }),
        ),
        monitored: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'true',
          ),
          v.metadata({ default: true }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/wanted/missing/:id',
    describeRoute({
      tags: ['Missing'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(BookResourceSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/config/naming',
    describeRoute({
      tags: ['NamingConfig'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(NamingConfigResourceSchema) },
            'application/json': { schema: resolver(NamingConfigResourceSchema) },
            'text/json': { schema: resolver(NamingConfigResourceSchema) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/config/naming/:id',
    describeRoute({
      tags: ['NamingConfig'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(NamingConfigResourceSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/config/naming/:id',
    describeRoute({
      tags: ['NamingConfig'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(NamingConfigResourceSchema) },
            'application/json': { schema: resolver(NamingConfigResourceSchema) },
            'text/json': { schema: resolver(NamingConfigResourceSchema) },
          },
        },
      },
    }),
    validator('param', v.object({ id: v.string() })),
    validator('json', NamingConfigResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/config/naming/examples',
    describeRoute({ tags: ['NamingConfig'], responses: { '200': { description: 'OK' } } }),
    validator(
      'query',
      v.partial(
        v.object({
          renameBooks: v.pipe(
            v.string(),
            v.metadata({ type: 'boolean' }),
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
          ),
          replaceIllegalCharacters: v.pipe(
            v.string(),
            v.metadata({ type: 'boolean' }),
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
          ),
          colonReplacementFormat: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({
              type: 'integer',
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          standardBookFormat: v.string(),
          authorFolderFormat: v.string(),
          includeAuthorName: v.pipe(
            v.string(),
            v.metadata({ type: 'boolean' }),
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
          ),
          includeBookTitle: v.pipe(
            v.string(),
            v.metadata({ type: 'boolean' }),
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
          ),
          includeQuality: v.pipe(
            v.string(),
            v.metadata({ type: 'boolean' }),
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
          ),
          replaceSpaces: v.pipe(
            v.string(),
            v.metadata({ type: 'boolean' }),
            v.pipe(
              v.string(),
              v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
              v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
            ),
          ),
          separator: v.string(),
          numberStyle: v.string(),
          id: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({
              type: 'integer',
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          resourceName: v.string(),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/notification',
    describeRoute({
      tags: ['Notification'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(v.array(NotificationResourceSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/notification',
    describeRoute({
      tags: ['Notification'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(NotificationResourceSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        forceSave: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'false',
          ),
          v.metadata({ default: false }),
        ),
      }),
    ),
    validator('json', NotificationResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/notification/:id',
    describeRoute({
      tags: ['Notification'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(NotificationResourceSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/notification/:id',
    describeRoute({
      tags: ['Notification'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(NotificationResourceSchema) } },
        },
      },
    }),
    validator('param', v.object({ id: v.string() })),
    validator(
      'query',
      v.object({
        forceSave: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'false',
          ),
          v.metadata({ default: false }),
        ),
      }),
    ),
    validator('json', NotificationResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/notification/:id',
    describeRoute({ tags: ['Notification'], responses: { '200': { description: 'OK' } } }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/notification/schema',
    describeRoute({
      tags: ['Notification'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(v.array(NotificationResourceSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/notification/test',
    describeRoute({ tags: ['Notification'], responses: { '200': { description: 'OK' } } }),
    validator(
      'query',
      v.object({
        forceTest: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'false',
          ),
          v.metadata({ default: false }),
        ),
      }),
    ),
    validator('json', NotificationResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/notification/testall',
    describeRoute({ tags: ['Notification'], responses: { '200': { description: 'OK' } } }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/notification/action/:name',
    describeRoute({ tags: ['Notification'], responses: { '200': { description: 'OK' } } }),
    validator('param', v.object({ name: v.string() })),
    validator('json', NotificationResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/parse',
    describeRoute({
      tags: ['Parse'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(ParseResourceSchema) },
            'application/json': { schema: resolver(ParseResourceSchema) },
            'text/json': { schema: resolver(ParseResourceSchema) },
          },
        },
      },
    }),
    validator('query', v.partial(v.object({ title: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/qualitydefinition/:id',
    describeRoute({
      tags: ['QualityDefinition'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(QualityDefinitionResourceSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/qualitydefinition/:id',
    describeRoute({
      tags: ['QualityDefinition'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(QualityDefinitionResourceSchema) },
            'application/json': { schema: resolver(QualityDefinitionResourceSchema) },
            'text/json': { schema: resolver(QualityDefinitionResourceSchema) },
          },
        },
      },
    }),
    validator('param', v.object({ id: v.string() })),
    validator('json', QualityDefinitionResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/qualitydefinition',
    describeRoute({
      tags: ['QualityDefinition'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(QualityDefinitionResourceSchema)) },
            'application/json': { schema: resolver(v.array(QualityDefinitionResourceSchema)) },
            'text/json': { schema: resolver(v.array(QualityDefinitionResourceSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/qualitydefinition/update',
    describeRoute({ tags: ['QualityDefinition'], responses: { '200': { description: 'OK' } } }),
    validator('json', v.array(QualityDefinitionResourceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/qualityprofile',
    describeRoute({
      tags: ['QualityProfile'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(QualityProfileResourceSchema)) },
            'application/json': { schema: resolver(v.array(QualityProfileResourceSchema)) },
            'text/json': { schema: resolver(v.array(QualityProfileResourceSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/qualityprofile',
    describeRoute({
      tags: ['QualityProfile'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(QualityProfileResourceSchema) },
            'application/json': { schema: resolver(QualityProfileResourceSchema) },
            'text/json': { schema: resolver(QualityProfileResourceSchema) },
          },
        },
      },
    }),
    validator('json', QualityProfileResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/qualityprofile/:id',
    describeRoute({
      tags: ['QualityProfile'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(QualityProfileResourceSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/qualityprofile/:id',
    describeRoute({
      tags: ['QualityProfile'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(QualityProfileResourceSchema) },
            'application/json': { schema: resolver(QualityProfileResourceSchema) },
            'text/json': { schema: resolver(QualityProfileResourceSchema) },
          },
        },
      },
    }),
    validator('param', v.object({ id: v.string() })),
    validator('json', QualityProfileResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/qualityprofile/:id',
    describeRoute({ tags: ['QualityProfile'], responses: { '200': { description: 'OK' } } }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/qualityprofile/schema',
    describeRoute({
      tags: ['QualityProfileSchema'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(QualityProfileResourceSchema) },
            'application/json': { schema: resolver(QualityProfileResourceSchema) },
            'text/json': { schema: resolver(QualityProfileResourceSchema) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/queue/:id',
    describeRoute({ tags: ['Queue'], responses: { '200': { description: 'OK' } } }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    validator(
      'query',
      v.object({
        removeFromClient: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'true',
          ),
          v.metadata({ default: true }),
        ),
        blocklist: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'false',
          ),
          v.metadata({ default: false }),
        ),
        skipRedownload: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'false',
          ),
          v.metadata({ default: false }),
        ),
        changeCategory: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'false',
          ),
          v.metadata({ default: false }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/queue/bulk',
    describeRoute({ tags: ['Queue'], responses: { '200': { description: 'OK' } } }),
    validator(
      'query',
      v.object({
        removeFromClient: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'true',
          ),
          v.metadata({ default: true }),
        ),
        blocklist: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'false',
          ),
          v.metadata({ default: false }),
        ),
        skipRedownload: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'false',
          ),
          v.metadata({ default: false }),
        ),
        changeCategory: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'false',
          ),
          v.metadata({ default: false }),
        ),
      }),
    ),
    validator('json', QueueBulkResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/queue',
    describeRoute({
      tags: ['Queue'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(QueueResourcePagingResourceSchema) } },
        },
      },
    }),
    validator(
      'query',
      v.object({
        page: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '1',
          ),
          v.metadata({ default: 1 }),
        ),
        pageSize: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.regex(/^-?(?:0|[1-9]\d*)$/),
              v.metadata({
                type: 'integer',
                format: 'int32',
                minimum: -2147483648,
                maximum: 2147483647,
              }),
              v.transform((input) => Number(input)),
              v.number(),
              v.safeInteger(),
              v.minValue(-2147483648),
              v.maxValue(2147483647),
            ),
            '10',
          ),
          v.metadata({ default: 10 }),
        ),
        sortKey: v.optional(v.string()),
        sortDirection: v.optional(SortDirectionSchema),
        includeUnknownAuthorItems: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'false',
          ),
          v.metadata({ default: false }),
        ),
        includeAuthor: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'false',
          ),
          v.metadata({ default: false }),
        ),
        includeBook: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'false',
          ),
          v.metadata({ default: false }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/queue/grab/:id',
    describeRoute({ tags: ['QueueAction'], responses: { '200': { description: 'OK' } } }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/queue/grab/bulk',
    describeRoute({ tags: ['QueueAction'], responses: { '200': { description: 'OK' } } }),
    validator('json', QueueBulkResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/queue/details',
    describeRoute({
      tags: ['QueueDetails'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(QueueResourceSchema)) },
            'application/json': { schema: resolver(v.array(QueueResourceSchema)) },
            'text/json': { schema: resolver(v.array(QueueResourceSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      v.object({
        authorId: v.optional(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({
              type: 'integer',
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        ),
        bookIds: v.optional(
          v.pipe(
            v.unknown(),
            v.metadata({ type: 'array', items: { type: 'integer', format: 'int32' } }),
            v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
            v.array(
              v.pipe(
                v.string(),
                v.regex(/^-?(?:0|[1-9]\d*)$/),
                v.metadata({
                  type: 'integer',
                  format: 'int32',
                  minimum: -2147483648,
                  maximum: 2147483647,
                }),
                v.transform((input) => Number(input)),
                v.number(),
                v.safeInteger(),
                v.minValue(-2147483648),
                v.maxValue(2147483647),
              ),
            ),
          ),
        ),
        includeAuthor: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'false',
          ),
          v.metadata({ default: false }),
        ),
        includeBook: v.pipe(
          v.optional(
            v.pipe(
              v.string(),
              v.metadata({ type: 'boolean' }),
              v.pipe(
                v.string(),
                v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
              ),
            ),
            'true',
          ),
          v.metadata({ default: true }),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/queue/status',
    describeRoute({
      tags: ['QueueStatus'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(QueueStatusResourceSchema) },
            'application/json': { schema: resolver(QueueStatusResourceSchema) },
            'text/json': { schema: resolver(QueueStatusResourceSchema) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/release',
    describeRoute({
      tags: ['Release'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(ReleaseResourceSchema)) },
            'application/json': { schema: resolver(v.array(ReleaseResourceSchema)) },
            'text/json': { schema: resolver(v.array(ReleaseResourceSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          bookId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({
              type: 'integer',
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          authorId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({
              type: 'integer',
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/release',
    describeRoute({
      tags: ['Release'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(ReleaseResourceSchema) },
            'application/json': { schema: resolver(ReleaseResourceSchema) },
            'text/json': { schema: resolver(ReleaseResourceSchema) },
          },
        },
      },
    }),
    validator('json', ReleaseResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/releaseprofile',
    describeRoute({
      tags: ['ReleaseProfile'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(ReleaseProfileResourceSchema)) },
            'application/json': { schema: resolver(v.array(ReleaseProfileResourceSchema)) },
            'text/json': { schema: resolver(v.array(ReleaseProfileResourceSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/releaseprofile',
    describeRoute({
      tags: ['ReleaseProfile'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(ReleaseProfileResourceSchema) },
            'application/json': { schema: resolver(ReleaseProfileResourceSchema) },
            'text/json': { schema: resolver(ReleaseProfileResourceSchema) },
          },
        },
      },
    }),
    validator('json', ReleaseProfileResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/releaseprofile/:id',
    describeRoute({
      tags: ['ReleaseProfile'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(ReleaseProfileResourceSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/releaseprofile/:id',
    describeRoute({
      tags: ['ReleaseProfile'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(ReleaseProfileResourceSchema) },
            'application/json': { schema: resolver(ReleaseProfileResourceSchema) },
            'text/json': { schema: resolver(ReleaseProfileResourceSchema) },
          },
        },
      },
    }),
    validator('param', v.object({ id: v.string() })),
    validator('json', ReleaseProfileResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/releaseprofile/:id',
    describeRoute({ tags: ['ReleaseProfile'], responses: { '200': { description: 'OK' } } }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/release/push',
    describeRoute({
      tags: ['ReleasePush'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(ReleaseResourceSchema) },
            'application/json': { schema: resolver(ReleaseResourceSchema) },
            'text/json': { schema: resolver(ReleaseResourceSchema) },
          },
        },
      },
    }),
    validator('json', ReleaseResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/remotepathmapping',
    describeRoute({
      tags: ['RemotePathMapping'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(v.array(RemotePathMappingResourceSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/remotepathmapping',
    describeRoute({
      tags: ['RemotePathMapping'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(RemotePathMappingResourceSchema) },
            'application/json': { schema: resolver(RemotePathMappingResourceSchema) },
            'text/json': { schema: resolver(RemotePathMappingResourceSchema) },
          },
        },
      },
    }),
    validator('json', RemotePathMappingResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/remotepathmapping/:id',
    describeRoute({
      tags: ['RemotePathMapping'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(RemotePathMappingResourceSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/remotepathmapping/:id',
    describeRoute({
      tags: ['RemotePathMapping'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(RemotePathMappingResourceSchema) },
            'application/json': { schema: resolver(RemotePathMappingResourceSchema) },
            'text/json': { schema: resolver(RemotePathMappingResourceSchema) },
          },
        },
      },
    }),
    validator('param', v.object({ id: v.string() })),
    validator('json', RemotePathMappingResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/remotepathmapping/:id',
    describeRoute({ tags: ['RemotePathMapping'], responses: { '200': { description: 'OK' } } }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/rename',
    describeRoute({
      tags: ['RenameBook'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(RenameBookResourceSchema)) },
            'application/json': { schema: resolver(v.array(RenameBookResourceSchema)) },
            'text/json': { schema: resolver(v.array(RenameBookResourceSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          authorId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({
              type: 'integer',
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          bookId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({
              type: 'integer',
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/retag',
    describeRoute({
      tags: ['RetagBook'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(RetagBookResourceSchema)) },
            'application/json': { schema: resolver(v.array(RetagBookResourceSchema)) },
            'text/json': { schema: resolver(v.array(RetagBookResourceSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          authorId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({
              type: 'integer',
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
          bookId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({
              type: 'integer',
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/rootfolder',
    describeRoute({
      tags: ['RootFolder'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(RootFolderResourceSchema)) },
            'application/json': { schema: resolver(v.array(RootFolderResourceSchema)) },
            'text/json': { schema: resolver(v.array(RootFolderResourceSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/rootfolder',
    describeRoute({
      tags: ['RootFolder'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(RootFolderResourceSchema) },
            'application/json': { schema: resolver(RootFolderResourceSchema) },
            'text/json': { schema: resolver(RootFolderResourceSchema) },
          },
        },
      },
    }),
    validator('json', RootFolderResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/rootfolder/:id',
    describeRoute({
      tags: ['RootFolder'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(RootFolderResourceSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/rootfolder/:id',
    describeRoute({
      tags: ['RootFolder'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(RootFolderResourceSchema) },
            'application/json': { schema: resolver(RootFolderResourceSchema) },
            'text/json': { schema: resolver(RootFolderResourceSchema) },
          },
        },
      },
    }),
    validator('param', v.object({ id: v.string() })),
    validator('json', RootFolderResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/rootfolder/:id',
    describeRoute({ tags: ['RootFolder'], responses: { '200': { description: 'OK' } } }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/search',
    describeRoute({ tags: ['Search'], responses: { '200': { description: 'OK' } } }),
    validator('query', v.partial(v.object({ term: v.string() }))),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/series',
    describeRoute({
      tags: ['Series'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(SeriesResourceSchema)) },
            'application/json': { schema: resolver(v.array(SeriesResourceSchema)) },
            'text/json': { schema: resolver(v.array(SeriesResourceSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      v.partial(
        v.object({
          authorId: v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)$/),
            v.metadata({
              type: 'integer',
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.safeInteger(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
          ),
        }),
      ),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/system/status',
    describeRoute({
      tags: ['System'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(SystemResourceSchema) },
            'application/json': { schema: resolver(SystemResourceSchema) },
            'text/json': { schema: resolver(SystemResourceSchema) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/system/routes',
    describeRoute({ tags: ['System'], responses: { '200': { description: 'OK' } } }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/system/routes/duplicate',
    describeRoute({ tags: ['System'], responses: { '200': { description: 'OK' } } }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/system/shutdown',
    describeRoute({ tags: ['System'], responses: { '200': { description: 'OK' } } }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/system/restart',
    describeRoute({ tags: ['System'], responses: { '200': { description: 'OK' } } }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tag',
    describeRoute({
      tags: ['Tag'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(TagResourceSchema)) },
            'application/json': { schema: resolver(v.array(TagResourceSchema)) },
            'text/json': { schema: resolver(v.array(TagResourceSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/tag',
    describeRoute({
      tags: ['Tag'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(TagResourceSchema) },
            'application/json': { schema: resolver(TagResourceSchema) },
            'text/json': { schema: resolver(TagResourceSchema) },
          },
        },
      },
    }),
    validator('json', TagResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tag/:id',
    describeRoute({
      tags: ['Tag'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(TagResourceSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/tag/:id',
    describeRoute({
      tags: ['Tag'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(TagResourceSchema) },
            'application/json': { schema: resolver(TagResourceSchema) },
            'text/json': { schema: resolver(TagResourceSchema) },
          },
        },
      },
    }),
    validator('param', v.object({ id: v.string() })),
    validator('json', TagResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/tag/:id',
    describeRoute({ tags: ['Tag'], responses: { '200': { description: 'OK' } } }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tag/detail',
    describeRoute({
      tags: ['TagDetails'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(TagDetailsResourceSchema)) },
            'application/json': { schema: resolver(v.array(TagDetailsResourceSchema)) },
            'text/json': { schema: resolver(v.array(TagDetailsResourceSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tag/detail/:id',
    describeRoute({
      tags: ['TagDetails'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(TagDetailsResourceSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/system/task',
    describeRoute({
      tags: ['Task'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(TaskResourceSchema)) },
            'application/json': { schema: resolver(v.array(TaskResourceSchema)) },
            'text/json': { schema: resolver(v.array(TaskResourceSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/system/task/:id',
    describeRoute({
      tags: ['Task'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(TaskResourceSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/config/ui/:id',
    describeRoute({
      tags: ['UiConfig'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(UiConfigResourceSchema) } },
        },
      },
    }),
    validator(
      'param',
      v.object({
        id: v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({
            type: 'integer',
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/config/ui/:id',
    describeRoute({
      tags: ['UiConfig'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(UiConfigResourceSchema) },
            'application/json': { schema: resolver(UiConfigResourceSchema) },
            'text/json': { schema: resolver(UiConfigResourceSchema) },
          },
        },
      },
    }),
    validator('param', v.object({ id: v.string() })),
    validator('json', UiConfigResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/config/ui',
    describeRoute({
      tags: ['UiConfig'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(UiConfigResourceSchema) },
            'application/json': { schema: resolver(UiConfigResourceSchema) },
            'text/json': { schema: resolver(UiConfigResourceSchema) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/update',
    describeRoute({
      tags: ['Update'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(UpdateResourceSchema)) },
            'application/json': { schema: resolver(v.array(UpdateResourceSchema)) },
            'text/json': { schema: resolver(v.array(UpdateResourceSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/log/file/update',
    describeRoute({
      tags: ['UpdateLogFile'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(v.array(LogFileResourceSchema)) },
            'application/json': { schema: resolver(v.array(LogFileResourceSchema)) },
            'text/json': { schema: resolver(v.array(LogFileResourceSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/log/file/update/:filename',
    describeRoute({ tags: ['UpdateLogFile'], responses: { '200': { description: 'OK' } } }),
    validator('param', v.object({ filename: v.pipe(v.string(), v.regex(/[-.a-zA-Z0-9]+?\.txt/)) })),
    (c) => { throw new Error('Not implemented') },
  )
