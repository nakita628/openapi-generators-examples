import { Hono } from 'hono'
import { describeRoute, resolver, validator } from 'hono-openapi'
import * as z from 'zod'
import {
  ApiInfoResourceSchema,
  AutoTaggingResourceSchema,
  BackupResourceSchema,
  BlocklistBulkResourceSchema,
  BlocklistResourcePagingResourceSchema,
  CommandResourceSchema,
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
  EpisodeFileListResourceSchema,
  EpisodeFileResourceSchema,
  EpisodeHistoryEventTypeSchema,
  EpisodeResourceSchema,
  EpisodeResourcePagingResourceSchema,
  EpisodesMonitoredResourceSchema,
  HealthResourceSchema,
  HistoryResourceSchema,
  HistoryResourcePagingResourceSchema,
  HostConfigResourceSchema,
  ImportListBulkResourceSchema,
  ImportListConfigResourceSchema,
  ImportListExclusionBulkResourceSchema,
  ImportListExclusionResourceSchema,
  ImportListExclusionResourcePagingResourceSchema,
  ImportListResourceSchema,
  IndexerBulkResourceSchema,
  IndexerConfigResourceSchema,
  IndexerFlagResourceSchema,
  IndexerResourceSchema,
  LanguageProfileResourceSchema,
  LanguageResourceSchema,
  LocalizationLanguageResourceSchema,
  LocalizationResourceSchema,
  LogFileResourceSchema,
  LogResourcePagingResourceSchema,
  ManualImportReprocessResourceSchema,
  ManualImportResourceSchema,
  MediaManagementConfigResourceSchema,
  MetadataResourceSchema,
  NamingConfigResourceSchema,
  NotificationResourceSchema,
  ParseResourceSchema,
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
  RenameEpisodeResourceSchema,
  RootFolderResourceSchema,
  SeasonPassResourceSchema,
  SeriesEditorResourceSchema,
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
    '/api/v3/autotagging',
    describeRoute({
      tags: ['AutoTagging'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(z.array(AutoTaggingResourceSchema)) } },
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v3/autotagging/:id',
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
    validator('param', z.object({ id: z.string() })),
    validator('json', AutoTaggingResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/autotagging/:id',
    describeRoute({ tags: ['AutoTagging'], responses: { '200': { description: 'OK' } } }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/autotagging/schema',
    describeRoute({ tags: ['AutoTagging'], responses: { '200': { description: 'OK' } } }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/system/backup',
    describeRoute({
      tags: ['Backup'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(z.array(BackupResourceSchema)) },
            'application/json': { schema: resolver(z.array(BackupResourceSchema)) },
            'text/json': { schema: resolver(z.array(BackupResourceSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/system/backup/:id',
    describeRoute({ tags: ['Backup'], responses: { '200': { description: 'OK' } } }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/system/backup/restore/:id',
    describeRoute({ tags: ['Backup'], responses: { '200': { description: 'OK' } } }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/system/backup/restore/upload',
    describeRoute({ tags: ['Backup'], responses: { '200': { description: 'OK' } } }),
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
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(10)
          .exactOptional(),
        sortKey: z.string().exactOptional(),
        sortDirection: SortDirectionSchema.exactOptional(),
        seriesIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              ),
            ),
          )
          .exactOptional(),
        protocols: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(DownloadProtocolSchema),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/blocklist/:id',
    describeRoute({ tags: ['Blocklist'], responses: { '200': { description: 'OK' } } }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/blocklist/bulk',
    describeRoute({ tags: ['Blocklist'], responses: { '200': { description: 'OK' } } }),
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
          content: { 'application/json': { schema: resolver(z.array(EpisodeResourceSchema)) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        start: z.iso.datetime({ offset: true }).exactOptional(),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        unmonitored: z.stringbool().default(false).exactOptional(),
        includeSeries: z.stringbool().default(false).exactOptional(),
        includeEpisodeFile: z.stringbool().default(false).exactOptional(),
        includeEpisodeImages: z.stringbool().default(false).exactOptional(),
        tags: z.string().default('').exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/calendar/:id',
    describeRoute({
      tags: ['Calendar'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(EpisodeResourceSchema) } },
        },
        '404': { description: 'Not Found' },
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/command',
    describeRoute({
      tags: ['Command'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(z.array(CommandResourceSchema)) } },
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/command/:id',
    describeRoute({ tags: ['Command'], responses: { '200': { description: 'OK' } } }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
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
            'application/json': { schema: resolver(z.array(CustomFilterResourceSchema)) },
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v3/customfilter/:id',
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
    validator('param', z.object({ id: z.string() })),
    validator('json', CustomFilterResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/customfilter/:id',
    describeRoute({ tags: ['CustomFilter'], responses: { '200': { description: 'OK' } } }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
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
            'application/json': { schema: resolver(z.array(CustomFormatResourceSchema)) },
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v3/customformat/:id',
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
    validator('param', z.object({ id: z.string() })),
    validator('json', CustomFormatResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/customformat/:id',
    describeRoute({ tags: ['CustomFormat'], responses: { '200': { description: 'OK' } } }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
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
          content: { 'application/json': { schema: resolver(CustomFormatResourceSchema) } },
        },
      },
    }),
    validator('json', CustomFormatBulkResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/customformat/bulk',
    describeRoute({ tags: ['CustomFormat'], responses: { '200': { description: 'OK' } } }),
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
              schema: resolver(z.array(CustomFormatSpecificationSchemaSchema)),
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
          content: {
            'application/json': { schema: resolver(EpisodeResourcePagingResourceSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(10)
          .exactOptional(),
        sortKey: z.string().exactOptional(),
        sortDirection: SortDirectionSchema.exactOptional(),
        includeSeries: z.stringbool().default(false).exactOptional(),
        includeEpisodeFile: z.stringbool().default(false).exactOptional(),
        includeImages: z.stringbool().default(false).exactOptional(),
        monitored: z.stringbool().default(true).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/wanted/cutoff/:id',
    describeRoute({
      tags: ['Cutoff'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(EpisodeResourceSchema) } },
        },
        '404': { description: 'Not Found' },
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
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
            'application/json': { schema: resolver(z.array(DelayProfileResourceSchema)) },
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v3/delayprofile/:id',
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
    validator('param', z.object({ id: z.string() })),
    validator('json', DelayProfileResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/delayprofile/:id',
    describeRoute({ tags: ['DelayProfile'], responses: { '200': { description: 'OK' } } }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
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
            'text/plain': { schema: resolver(z.array(DelayProfileResourceSchema)) },
            'application/json': { schema: resolver(z.array(DelayProfileResourceSchema)) },
            'text/json': { schema: resolver(z.array(DelayProfileResourceSchema)) },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        after: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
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
          content: { 'application/json': { schema: resolver(z.array(DiskSpaceResourceSchema)) } },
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
            'application/json': { schema: resolver(z.array(DownloadClientResourceSchema)) },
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
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(DownloadClientResourceSchema) } },
        },
      },
    }),
    validator('query', z.object({ forceSave: z.stringbool().default(false).exactOptional() })),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v3/downloadclient/:id',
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator('query', z.object({ forceSave: z.stringbool().default(false).exactOptional() })),
    validator('json', DownloadClientResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/downloadclient/:id',
    describeRoute({ tags: ['DownloadClient'], responses: { '200': { description: 'OK' } } }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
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
          content: { 'application/json': { schema: resolver(DownloadClientResourceSchema) } },
        },
      },
    }),
    validator('json', DownloadClientBulkResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/downloadclient/bulk',
    describeRoute({ tags: ['DownloadClient'], responses: { '200': { description: 'OK' } } }),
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
            'application/json': { schema: resolver(z.array(DownloadClientResourceSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/downloadclient/test',
    describeRoute({ tags: ['DownloadClient'], responses: { '200': { description: 'OK' } } }),
    validator('query', z.object({ forceTest: z.stringbool().default(false).exactOptional() })),
    validator('json', DownloadClientResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/downloadclient/testall',
    describeRoute({ tags: ['DownloadClient'], responses: { '200': { description: 'OK' } } }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/downloadclient/action/:name',
    describeRoute({ tags: ['DownloadClient'], responses: { '200': { description: 'OK' } } }),
    validator('param', z.object({ name: z.string() })),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v3/config/downloadclient/:id',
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
    validator('param', z.object({ id: z.string() })),
    validator('json', DownloadClientConfigResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/episode',
    describeRoute({
      tags: ['Episode'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(z.array(EpisodeResourceSchema)) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        seriesId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        seasonNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        episodeIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              ),
            ),
          )
          .exactOptional(),
        episodeFileId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        includeSeries: z.stringbool().default(false).exactOptional(),
        includeEpisodeFile: z.stringbool().default(false).exactOptional(),
        includeImages: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/episode/:id',
    describeRoute({
      tags: ['Episode'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(EpisodeResourceSchema) } },
        },
        '404': { description: 'Not Found' },
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v3/episode/:id',
    describeRoute({
      tags: ['Episode'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(EpisodeResourceSchema) },
            'application/json': { schema: resolver(EpisodeResourceSchema) },
            'text/json': { schema: resolver(EpisodeResourceSchema) },
          },
        },
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator('json', EpisodeResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v3/episode/monitor',
    describeRoute({ tags: ['Episode'], responses: { '200': { description: 'OK' } } }),
    validator('query', z.object({ includeImages: z.stringbool().default(false).exactOptional() })),
    validator('json', EpisodesMonitoredResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/episodefile',
    describeRoute({
      tags: ['EpisodeFile'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(z.array(EpisodeFileResourceSchema)) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        seriesId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        episodeFileIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              ),
            ),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/episodefile/:id',
    describeRoute({
      tags: ['EpisodeFile'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(EpisodeFileResourceSchema) } },
        },
        '404': { description: 'Not Found' },
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v3/episodefile/:id',
    describeRoute({
      tags: ['EpisodeFile'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(EpisodeFileResourceSchema) },
            'application/json': { schema: resolver(EpisodeFileResourceSchema) },
            'text/json': { schema: resolver(EpisodeFileResourceSchema) },
          },
        },
      },
    }),
    validator('param', z.object({ id: z.string() })),
    validator('json', EpisodeFileResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/episodefile/:id',
    describeRoute({ tags: ['EpisodeFile'], responses: { '200': { description: 'OK' } } }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v3/episodefile/editor',
    describeRoute({
      tags: ['EpisodeFile'],
      responses: { '200': { description: 'OK' } },
      deprecated: true,
    }),
    validator('json', EpisodeFileListResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v3/episodefile/bulk',
    describeRoute({ tags: ['EpisodeFile'], responses: { '200': { description: 'OK' } } }),
    validator('json', z.array(EpisodeFileResourceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/episodefile/bulk',
    describeRoute({ tags: ['EpisodeFile'], responses: { '200': { description: 'OK' } } }),
    validator('json', EpisodeFileListResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/filesystem',
    describeRoute({ tags: ['FileSystem'], responses: { '200': { description: 'OK' } } }),
    validator(
      'query',
      z.object({
        path: z.string().exactOptional(),
        includeFiles: z.stringbool().default(false).exactOptional(),
        allowFoldersWithoutTrailingSlashes: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/filesystem/type',
    describeRoute({ tags: ['FileSystem'], responses: { '200': { description: 'OK' } } }),
    validator('query', z.object({ path: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/filesystem/mediafiles',
    describeRoute({ tags: ['FileSystem'], responses: { '200': { description: 'OK' } } }),
    validator('query', z.object({ path: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/health',
    describeRoute({
      tags: ['Health'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(z.array(HealthResourceSchema)) } },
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
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(10)
          .exactOptional(),
        sortKey: z.string().exactOptional(),
        sortDirection: SortDirectionSchema.exactOptional(),
        includeSeries: z.stringbool().exactOptional(),
        includeEpisode: z.stringbool().exactOptional(),
        eventType: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              ),
            ),
          )
          .exactOptional(),
        episodeId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        downloadId: z.string().exactOptional(),
        seriesIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              ),
            ),
          )
          .exactOptional(),
        languages: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              ),
            ),
          )
          .exactOptional(),
        quality: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              ),
            ),
          )
          .exactOptional(),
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
          content: { 'application/json': { schema: resolver(z.array(HistoryResourceSchema)) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        date: z.iso.datetime({ offset: true }).exactOptional(),
        eventType: EpisodeHistoryEventTypeSchema.exactOptional(),
        includeSeries: z.stringbool().default(false).exactOptional(),
        includeEpisode: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/history/series',
    describeRoute({
      tags: ['History'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(z.array(HistoryResourceSchema)) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        seriesId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        seasonNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        eventType: EpisodeHistoryEventTypeSchema.exactOptional(),
        includeSeries: z.stringbool().default(false).exactOptional(),
        includeEpisode: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/history/failed/:id',
    describeRoute({ tags: ['History'], responses: { '200': { description: 'OK' } } }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v3/config/host/:id',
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
    validator('param', z.object({ id: z.string() })),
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
          content: { 'application/json': { schema: resolver(z.array(ImportListResourceSchema)) } },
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
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(ImportListResourceSchema) } },
        },
      },
    }),
    validator('query', z.object({ forceSave: z.stringbool().default(false).exactOptional() })),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v3/importlist/:id',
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator('query', z.object({ forceSave: z.stringbool().default(false).exactOptional() })),
    validator('json', ImportListResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/importlist/:id',
    describeRoute({ tags: ['ImportList'], responses: { '200': { description: 'OK' } } }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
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
          content: { 'application/json': { schema: resolver(ImportListResourceSchema) } },
        },
      },
    }),
    validator('json', ImportListBulkResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/importlist/bulk',
    describeRoute({ tags: ['ImportList'], responses: { '200': { description: 'OK' } } }),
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
          content: { 'application/json': { schema: resolver(z.array(ImportListResourceSchema)) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/importlist/test',
    describeRoute({ tags: ['ImportList'], responses: { '200': { description: 'OK' } } }),
    validator('query', z.object({ forceTest: z.stringbool().default(false).exactOptional() })),
    validator('json', ImportListResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/importlist/testall',
    describeRoute({ tags: ['ImportList'], responses: { '200': { description: 'OK' } } }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/importlist/action/:name',
    describeRoute({ tags: ['ImportList'], responses: { '200': { description: 'OK' } } }),
    validator('param', z.object({ name: z.string() })),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v3/config/importlist/:id',
    describeRoute({
      tags: ['ImportListConfig'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(ImportListConfigResourceSchema) },
            'application/json': { schema: resolver(ImportListConfigResourceSchema) },
            'text/json': { schema: resolver(ImportListConfigResourceSchema) },
          },
        },
      },
    }),
    validator('param', z.object({ id: z.string() })),
    validator('json', ImportListConfigResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/importlistexclusion',
    describeRoute({
      tags: ['ImportListExclusion'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(z.array(ImportListExclusionResourceSchema)) },
          },
        },
      },
      deprecated: true,
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/importlistexclusion',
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
    '/api/v3/importlistexclusion/paged',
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
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(10)
          .exactOptional(),
        sortKey: z.string().exactOptional(),
        sortDirection: SortDirectionSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/importlistexclusion/:id',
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v3/importlistexclusion/:id',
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
    validator('param', z.object({ id: z.string() })),
    validator('json', ImportListExclusionResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/importlistexclusion/:id',
    describeRoute({ tags: ['ImportListExclusion'], responses: { '200': { description: 'OK' } } }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/importlistexclusion/bulk',
    describeRoute({ tags: ['ImportListExclusion'], responses: { '200': { description: 'OK' } } }),
    validator('json', ImportListExclusionBulkResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/indexer',
    describeRoute({
      tags: ['Indexer'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(z.array(IndexerResourceSchema)) } },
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
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(IndexerResourceSchema) } },
        },
      },
    }),
    validator('query', z.object({ forceSave: z.stringbool().default(false).exactOptional() })),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v3/indexer/:id',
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator('query', z.object({ forceSave: z.stringbool().default(false).exactOptional() })),
    validator('json', IndexerResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/indexer/:id',
    describeRoute({ tags: ['Indexer'], responses: { '200': { description: 'OK' } } }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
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
          content: { 'application/json': { schema: resolver(IndexerResourceSchema) } },
        },
      },
    }),
    validator('json', IndexerBulkResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/indexer/bulk',
    describeRoute({ tags: ['Indexer'], responses: { '200': { description: 'OK' } } }),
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
          content: { 'application/json': { schema: resolver(z.array(IndexerResourceSchema)) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/indexer/test',
    describeRoute({ tags: ['Indexer'], responses: { '200': { description: 'OK' } } }),
    validator('query', z.object({ forceTest: z.stringbool().default(false).exactOptional() })),
    validator('json', IndexerResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/indexer/testall',
    describeRoute({ tags: ['Indexer'], responses: { '200': { description: 'OK' } } }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/indexer/action/:name',
    describeRoute({ tags: ['Indexer'], responses: { '200': { description: 'OK' } } }),
    validator('param', z.object({ name: z.string() })),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v3/config/indexer/:id',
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
    validator('param', z.object({ id: z.string() })),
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
            'text/plain': { schema: resolver(z.array(IndexerFlagResourceSchema)) },
            'application/json': { schema: resolver(z.array(IndexerFlagResourceSchema)) },
            'text/json': { schema: resolver(z.array(IndexerFlagResourceSchema)) },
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
            'text/plain': { schema: resolver(z.array(LanguageResourceSchema)) },
            'application/json': { schema: resolver(z.array(LanguageResourceSchema)) },
            'text/json': { schema: resolver(z.array(LanguageResourceSchema)) },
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/languageprofile',
    describeRoute({
      tags: ['LanguageProfile'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(z.array(LanguageProfileResourceSchema)) },
          },
        },
      },
      deprecated: true,
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/languageprofile',
    describeRoute({
      tags: ['LanguageProfile'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(LanguageProfileResourceSchema) } },
        },
      },
      deprecated: true,
    }),
    validator('json', LanguageProfileResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/languageprofile/:id',
    describeRoute({
      tags: ['LanguageProfile'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(LanguageProfileResourceSchema) } },
        },
        '404': { description: 'Not Found' },
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v3/languageprofile/:id',
    describeRoute({
      tags: ['LanguageProfile'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(LanguageProfileResourceSchema) } },
        },
      },
      deprecated: true,
    }),
    validator('param', z.object({ id: z.string() })),
    validator('json', LanguageProfileResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/languageprofile/:id',
    describeRoute({
      tags: ['LanguageProfile'],
      responses: { '200': { description: 'OK' } },
      deprecated: true,
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/languageprofile/schema',
    describeRoute({
      tags: ['LanguageProfileSchema'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(LanguageProfileResourceSchema) } },
        },
      },
      deprecated: true,
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/localization',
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
    '/api/v3/localization/:id',
    describeRoute({
      tags: ['Localization'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(LocalizationResourceSchema) } },
        },
        '404': { description: 'Not Found' },
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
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
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(10)
          .exactOptional(),
        sortKey: z.string().exactOptional(),
        sortDirection: SortDirectionSchema.exactOptional(),
        level: z.string().exactOptional(),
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
          content: { 'application/json': { schema: resolver(z.array(LogFileResourceSchema)) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/log/file/:filename',
    describeRoute({ tags: ['LogFile'], responses: { '200': { description: 'OK' } } }),
    validator('param', z.object({ filename: z.string().regex(/[-.a-zA-Z0-9]+?\.txt/) })),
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
            'application/json': { schema: resolver(z.array(ManualImportResourceSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        folder: z.string().exactOptional(),
        downloadId: z.string().exactOptional(),
        seriesId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        seasonNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        filterExistingFiles: z.stringbool().default(true).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/manualimport',
    describeRoute({ tags: ['ManualImport'], responses: { '200': { description: 'OK' } } }),
    validator('json', z.array(ManualImportReprocessResourceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/mediacover/:seriesId/:filename',
    describeRoute({ tags: ['MediaCover'], responses: { '200': { description: 'OK' } } }),
    validator(
      'param',
      z.object({
        seriesId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        filename: z.string().regex(/(.+)\.(jpg|png|gif)/),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v3/config/mediamanagement/:id',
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
    validator('param', z.object({ id: z.string() })),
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
          content: { 'application/json': { schema: resolver(z.array(MetadataResourceSchema)) } },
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
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(MetadataResourceSchema) } },
        },
      },
    }),
    validator('query', z.object({ forceSave: z.stringbool().default(false).exactOptional() })),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v3/metadata/:id',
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator('query', z.object({ forceSave: z.stringbool().default(false).exactOptional() })),
    validator('json', MetadataResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/metadata/:id',
    describeRoute({ tags: ['Metadata'], responses: { '200': { description: 'OK' } } }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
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
          content: { 'application/json': { schema: resolver(z.array(MetadataResourceSchema)) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/metadata/test',
    describeRoute({ tags: ['Metadata'], responses: { '200': { description: 'OK' } } }),
    validator('query', z.object({ forceTest: z.stringbool().default(false).exactOptional() })),
    validator('json', MetadataResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/metadata/testall',
    describeRoute({ tags: ['Metadata'], responses: { '200': { description: 'OK' } } }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/metadata/action/:name',
    describeRoute({ tags: ['Metadata'], responses: { '200': { description: 'OK' } } }),
    validator('param', z.object({ name: z.string() })),
    validator('json', MetadataResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/wanted/missing',
    describeRoute({
      tags: ['Missing'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(EpisodeResourcePagingResourceSchema) },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(10)
          .exactOptional(),
        sortKey: z.string().exactOptional(),
        sortDirection: SortDirectionSchema.exactOptional(),
        includeSeries: z.stringbool().default(false).exactOptional(),
        includeImages: z.stringbool().default(false).exactOptional(),
        monitored: z.stringbool().default(true).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/wanted/missing/:id',
    describeRoute({
      tags: ['Missing'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(EpisodeResourceSchema) } },
        },
        '404': { description: 'Not Found' },
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/config/naming',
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v3/config/naming/:id',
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
    validator('param', z.object({ id: z.string() })),
    validator('json', NamingConfigResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/config/naming/examples',
    describeRoute({ tags: ['NamingConfig'], responses: { '200': { description: 'OK' } } }),
    validator(
      'query',
      z.object({
        renameEpisodes: z.stringbool().exactOptional(),
        replaceIllegalCharacters: z.stringbool().exactOptional(),
        colonReplacementFormat: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        customColonReplacementFormat: z.string().exactOptional(),
        multiEpisodeStyle: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        standardEpisodeFormat: z.string().exactOptional(),
        dailyEpisodeFormat: z.string().exactOptional(),
        animeEpisodeFormat: z.string().exactOptional(),
        seriesFolderFormat: z.string().exactOptional(),
        seasonFolderFormat: z.string().exactOptional(),
        specialsFolderFormat: z.string().exactOptional(),
        id: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        resourceName: z.string().exactOptional(),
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
            'application/json': { schema: resolver(z.array(NotificationResourceSchema)) },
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
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(NotificationResourceSchema) } },
        },
      },
    }),
    validator('query', z.object({ forceSave: z.stringbool().default(false).exactOptional() })),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v3/notification/:id',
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator('query', z.object({ forceSave: z.stringbool().default(false).exactOptional() })),
    validator('json', NotificationResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/notification/:id',
    describeRoute({ tags: ['Notification'], responses: { '200': { description: 'OK' } } }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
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
            'application/json': { schema: resolver(z.array(NotificationResourceSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/notification/test',
    describeRoute({ tags: ['Notification'], responses: { '200': { description: 'OK' } } }),
    validator('query', z.object({ forceTest: z.stringbool().default(false).exactOptional() })),
    validator('json', NotificationResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/notification/testall',
    describeRoute({ tags: ['Notification'], responses: { '200': { description: 'OK' } } }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/notification/action/:name',
    describeRoute({ tags: ['Notification'], responses: { '200': { description: 'OK' } } }),
    validator('param', z.object({ name: z.string() })),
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
    validator(
      'query',
      z.object({ title: z.string().exactOptional(), path: z.string().exactOptional() }),
    ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v3/qualitydefinition/:id',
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
    validator('param', z.object({ id: z.string() })),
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
            'text/plain': { schema: resolver(z.array(QualityDefinitionResourceSchema)) },
            'application/json': { schema: resolver(z.array(QualityDefinitionResourceSchema)) },
            'text/json': { schema: resolver(z.array(QualityDefinitionResourceSchema)) },
          },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v3/qualitydefinition/update',
    describeRoute({ tags: ['QualityDefinition'], responses: { '200': { description: 'OK' } } }),
    validator('json', z.array(QualityDefinitionResourceSchema)),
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
            'text/plain': { schema: resolver(QualityDefinitionLimitsResourceSchema) },
            'application/json': { schema: resolver(QualityDefinitionLimitsResourceSchema) },
            'text/json': { schema: resolver(QualityDefinitionLimitsResourceSchema) },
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
            'application/json': { schema: resolver(z.array(QualityProfileResourceSchema)) },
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v3/qualityprofile/:id',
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
    validator('param', z.object({ id: z.string() })),
    validator('json', QualityProfileResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/qualityprofile/:id',
    describeRoute({ tags: ['QualityProfile'], responses: { '200': { description: 'OK' } } }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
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
    '/api/v3/queue/:id',
    describeRoute({ tags: ['Queue'], responses: { '200': { description: 'OK' } } }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        removeFromClient: z.stringbool().default(true).exactOptional(),
        blocklist: z.stringbool().default(false).exactOptional(),
        skipRedownload: z.stringbool().default(false).exactOptional(),
        changeCategory: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/queue/bulk',
    describeRoute({ tags: ['Queue'], responses: { '200': { description: 'OK' } } }),
    validator(
      'query',
      z.object({
        removeFromClient: z.stringbool().default(true).exactOptional(),
        blocklist: z.stringbool().default(false).exactOptional(),
        skipRedownload: z.stringbool().default(false).exactOptional(),
        changeCategory: z.stringbool().default(false).exactOptional(),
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
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(1)
          .exactOptional(),
        pageSize: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .default(10)
          .exactOptional(),
        sortKey: z.string().exactOptional(),
        sortDirection: SortDirectionSchema.exactOptional(),
        includeUnknownSeriesItems: z.stringbool().default(false).exactOptional(),
        includeSeries: z.stringbool().default(false).exactOptional(),
        includeEpisode: z.stringbool().default(false).exactOptional(),
        seriesIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              ),
            ),
          )
          .exactOptional(),
        protocol: DownloadProtocolSchema.exactOptional(),
        languages: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              ),
            ),
          )
          .exactOptional(),
        quality: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              ),
            ),
          )
          .exactOptional(),
        status: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(QueueStatusSchema),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/queue/grab/:id',
    describeRoute({ tags: ['QueueAction'], responses: { '200': { description: 'OK' } } }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/queue/grab/bulk',
    describeRoute({ tags: ['QueueAction'], responses: { '200': { description: 'OK' } } }),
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
          content: { 'application/json': { schema: resolver(z.array(QueueResourceSchema)) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        seriesId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        episodeIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              ),
            ),
          )
          .exactOptional(),
        includeSeries: z.stringbool().default(false).exactOptional(),
        includeEpisode: z.stringbool().default(false).exactOptional(),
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
          content: { 'application/json': { schema: resolver(z.array(ReleaseResourceSchema)) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        seriesId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        episodeId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        seasonNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/release',
    describeRoute({ tags: ['Release'], responses: { '200': { description: 'OK' } } }),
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
            'text/plain': { schema: resolver(z.array(ReleaseProfileResourceSchema)) },
            'application/json': { schema: resolver(z.array(ReleaseProfileResourceSchema)) },
            'text/json': { schema: resolver(z.array(ReleaseProfileResourceSchema)) },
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v3/releaseprofile/:id',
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
    validator('param', z.object({ id: z.string() })),
    validator('json', ReleaseProfileResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/releaseprofile/:id',
    describeRoute({ tags: ['ReleaseProfile'], responses: { '200': { description: 'OK' } } }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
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
            'text/plain': { schema: resolver(z.array(ReleaseResourceSchema)) },
            'application/json': { schema: resolver(z.array(ReleaseResourceSchema)) },
            'text/json': { schema: resolver(z.array(ReleaseResourceSchema)) },
          },
        },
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
            'application/json': { schema: resolver(z.array(RemotePathMappingResourceSchema)) },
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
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
          content: {
            'text/plain': { schema: resolver(RemotePathMappingResourceSchema) },
            'application/json': { schema: resolver(RemotePathMappingResourceSchema) },
            'text/json': { schema: resolver(RemotePathMappingResourceSchema) },
          },
        },
      },
    }),
    validator('param', z.object({ id: z.string() })),
    validator('json', RemotePathMappingResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/remotepathmapping/:id',
    describeRoute({ tags: ['RemotePathMapping'], responses: { '200': { description: 'OK' } } }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/rename',
    describeRoute({
      tags: ['RenameEpisode'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(z.array(RenameEpisodeResourceSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        seriesId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        seasonNumber: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/rename/bulk',
    describeRoute({
      tags: ['RenameEpisode'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'application/json': { schema: resolver(z.array(RenameEpisodeResourceSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        seriesIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.preprocess(
                (val) =>
                  typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                z.int32(),
              ),
            ),
          )
          .exactOptional(),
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
          content: { 'application/json': { schema: resolver(z.array(RootFolderResourceSchema)) } },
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/rootfolder/:id',
    describeRoute({ tags: ['RootFolder'], responses: { '200': { description: 'OK' } } }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/seasonpass',
    describeRoute({ tags: ['SeasonPass'], responses: { '200': { description: 'OK' } } }),
    validator('json', SeasonPassResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/series',
    describeRoute({
      tags: ['Series'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(z.array(SeriesResourceSchema)) } },
        },
      },
    }),
    validator(
      'query',
      z.object({
        tvdbId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        includeSeasonImages: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/series',
    describeRoute({
      tags: ['Series'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(SeriesResourceSchema) } },
        },
      },
    }),
    validator('json', SeriesResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/series/:id',
    describeRoute({
      tags: ['Series'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(SeriesResourceSchema) } },
        },
      },
    }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({ includeSeasonImages: z.stringbool().default(false).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v3/series/:id',
    describeRoute({
      tags: ['Series'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(SeriesResourceSchema) } },
        },
      },
    }),
    validator('param', z.object({ id: z.string() })),
    validator('query', z.object({ moveFiles: z.stringbool().default(false).exactOptional() })),
    validator('json', SeriesResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/series/:id',
    describeRoute({ tags: ['Series'], responses: { '200': { description: 'OK' } } }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    validator(
      'query',
      z.object({
        deleteFiles: z.stringbool().default(false).exactOptional(),
        addImportListExclusion: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v3/series/editor',
    describeRoute({ tags: ['SeriesEditor'], responses: { '200': { description: 'OK' } } }),
    validator('json', SeriesEditorResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/series/editor',
    describeRoute({ tags: ['SeriesEditor'], responses: { '200': { description: 'OK' } } }),
    validator('json', SeriesEditorResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/series/:id/folder',
    describeRoute({ tags: ['SeriesFolder'], responses: { '200': { description: 'OK' } } }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/series/import',
    describeRoute({ tags: ['SeriesImport'], responses: { '200': { description: 'OK' } } }),
    validator('json', z.array(SeriesResourceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/series/lookup',
    describeRoute({
      tags: ['SeriesLookup'],
      responses: {
        '200': {
          description: 'OK',
          content: {
            'text/plain': { schema: resolver(z.array(SeriesResourceSchema)) },
            'application/json': { schema: resolver(z.array(SeriesResourceSchema)) },
            'text/json': { schema: resolver(z.array(SeriesResourceSchema)) },
          },
        },
      },
    }),
    validator(
      'query',
      z.object({
        term: z.string().exactOptional(),
        language: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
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
    describeRoute({ tags: ['System'], responses: { '200': { description: 'OK' } } }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/system/routes/duplicate',
    describeRoute({ tags: ['System'], responses: { '200': { description: 'OK' } } }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/system/shutdown',
    describeRoute({ tags: ['System'], responses: { '200': { description: 'OK' } } }),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v3/system/restart',
    describeRoute({ tags: ['System'], responses: { '200': { description: 'OK' } } }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/tag',
    describeRoute({
      tags: ['Tag'],
      responses: {
        '200': {
          description: 'OK',
          content: { 'application/json': { schema: resolver(z.array(TagResourceSchema)) } },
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v3/tag/:id',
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
    validator('param', z.object({ id: z.string() })),
    validator('json', TagResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/tag/:id',
    describeRoute({ tags: ['Tag'], responses: { '200': { description: 'OK' } } }),
    validator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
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
          content: { 'application/json': { schema: resolver(z.array(TagDetailsResourceSchema)) } },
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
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
          content: {
            'text/plain': { schema: resolver(z.array(TaskResourceSchema)) },
            'application/json': { schema: resolver(z.array(TaskResourceSchema)) },
            'text/json': { schema: resolver(z.array(TaskResourceSchema)) },
          },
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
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
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v3/config/ui/:id',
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
    validator('param', z.object({ id: z.string() })),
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
          content: { 'application/json': { schema: resolver(z.array(UpdateResourceSchema)) } },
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
          content: { 'application/json': { schema: resolver(z.array(LogFileResourceSchema)) } },
        },
      },
    }),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/log/file/update/:filename',
    describeRoute({ tags: ['UpdateLogFile'], responses: { '200': { description: 'OK' } } }),
    validator('param', z.object({ filename: z.string().regex(/[-.a-zA-Z0-9]+?\.txt/) })),
    (c) => { throw new Error('Not implemented') },
  )
