import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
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
            'text/plain': { schema: resolver(type(AuthorResourceSchema).array()) },
            'application/json': { schema: resolver(type(AuthorResourceSchema).array()) },
            'text/json': { schema: resolver(type(AuthorResourceSchema).array()) },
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    validator('param', type({ id: 'string' })),
    validator(
      'query',
      type({
        'moveFiles?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator(
      'query',
      type({
        'deleteFiles?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'addImportListExclusion?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
    validator('query', type({ 'term?': 'string' })),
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
            'text/plain': { schema: resolver(type(BackupResourceSchema).array()) },
            'application/json': { schema: resolver(type(BackupResourceSchema).array()) },
            'text/json': { schema: resolver(type(BackupResourceSchema).array()) },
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/system/backup/restore/:id',
    describeRoute({ tags: ['Backup'], responses: { '200': { description: 'OK' } } }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'sortKey?': 'string',
        'sortDirection?': SortDirectionSchema,
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/blocklist/:id',
    describeRoute({ tags: ['Blocklist'], responses: { '200': { description: 'OK' } } }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
            'text/plain': { schema: resolver(type(BookResourceSchema).array()) },
            'application/json': { schema: resolver(type(BookResourceSchema).array()) },
            'text/json': { schema: resolver(type(BookResourceSchema).array()) },
          },
        },
      },
    }),
    validator(
      'query',
      type({
        'authorId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'bookIds?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          ).array(),
        ),
        'titleSlug?': 'string',
        'includeAllAuthorBooks?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    validator('param', type({ id: 'string' })),
    validator('json', BookResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/book/:id',
    describeRoute({ tags: ['Book'], responses: { '200': { description: 'OK' } } }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator(
      'query',
      type({
        'deleteFiles?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'addImportListExclusion?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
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
            'text/plain': { schema: resolver(type(BookFileResourceSchema).array()) },
            'application/json': { schema: resolver(type(BookFileResourceSchema).array()) },
            'text/json': { schema: resolver(type(BookFileResourceSchema).array()) },
          },
        },
      },
    }),
    validator(
      'query',
      type({
        'authorId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'bookFileIds?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          ).array(),
        ),
        'bookId?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          ).array(),
        ),
        'unmapped?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
          /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    validator('param', type({ id: 'string' })),
    validator('json', BookFileResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/bookfile/:id',
    describeRoute({ tags: ['BookFile'], responses: { '200': { description: 'OK' } } }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    validator('query', type({ 'term?': 'string' })),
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
            'text/plain': { schema: resolver(type(BookResourceSchema).array()) },
            'application/json': { schema: resolver(type(BookResourceSchema).array()) },
            'text/json': { schema: resolver(type(BookResourceSchema).array()) },
          },
        },
      },
    }),
    validator(
      'query',
      type({
        'start?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'end?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'unmonitored?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeAuthor?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
            'text/plain': { schema: resolver(type(CommandResourceSchema).array()) },
            'application/json': { schema: resolver(type(CommandResourceSchema).array()) },
            'text/json': { schema: resolver(type(CommandResourceSchema).array()) },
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/command/:id',
    describeRoute({ tags: ['Command'], responses: { '200': { description: 'OK' } } }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
            'text/plain': { schema: resolver(type(CustomFilterResourceSchema).array()) },
            'application/json': { schema: resolver(type(CustomFilterResourceSchema).array()) },
            'text/json': { schema: resolver(type(CustomFilterResourceSchema).array()) },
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    validator('param', type({ id: 'string' })),
    validator('json', CustomFilterResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/customfilter/:id',
    describeRoute({ tags: ['CustomFilter'], responses: { '200': { description: 'OK' } } }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
            'application/json': { schema: resolver(type(CustomFormatResourceSchema).array()) },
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    validator('param', type({ id: 'string' })),
    validator('json', CustomFormatResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/customformat/:id',
    describeRoute({ tags: ['CustomFormat'], responses: { '200': { description: 'OK' } } }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'sortKey?': 'string',
        'sortDirection?': SortDirectionSchema,
        'includeAuthor?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'monitored?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
            'text/plain': { schema: resolver(type(DelayProfileResourceSchema).array()) },
            'application/json': { schema: resolver(type(DelayProfileResourceSchema).array()) },
            'text/json': { schema: resolver(type(DelayProfileResourceSchema).array()) },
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    validator('param', type({ id: 'string' })),
    validator('json', DelayProfileResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/delayprofile/:id',
    describeRoute({ tags: ['DelayProfile'], responses: { '200': { description: 'OK' } } }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/delayprofile/reorder/:id',
    describeRoute({ tags: ['DelayProfile'], responses: { '200': { description: 'OK' } } }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator(
      'query',
      type({
        'afterId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    validator('param', type({ id: 'string' })),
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
            'text/plain': { schema: resolver(type(DiskSpaceResourceSchema).array()) },
            'application/json': { schema: resolver(type(DiskSpaceResourceSchema).array()) },
            'text/json': { schema: resolver(type(DiskSpaceResourceSchema).array()) },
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
            'application/json': { schema: resolver(type(DownloadClientResourceSchema).array()) },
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
      type({
        'forceSave?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    validator('param', type({ id: 'string' })),
    validator(
      'query',
      type({
        'forceSave?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
            'application/json': { schema: resolver(type(DownloadClientResourceSchema).array()) },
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
      type({
        'forceTest?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    validator('param', type({ name: 'string' })),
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    validator('param', type({ id: 'string' })),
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
            'text/plain': { schema: resolver(type(EditionResourceSchema).array()) },
            'application/json': { schema: resolver(type(EditionResourceSchema).array()) },
            'text/json': { schema: resolver(type(EditionResourceSchema).array()) },
          },
        },
      },
    }),
    validator(
      'query',
      type({
        'bookId?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          ).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/filesystem',
    describeRoute({ tags: ['FileSystem'], responses: { '200': { description: 'OK' } } }),
    validator(
      'query',
      type({
        'path?': 'string',
        'includeFiles?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'allowFoldersWithoutTrailingSlashes?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/filesystem/type',
    describeRoute({ tags: ['FileSystem'], responses: { '200': { description: 'OK' } } }),
    validator('query', type({ 'path?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/filesystem/mediafiles',
    describeRoute({ tags: ['FileSystem'], responses: { '200': { description: 'OK' } } }),
    validator('query', type({ 'path?': 'string' })),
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
            'text/plain': { schema: resolver(type(HealthResourceSchema).array()) },
            'application/json': { schema: resolver(type(HealthResourceSchema).array()) },
            'text/json': { schema: resolver(type(HealthResourceSchema).array()) },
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
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'sortKey?': 'string',
        'sortDirection?': SortDirectionSchema,
        'includeAuthor?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeBook?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'eventType?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          ).array(),
        ),
        'bookId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'downloadId?': 'string',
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
            'text/plain': { schema: resolver(type(HistoryResourceSchema).array()) },
            'application/json': { schema: resolver(type(HistoryResourceSchema).array()) },
            'text/json': { schema: resolver(type(HistoryResourceSchema).array()) },
          },
        },
      },
    }),
    validator(
      'query',
      type({
        'date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'eventType?': EntityHistoryEventTypeSchema,
        'includeAuthor?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeBook?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
            'text/plain': { schema: resolver(type(HistoryResourceSchema).array()) },
            'application/json': { schema: resolver(type(HistoryResourceSchema).array()) },
            'text/json': { schema: resolver(type(HistoryResourceSchema).array()) },
          },
        },
      },
    }),
    validator(
      'query',
      type({
        'authorId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'bookId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'eventType?': EntityHistoryEventTypeSchema,
        'includeAuthor?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeBook?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    validator('param', type({ id: 'string' })),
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
          content: {
            'application/json': { schema: resolver(type(ImportListResourceSchema).array()) },
          },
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
      type({
        'forceSave?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    validator('param', type({ id: 'string' })),
    validator(
      'query',
      type({
        'forceSave?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
          content: {
            'application/json': { schema: resolver(type(ImportListResourceSchema).array()) },
          },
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
      type({
        'forceTest?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    validator('param', type({ name: 'string' })),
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
            'text/plain': { schema: resolver(type(ImportListExclusionResourceSchema).array()) },
            'application/json': {
              schema: resolver(type(ImportListExclusionResourceSchema).array()),
            },
            'text/json': { schema: resolver(type(ImportListExclusionResourceSchema).array()) },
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    validator('param', type({ id: 'string' })),
    validator('json', ImportListExclusionResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/importlistexclusion/:id',
    describeRoute({ tags: ['ImportListExclusion'], responses: { '200': { description: 'OK' } } }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
          content: {
            'application/json': { schema: resolver(type(IndexerResourceSchema).array()) },
          },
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
      type({
        'forceSave?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    validator('param', type({ id: 'string' })),
    validator(
      'query',
      type({
        'forceSave?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
          content: {
            'application/json': { schema: resolver(type(IndexerResourceSchema).array()) },
          },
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
      type({
        'forceTest?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    validator('param', type({ name: 'string' })),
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    validator('param', type({ id: 'string' })),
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
            'text/plain': { schema: resolver(type(IndexerFlagResourceSchema).array()) },
            'application/json': { schema: resolver(type(IndexerFlagResourceSchema).array()) },
            'text/json': { schema: resolver(type(IndexerFlagResourceSchema).array()) },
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
            'text/plain': { schema: resolver(type(LanguageResourceSchema).array()) },
            'application/json': { schema: resolver(type(LanguageResourceSchema).array()) },
            'text/json': { schema: resolver(type(LanguageResourceSchema).array()) },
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
            'text/plain': { schema: resolver(type('string')) },
            'application/json': { schema: resolver(type('string')) },
            'text/json': { schema: resolver(type('string')) },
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
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'sortKey?': 'string',
        'sortDirection?': SortDirectionSchema,
        'level?': 'string',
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
            'text/plain': { schema: resolver(type(LogFileResourceSchema).array()) },
            'application/json': { schema: resolver(type(LogFileResourceSchema).array()) },
            'text/json': { schema: resolver(type(LogFileResourceSchema).array()) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/log/file/:filename',
    describeRoute({ tags: ['LogFile'], responses: { '200': { description: 'OK' } } }),
    validator('param', type({ filename: type('string').and(/[-.a-zA-Z0-9]+?\.txt/) })),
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
            'text/plain': { schema: resolver(type(ManualImportResourceSchema).array()) },
            'application/json': { schema: resolver(type(ManualImportResourceSchema).array()) },
            'text/json': { schema: resolver(type(ManualImportResourceSchema).array()) },
          },
        },
      },
    }),
    validator(
      'query',
      type({
        'folder?': 'string',
        'downloadId?': 'string',
        'authorId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'filterExistingFiles?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'replaceExistingFiles?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/manualimport',
    describeRoute({ tags: ['ManualImport'], responses: { '200': { description: 'OK' } } }),
    validator('json', type(ManualImportUpdateResourceSchema).array()),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/mediacover/author/:authorId/:filename',
    describeRoute({ tags: ['MediaCover'], responses: { '200': { description: 'OK' } } }),
    validator(
      'param',
      type({
        authorId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        filename: type('string').and(/(.+)\.(jpg|png|gif)/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/mediacover/book/:bookId/:filename',
    describeRoute({ tags: ['MediaCover'], responses: { '200': { description: 'OK' } } }),
    validator(
      'param',
      type({
        bookId: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        filename: type('string').and(/(.+)\.(jpg|png|gif)/),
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    validator('param', type({ id: 'string' })),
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
          content: {
            'application/json': { schema: resolver(type(MetadataResourceSchema).array()) },
          },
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
      type({
        'forceSave?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    validator('param', type({ id: 'string' })),
    validator(
      'query',
      type({
        'forceSave?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
          content: {
            'application/json': { schema: resolver(type(MetadataResourceSchema).array()) },
          },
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
      type({
        'forceTest?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    validator('param', type({ name: 'string' })),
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
            'text/plain': { schema: resolver(type(MetadataProfileResourceSchema).array()) },
            'application/json': { schema: resolver(type(MetadataProfileResourceSchema).array()) },
            'text/json': { schema: resolver(type(MetadataProfileResourceSchema).array()) },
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    validator('param', type({ id: 'string' })),
    validator('json', MetadataProfileResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/metadataprofile/:id',
    describeRoute({ tags: ['MetadataProfile'], responses: { '200': { description: 'OK' } } }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    validator('param', type({ id: 'string' })),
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
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'sortKey?': 'string',
        'sortDirection?': SortDirectionSchema,
        'includeAuthor?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'monitored?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    validator('param', type({ id: 'string' })),
    validator('json', NamingConfigResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/config/naming/examples',
    describeRoute({ tags: ['NamingConfig'], responses: { '200': { description: 'OK' } } }),
    validator(
      'query',
      type({
        'renameBooks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'replaceIllegalCharacters?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'colonReplacementFormat?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'standardBookFormat?': 'string',
        'authorFolderFormat?': 'string',
        'includeAuthorName?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeBookTitle?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeQuality?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'replaceSpaces?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'separator?': 'string',
        'numberStyle?': 'string',
        'id?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'resourceName?': 'string',
      }),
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
            'application/json': { schema: resolver(type(NotificationResourceSchema).array()) },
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
      type({
        'forceSave?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    validator('param', type({ id: 'string' })),
    validator(
      'query',
      type({
        'forceSave?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
            'application/json': { schema: resolver(type(NotificationResourceSchema).array()) },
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
      type({
        'forceTest?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
    validator('param', type({ name: 'string' })),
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
    validator('query', type({ 'title?': 'string' })),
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    validator('param', type({ id: 'string' })),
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
            'text/plain': { schema: resolver(type(QualityDefinitionResourceSchema).array()) },
            'application/json': { schema: resolver(type(QualityDefinitionResourceSchema).array()) },
            'text/json': { schema: resolver(type(QualityDefinitionResourceSchema).array()) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/qualitydefinition/update',
    describeRoute({ tags: ['QualityDefinition'], responses: { '200': { description: 'OK' } } }),
    validator('json', type(QualityDefinitionResourceSchema).array()),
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
            'text/plain': { schema: resolver(type(QualityProfileResourceSchema).array()) },
            'application/json': { schema: resolver(type(QualityProfileResourceSchema).array()) },
            'text/json': { schema: resolver(type(QualityProfileResourceSchema).array()) },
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    validator('param', type({ id: 'string' })),
    validator('json', QualityProfileResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/qualityprofile/:id',
    describeRoute({ tags: ['QualityProfile'], responses: { '200': { description: 'OK' } } }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    validator(
      'query',
      type({
        'removeFromClient?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'blocklist?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'skipRedownload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'changeCategory?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        'removeFromClient?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'blocklist?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'skipRedownload?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'changeCategory?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        'page?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'pageSize?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'sortKey?': 'string',
        'sortDirection?': SortDirectionSchema,
        'includeUnknownAuthorItems?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'includeAuthor?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeBook?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
            'text/plain': { schema: resolver(type(QueueResourceSchema).array()) },
            'application/json': { schema: resolver(type(QueueResourceSchema).array()) },
            'text/json': { schema: resolver(type(QueueResourceSchema).array()) },
          },
        },
      },
    }),
    validator(
      'query',
      type({
        'authorId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'bookIds?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type('string')
              .pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
                return Number.isSafeInteger(value) ? value : ctx.error('an integer')
              })
              .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
          ).array(),
        ),
        'includeAuthor?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeBook?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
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
            'text/plain': { schema: resolver(type(ReleaseResourceSchema).array()) },
            'application/json': { schema: resolver(type(ReleaseResourceSchema).array()) },
            'text/json': { schema: resolver(type(ReleaseResourceSchema).array()) },
          },
        },
      },
    }),
    validator(
      'query',
      type({
        'bookId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'authorId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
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
            'text/plain': { schema: resolver(type(ReleaseProfileResourceSchema).array()) },
            'application/json': { schema: resolver(type(ReleaseProfileResourceSchema).array()) },
            'text/json': { schema: resolver(type(ReleaseProfileResourceSchema).array()) },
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    validator('param', type({ id: 'string' })),
    validator('json', ReleaseProfileResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/releaseprofile/:id',
    describeRoute({ tags: ['ReleaseProfile'], responses: { '200': { description: 'OK' } } }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
            'application/json': { schema: resolver(type(RemotePathMappingResourceSchema).array()) },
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    validator('param', type({ id: 'string' })),
    validator('json', RemotePathMappingResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/remotepathmapping/:id',
    describeRoute({ tags: ['RemotePathMapping'], responses: { '200': { description: 'OK' } } }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
            'text/plain': { schema: resolver(type(RenameBookResourceSchema).array()) },
            'application/json': { schema: resolver(type(RenameBookResourceSchema).array()) },
            'text/json': { schema: resolver(type(RenameBookResourceSchema).array()) },
          },
        },
      },
    }),
    validator(
      'query',
      type({
        'authorId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'bookId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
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
            'text/plain': { schema: resolver(type(RetagBookResourceSchema).array()) },
            'application/json': { schema: resolver(type(RetagBookResourceSchema).array()) },
            'text/json': { schema: resolver(type(RetagBookResourceSchema).array()) },
          },
        },
      },
    }),
    validator(
      'query',
      type({
        'authorId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'bookId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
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
            'text/plain': { schema: resolver(type(RootFolderResourceSchema).array()) },
            'application/json': { schema: resolver(type(RootFolderResourceSchema).array()) },
            'text/json': { schema: resolver(type(RootFolderResourceSchema).array()) },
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    validator('param', type({ id: 'string' })),
    validator('json', RootFolderResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/rootfolder/:id',
    describeRoute({ tags: ['RootFolder'], responses: { '200': { description: 'OK' } } }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/search',
    describeRoute({ tags: ['Search'], responses: { '200': { description: 'OK' } } }),
    validator('query', type({ 'term?': 'string' })),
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
            'text/plain': { schema: resolver(type(SeriesResourceSchema).array()) },
            'application/json': { schema: resolver(type(SeriesResourceSchema).array()) },
            'text/json': { schema: resolver(type(SeriesResourceSchema).array()) },
          },
        },
      },
    }),
    validator(
      'query',
      type({
        'authorId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      }),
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
            'text/plain': { schema: resolver(type(TagResourceSchema).array()) },
            'application/json': { schema: resolver(type(TagResourceSchema).array()) },
            'text/json': { schema: resolver(type(TagResourceSchema).array()) },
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    validator('param', type({ id: 'string' })),
    validator('json', TagResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/tag/:id',
    describeRoute({ tags: ['Tag'], responses: { '200': { description: 'OK' } } }),
    validator(
      'param',
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
            'text/plain': { schema: resolver(type(TagDetailsResourceSchema).array()) },
            'application/json': { schema: resolver(type(TagDetailsResourceSchema).array()) },
            'text/json': { schema: resolver(type(TagDetailsResourceSchema).array()) },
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
            'text/plain': { schema: resolver(type(TaskResourceSchema).array()) },
            'application/json': { schema: resolver(type(TaskResourceSchema).array()) },
            'text/json': { schema: resolver(type(TaskResourceSchema).array()) },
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
      type({
        id: type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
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
    validator('param', type({ id: 'string' })),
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
            'text/plain': { schema: resolver(type(UpdateResourceSchema).array()) },
            'application/json': { schema: resolver(type(UpdateResourceSchema).array()) },
            'text/json': { schema: resolver(type(UpdateResourceSchema).array()) },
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
            'text/plain': { schema: resolver(type(LogFileResourceSchema).array()) },
            'application/json': { schema: resolver(type(LogFileResourceSchema).array()) },
            'text/json': { schema: resolver(type(LogFileResourceSchema).array()) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/log/file/update/:filename',
    describeRoute({ tags: ['UpdateLogFile'], responses: { '200': { description: 'OK' } } }),
    validator('param', type({ filename: type('string').and(/[-.a-zA-Z0-9]+?\.txt/) })),
    (c) => { throw new Error('Not implemented') },
  )
