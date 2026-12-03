import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  AutoTaggingResourceSchema,
  BlocklistBulkResourceSchema,
  CommandResourceSchema,
  CustomFilterResourceSchema,
  CustomFormatBulkResourceSchema,
  CustomFormatResourceSchema,
  DelayProfileResourceSchema,
  DownloadClientBulkResourceSchema,
  DownloadClientConfigResourceSchema,
  DownloadClientResourceSchema,
  DownloadProtocolSchema,
  EpisodeFileListResourceSchema,
  EpisodeFileResourceSchema,
  EpisodeHistoryEventTypeSchema,
  EpisodeResourceSchema,
  EpisodesMonitoredResourceSchema,
  HostConfigResourceSchema,
  ImportListBulkResourceSchema,
  ImportListConfigResourceSchema,
  ImportListExclusionBulkResourceSchema,
  ImportListExclusionResourceSchema,
  ImportListResourceSchema,
  IndexerBulkResourceSchema,
  IndexerConfigResourceSchema,
  IndexerResourceSchema,
  LanguageProfileResourceSchema,
  ManualImportReprocessResourceSchema,
  MediaManagementConfigResourceSchema,
  MetadataResourceSchema,
  NamingConfigResourceSchema,
  NotificationResourceSchema,
  QualityDefinitionResourceSchema,
  QualityProfileResourceSchema,
  QueueBulkResourceSchema,
  QueueStatusSchema,
  ReleaseProfileResourceSchema,
  ReleaseResourceSchema,
  RemotePathMappingResourceSchema,
  RootFolderResourceSchema,
  SeasonPassResourceSchema,
  SeriesEditorResourceSchema,
  SeriesResourceSchema,
  SortDirectionSchema,
  TagResourceSchema,
  UiConfigResourceSchema,
} from '../components'

