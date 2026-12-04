import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  AuthorEditorResourceSchema,
  AuthorResourceSchema,
  BlocklistBulkResourceSchema,
  BookEditorResourceSchema,
  BookFileListResourceSchema,
  BookFileResourceSchema,
  BookResourceSchema,
  BooksMonitoredResourceSchema,
  BookshelfResourceSchema,
  CommandResourceSchema,
  CustomFilterResourceSchema,
  CustomFormatResourceSchema,
  DelayProfileResourceSchema,
  DevelopmentConfigResourceSchema,
  DownloadClientBulkResourceSchema,
  DownloadClientConfigResourceSchema,
  DownloadClientResourceSchema,
  EntityHistoryEventTypeSchema,
  HostConfigResourceSchema,
  ImportListBulkResourceSchema,
  ImportListExclusionResourceSchema,
  ImportListResourceSchema,
  IndexerBulkResourceSchema,
  IndexerConfigResourceSchema,
  IndexerResourceSchema,
  ManualImportUpdateResourceSchema,
  MediaManagementConfigResourceSchema,
  MetadataProfileResourceSchema,
  MetadataProviderConfigResourceSchema,
  MetadataResourceSchema,
  NamingConfigResourceSchema,
  NotificationResourceSchema,
  QualityDefinitionResourceSchema,
  QualityProfileResourceSchema,
  QueueBulkResourceSchema,
  ReleaseProfileResourceSchema,
  ReleaseResourceSchema,
  RemotePathMappingResourceSchema,
  RootFolderResourceSchema,
  SortDirectionSchema,
  TagResourceSchema,
  UiConfigResourceSchema,
} from '../components'

