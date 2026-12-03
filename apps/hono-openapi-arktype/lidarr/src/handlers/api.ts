import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import { type } from 'arktype'
import {
  AlbumResourceSchema,
  AlbumResourcePagingResourceSchema,
  AlbumStudioResourceSchema,
  AlbumsMonitoredResourceSchema,
  ArtistEditorResourceSchema,
  ArtistResourceSchema,
  AutoTaggingResourceSchema,
  BackupResourceSchema,
  BlocklistBulkResourceSchema,
  BlocklistResourcePagingResourceSchema,
  CommandResourceSchema,
  CustomFilterResourceSchema,
  CustomFormatBulkResourceSchema,
  CustomFormatResourceSchema,
  DelayProfileResourceSchema,
  DiskSpaceResourceSchema,
  DownloadClientBulkResourceSchema,
  DownloadClientConfigResourceSchema,
  DownloadClientResourceSchema,
  DownloadProtocolSchema,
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
  LocalizationResourceSchema,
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
  RenameTrackResourceSchema,
  RetagTrackResourceSchema,
  RootFolderResourceSchema,
  SearchResourceSchema,
  SortDirectionSchema,
  SystemResourceSchema,
  TagDetailsResourceSchema,
  TagResourceSchema,
  TaskResourceSchema,
  TrackFileListResourceSchema,
  TrackFileResourceSchema,
  TrackResourceSchema,
  UiConfigResourceSchema,
  UpdateResourceSchema,
} from '../components'

