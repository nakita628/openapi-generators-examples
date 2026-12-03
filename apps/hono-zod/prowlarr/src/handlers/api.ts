import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  AppProfileResourceSchema,
  ApplicationBulkResourceSchema,
  ApplicationResourceSchema,
  CommandResourceSchema,
  CustomFilterResourceSchema,
  DevelopmentConfigResourceSchema,
  DownloadClientBulkResourceSchema,
  DownloadClientConfigResourceSchema,
  DownloadClientResourceSchema,
  HistoryEventTypeSchema,
  HostConfigResourceSchema,
  IndexerBulkResourceSchema,
  IndexerProxyResourceSchema,
  IndexerResourceSchema,
  NotificationResourceSchema,
  ReleaseResourceSchema,
  SortDirectionSchema,
  TagResourceSchema,
  UiConfigResourceSchema,
} from '../components'

export const apiHandler = new Hono()
  .get('/api', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/applications/:id',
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
    '/api/v1/applications/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ forceSave: z.stringbool().default(false).exactOptional() })),
    sValidator('json', ApplicationResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/applications/:id',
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
  .get('/api/v1/applications', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/applications',
    sValidator('query', z.object({ forceSave: z.stringbool().default(false).exactOptional() })),
    sValidator('json', ApplicationResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/api/v1/applications/bulk', sValidator('json', ApplicationBulkResourceSchema), (c) => { throw new Error('Not implemented') })
  .delete('/api/v1/applications/bulk', sValidator('json', ApplicationBulkResourceSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/v1/applications/schema', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/applications/test',
    sValidator('query', z.object({ forceTest: z.stringbool().default(false).exactOptional() })),
    sValidator('json', ApplicationResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/applications/testall', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/applications/action/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator('json', ApplicationResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/appprofile', (c) => { throw new Error('Not implemented') })
  .post('/api/v1/appprofile', sValidator('json', AppProfileResourceSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/appprofile/:id',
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
    '/api/v1/appprofile/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', AppProfileResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/appprofile/:id',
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
  .get('/api/v1/appprofile/schema', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/system/backup', (c) => { throw new Error('Not implemented') })
  .delete(
    '/api/v1/system/backup/:id',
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
    '/api/v1/system/backup/restore/:id',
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
  .post('/api/v1/system/backup/restore/upload', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/command/:id',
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
    '/api/v1/command/:id',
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
  .get('/api/v1/command', (c) => { throw new Error('Not implemented') })
  .post('/api/v1/command', sValidator('json', CommandResourceSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/customfilter/:id',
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
    '/api/v1/customfilter/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', CustomFilterResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/customfilter/:id',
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
  .get('/api/v1/customfilter', (c) => { throw new Error('Not implemented') })
  .post('/api/v1/customfilter', sValidator('json', CustomFilterResourceSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/config/development/:id',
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
    '/api/v1/config/development/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', DevelopmentConfigResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/config/development', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/downloadclient/:id',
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
    '/api/v1/downloadclient/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ forceSave: z.stringbool().default(false).exactOptional() })),
    sValidator('json', DownloadClientResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/downloadclient/:id',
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
  .get('/api/v1/downloadclient', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/downloadclient',
    sValidator('query', z.object({ forceSave: z.stringbool().default(false).exactOptional() })),
    sValidator('json', DownloadClientResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/downloadclient/bulk',
    sValidator('json', DownloadClientBulkResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/downloadclient/bulk',
    sValidator('json', DownloadClientBulkResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/downloadclient/schema', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/downloadclient/test',
    sValidator('query', z.object({ forceTest: z.stringbool().default(false).exactOptional() })),
    sValidator('json', DownloadClientResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/downloadclient/testall', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/downloadclient/action/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator('json', DownloadClientResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/config/downloadclient/:id',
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
    '/api/v1/config/downloadclient/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', DownloadClientConfigResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/config/downloadclient', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/filesystem',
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
    '/api/v1/filesystem/type',
    sValidator('query', z.object({ path: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/health', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/history',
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
        successful: z.stringbool().exactOptional(),
        downloadId: z.string().exactOptional(),
        indexerIds: z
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
    '/api/v1/history/since',
    sValidator(
      'query',
      z.object({
        date: z.iso.datetime({ offset: true }).exactOptional(),
        eventType: HistoryEventTypeSchema.exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/history/indexer',
    sValidator(
      'query',
      z.object({
        indexerId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        eventType: HistoryEventTypeSchema.exactOptional(),
        limit: z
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
    '/api/v1/config/host/:id',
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
    '/api/v1/config/host/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', HostConfigResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/config/host', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/indexer/:id',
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
    '/api/v1/indexer/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ forceSave: z.stringbool().default(false).exactOptional() })),
    sValidator('json', IndexerResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/indexer/:id',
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
  .get('/api/v1/indexer', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/indexer',
    sValidator('query', z.object({ forceSave: z.stringbool().default(false).exactOptional() })),
    sValidator('json', IndexerResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/api/v1/indexer/bulk', sValidator('json', IndexerBulkResourceSchema), (c) => { throw new Error('Not implemented') })
  .delete('/api/v1/indexer/bulk', sValidator('json', IndexerBulkResourceSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/v1/indexer/schema', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/indexer/test',
    sValidator('query', z.object({ forceTest: z.stringbool().default(false).exactOptional() })),
    sValidator('json', IndexerResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/indexer/testall', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/indexer/action/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator('json', IndexerResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/indexer/categories', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/indexerproxy/:id',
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
    '/api/v1/indexerproxy/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ forceSave: z.stringbool().default(false).exactOptional() })),
    sValidator('json', IndexerProxyResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/indexerproxy/:id',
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
  .get('/api/v1/indexerproxy', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/indexerproxy',
    sValidator('query', z.object({ forceSave: z.stringbool().default(false).exactOptional() })),
    sValidator('json', IndexerProxyResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/indexerproxy/schema', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/indexerproxy/test',
    sValidator('query', z.object({ forceTest: z.stringbool().default(false).exactOptional() })),
    sValidator('json', IndexerProxyResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/indexerproxy/testall', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/indexerproxy/action/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator('json', IndexerProxyResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/indexerstats',
    sValidator(
      'query',
      z.object({
        startDate: z.iso.datetime({ offset: true }).exactOptional(),
        endDate: z.iso.datetime({ offset: true }).exactOptional(),
        indexers: z.string().exactOptional(),
        protocols: z.string().exactOptional(),
        tags: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/indexerstatus', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/localization', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/localization/options', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/log',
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
  .get('/api/v1/log/file', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/log/file/:filename',
    sValidator('param', z.object({ filename: z.string().regex(/[-.a-zA-Z0-9]+?\.txt/) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/indexer/:id/newznab',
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
        t: z.string().exactOptional(),
        q: z.string().exactOptional(),
        cat: z.string().exactOptional(),
        imdbid: z.string().exactOptional(),
        tmdbid: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        extended: z.string().exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        offset: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        minage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        maxage: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        minsize: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        maxsize: z.coerce.bigint().pipe(z.int64()).exactOptional(),
        rid: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        tvmazeid: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        traktid: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        tvdbid: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        doubanid: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        season: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        ep: z.string().exactOptional(),
        album: z.string().exactOptional(),
        artist: z.string().exactOptional(),
        label: z.string().exactOptional(),
        track: z.string().exactOptional(),
        year: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        genre: z.string().exactOptional(),
        author: z.string().exactOptional(),
        title: z.string().exactOptional(),
        publisher: z.string().exactOptional(),
        configured: z.string().exactOptional(),
        source: z.string().exactOptional(),
        host: z.string().exactOptional(),
        server: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/indexer/:id/download',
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
      z.object({ link: z.string().exactOptional(), file: z.string().exactOptional() }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/notification/:id',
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
    '/api/v1/notification/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ forceSave: z.stringbool().default(false).exactOptional() })),
    sValidator('json', NotificationResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/notification/:id',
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
  .get('/api/v1/notification', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/notification',
    sValidator('query', z.object({ forceSave: z.stringbool().default(false).exactOptional() })),
    sValidator('json', NotificationResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/notification/schema', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/notification/test',
    sValidator('query', z.object({ forceTest: z.stringbool().default(false).exactOptional() })),
    sValidator('json', NotificationResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/notification/testall', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/notification/action/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator('json', NotificationResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/search',
    sValidator(
      'query',
      z.object({
        query: z.string().exactOptional(),
        type: z.string().exactOptional(),
        indexerIds: z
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
        categories: z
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
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        offset: z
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
  .post('/api/v1/search', sValidator('json', ReleaseResourceSchema), (c) => { throw new Error('Not implemented') })
  .post('/api/v1/search/bulk', sValidator('json', z.array(ReleaseResourceSchema)), (c) => { throw new Error('Not implemented') })
  .get('/api/v1/system/status', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/system/routes', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/system/routes/duplicate', (c) => { throw new Error('Not implemented') })
  .post('/api/v1/system/shutdown', (c) => { throw new Error('Not implemented') })
  .post('/api/v1/system/restart', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/tag/:id',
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
    '/api/v1/tag/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', TagResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/tag/:id',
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
  .get('/api/v1/tag', (c) => { throw new Error('Not implemented') })
  .post('/api/v1/tag', sValidator('json', TagResourceSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/tag/detail/:id',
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
  .get('/api/v1/tag/detail', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/system/task', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/system/task/:id',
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
    '/api/v1/config/ui/:id',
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
    '/api/v1/config/ui/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', UiConfigResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/config/ui', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/update', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/log/file/update', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/log/file/update/:filename',
    sValidator('param', z.object({ filename: z.string().regex(/[-.a-zA-Z0-9]+?\.txt/) })),
    (c) => { throw new Error('Not implemented') },
  )