export const apiHandler = new Hono()
  .get('/api', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/author', (c) => { throw new Error('Not implemented') })
  .post('/api/v1/author', sValidator('json', AuthorResourceSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/author/:id',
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
    '/api/v1/author/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ moveFiles: z.stringbool().default(false).exactOptional() })),
    sValidator('json', AuthorResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/author/:id',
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
  .put('/api/v1/author/editor', sValidator('json', AuthorEditorResourceSchema), (c) => { throw new Error('Not implemented') })
  .delete('/api/v1/author/editor', sValidator('json', AuthorEditorResourceSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/author/lookup',
    sValidator('query', z.object({ term: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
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
    '/api/v1/blocklist',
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
  .delete(
    '/api/v1/blocklist/:id',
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
  .delete('/api/v1/blocklist/bulk', sValidator('json', BlocklistBulkResourceSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/book',
    sValidator(
      'query',
      z.object({
        authorId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        bookIds: z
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
        titleSlug: z.string().exactOptional(),
        includeAllAuthorBooks: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/book', sValidator('json', BookResourceSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/book/:id/overview',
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
    '/api/v1/book/:id',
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
    '/api/v1/book/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', BookResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/book/:id',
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
  .put('/api/v1/book/monitor', sValidator('json', BooksMonitoredResourceSchema), (c) => { throw new Error('Not implemented') })
  .put('/api/v1/book/editor', sValidator('json', BookEditorResourceSchema), (c) => { throw new Error('Not implemented') })
  .delete('/api/v1/book/editor', sValidator('json', BookEditorResourceSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/bookfile',
    sValidator(
      'query',
      z.object({
        authorId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        bookFileIds: z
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
        bookId: z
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
        unmapped: z.stringbool().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/bookfile/:id',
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
    '/api/v1/bookfile/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', BookFileResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/bookfile/:id',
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
  .put('/api/v1/bookfile/editor', sValidator('json', BookFileListResourceSchema), (c) => { throw new Error('Not implemented') })
  .delete('/api/v1/bookfile/bulk', sValidator('json', BookFileListResourceSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/book/lookup',
    sValidator('query', z.object({ term: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/bookshelf', sValidator('json', BookshelfResourceSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/calendar',
    sValidator(
      'query',
      z.object({
        start: z.iso.datetime({ offset: true }).exactOptional(),
        end: z.iso.datetime({ offset: true }).exactOptional(),
        unmonitored: z.stringbool().default(false).exactOptional(),
        includeAuthor: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/calendar/:id',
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
  .get('/api/v1/customfilter', (c) => { throw new Error('Not implemented') })
  .post('/api/v1/customfilter', sValidator('json', CustomFilterResourceSchema), (c) => { throw new Error('Not implemented') })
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
  .get('/api/v1/customformat', (c) => { throw new Error('Not implemented') })
  .post('/api/v1/customformat', sValidator('json', CustomFormatResourceSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/customformat/:id',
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
    '/api/v1/customformat/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', CustomFormatResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/customformat/:id',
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
  .get('/api/v1/customformat/schema', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/wanted/cutoff',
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
        includeAuthor: z.stringbool().default(false).exactOptional(),
        monitored: z.stringbool().default(true).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/wanted/cutoff/:id',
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
  .get('/api/v1/delayprofile', (c) => { throw new Error('Not implemented') })
  .post('/api/v1/delayprofile', sValidator('json', DelayProfileResourceSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/delayprofile/:id',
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
    '/api/v1/delayprofile/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', DelayProfileResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/delayprofile/:id',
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
    '/api/v1/delayprofile/reorder/:id',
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
        afterId: z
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
  .get('/api/v1/config/development', (c) => { throw new Error('Not implemented') })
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
  .get('/api/v1/diskspace', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/downloadclient', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/downloadclient',
    sValidator('query', z.object({ forceSave: z.stringbool().default(false).exactOptional() })),
    sValidator('json', DownloadClientResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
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
  .get('/api/v1/config/downloadclient', (c) => { throw new Error('Not implemented') })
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
  .get(
    '/api/v1/edition',
    sValidator(
      'query',
      z.object({
        bookId: z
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
  .get(
    '/api/v1/filesystem/mediafiles',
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
        includeAuthor: z.stringbool().exactOptional(),
        includeBook: z.stringbool().exactOptional(),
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
        bookId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        downloadId: z.string().exactOptional(),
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
        eventType: EntityHistoryEventTypeSchema.exactOptional(),
        includeAuthor: z.stringbool().default(false).exactOptional(),
        includeBook: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/history/author',
    sValidator(
      'query',
      z.object({
        authorId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        bookId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        eventType: EntityHistoryEventTypeSchema.exactOptional(),
        includeAuthor: z.stringbool().default(false).exactOptional(),
        includeBook: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/history/failed/:id',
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
  .get('/api/v1/config/host', (c) => { throw new Error('Not implemented') })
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
  .get('/api/v1/importlist', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/importlist',
    sValidator('query', z.object({ forceSave: z.stringbool().default(false).exactOptional() })),
    sValidator('json', ImportListResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/importlist/:id',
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
    '/api/v1/importlist/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ forceSave: z.stringbool().default(false).exactOptional() })),
    sValidator('json', ImportListResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/importlist/:id',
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
  .put('/api/v1/importlist/bulk', sValidator('json', ImportListBulkResourceSchema), (c) => { throw new Error('Not implemented') })
  .delete('/api/v1/importlist/bulk', sValidator('json', ImportListBulkResourceSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/v1/importlist/schema', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/importlist/test',
    sValidator('query', z.object({ forceTest: z.stringbool().default(false).exactOptional() })),
    sValidator('json', ImportListResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/importlist/testall', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/importlist/action/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator('json', ImportListResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/importlistexclusion', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/importlistexclusion',
    sValidator('json', ImportListExclusionResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/importlistexclusion/:id',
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
    '/api/v1/importlistexclusion/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', ImportListExclusionResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/importlistexclusion/:id',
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
  .get('/api/v1/config/indexer', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/config/indexer/:id',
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
    '/api/v1/config/indexer/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', IndexerConfigResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/indexerflag', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/language', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/language/:id',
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
  .get('/api/v1/localization', (c) => { throw new Error('Not implemented') })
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
    '/api/v1/manualimport',
    sValidator(
      'query',
      z.object({
        folder: z.string().exactOptional(),
        downloadId: z.string().exactOptional(),
        authorId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        filterExistingFiles: z.stringbool().default(true).exactOptional(),
        replaceExistingFiles: z.stringbool().default(true).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/manualimport',
    sValidator('json', z.array(ManualImportUpdateResourceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/mediacover/author/:authorId/:filename',
    sValidator(
      'param',
      z.object({
        authorId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        filename: z.string().regex(/(.+)\.(jpg|png|gif)/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/mediacover/book/:bookId/:filename',
    sValidator(
      'param',
      z.object({
        bookId: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
        filename: z.string().regex(/(.+)\.(jpg|png|gif)/),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/config/mediamanagement', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/config/mediamanagement/:id',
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
    '/api/v1/config/mediamanagement/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', MediaManagementConfigResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/metadata', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/metadata',
    sValidator('query', z.object({ forceSave: z.stringbool().default(false).exactOptional() })),
    sValidator('json', MetadataResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/metadata/:id',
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
    '/api/v1/metadata/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ forceSave: z.stringbool().default(false).exactOptional() })),
    sValidator('json', MetadataResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/metadata/:id',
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
  .get('/api/v1/metadata/schema', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/metadata/test',
    sValidator('query', z.object({ forceTest: z.stringbool().default(false).exactOptional() })),
    sValidator('json', MetadataResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/metadata/testall', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/metadata/action/:name',
    sValidator('param', z.object({ name: z.string() })),
    sValidator('json', MetadataResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/metadataprofile', (c) => { throw new Error('Not implemented') })
  .post('/api/v1/metadataprofile', sValidator('json', MetadataProfileResourceSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/metadataprofile/:id',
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
    '/api/v1/metadataprofile/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', MetadataProfileResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/metadataprofile/:id',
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
  .get('/api/v1/metadataprofile/schema', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/config/metadataprovider', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/config/metadataprovider/:id',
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
    '/api/v1/config/metadataprovider/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', MetadataProviderConfigResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/wanted/missing',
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
        includeAuthor: z.stringbool().default(false).exactOptional(),
        monitored: z.stringbool().default(true).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/wanted/missing/:id',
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
  .get('/api/v1/config/naming', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/config/naming/:id',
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
    '/api/v1/config/naming/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', NamingConfigResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/config/naming/examples',
    sValidator(
      'query',
      z.object({
        renameBooks: z.stringbool().exactOptional(),
        replaceIllegalCharacters: z.stringbool().exactOptional(),
        colonReplacementFormat: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        standardBookFormat: z.string().exactOptional(),
        authorFolderFormat: z.string().exactOptional(),
        includeAuthorName: z.stringbool().exactOptional(),
        includeBookTitle: z.stringbool().exactOptional(),
        includeQuality: z.stringbool().exactOptional(),
        replaceSpaces: z.stringbool().exactOptional(),
        separator: z.string().exactOptional(),
        numberStyle: z.string().exactOptional(),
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
  .get('/api/v1/notification', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/notification',
    sValidator('query', z.object({ forceSave: z.stringbool().default(false).exactOptional() })),
    sValidator('json', NotificationResourceSchema),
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
    '/api/v1/parse',
    sValidator('query', z.object({ title: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/qualitydefinition/:id',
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
    '/api/v1/qualitydefinition/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', QualityDefinitionResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/qualitydefinition', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/v1/qualitydefinition/update',
    sValidator('json', z.array(QualityDefinitionResourceSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/qualityprofile', (c) => { throw new Error('Not implemented') })
  .post('/api/v1/qualityprofile', sValidator('json', QualityProfileResourceSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/qualityprofile/:id',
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
    '/api/v1/qualityprofile/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', QualityProfileResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/qualityprofile/:id',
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
  .get('/api/v1/qualityprofile/schema', (c) => { throw new Error('Not implemented') })
  .delete(
    '/api/v1/queue/:id',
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
    '/api/v1/queue/bulk',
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
    '/api/v1/queue',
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
        includeUnknownAuthorItems: z.stringbool().default(false).exactOptional(),
        includeAuthor: z.stringbool().default(false).exactOptional(),
        includeBook: z.stringbool().default(false).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/queue/grab/:id',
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
  .post('/api/v1/queue/grab/bulk', sValidator('json', QueueBulkResourceSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/queue/details',
    sValidator(
      'query',
      z.object({
        authorId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        bookIds: z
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
        includeAuthor: z.stringbool().default(false).exactOptional(),
        includeBook: z.stringbool().default(true).exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/queue/status', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/release',
    sValidator(
      'query',
      z.object({
        bookId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        authorId: z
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
  .post('/api/v1/release', sValidator('json', ReleaseResourceSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/v1/releaseprofile', (c) => { throw new Error('Not implemented') })
  .post('/api/v1/releaseprofile', sValidator('json', ReleaseProfileResourceSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/releaseprofile/:id',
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
    '/api/v1/releaseprofile/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', ReleaseProfileResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/releaseprofile/:id',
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
  .post('/api/v1/release/push', sValidator('json', ReleaseResourceSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/v1/remotepathmapping', (c) => { throw new Error('Not implemented') })
  .post('/api/v1/remotepathmapping', sValidator('json', RemotePathMappingResourceSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/remotepathmapping/:id',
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
    '/api/v1/remotepathmapping/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', RemotePathMappingResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/remotepathmapping/:id',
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
    '/api/v1/rename',
    sValidator(
      'query',
      z.object({
        authorId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        bookId: z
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
    '/api/v1/retag',
    sValidator(
      'query',
      z.object({
        authorId: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .exactOptional(),
        bookId: z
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
  .get('/api/v1/rootfolder', (c) => { throw new Error('Not implemented') })
  .post('/api/v1/rootfolder', sValidator('json', RootFolderResourceSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/rootfolder/:id',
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
    '/api/v1/rootfolder/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', RootFolderResourceSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/rootfolder/:id',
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
    '/api/v1/search',
    sValidator('query', z.object({ term: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/series',
    sValidator(
      'query',
      z.object({
        authorId: z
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
  .get('/api/v1/system/status', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/system/routes', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/system/routes/duplicate', (c) => { throw new Error('Not implemented') })
  .post('/api/v1/system/shutdown', (c) => { throw new Error('Not implemented') })
  .post('/api/v1/system/restart', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/tag', (c) => { throw new Error('Not implemented') })
  .post('/api/v1/tag', sValidator('json', TagResourceSchema), (c) => { throw new Error('Not implemented') })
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
  .get('/api/v1/tag/detail', (c) => { throw new Error('Not implemented') })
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