export const apiHandler = new Hono()
  .get(
    '/api/v1/album',
    describeRoute({
      tags: ['Album'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(type(AlbumResourceSchema).array()) },
            'application/json': { schema: resolver(type(AlbumResourceSchema).array()) },
            'text/json': { schema: resolver(type(AlbumResourceSchema).array()) },
          },
        },
      },
    }),
    validator(
      'query',
      type({
        'artistId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'albumIds?': type('unknown').pipe(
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
        'foreignAlbumId?': 'string',
        'includeAllArtistAlbums?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/album',
    describeRoute({
      tags: ['Album'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(AlbumResourceSchema) },
            'application/json': { schema: resolver(AlbumResourceSchema) },
            'text/json': { schema: resolver(AlbumResourceSchema) },
          },
        },
      },
    }),
    validator('json', AlbumResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/album/:id',
    describeRoute({
      tags: ['Album'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(AlbumResourceSchema) },
            'application/json': { schema: resolver(AlbumResourceSchema) },
            'text/json': { schema: resolver(AlbumResourceSchema) },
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
    '/api/v1/album/:id',
    describeRoute({
      tags: ['Album'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(AlbumResourceSchema) },
            'application/json': { schema: resolver(AlbumResourceSchema) },
            'text/json': { schema: resolver(AlbumResourceSchema) },
          },
        },
      },
    }),
    validator('param', type({ id: 'string' })),
    validator('json', AlbumResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/album/:id',
    describeRoute({ tags: ['Album'], responses: { '200': { description: 'OK' } } }),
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
    '/api/v1/album/monitor',
    describeRoute({ tags: ['Album'], responses: { '200': { description: 'OK' } } }),
    validator('json', AlbumsMonitoredResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/album/lookup',
    describeRoute({
      tags: ['AlbumLookup'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(type(AlbumResourceSchema).array()) } },
        },
      },
    }),
    validator('query', type({ 'term?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/albumstudio',
    describeRoute({ tags: ['AlbumStudio'], responses: { '200': { description: 'OK' } } }),
    validator('json', AlbumStudioResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api',
    describeRoute({ tags: ['ApiInfo'], responses: { '200': { description: 'OK' } } }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/artist/:id',
    describeRoute({
      tags: ['Artist'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(ArtistResourceSchema) },
            'application/json': { schema: resolver(ArtistResourceSchema) },
            'text/json': { schema: resolver(ArtistResourceSchema) },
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
    '/api/v1/artist/:id',
    describeRoute({
      tags: ['Artist'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(ArtistResourceSchema) } },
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
    validator('json', ArtistResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/artist/:id',
    describeRoute({ tags: ['Artist'], responses: { '200': { description: 'OK' } } }),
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
  .get(
    '/api/v1/artist',
    describeRoute({
      tags: ['Artist'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(type(ArtistResourceSchema).array()) } },
        },
      },
    }),
    validator('query', type({ 'mbId?': 'string.uuid' })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/artist',
    describeRoute({
      tags: ['Artist'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(ArtistResourceSchema) } },
        },
      },
    }),
    validator('json', ArtistResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/artist/editor',
    describeRoute({ tags: ['ArtistEditor'], responses: { '200': { description: 'OK' } } }),
    validator('json', ArtistEditorResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/artist/editor',
    describeRoute({ tags: ['ArtistEditor'], responses: { '200': { description: 'OK' } } }),
    validator('json', ArtistEditorResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/artist/lookup',
    describeRoute({
      tags: ['ArtistLookup'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(type(ArtistResourceSchema).array()) } },
        },
      },
    }),
    validator('query', type({ 'term?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/autotagging/:id',
    describeRoute({
      tags: ['AutoTagging'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(AutoTaggingResourceSchema) },
            'application/json': { schema: resolver(AutoTaggingResourceSchema) },
            'text/json': { schema: resolver(AutoTaggingResourceSchema) },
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
    '/api/v1/autotagging/:id',
    describeRoute({
      tags: ['AutoTagging'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(AutoTaggingResourceSchema) },
            'application/json': { schema: resolver(AutoTaggingResourceSchema) },
            'text/json': { schema: resolver(AutoTaggingResourceSchema) },
          },
        },
      },
    }),
    validator('param', type({ id: 'string' })),
    validator('json', AutoTaggingResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/autotagging/:id',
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
    '/api/v1/autotagging',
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
    '/api/v1/autotagging',
    describeRoute({
      tags: ['AutoTagging'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(AutoTaggingResourceSchema) },
            'application/json': { schema: resolver(AutoTaggingResourceSchema) },
            'text/json': { schema: resolver(AutoTaggingResourceSchema) },
          },
        },
      },
    }),
    validator('json', AutoTaggingResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/autotagging/schema',
    describeRoute({ tags: ['AutoTagging'], responses: { '200': { description: 'OK' } } }),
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
    '/api/v1/calendar',
    describeRoute({
      tags: ['Calendar'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(type(AlbumResourceSchema).array()) } },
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
        'includeArtist?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'tags?': 'string',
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
          content: {
            'text/plain': { schema: resolver(AlbumResourceSchema) },
            'application/json': { schema: resolver(AlbumResourceSchema) },
            'text/json': { schema: resolver(AlbumResourceSchema) },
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
  .get(
    '/api/v1/command/:id',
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
    '/api/v1/command',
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
    '/api/v1/command',
    describeRoute({
      tags: ['Command'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(CommandResourceSchema) } },
        },
      },
    }),
    validator('json', CommandResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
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
    '/api/v1/customfilter',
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
  .put(
    '/api/v1/customformat/bulk',
    describeRoute({
      tags: ['CustomFormat'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(CustomFormatResourceSchema) } },
        },
      },
    }),
    validator('json', CustomFormatBulkResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/customformat/bulk',
    describeRoute({ tags: ['CustomFormat'], responses: { '200': { description: 'OK' } } }),
    validator('json', CustomFormatBulkResourceSchema),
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
          content: { 'application/json': { schema: resolver(AlbumResourcePagingResourceSchema) } },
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
        'includeArtist?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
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
          content: {
            'text/plain': { schema: resolver(AlbumResourceSchema) },
            'application/json': { schema: resolver(AlbumResourceSchema) },
            'text/json': { schema: resolver(AlbumResourceSchema) },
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
          content: {
            'text/plain': { schema: resolver(DelayProfileResourceSchema) },
            'application/json': { schema: resolver(DelayProfileResourceSchema) },
            'text/json': { schema: resolver(DelayProfileResourceSchema) },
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
    '/api/v1/diskspace',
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
    '/api/v1/downloadclient/:id',
    describeRoute({
      tags: ['DownloadClient'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(DownloadClientResourceSchema) },
            'application/json': { schema: resolver(DownloadClientResourceSchema) },
            'text/json': { schema: resolver(DownloadClientResourceSchema) },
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
    '/api/v1/config/downloadclient',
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
          content: { 'application/json': { schema: resolver(type(HealthResourceSchema).array()) } },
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
        'includeArtist?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeAlbum?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeTrack?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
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
        'albumId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'downloadId?': 'string',
        'artistIds?': type('unknown').pipe(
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
    '/api/v1/history/since',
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
        'eventType?': EntityHistoryEventTypeSchema,
        'includeArtist?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeAlbum?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeTrack?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/history/artist',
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
        'artistId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'albumId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'eventType?': EntityHistoryEventTypeSchema,
        'includeArtist?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeAlbum?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeTrack?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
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
    '/api/v1/importlist/:id',
    describeRoute({
      tags: ['ImportList'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(ImportListResourceSchema) },
            'application/json': { schema: resolver(ImportListResourceSchema) },
            'text/json': { schema: resolver(ImportListResourceSchema) },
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
    '/api/v1/indexer/:id',
    describeRoute({
      tags: ['Indexer'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(IndexerResourceSchema) },
            'application/json': { schema: resolver(IndexerResourceSchema) },
            'text/json': { schema: resolver(IndexerResourceSchema) },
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
    '/api/v1/config/indexer',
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
    '/api/v1/language/:id',
    describeRoute({
      tags: ['Language'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(LanguageResourceSchema) },
            'application/json': { schema: resolver(LanguageResourceSchema) },
            'text/json': { schema: resolver(LanguageResourceSchema) },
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
    '/api/v1/localization',
    describeRoute({
      tags: ['Localization'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(LocalizationResourceSchema) } },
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
            'application/json': { schema: resolver(type(LogFileResourceSchema).array()) },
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
        'artistId?': type('string')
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
    '/api/v1/mediacover/artist/:artistId/:filename',
    describeRoute({ tags: ['MediaCover'], responses: { '200': { description: 'OK' } } }),
    validator(
      'param',
      type({
        artistId: type('string')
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
    '/api/v1/mediacover/album/:albumId/:filename',
    describeRoute({ tags: ['MediaCover'], responses: { '200': { description: 'OK' } } }),
    validator(
      'param',
      type({
        albumId: type('string')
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
    '/api/v1/config/mediamanagement',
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
    '/api/v1/metadata/:id',
    describeRoute({
      tags: ['Metadata'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(MetadataResourceSchema) },
            'application/json': { schema: resolver(MetadataResourceSchema) },
            'text/json': { schema: resolver(MetadataResourceSchema) },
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
          content: {
            'text/plain': { schema: resolver(MetadataProfileResourceSchema) },
            'application/json': { schema: resolver(MetadataProfileResourceSchema) },
            'text/json': { schema: resolver(MetadataProfileResourceSchema) },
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
    '/api/v1/config/metadataprovider',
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
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/wanted/missing',
    describeRoute({
      tags: ['Missing'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(AlbumResourcePagingResourceSchema) } },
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
        'includeArtist?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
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
          content: {
            'text/plain': { schema: resolver(AlbumResourceSchema) },
            'application/json': { schema: resolver(AlbumResourceSchema) },
            'text/json': { schema: resolver(AlbumResourceSchema) },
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
  .get(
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
    '/api/v1/config/naming/examples',
    describeRoute({ tags: ['NamingConfig'], responses: { '200': { description: 'OK' } } }),
    validator(
      'query',
      type({
        'renameTracks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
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
        'standardTrackFormat?': 'string',
        'multiDiscTrackFormat?': 'string',
        'artistFolderFormat?': 'string',
        'includeArtistName?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeAlbumTitle?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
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
    '/api/v1/notification/:id',
    describeRoute({
      tags: ['Notification'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(NotificationResourceSchema) },
            'application/json': { schema: resolver(NotificationResourceSchema) },
            'text/json': { schema: resolver(NotificationResourceSchema) },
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
          content: { 'application/json': { schema: resolver(ParseResourceSchema) } },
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
          content: {
            'text/plain': { schema: resolver(QualityDefinitionResourceSchema) },
            'application/json': { schema: resolver(QualityDefinitionResourceSchema) },
            'text/json': { schema: resolver(QualityDefinitionResourceSchema) },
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
          content: {
            'text/plain': { schema: resolver(QualityProfileResourceSchema) },
            'application/json': { schema: resolver(QualityProfileResourceSchema) },
            'text/json': { schema: resolver(QualityProfileResourceSchema) },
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
        'includeUnknownArtistItems?': type(
          /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
        ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
        'includeArtist?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeAlbum?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'artistIds?': type('unknown').pipe(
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
          content: { 'application/json': { schema: resolver(type(QueueResourceSchema).array()) } },
        },
      },
    }),
    validator(
      'query',
      type({
        'artistId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'albumIds?': type('unknown').pipe(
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
        'includeArtist?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
          (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
        ),
        'includeAlbum?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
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
          content: { 'application/json': { schema: resolver(QueueStatusResourceSchema) } },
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
        'albumId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'artistId?': type('string')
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
    '/api/v1/rename',
    describeRoute({
      tags: ['RenameTrack'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(type(RenameTrackResourceSchema).array()) },
            'application/json': { schema: resolver(type(RenameTrackResourceSchema).array()) },
            'text/json': { schema: resolver(type(RenameTrackResourceSchema).array()) },
          },
        },
      },
    }),
    validator(
      'query',
      type({
        'artistId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'albumId?': type('string')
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
      tags: ['RetagTrack'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(type(RetagTrackResourceSchema).array()) },
            'application/json': { schema: resolver(type(RetagTrackResourceSchema).array()) },
            'text/json': { schema: resolver(type(RetagTrackResourceSchema).array()) },
          },
        },
      },
    }),
    validator(
      'query',
      type({
        'artistId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'albumId?': type('string')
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
    '/api/v1/rootfolder',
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
    '/api/v1/search',
    describeRoute({
      tags: ['Search'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(type(SearchResourceSchema).array()) } },
        },
      },
    }),
    validator('query', type({ 'term?': 'string' })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/system/status',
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
    '/api/v1/tag',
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
    '/api/v1/tag/detail/:id',
    describeRoute({
      tags: ['TagDetails'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(TagDetailsResourceSchema) },
            'application/json': { schema: resolver(TagDetailsResourceSchema) },
            'text/json': { schema: resolver(TagDetailsResourceSchema) },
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
  .get(
    '/api/v1/tag/detail',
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
          content: {
            'text/plain': { schema: resolver(TaskResourceSchema) },
            'application/json': { schema: resolver(TaskResourceSchema) },
            'text/json': { schema: resolver(TaskResourceSchema) },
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
  .get(
    '/api/v1/track',
    describeRoute({
      tags: ['Track'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(type(TrackResourceSchema).array()) },
            'application/json': { schema: resolver(type(TrackResourceSchema).array()) },
            'text/json': { schema: resolver(type(TrackResourceSchema).array()) },
          },
        },
      },
    }),
    validator(
      'query',
      type({
        'artistId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'albumId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'albumReleaseId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'trackIds?': type('unknown').pipe(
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
    '/api/v1/track/:id',
    describeRoute({
      tags: ['Track'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(TrackResourceSchema) },
            'application/json': { schema: resolver(TrackResourceSchema) },
            'text/json': { schema: resolver(TrackResourceSchema) },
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
  .get(
    '/api/v1/trackfile/:id',
    describeRoute({
      tags: ['TrackFile'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(TrackFileResourceSchema) },
            'application/json': { schema: resolver(TrackFileResourceSchema) },
            'text/json': { schema: resolver(TrackFileResourceSchema) },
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
    '/api/v1/trackfile/:id',
    describeRoute({
      tags: ['TrackFile'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(TrackFileResourceSchema) },
            'application/json': { schema: resolver(TrackFileResourceSchema) },
            'text/json': { schema: resolver(TrackFileResourceSchema) },
          },
        },
      },
    }),
    validator('param', type({ id: 'string' })),
    validator('json', TrackFileResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/trackfile/:id',
    describeRoute({ tags: ['TrackFile'], responses: { '200': { description: 'OK' } } }),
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
    '/api/v1/trackfile',
    describeRoute({
      tags: ['TrackFile'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(type(TrackFileResourceSchema).array()) },
            'application/json': { schema: resolver(type(TrackFileResourceSchema).array()) },
            'text/json': { schema: resolver(type(TrackFileResourceSchema).array()) },
          },
        },
      },
    }),
    validator(
      'query',
      type({
        'artistId?': type('string')
          .pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
            return Number.isSafeInteger(value) ? value : ctx.error('an integer')
          })
          .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
        'trackFileIds?': type('unknown').pipe(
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
        'albumId?': type('unknown').pipe(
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
  .put(
    '/api/v1/trackfile/editor',
    describeRoute({ tags: ['TrackFile'], responses: { '200': { description: 'OK' } } }),
    validator('json', TrackFileListResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/trackfile/bulk',
    describeRoute({ tags: ['TrackFile'], responses: { '200': { description: 'OK' } } }),
    validator('json', TrackFileListResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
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
          content: { 'application/json': { schema: resolver(UiConfigResourceSchema) } },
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
          content: { 'application/json': { schema: resolver(type(UpdateResourceSchema).array()) } },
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
            'application/json': { schema: resolver(type(LogFileResourceSchema).array()) },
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