export const apiHandler = new Hono()
  .get('/api', (c) => { throw new Error('Not implemented') })
  .get('/api/v3/autotagging', (c) => { throw new Error('Not implemented') })
  .post('/api/v3/autotagging', sValidator('json', AutoTaggingResourceSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v3/autotagging/:id',
    sValidator(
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
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', AutoTaggingResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/autotagging/:id',
    sValidator(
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
  .get('/api/v3/autotagging/schema', (c) => { throw new Error('Not implemented') })
  .get('/api/v3/system/backup', (c) => { throw new Error('Not implemented') })
  .delete(
    '/api/v3/system/backup/:id',
    sValidator(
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
    sValidator(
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
  .post('/api/v3/system/backup/restore/upload', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v3/blocklist',
    sValidator(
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
    sValidator(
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
  .delete('/api/v3/blocklist/bulk', sValidator('json', BlocklistBulkResourceSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v3/calendar',
    sValidator(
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
    sValidator(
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
  .get('/api/v3/command', (c) => { throw new Error('Not implemented') })
  .post('/api/v3/command', sValidator('json', CommandResourceSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v3/command/:id',
    sValidator(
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
    sValidator(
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
  .get('/api/v3/customfilter', (c) => { throw new Error('Not implemented') })
  .post('/api/v3/customfilter', sValidator('json', CustomFilterResourceSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v3/customfilter/:id',
    sValidator(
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
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', CustomFilterResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/customfilter/:id',
    sValidator(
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
  .get('/api/v3/customformat', (c) => { throw new Error('Not implemented') })
  .post('/api/v3/customformat', sValidator('json', CustomFormatResourceSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v3/customformat/:id',
    sValidator(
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
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', CustomFormatResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/customformat/:id',
    sValidator(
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
  .put('/api/v3/customformat/bulk', sValidator('json', CustomFormatBulkResourceSchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/api/v3/customformat/bulk',
    sValidator('json', CustomFormatBulkResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v3/customformat/schema', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v3/wanted/cutoff',
    sValidator(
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
    sValidator(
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
  .get('/api/v3/delayprofile', (c) => { throw new Error('Not implemented') })
  .post('/api/v3/delayprofile', sValidator('json', DelayProfileResourceSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v3/delayprofile/:id',
    sValidator(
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
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', DelayProfileResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/delayprofile/:id',
    sValidator(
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
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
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
  .get('/api/v3/diskspace', (c) => { throw new Error('Not implemented') })
  .get('/api/v3/downloadclient', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v3/downloadclient',
    sValidator('query', z.object({ forceSave: z.stringbool().default(false).exactOptional() })),
    sValidator('json', DownloadClientResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/downloadclient/:id',
    sValidator(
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
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('query', z.object({ forceSave: z.stringbool().default(false).exactOptional() })),
    sValidator('json', DownloadClientResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/downloadclient/:id',
    sValidator(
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
    sValidator('json', DownloadClientBulkResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/downloadclient/bulk',
    sValidator('json', DownloadClientBulkResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v3/downloadclient/schema', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v3/downloadclient/test',
    sValidator('query', z.object({ forceTest: z.stringbool().default(false).exactOptional() })),
    sValidator('json', DownloadClientResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v3/downloadclient/testall', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v3/downloadclient/action/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator('json', DownloadClientResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v3/config/downloadclient', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v3/config/downloadclient/:id',
    sValidator(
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
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', DownloadClientConfigResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/episode',
    sValidator(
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
    sValidator(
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
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('json', EpisodeResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v3/episode/monitor',
    sValidator('query', z.object({ includeImages: z.stringbool().default(false).exactOptional() })),
    sValidator('json', EpisodesMonitoredResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/episodefile',
    sValidator(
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
    sValidator(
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
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', EpisodeFileResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/episodefile/:id',
    sValidator(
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
  .put('/api/v3/episodefile/editor', sValidator('json', EpisodeFileListResourceSchema), (c) => { throw new Error('Not implemented') })
  .put(
    '/api/v3/episodefile/bulk',
    sValidator('json', z.array(EpisodeFileResourceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/v3/episodefile/bulk', sValidator('json', EpisodeFileListResourceSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v3/filesystem',
    sValidator(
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
    sValidator('query', z.object({ path: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/filesystem/mediafiles',
    sValidator('query', z.object({ path: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v3/health', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v3/history',
    sValidator(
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
    sValidator(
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
    sValidator(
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
    sValidator(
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
  .get('/api/v3/config/host', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v3/config/host/:id',
    sValidator(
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
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', HostConfigResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v3/importlist', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v3/importlist',
    sValidator('query', z.object({ forceSave: z.stringbool().default(false).exactOptional() })),
    sValidator('json', ImportListResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/importlist/:id',
    sValidator(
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
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('query', z.object({ forceSave: z.stringbool().default(false).exactOptional() })),
    sValidator('json', ImportListResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/importlist/:id',
    sValidator(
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
  .put('/api/v3/importlist/bulk', sValidator('json', ImportListBulkResourceSchema), (c) => { throw new Error('Not implemented') })
  .delete('/api/v3/importlist/bulk', sValidator('json', ImportListBulkResourceSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/v3/importlist/schema', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v3/importlist/test',
    sValidator('query', z.object({ forceTest: z.stringbool().default(false).exactOptional() })),
    sValidator('json', ImportListResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v3/importlist/testall', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v3/importlist/action/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator('json', ImportListResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v3/config/importlist', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v3/config/importlist/:id',
    sValidator(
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
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', ImportListConfigResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v3/importlistexclusion', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v3/importlistexclusion',
    sValidator('json', ImportListExclusionResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/importlistexclusion/paged',
    sValidator(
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
    sValidator(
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
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', ImportListExclusionResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/importlistexclusion/:id',
    sValidator(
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
    sValidator('json', ImportListExclusionBulkResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v3/indexer', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v3/indexer',
    sValidator('query', z.object({ forceSave: z.stringbool().default(false).exactOptional() })),
    sValidator('json', IndexerResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/indexer/:id',
    sValidator(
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
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('query', z.object({ forceSave: z.stringbool().default(false).exactOptional() })),
    sValidator('json', IndexerResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/indexer/:id',
    sValidator(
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
  .put('/api/v3/indexer/bulk', sValidator('json', IndexerBulkResourceSchema), (c) => { throw new Error('Not implemented') })
  .delete('/api/v3/indexer/bulk', sValidator('json', IndexerBulkResourceSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/v3/indexer/schema', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v3/indexer/test',
    sValidator('query', z.object({ forceTest: z.stringbool().default(false).exactOptional() })),
    sValidator('json', IndexerResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v3/indexer/testall', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v3/indexer/action/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator('json', IndexerResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v3/config/indexer', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v3/config/indexer/:id',
    sValidator(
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
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', IndexerConfigResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v3/indexerflag', (c) => { throw new Error('Not implemented') })
  .get('/api/v3/language', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v3/language/:id',
    sValidator(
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
  .get('/api/v3/languageprofile', (c) => { throw new Error('Not implemented') })
  .post('/api/v3/languageprofile', sValidator('json', LanguageProfileResourceSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v3/languageprofile/:id',
    sValidator(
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
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', LanguageProfileResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/languageprofile/:id',
    sValidator(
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
  .get('/api/v3/languageprofile/schema', (c) => { throw new Error('Not implemented') })
  .get('/api/v3/localization', (c) => { throw new Error('Not implemented') })
  .get('/api/v3/localization/language', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v3/localization/:id',
    sValidator(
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
    sValidator(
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
  .get('/api/v3/log/file', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v3/log/file/:filename',
    sValidator('param', z.object({ filename: z.string().regex(/[-.a-zA-Z0-9]+?\.txt/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/manualimport',
    sValidator(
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
    sValidator('json', z.array(ManualImportReprocessResourceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/mediacover/:seriesId/:filename',
    sValidator(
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
  .get('/api/v3/config/mediamanagement', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v3/config/mediamanagement/:id',
    sValidator(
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
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', MediaManagementConfigResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v3/metadata', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v3/metadata',
    sValidator('query', z.object({ forceSave: z.stringbool().default(false).exactOptional() })),
    sValidator('json', MetadataResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/metadata/:id',
    sValidator(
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
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('query', z.object({ forceSave: z.stringbool().default(false).exactOptional() })),
    sValidator('json', MetadataResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/metadata/:id',
    sValidator(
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
  .get('/api/v3/metadata/schema', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v3/metadata/test',
    sValidator('query', z.object({ forceTest: z.stringbool().default(false).exactOptional() })),
    sValidator('json', MetadataResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v3/metadata/testall', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v3/metadata/action/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator('json', MetadataResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/wanted/missing',
    sValidator(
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
    sValidator(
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
  .get('/api/v3/config/naming', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v3/config/naming/:id',
    sValidator(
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
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', NamingConfigResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/config/naming/examples',
    sValidator(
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
  .get('/api/v3/notification', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v3/notification',
    sValidator('query', z.object({ forceSave: z.stringbool().default(false).exactOptional() })),
    sValidator('json', NotificationResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/notification/:id',
    sValidator(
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
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator('query', z.object({ forceSave: z.stringbool().default(false).exactOptional() })),
    sValidator('json', NotificationResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/notification/:id',
    sValidator(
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
  .get('/api/v3/notification/schema', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v3/notification/test',
    sValidator('query', z.object({ forceTest: z.stringbool().default(false).exactOptional() })),
    sValidator('json', NotificationResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v3/notification/testall', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v3/notification/action/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator('json', NotificationResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/parse',
    sValidator(
      'query',
      z.object({ title: z.string().exactOptional(), path: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/qualitydefinition/:id',
    sValidator(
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
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', QualityDefinitionResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v3/qualitydefinition', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/v3/qualitydefinition/update',
    sValidator('json', z.array(QualityDefinitionResourceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v3/qualitydefinition/limits', (c) => { throw new Error('Not implemented') })
  .get('/api/v3/qualityprofile', (c) => { throw new Error('Not implemented') })
  .post('/api/v3/qualityprofile', sValidator('json', QualityProfileResourceSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v3/qualityprofile/:id',
    sValidator(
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
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', QualityProfileResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/qualityprofile/:id',
    sValidator(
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
  .get('/api/v3/qualityprofile/schema', (c) => { throw new Error('Not implemented') })
  .delete(
    '/api/v3/queue/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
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
    sValidator(
      'query',
      z.object({
        removeFromClient: z.stringbool().default(true).exactOptional(),
        blocklist: z.stringbool().default(false).exactOptional(),
        skipRedownload: z.stringbool().default(false).exactOptional(),
        changeCategory: z.stringbool().default(false).exactOptional(),
      }),
    ),
    sValidator('json', QueueBulkResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/queue',
    sValidator(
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
    sValidator(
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
  .post('/api/v3/queue/grab/bulk', sValidator('json', QueueBulkResourceSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v3/queue/details',
    sValidator(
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
  .get('/api/v3/queue/status', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v3/release',
    sValidator(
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
  .post('/api/v3/release', sValidator('json', ReleaseResourceSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/v3/releaseprofile', (c) => { throw new Error('Not implemented') })
  .post('/api/v3/releaseprofile', sValidator('json', ReleaseProfileResourceSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v3/releaseprofile/:id',
    sValidator(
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
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', ReleaseProfileResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/releaseprofile/:id',
    sValidator(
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
  .post('/api/v3/release/push', sValidator('json', ReleaseResourceSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/v3/remotepathmapping', (c) => { throw new Error('Not implemented') })
  .post('/api/v3/remotepathmapping', sValidator('json', RemotePathMappingResourceSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v3/remotepathmapping/:id',
    sValidator(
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
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', RemotePathMappingResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/remotepathmapping/:id',
    sValidator(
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
    sValidator(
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
    sValidator(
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
  .get('/api/v3/rootfolder', (c) => { throw new Error('Not implemented') })
  .post('/api/v3/rootfolder', sValidator('json', RootFolderResourceSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v3/rootfolder/:id',
    sValidator(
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
    sValidator(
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
  .post('/api/v3/seasonpass', sValidator('json', SeasonPassResourceSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v3/series',
    sValidator(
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
  .post('/api/v3/series', sValidator('json', SeriesResourceSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v3/series/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({ includeSeasonImages: z.stringbool().default(false).exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v3/series/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ moveFiles: z.stringbool().default(false).exactOptional() })),
    sValidator('json', SeriesResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/series/:id',
    sValidator(
      'param',
      z.object({
        id: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        deleteFiles: z.stringbool().default(false).exactOptional(),
        addImportListExclusion: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/api/v3/series/editor', sValidator('json', SeriesEditorResourceSchema), (c) => { throw new Error('Not implemented') })
  .delete('/api/v3/series/editor', sValidator('json', SeriesEditorResourceSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v3/series/:id/folder',
    sValidator(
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
  .post('/api/v3/series/import', sValidator('json', z.array(SeriesResourceSchema)), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v3/series/lookup',
    sValidator(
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
  .get('/api/v3/system/status', (c) => { throw new Error('Not implemented') })
  .get('/api/v3/system/routes', (c) => { throw new Error('Not implemented') })
  .get('/api/v3/system/routes/duplicate', (c) => { throw new Error('Not implemented') })
  .post('/api/v3/system/shutdown', (c) => { throw new Error('Not implemented') })
  .post('/api/v3/system/restart', (c) => { throw new Error('Not implemented') })
  .get('/api/v3/tag', (c) => { throw new Error('Not implemented') })
  .post('/api/v3/tag', sValidator('json', TagResourceSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v3/tag/:id',
    sValidator(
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
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', TagResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v3/tag/:id',
    sValidator(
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
  .get('/api/v3/tag/detail', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v3/tag/detail/:id',
    sValidator(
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
  .get('/api/v3/system/task', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v3/system/task/:id',
    sValidator(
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
    sValidator(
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
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', UiConfigResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v3/config/ui', (c) => { throw new Error('Not implemented') })
  .get('/api/v3/update', (c) => { throw new Error('Not implemented') })
  .get('/api/v3/log/file/update', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v3/log/file/update/:filename',
    sValidator('param', z.object({ filename: z.string().regex(/[-.a-zA-Z0-9]+?\.txt/) })),
    (c) => { throw new Error('Not implemented') },
  )
