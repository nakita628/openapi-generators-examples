import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  AlternativeTitleResourceSchema,
  ApiInfoResourceSchema,
  AutoTaggingResourceSchema,
  AutoTaggingSpecificationSchemaSchema,
  BackupResourceSchema,
  BackupRestoreErrorResourceSchema,
  BackupRestoreResourceSchema,
  BlocklistBulkResourceSchema,
  BlocklistResourceSchema,
  BlocklistResourcePagingResourceSchema,
  CollectionResourceSchema,
  CollectionUpdateResourceSchema,
  ColonReplacementFormatSchema,
  CommandResourceSchema,
  CreditResourceSchema,
  CustomFilterResourceSchema,
  CustomFormatBulkResourceSchema,
  CustomFormatResourceSchema,
  CustomFormatSpecificationSchemaSchema,
  DelayProfileResourceSchema,
  DiskSpaceResourceSchema,
  DownloadClientBulkResourceSchema,
  DownloadClientConfigResourceSchema,
  DownloadClientResourceSchema,
  DownloadProtocolSchema,
  ExtraFileResourceSchema,
  FileSystemMediaFileResourceSchema,
  FileSystemResultSchema,
  FileSystemTypeResourceSchema,
  HealthResourceSchema,
  HistoryResourceSchema,
  HistoryResourcePagingResourceSchema,
  HostConfigResourceSchema,
  ImportListBulkResourceSchema,
  ImportListConfigResourceSchema,
  ImportListExclusionBulkResourceSchema,
  ImportListExclusionResourceSchema,
  ImportListExclusionResourcePagingResourceSchema,
  ImportListMoviesResourceSchema,
  ImportListResourceSchema,
  IndexerBulkResourceSchema,
  IndexerConfigResourceSchema,
  IndexerFlagResourceSchema,
  IndexerResourceSchema,
  LanguageResourceSchema,
  LocalizationLanguageResourceSchema,
  LogFileResourceSchema,
  LogResourcePagingResourceSchema,
  ManualImportReprocessResourceSchema,
  ManualImportResourceSchema,
  MediaManagementConfigResourceSchema,
  MetadataConfigResourceSchema,
  MetadataResourceSchema,
  MovieEditorResourceSchema,
  MovieFileListResourceSchema,
  MovieFileResourceSchema,
  MovieFolderResourceSchema,
  MovieHistoryEventTypeSchema,
  MovieResourceSchema,
  MovieResourcePagingResourceSchema,
  NamingConfigResourceSchema,
  NamingExampleResourceSchema,
  NotificationResourceSchema,
  ParseResourceSchema,
  ProviderTestAllResultSchema,
  QualityDefinitionLimitsResourceSchema,
  QualityDefinitionResourceSchema,
  QualityProfileResourceSchema,
  QueueBulkResourceSchema,
  QueueResourceSchema,
  QueueResourcePagingResourceSchema,
  QueueStatusSchema,
  QueueStatusResourceSchema,
  ReleaseProfileResourceSchema,
  ReleaseResourceSchema,
  RemotePathMappingResourceSchema,
  RenameMovieResourceSchema,
  RootFolderResourceSchema,
  SortDirectionSchema,
  SystemResourceSchema,
  SystemRestartResourceSchema,
  SystemShutdownResourceSchema,
  TagDetailsResourceSchema,
  TagResourceSchema,
  TaskResourceSchema,
  UiConfigResourceSchema,
  UpdateResourceSchema,
} from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/v3/alttitle',
    describeRoute({
      tags: ['AlternativeTitle'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(type(AlternativeTitleResourceSchema).array()) },
          },
        },
      },
    }),
    validator(
      'query',
      type({
        'movieId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'movieMetadataId?': type('string')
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
    '/api/v3/alttitle/:id',
    describeRoute({
      tags: ['AlternativeTitle'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(AlternativeTitleResourceSchema) } },
        },
        '404': { description: 'Not Found' },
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
    '/api/v3/autotagging',
    describeRoute({
      tags: ['AutoTagging'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(type(AutoTaggingResourceSchema).array()) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/autotagging',
    describeRoute({
      tags: ['AutoTagging'],
      responses: {
        '201': {
          description: 'Created',
          content: { 'application/json': { schema: resolver(AutoTaggingResourceSchema) } },
        },
        '404': { description: 'Not Found' },
      },
    }),
    validator('json', AutoTaggingResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/autotagging/:id',
    describeRoute({
      tags: ['AutoTagging'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(AutoTaggingResourceSchema) } },
        },
        '404': { description: 'Not Found' },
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
    '/api/v3/autotagging/:id',
    describeRoute({
      tags: ['AutoTagging'],
      responses: {
        '202': {
          description: 'Accepted',
          content: { 'application/json': { schema: resolver(AutoTaggingResourceSchema) } },
        },
        '404': { description: 'Not Found' },
      },
    }),
    validator('param', type({ id: 'string' })),
    validator('json', AutoTaggingResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/autotagging/:id',
    describeRoute({ tags: ['AutoTagging'], responses: { '200': { description: 'OK' } } }),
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
    '/api/v3/autotagging/schema',
    describeRoute({
      tags: ['AutoTagging'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(type(AutoTaggingSpecificationSchemaSchema).array()),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/system/backup',
    describeRoute({
      tags: ['Backup'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(type(BackupResourceSchema).array()) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/system/backup/:id',
    describeRoute({
      tags: ['Backup'],
      responses: {
        '200': { description: 'OK', content: { 'application/json': { schema: {} } } },
        '404': { description: 'Not Found' },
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
  .post(
    '/api/v3/system/backup/restore/:id',
    describeRoute({
      tags: ['Backup'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(BackupRestoreResourceSchema) } },
        },
        '404': { description: 'Not Found' },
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
  .post(
    '/api/v3/system/backup/restore/upload',
    describeRoute({
      tags: ['Backup'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(BackupRestoreResourceSchema) } },
        },
        '400': {
          description: 'Bad Request',
          content: { 'application/json': { schema: resolver(BackupRestoreErrorResourceSchema) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/blocklist',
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
        'movieIds?': type('unknown').pipe(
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
        'protocols?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(DownloadProtocolSchema).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/blocklist/movie',
    describeRoute({
      tags: ['Blocklist'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(type(BlocklistResourceSchema).array()) },
          },
        },
      },
    }),
    validator(
      'query',
      type({
        'movieId?': type('string')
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
    '/api/v3/blocklist/:id',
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
    '/api/v3/blocklist/bulk',
    describeRoute({
      tags: ['Blocklist'],
      responses: { '200': { description: 'OK', content: { 'application/json': { schema: {} } } } },
    }),
    validator('json', BlocklistBulkResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/calendar',
    describeRoute({
      tags: ['Calendar'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(type(MovieResourceSchema).array()) } },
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
        'tags?': 'string',
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/collection',
    describeRoute({
      tags: ['Collection'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(type(CollectionResourceSchema).array()) },
          },
        },
      },
    }),
    validator(
      'query',
      type({
        'tmdbId?': type('string')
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
    '/api/v3/collection',
    describeRoute({
      tags: ['Collection'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(type(CollectionResourceSchema).array()) },
          },
        },
      },
    }),
    validator('json', CollectionUpdateResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/collection/:id',
    describeRoute({
      tags: ['Collection'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(CollectionResourceSchema) } },
        },
        '404': { description: 'Not Found' },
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
    '/api/v3/collection/:id',
    describeRoute({
      tags: ['Collection'],
      responses: {
        '202': {
          description: 'Accepted',
          content: { 'application/json': { schema: resolver(CollectionResourceSchema) } },
        },
        '404': { description: 'Not Found' },
      },
    }),
    validator('param', type({ id: 'string' })),
    validator('json', CollectionResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/command',
    describeRoute({
      tags: ['Command'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(type(CommandResourceSchema).array()) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/command',
    describeRoute({
      tags: ['Command'],
      responses: {
        '201': {
          description: 'Created',
          content: { 'application/json': { schema: resolver(CommandResourceSchema) } },
        },
        '404': { description: 'Not Found' },
      },
    }),
    validator('json', CommandResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/command/:id',
    describeRoute({
      tags: ['Command'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(CommandResourceSchema) } },
        },
        '404': { description: 'Not Found' },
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
    '/api/v3/command/:id',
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
    '/api/v3/credit',
    describeRoute({
      tags: ['Credit'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(type(CreditResourceSchema).array()) } },
        },
      },
    }),
    validator(
      'query',
      type({
        'movieId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'movieMetadataId?': type('string')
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
    '/api/v3/credit/:id',
    describeRoute({
      tags: ['Credit'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(CreditResourceSchema) } },
        },
        '404': { description: 'Not Found' },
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
    '/api/v3/customfilter',
    describeRoute({
      tags: ['CustomFilter'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(type(CustomFilterResourceSchema).array()) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/customfilter',
    describeRoute({
      tags: ['CustomFilter'],
      responses: {
        '201': {
          description: 'Created',
          content: { 'application/json': { schema: resolver(CustomFilterResourceSchema) } },
        },
        '404': { description: 'Not Found' },
      },
    }),
    validator('json', CustomFilterResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/customfilter/:id',
    describeRoute({
      tags: ['CustomFilter'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(CustomFilterResourceSchema) } },
        },
        '404': { description: 'Not Found' },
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
    '/api/v3/customfilter/:id',
    describeRoute({
      tags: ['CustomFilter'],
      responses: {
        '202': {
          description: 'Accepted',
          content: { 'application/json': { schema: resolver(CustomFilterResourceSchema) } },
        },
        '404': { description: 'Not Found' },
      },
    }),
    validator('param', type({ id: 'string' })),
    validator('json', CustomFilterResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/customfilter/:id',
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
    '/api/v3/customformat',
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
    '/api/v3/customformat',
    describeRoute({
      tags: ['CustomFormat'],
      responses: {
        '201': {
          description: 'Created',
          content: { 'application/json': { schema: resolver(CustomFormatResourceSchema) } },
        },
        '404': { description: 'Not Found' },
      },
    }),
    validator('json', CustomFormatResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/customformat/:id',
    describeRoute({
      tags: ['CustomFormat'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(CustomFormatResourceSchema) } },
        },
        '404': { description: 'Not Found' },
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
    '/api/v3/customformat/:id',
    describeRoute({
      tags: ['CustomFormat'],
      responses: {
        '202': {
          description: 'Accepted',
          content: { 'application/json': { schema: resolver(CustomFormatResourceSchema) } },
        },
        '404': { description: 'Not Found' },
      },
    }),
    validator('param', type({ id: 'string' })),
    validator('json', CustomFormatResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/customformat/:id',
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
  .put(
    '/api/v3/customformat/bulk',
    describeRoute({
      tags: ['CustomFormat'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(type(CustomFormatResourceSchema).array()) },
          },
        },
        '400': { description: 'Bad Request' },
      },
    }),
    validator('json', CustomFormatBulkResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/customformat/bulk',
    describeRoute({
      tags: ['CustomFormat'],
      responses: { '200': { description: 'OK', content: { 'application/json': { schema: {} } } } },
    }),
    validator('json', CustomFormatBulkResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/customformat/schema',
    describeRoute({
      tags: ['CustomFormat'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(type(CustomFormatSpecificationSchemaSchema).array()),
            },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/wanted/cutoff',
    describeRoute({
      tags: ['Cutoff'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(MovieResourcePagingResourceSchema) } },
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
        'monitored?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/delayprofile',
    describeRoute({
      tags: ['DelayProfile'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(type(DelayProfileResourceSchema).array()) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/delayprofile',
    describeRoute({
      tags: ['DelayProfile'],
      responses: {
        '201': {
          description: 'Created',
          content: { 'application/json': { schema: resolver(DelayProfileResourceSchema) } },
        },
        '404': { description: 'Not Found' },
      },
    }),
    validator('json', DelayProfileResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/delayprofile/:id',
    describeRoute({
      tags: ['DelayProfile'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(DelayProfileResourceSchema) } },
        },
        '404': { description: 'Not Found' },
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
    '/api/v3/delayprofile/:id',
    describeRoute({
      tags: ['DelayProfile'],
      responses: {
        '202': {
          description: 'Accepted',
          content: { 'application/json': { schema: resolver(DelayProfileResourceSchema) } },
        },
        '404': { description: 'Not Found' },
      },
    }),
    validator('param', type({ id: 'string' })),
    validator('json', DelayProfileResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/delayprofile/:id',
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
    '/api/v3/delayprofile/reorder/:id',
    describeRoute({
      tags: ['DelayProfile'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(type(DelayProfileResourceSchema).array()) },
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
    validator(
      'query',
      type({
        'after?': type('string')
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
    '/api/v3/diskspace',
    describeRoute({
      tags: ['DiskSpace'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(type(DiskSpaceResourceSchema).array()) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/downloadclient',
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
    '/api/v3/downloadclient',
    describeRoute({
      tags: ['DownloadClient'],
      responses: {
        '201': {
          description: 'Created',
          content: { 'application/json': { schema: resolver(DownloadClientResourceSchema) } },
        },
        '404': { description: 'Not Found' },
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
    '/api/v3/downloadclient/:id',
    describeRoute({
      tags: ['DownloadClient'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(DownloadClientResourceSchema) } },
        },
        '404': { description: 'Not Found' },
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
    '/api/v3/downloadclient/:id',
    describeRoute({
      tags: ['DownloadClient'],
      responses: {
        '202': {
          description: 'Accepted',
          content: { 'application/json': { schema: resolver(DownloadClientResourceSchema) } },
        },
        '404': { description: 'Not Found' },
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
    '/api/v3/downloadclient/:id',
    describeRoute({
      tags: ['DownloadClient'],
      responses: { '200': { description: 'OK', content: { 'application/json': { schema: {} } } } },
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
    '/api/v3/downloadclient/bulk',
    describeRoute({
      tags: ['DownloadClient'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(type(DownloadClientResourceSchema).array()) },
          },
        },
        '400': { description: 'Bad Request' },
      },
    }),
    validator('json', DownloadClientBulkResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/downloadclient/bulk',
    describeRoute({
      tags: ['DownloadClient'],
      responses: { '200': { description: 'OK', content: { 'application/json': { schema: {} } } } },
    }),
    validator('json', DownloadClientBulkResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/downloadclient/schema',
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
    '/api/v3/downloadclient/test',
    describeRoute({
      tags: ['DownloadClient'],
      responses: { '204': { description: 'No Content' } },
    }),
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
    '/api/v3/downloadclient/testall',
    describeRoute({
      tags: ['DownloadClient'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(type(ProviderTestAllResultSchema).array()) },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(type(ProviderTestAllResultSchema).array()) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/downloadclient/action/:name',
    describeRoute({
      tags: ['DownloadClient'],
      responses: { '400': { description: 'Bad Request' } },
    }),
    validator('param', type({ name: 'string' })),
    validator('json', DownloadClientResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/config/downloadclient',
    describeRoute({
      tags: ['DownloadClientConfig'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(DownloadClientConfigResourceSchema) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/config/downloadclient/:id',
    describeRoute({
      tags: ['DownloadClientConfig'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(DownloadClientConfigResourceSchema) } },
        },
        '404': { description: 'Not Found' },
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
    '/api/v3/config/downloadclient/:id',
    describeRoute({
      tags: ['DownloadClientConfig'],
      responses: {
        '202': {
          description: 'Accepted',
          content: { 'application/json': { schema: resolver(DownloadClientConfigResourceSchema) } },
        },
        '404': { description: 'Not Found' },
      },
    }),
    validator('param', type({ id: 'string' })),
    validator('json', DownloadClientConfigResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/extrafile',
    describeRoute({
      tags: ['ExtraFile'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(type(ExtraFileResourceSchema).array()) },
          },
        },
      },
    }),
    validator(
      'query',
      type({
        'movieId?': type('string')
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
    '/api/v3/filesystem',
    describeRoute({
      tags: ['FileSystem'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(FileSystemResultSchema) } },
        },
      },
    }),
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
    '/api/v3/filesystem/type',
    describeRoute({
      tags: ['FileSystem'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(FileSystemTypeResourceSchema) } },
        },
      },
    }),
    validator('query', type({ 'path?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/filesystem/mediafiles',
    describeRoute({
      tags: ['FileSystem'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(type(FileSystemMediaFileResourceSchema).array()),
            },
          },
        },
      },
    }),
    validator('query', type({ 'path?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/health',
    describeRoute({
      tags: ['Health'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(type(HealthResourceSchema).array()) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/history',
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
        'includeMovie?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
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
        'downloadId?': 'string',
        'movieIds?': type('unknown').pipe(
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
        'languages?': type('unknown').pipe(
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
        'quality?': type('unknown').pipe(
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
    '/api/v3/history/since',
    describeRoute({
      tags: ['History'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(type(HistoryResourceSchema).array()) },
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
        'eventType?': MovieHistoryEventTypeSchema,
        'includeMovie?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/history/movie',
    describeRoute({
      tags: ['History'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(type(HistoryResourceSchema).array()) },
          },
        },
      },
    }),
    validator(
      'query',
      type({
        'movieId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'eventType?': MovieHistoryEventTypeSchema,
        'includeMovie?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/history/failed/:id',
    describeRoute({
      tags: ['History'],
      responses: { '200': { description: 'OK', content: { 'application/json': { schema: {} } } } },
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
    '/api/v3/config/host',
    describeRoute({
      tags: ['HostConfig'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(HostConfigResourceSchema) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/config/host/:id',
    describeRoute({
      tags: ['HostConfig'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(HostConfigResourceSchema) } },
        },
        '404': { description: 'Not Found' },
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
    '/api/v3/config/host/:id',
    describeRoute({
      tags: ['HostConfig'],
      responses: {
        '202': {
          description: 'Accepted',
          content: { 'application/json': { schema: resolver(HostConfigResourceSchema) } },
        },
        '404': { description: 'Not Found' },
      },
    }),
    validator('param', type({ id: 'string' })),
    validator('json', HostConfigResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/importlist',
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
    '/api/v3/importlist',
    describeRoute({
      tags: ['ImportList'],
      responses: {
        '201': {
          description: 'Created',
          content: { 'application/json': { schema: resolver(ImportListResourceSchema) } },
        },
        '404': { description: 'Not Found' },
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
    '/api/v3/importlist/:id',
    describeRoute({
      tags: ['ImportList'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(ImportListResourceSchema) } },
        },
        '404': { description: 'Not Found' },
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
    '/api/v3/importlist/:id',
    describeRoute({
      tags: ['ImportList'],
      responses: {
        '202': {
          description: 'Accepted',
          content: { 'application/json': { schema: resolver(ImportListResourceSchema) } },
        },
        '404': { description: 'Not Found' },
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
    '/api/v3/importlist/:id',
    describeRoute({
      tags: ['ImportList'],
      responses: { '200': { description: 'OK', content: { 'application/json': { schema: {} } } } },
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
    '/api/v3/importlist/bulk',
    describeRoute({
      tags: ['ImportList'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(type(ImportListResourceSchema).array()) },
          },
        },
        '400': { description: 'Bad Request' },
      },
    }),
    validator('json', ImportListBulkResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/importlist/bulk',
    describeRoute({
      tags: ['ImportList'],
      responses: { '200': { description: 'OK', content: { 'application/json': { schema: {} } } } },
    }),
    validator('json', ImportListBulkResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/importlist/schema',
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
    '/api/v3/importlist/test',
    describeRoute({ tags: ['ImportList'], responses: { '204': { description: 'No Content' } } }),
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
    '/api/v3/importlist/testall',
    describeRoute({
      tags: ['ImportList'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(type(ProviderTestAllResultSchema).array()) },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(type(ProviderTestAllResultSchema).array()) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/importlist/action/:name',
    describeRoute({ tags: ['ImportList'], responses: { '400': { description: 'Bad Request' } } }),
    validator('param', type({ name: 'string' })),
    validator('json', ImportListResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/config/importlist',
    describeRoute({
      tags: ['ImportListConfig'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(ImportListConfigResourceSchema) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/config/importlist/:id',
    describeRoute({
      tags: ['ImportListConfig'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(ImportListConfigResourceSchema) } },
        },
        '404': { description: 'Not Found' },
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
    '/api/v3/config/importlist/:id',
    describeRoute({
      tags: ['ImportListConfig'],
      responses: {
        '202': {
          description: 'Accepted',
          content: { 'application/json': { schema: resolver(ImportListConfigResourceSchema) } },
        },
        '404': { description: 'Not Found' },
      },
    }),
    validator('param', type({ id: 'string' })),
    validator('json', ImportListConfigResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/exclusions',
    describeRoute({
      tags: ['ImportListExclusion'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(type(ImportListExclusionResourceSchema).array()),
            },
          },
        },
      },
      deprecated: true,
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/exclusions',
    describeRoute({
      tags: ['ImportListExclusion'],
      responses: {
        '201': {
          description: 'Created',
          content: { 'application/json': { schema: resolver(ImportListExclusionResourceSchema) } },
        },
        '404': { description: 'Not Found' },
      },
    }),
    validator('json', ImportListExclusionResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/exclusions/paged',
    describeRoute({
      tags: ['ImportListExclusion'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(ImportListExclusionResourcePagingResourceSchema),
            },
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
  .get(
    '/api/v3/exclusions/:id',
    describeRoute({
      tags: ['ImportListExclusion'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(ImportListExclusionResourceSchema) } },
        },
        '404': { description: 'Not Found' },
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
    '/api/v3/exclusions/:id',
    describeRoute({
      tags: ['ImportListExclusion'],
      responses: {
        '202': {
          description: 'Accepted',
          content: { 'application/json': { schema: resolver(ImportListExclusionResourceSchema) } },
        },
        '404': { description: 'Not Found' },
      },
    }),
    validator('param', type({ id: 'string' })),
    validator('json', ImportListExclusionResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/exclusions/:id',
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
  .post(
    '/api/v3/exclusions/bulk',
    describeRoute({
      tags: ['ImportListExclusion'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(type(ImportListExclusionResourceSchema).array()),
            },
          },
        },
      },
    }),
    validator('json', type(ImportListExclusionResourceSchema).array()),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/exclusions/bulk',
    describeRoute({
      tags: ['ImportListExclusion'],
      responses: { '200': { description: 'OK', content: { 'application/json': { schema: {} } } } },
    }),
    validator('json', ImportListExclusionBulkResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/importlist/movie',
    describeRoute({
      tags: ['ImportListMovies'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(type(ImportListMoviesResourceSchema).array()) },
          },
        },
      },
    }),
    validator(
      'query',
      type({
        'includeRecommendations?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'includeTrending?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includePopular?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/importlist/movie',
    describeRoute({
      tags: ['ImportListMovies'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(type(MovieResourceSchema).array()) } },
        },
      },
    }),
    validator('json', type(MovieResourceSchema).array()),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/indexer',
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
    '/api/v3/indexer',
    describeRoute({
      tags: ['Indexer'],
      responses: {
        '201': {
          description: 'Created',
          content: { 'application/json': { schema: resolver(IndexerResourceSchema) } },
        },
        '404': { description: 'Not Found' },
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
    '/api/v3/indexer/:id',
    describeRoute({
      tags: ['Indexer'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(IndexerResourceSchema) } },
        },
        '404': { description: 'Not Found' },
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
    '/api/v3/indexer/:id',
    describeRoute({
      tags: ['Indexer'],
      responses: {
        '202': {
          description: 'Accepted',
          content: { 'application/json': { schema: resolver(IndexerResourceSchema) } },
        },
        '404': { description: 'Not Found' },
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
    '/api/v3/indexer/:id',
    describeRoute({
      tags: ['Indexer'],
      responses: { '200': { description: 'OK', content: { 'application/json': { schema: {} } } } },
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
    '/api/v3/indexer/bulk',
    describeRoute({
      tags: ['Indexer'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(type(IndexerResourceSchema).array()) },
          },
        },
        '400': { description: 'Bad Request' },
      },
    }),
    validator('json', IndexerBulkResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/indexer/bulk',
    describeRoute({
      tags: ['Indexer'],
      responses: { '200': { description: 'OK', content: { 'application/json': { schema: {} } } } },
    }),
    validator('json', IndexerBulkResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/indexer/schema',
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
    '/api/v3/indexer/test',
    describeRoute({ tags: ['Indexer'], responses: { '204': { description: 'No Content' } } }),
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
    '/api/v3/indexer/testall',
    describeRoute({
      tags: ['Indexer'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(type(ProviderTestAllResultSchema).array()) },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(type(ProviderTestAllResultSchema).array()) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/indexer/action/:name',
    describeRoute({ tags: ['Indexer'], responses: { '400': { description: 'Bad Request' } } }),
    validator('param', type({ name: 'string' })),
    validator('json', IndexerResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/config/indexer',
    describeRoute({
      tags: ['IndexerConfig'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(IndexerConfigResourceSchema) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/config/indexer/:id',
    describeRoute({
      tags: ['IndexerConfig'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(IndexerConfigResourceSchema) } },
        },
        '404': { description: 'Not Found' },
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
    '/api/v3/config/indexer/:id',
    describeRoute({
      tags: ['IndexerConfig'],
      responses: {
        '202': {
          description: 'Accepted',
          content: { 'application/json': { schema: resolver(IndexerConfigResourceSchema) } },
        },
        '404': { description: 'Not Found' },
      },
    }),
    validator('param', type({ id: 'string' })),
    validator('json', IndexerConfigResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/indexerflag',
    describeRoute({
      tags: ['IndexerFlag'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(type(IndexerFlagResourceSchema).array()) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/language',
    describeRoute({
      tags: ['Language'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(type(LanguageResourceSchema).array()) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/language/:id',
    describeRoute({
      tags: ['Language'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(LanguageResourceSchema) } },
        },
        '404': { description: 'Not Found' },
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
    '/api/v3/localization',
    describeRoute({ tags: ['Localization'], responses: { '200': { description: 'OK' } } }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/localization/language',
    describeRoute({
      tags: ['Localization'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(LocalizationLanguageResourceSchema) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/log',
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
    '/api/v3/log/file',
    describeRoute({
      tags: ['LogFile'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(type(LogFileResourceSchema).array()) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/log/file/:filename',
    describeRoute({
      tags: ['LogFile'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
        '404': { description: 'Not Found' },
      },
    }),
    validator('param', type({ filename: type('string').and(/[-.a-zA-Z0-9]+?\.txt/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/manualimport',
    describeRoute({
      tags: ['ManualImport'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(type(ManualImportResourceSchema).array()) },
          },
        },
      },
    }),
    validator(
      'query',
      type({
        'folder?': 'string',
        'downloadId?': 'string',
        'movieId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'filterExistingFiles?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/manualimport',
    describeRoute({
      tags: ['ManualImport'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': {
              schema: resolver(type(ManualImportReprocessResourceSchema).array()),
            },
          },
        },
        '400': { description: 'Bad Request' },
      },
    }),
    validator('json', type(ManualImportReprocessResourceSchema).array()),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/mediacover/:movieId/:filename',
    describeRoute({ tags: ['MediaCover'], responses: { '404': { description: 'Not Found' } } }),
    validator(
      'param',
      type({
        movieId: type('string')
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
    '/api/v3/config/mediamanagement',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/config/mediamanagement/:id',
    describeRoute({
      tags: ['MediaManagementConfig'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(MediaManagementConfigResourceSchema) },
          },
        },
        '404': { description: 'Not Found' },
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
    '/api/v3/config/mediamanagement/:id',
    describeRoute({
      tags: ['MediaManagementConfig'],
      responses: {
        '202': {
          description: 'Accepted',
          content: {
            'application/json': { schema: resolver(MediaManagementConfigResourceSchema) },
          },
        },
        '404': { description: 'Not Found' },
      },
    }),
    validator('param', type({ id: 'string' })),
    validator('json', MediaManagementConfigResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/metadata',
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
    '/api/v3/metadata',
    describeRoute({
      tags: ['Metadata'],
      responses: {
        '201': {
          description: 'Created',
          content: { 'application/json': { schema: resolver(MetadataResourceSchema) } },
        },
        '404': { description: 'Not Found' },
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
    '/api/v3/metadata/:id',
    describeRoute({
      tags: ['Metadata'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(MetadataResourceSchema) } },
        },
        '404': { description: 'Not Found' },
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
    '/api/v3/metadata/:id',
    describeRoute({
      tags: ['Metadata'],
      responses: {
        '202': {
          description: 'Accepted',
          content: { 'application/json': { schema: resolver(MetadataResourceSchema) } },
        },
        '404': { description: 'Not Found' },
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
    '/api/v3/metadata/:id',
    describeRoute({
      tags: ['Metadata'],
      responses: { '200': { description: 'OK', content: { 'application/json': { schema: {} } } } },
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
    '/api/v3/metadata/schema',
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
    '/api/v3/metadata/test',
    describeRoute({ tags: ['Metadata'], responses: { '204': { description: 'No Content' } } }),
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
    '/api/v3/metadata/testall',
    describeRoute({
      tags: ['Metadata'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(type(ProviderTestAllResultSchema).array()) },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(type(ProviderTestAllResultSchema).array()) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/metadata/action/:name',
    describeRoute({ tags: ['Metadata'], responses: { '400': { description: 'Bad Request' } } }),
    validator('param', type({ name: 'string' })),
    validator('json', MetadataResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/config/metadata',
    describeRoute({
      tags: ['MetadataConfig'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(MetadataConfigResourceSchema) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/config/metadata/:id',
    describeRoute({
      tags: ['MetadataConfig'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(MetadataConfigResourceSchema) } },
        },
        '404': { description: 'Not Found' },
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
    '/api/v3/config/metadata/:id',
    describeRoute({
      tags: ['MetadataConfig'],
      responses: {
        '202': {
          description: 'Accepted',
          content: { 'application/json': { schema: resolver(MetadataConfigResourceSchema) } },
        },
        '404': { description: 'Not Found' },
      },
    }),
    validator('param', type({ id: 'string' })),
    validator('json', MetadataConfigResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/wanted/missing',
    describeRoute({
      tags: ['Missing'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(MovieResourcePagingResourceSchema) } },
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
        'monitored?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/movie',
    describeRoute({
      tags: ['Movie'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(type(MovieResourceSchema).array()) } },
        },
      },
    }),
    validator(
      'query',
      type({
        'tmdbId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'excludeLocalCovers?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'languageId?': type('string')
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
    '/api/v3/movie',
    describeRoute({
      tags: ['Movie'],
      responses: {
        '201': {
          description: 'Created',
          content: { 'application/json': { schema: resolver(MovieResourceSchema) } },
        },
        '404': { description: 'Not Found' },
      },
    }),
    validator('json', MovieResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/movie/:id',
    describeRoute({
      tags: ['Movie'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(MovieResourceSchema) } },
        },
        '404': { description: 'Not Found' },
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
    '/api/v3/movie/:id',
    describeRoute({
      tags: ['Movie'],
      responses: {
        '202': {
          description: 'Accepted',
          content: { 'application/json': { schema: resolver(MovieResourceSchema) } },
        },
        '404': { description: 'Not Found' },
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
    validator('json', MovieResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/movie/:id',
    describeRoute({ tags: ['Movie'], responses: { '200': { description: 'OK' } } }),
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
        'addImportExclusion?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v3/movie/editor',
    describeRoute({
      tags: ['MovieEditor'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(type(MovieResourceSchema).array()) } },
        },
        '400': { description: 'Bad Request' },
      },
    }),
    validator('json', MovieEditorResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/movie/editor',
    describeRoute({
      tags: ['MovieEditor'],
      responses: { '200': { description: 'OK', content: { 'application/json': { schema: {} } } } },
    }),
    validator('json', MovieEditorResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/moviefile',
    describeRoute({
      tags: ['MovieFile'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(type(MovieFileResourceSchema).array()) },
          },
        },
        '400': { description: 'Bad Request' },
      },
    }),
    validator(
      'query',
      type({
        'movieId?': type('unknown').pipe(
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
        'movieFileIds?': type('unknown').pipe(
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
    '/api/v3/moviefile/:id',
    describeRoute({
      tags: ['MovieFile'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(MovieFileResourceSchema) } },
        },
        '404': { description: 'Not Found' },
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
    '/api/v3/moviefile/:id',
    describeRoute({
      tags: ['MovieFile'],
      responses: {
        '202': {
          description: 'Accepted',
          content: { 'application/json': { schema: resolver(MovieFileResourceSchema) } },
        },
        '404': { description: 'Not Found' },
      },
    }),
    validator('param', type({ id: 'string' })),
    validator('json', MovieFileResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/moviefile/:id',
    describeRoute({
      tags: ['MovieFile'],
      responses: { '200': { description: 'OK' }, '404': { description: 'Not Found' } },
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
    '/api/v3/moviefile/editor',
    describeRoute({
      tags: ['MovieFile'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(type(MovieFileResourceSchema).array()) },
          },
        },
      },
      deprecated: true,
    }),
    validator('json', MovieFileListResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v3/moviefile/bulk',
    describeRoute({
      tags: ['MovieFile'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(type(MovieFileResourceSchema).array()) },
          },
        },
      },
    }),
    validator('json', type(MovieFileResourceSchema).array()),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/moviefile/bulk',
    describeRoute({
      tags: ['MovieFile'],
      responses: {
        '200': { description: 'OK', content: { 'application/json': { schema: {} } } },
        '400': { description: 'Bad Request' },
      },
    }),
    validator('json', MovieFileListResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/movie/:id/folder',
    describeRoute({
      tags: ['MovieFolder'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(MovieFolderResourceSchema) } },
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
  .post(
    '/api/v3/movie/import',
    describeRoute({
      tags: ['MovieImport'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(type(MovieResourceSchema).array()) } },
        },
      },
    }),
    validator('json', type(MovieResourceSchema).array()),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/movie/lookup/tmdb',
    describeRoute({
      tags: ['MovieLookup'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(MovieResourceSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        'tmdbId?': type('string')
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
    '/api/v3/movie/lookup/imdb',
    describeRoute({
      tags: ['MovieLookup'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(MovieResourceSchema) } },
        },
      },
    }),
    validator('query', type({ 'imdbId?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/movie/lookup',
    describeRoute({
      tags: ['MovieLookup'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(type(MovieResourceSchema).array()) } },
        },
      },
    }),
    validator('query', type({ 'term?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/config/naming',
    describeRoute({
      tags: ['NamingConfig'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(NamingConfigResourceSchema) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/config/naming/:id',
    describeRoute({
      tags: ['NamingConfig'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(NamingConfigResourceSchema) } },
        },
        '404': { description: 'Not Found' },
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
    '/api/v3/config/naming/:id',
    describeRoute({
      tags: ['NamingConfig'],
      responses: {
        '202': {
          description: 'Accepted',
          content: { 'application/json': { schema: resolver(NamingConfigResourceSchema) } },
        },
        '404': { description: 'Not Found' },
      },
    }),
    validator('param', type({ id: 'string' })),
    validator('json', NamingConfigResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/config/naming/examples',
    describeRoute({
      tags: ['NamingConfig'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(NamingExampleResourceSchema) } },
        },
      },
    }),
    validator(
      'query',
      type({
        'renameMovies?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'replaceIllegalCharacters?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'colonReplacementFormat?': ColonReplacementFormatSchema,
        'standardMovieFormat?': 'string',
        'movieFolderFormat?': 'string',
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
    '/api/v3/notification',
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
    '/api/v3/notification',
    describeRoute({
      tags: ['Notification'],
      responses: {
        '201': {
          description: 'Created',
          content: { 'application/json': { schema: resolver(NotificationResourceSchema) } },
        },
        '404': { description: 'Not Found' },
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
    '/api/v3/notification/:id',
    describeRoute({
      tags: ['Notification'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(NotificationResourceSchema) } },
        },
        '404': { description: 'Not Found' },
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
    '/api/v3/notification/:id',
    describeRoute({
      tags: ['Notification'],
      responses: {
        '202': {
          description: 'Accepted',
          content: { 'application/json': { schema: resolver(NotificationResourceSchema) } },
        },
        '404': { description: 'Not Found' },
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
    '/api/v3/notification/:id',
    describeRoute({
      tags: ['Notification'],
      responses: { '200': { description: 'OK', content: { 'application/json': { schema: {} } } } },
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
    '/api/v3/notification/schema',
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
    '/api/v3/notification/test',
    describeRoute({ tags: ['Notification'], responses: { '204': { description: 'No Content' } } }),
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
    '/api/v3/notification/testall',
    describeRoute({
      tags: ['Notification'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(type(ProviderTestAllResultSchema).array()) },
          },
        },
        '400': {
          description: 'Bad Request',
          content: {
            'application/json': { schema: resolver(type(ProviderTestAllResultSchema).array()) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/notification/action/:name',
    describeRoute({ tags: ['Notification'], responses: { '400': { description: 'Bad Request' } } }),
    validator('param', type({ name: 'string' })),
    validator('json', NotificationResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/parse',
    describeRoute({
      tags: ['Parse'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(ParseResourceSchema) } },
        },
      },
    }),
    validator('query', type({ 'title?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/qualitydefinition/:id',
    describeRoute({
      tags: ['QualityDefinition'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(QualityDefinitionResourceSchema) } },
        },
        '404': { description: 'Not Found' },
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
    '/api/v3/qualitydefinition/:id',
    describeRoute({
      tags: ['QualityDefinition'],
      responses: {
        '202': {
          description: 'Accepted',
          content: { 'application/json': { schema: resolver(QualityDefinitionResourceSchema) } },
        },
        '404': { description: 'Not Found' },
      },
    }),
    validator('param', type({ id: 'string' })),
    validator('json', QualityDefinitionResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/qualitydefinition',
    describeRoute({
      tags: ['QualityDefinition'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(type(QualityDefinitionResourceSchema).array()) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v3/qualitydefinition/update',
    describeRoute({
      tags: ['QualityDefinition'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(type(QualityDefinitionResourceSchema).array()) },
          },
        },
      },
    }),
    validator('json', type(QualityDefinitionResourceSchema).array()),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/qualitydefinition/limits',
    describeRoute({
      tags: ['QualityDefinition'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(QualityDefinitionLimitsResourceSchema) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/qualityprofile',
    describeRoute({
      tags: ['QualityProfile'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(type(QualityProfileResourceSchema).array()) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/qualityprofile',
    describeRoute({
      tags: ['QualityProfile'],
      responses: {
        '201': {
          description: 'Created',
          content: { 'application/json': { schema: resolver(QualityProfileResourceSchema) } },
        },
        '404': { description: 'Not Found' },
      },
    }),
    validator('json', QualityProfileResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/qualityprofile/:id',
    describeRoute({
      tags: ['QualityProfile'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(QualityProfileResourceSchema) } },
        },
        '404': { description: 'Not Found' },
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
    '/api/v3/qualityprofile/:id',
    describeRoute({
      tags: ['QualityProfile'],
      responses: {
        '202': {
          description: 'Accepted',
          content: { 'application/json': { schema: resolver(QualityProfileResourceSchema) } },
        },
        '404': { description: 'Not Found' },
      },
    }),
    validator('param', type({ id: 'string' })),
    validator('json', QualityProfileResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/qualityprofile/:id',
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
    '/api/v3/qualityprofile/schema',
    describeRoute({
      tags: ['QualityProfileSchema'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(QualityProfileResourceSchema) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/queue/:id',
    describeRoute({
      tags: ['Queue'],
      responses: { '200': { description: 'OK' }, '404': { description: 'Not Found' } },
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
    '/api/v3/queue/bulk',
    describeRoute({
      tags: ['Queue'],
      responses: { '200': { description: 'OK', content: { 'application/json': { schema: {} } } } },
    }),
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
    '/api/v3/queue',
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
        'includeUnknownMovieItems?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'includeMovie?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'movieIds?': type('unknown').pipe(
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
        'protocol?': DownloadProtocolSchema,
        'languages?': type('unknown').pipe(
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
        'quality?': type('unknown').pipe(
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
        'status?': type('unknown').pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(QueueStatusSchema).array(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/queue/grab/:id',
    describeRoute({
      tags: ['QueueAction'],
      responses: {
        '200': { description: 'OK', content: { 'application/json': { schema: {} } } },
        '404': { description: 'Not Found' },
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
  .post(
    '/api/v3/queue/grab/bulk',
    describeRoute({
      tags: ['QueueAction'],
      responses: {
        '200': { description: 'OK', content: { 'application/json': { schema: {} } } },
        '404': { description: 'Not Found' },
      },
    }),
    validator('json', QueueBulkResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/queue/details',
    describeRoute({
      tags: ['QueueDetails'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(type(QueueResourceSchema).array()) } },
        },
      },
    }),
    validator(
      'query',
      type({
        'movieId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'includeMovie?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/queue/status',
    describeRoute({
      tags: ['QueueStatus'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(QueueStatusResourceSchema) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/release',
    describeRoute({
      tags: ['Release'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(type(ReleaseResourceSchema).array()) },
          },
        },
        '400': { description: 'Bad Request' },
      },
    }),
    validator(
      'query',
      type({
        'movieId?': type('string')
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
    '/api/v3/release',
    describeRoute({
      tags: ['Release'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(ReleaseResourceSchema) } },
        },
        '404': { description: 'Not Found' },
      },
    }),
    validator('json', ReleaseResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/releaseprofile',
    describeRoute({
      tags: ['ReleaseProfile'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(type(ReleaseProfileResourceSchema).array()) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/releaseprofile',
    describeRoute({
      tags: ['ReleaseProfile'],
      responses: {
        '201': {
          description: 'Created',
          content: { 'application/json': { schema: resolver(ReleaseProfileResourceSchema) } },
        },
        '404': { description: 'Not Found' },
      },
    }),
    validator('json', ReleaseProfileResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/releaseprofile/:id',
    describeRoute({
      tags: ['ReleaseProfile'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(ReleaseProfileResourceSchema) } },
        },
        '404': { description: 'Not Found' },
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
    '/api/v3/releaseprofile/:id',
    describeRoute({
      tags: ['ReleaseProfile'],
      responses: {
        '202': {
          description: 'Accepted',
          content: { 'application/json': { schema: resolver(ReleaseProfileResourceSchema) } },
        },
        '404': { description: 'Not Found' },
      },
    }),
    validator('param', type({ id: 'string' })),
    validator('json', ReleaseProfileResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/releaseprofile/:id',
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
    '/api/v3/release/push',
    describeRoute({
      tags: ['ReleasePush'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(type(ReleaseResourceSchema).array()) },
          },
        },
        '400': { description: 'Bad Request' },
      },
    }),
    validator('json', ReleaseResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/remotepathmapping',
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
    '/api/v3/remotepathmapping',
    describeRoute({
      tags: ['RemotePathMapping'],
      responses: {
        '201': {
          description: 'Created',
          content: { 'application/json': { schema: resolver(RemotePathMappingResourceSchema) } },
        },
        '404': { description: 'Not Found' },
      },
    }),
    validator('json', RemotePathMappingResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/remotepathmapping/:id',
    describeRoute({
      tags: ['RemotePathMapping'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(RemotePathMappingResourceSchema) } },
        },
        '404': { description: 'Not Found' },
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
    '/api/v3/remotepathmapping/:id',
    describeRoute({
      tags: ['RemotePathMapping'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(RemotePathMappingResourceSchema) } },
        },
        '404': { description: 'Not Found' },
      },
    }),
    validator('param', type({ id: 'string' })),
    validator('json', RemotePathMappingResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/remotepathmapping/:id',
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
    '/api/v3/rename',
    describeRoute({
      tags: ['RenameMovie'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(type(RenameMovieResourceSchema).array()) },
          },
        },
        '400': { description: 'Bad Request' },
      },
    }),
    validator(
      'query',
      type({
        'movieId?': type('unknown').pipe(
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
    '/api/v3/rootfolder',
    describeRoute({
      tags: ['RootFolder'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(type(RootFolderResourceSchema).array()) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/rootfolder',
    describeRoute({
      tags: ['RootFolder'],
      responses: {
        '201': {
          description: 'Created',
          content: { 'application/json': { schema: resolver(RootFolderResourceSchema) } },
        },
        '404': { description: 'Not Found' },
      },
    }),
    validator('json', RootFolderResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/rootfolder/:id',
    describeRoute({
      tags: ['RootFolder'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(RootFolderResourceSchema) } },
        },
        '404': { description: 'Not Found' },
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
    '/api/v3/rootfolder/:id',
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
    '/api/v3/system/status',
    describeRoute({
      tags: ['System'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(SystemResourceSchema) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/system/routes',
    describeRoute({
      tags: ['System'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/system/routes/duplicate',
    describeRoute({
      tags: ['System'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(type({ '[string]': 'string[]' })) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/system/shutdown',
    describeRoute({
      tags: ['System'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(SystemShutdownResourceSchema) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/system/restart',
    describeRoute({
      tags: ['System'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(SystemRestartResourceSchema) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/tag',
    describeRoute({
      tags: ['Tag'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(type(TagResourceSchema).array()) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/tag',
    describeRoute({
      tags: ['Tag'],
      responses: {
        '201': {
          description: 'Created',
          content: { 'application/json': { schema: resolver(TagResourceSchema) } },
        },
        '404': { description: 'Not Found' },
      },
    }),
    validator('json', TagResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/tag/:id',
    describeRoute({
      tags: ['Tag'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(TagResourceSchema) } },
        },
        '404': { description: 'Not Found' },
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
    '/api/v3/tag/:id',
    describeRoute({
      tags: ['Tag'],
      responses: {
        '202': {
          description: 'Accepted',
          content: { 'application/json': { schema: resolver(TagResourceSchema) } },
        },
        '404': { description: 'Not Found' },
      },
    }),
    validator('param', type({ id: 'string' })),
    validator('json', TagResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/tag/:id',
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
    '/api/v3/tag/detail',
    describeRoute({
      tags: ['TagDetails'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(type(TagDetailsResourceSchema).array()) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/tag/detail/:id',
    describeRoute({
      tags: ['TagDetails'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(TagDetailsResourceSchema) } },
        },
        '404': { description: 'Not Found' },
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
    '/api/v3/system/task',
    describeRoute({
      tags: ['Task'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(type(TaskResourceSchema).array()) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/system/task/:id',
    describeRoute({
      tags: ['Task'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(TaskResourceSchema) } },
        },
        '404': { description: 'Not Found' },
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
    '/api/v3/config/ui/:id',
    describeRoute({
      tags: ['UiConfig'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(UiConfigResourceSchema) } },
        },
        '404': { description: 'Not Found' },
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
    '/api/v3/config/ui/:id',
    describeRoute({
      tags: ['UiConfig'],
      responses: {
        '202': {
          description: 'Accepted',
          content: { 'application/json': { schema: resolver(UiConfigResourceSchema) } },
        },
        '404': { description: 'Not Found' },
      },
    }),
    validator('param', type({ id: 'string' })),
    validator('json', UiConfigResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/config/ui',
    describeRoute({
      tags: ['UiConfig'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(UiConfigResourceSchema) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/update',
    describeRoute({
      tags: ['Update'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(type(UpdateResourceSchema).array()) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/log/file/update',
    describeRoute({
      tags: ['UpdateLogFile'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(type(LogFileResourceSchema).array()) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/log/file/update/:filename',
    describeRoute({
      tags: ['UpdateLogFile'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'text/plain': { schema: resolver(type('string')) } },
        },
        '404': { description: 'Not Found' },
      },
    }),
    validator('param', type({ filename: type('string').and(/[-.a-zA-Z0-9]+?\.txt/) })),
    (c) => { throw new Error('Not implemented') },
  )
