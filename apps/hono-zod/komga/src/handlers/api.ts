import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  ApiKeyRequestDtoSchema,
  BookImportBatchDtoSchema,
  BookMetadataUpdateDtoSchema,
  BookSearchSchema,
  ClientSettingGlobalUpdateDtoSchema,
  ClientSettingUserUpdateDtoSchema,
  CollectionCreationDtoSchema,
  CollectionUpdateDtoSchema,
  DirectoryRequestDtoSchema,
  LibraryCreationDtoSchema,
  LibraryUpdateDtoSchema,
  PageHashCreationDtoSchema,
  PageHashMatchDtoSchema,
  PasswordUpdateDtoSchema,
  R2ProgressionSchema,
  ReadListCreationDtoSchema,
  ReadListUpdateDtoSchema,
  ReadProgressUpdateDtoSchema,
  ScanRequestDtoSchema,
  SeriesMetadataUpdateDtoSchema,
  SeriesSearchSchema,
  SettingsUpdateDtoSchema,
  TachiyomiReadProgressUpdateDtoSchema,
  TachiyomiReadProgressUpdateV2DtoSchema,
  UserCreationDtoSchema,
  UserUpdateDtoSchema,
} from '../components'

export const apiHandler = new Hono()
  .get('/api/logout', (c) => { throw new Error('Not implemented') })
  .post('/api/logout', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/age-ratings',
    sValidator(
      'query',
      z.object({
        library_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        collection_id: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/announcements', (c) => { throw new Error('Not implemented') })
  .put(
    '/api/v1/announcements',
    sValidator(
      'json',
      z.array(z.string()).refine((val) => new Set(val).size === val.length),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/authors',
    sValidator(
      'query',
      z.object({
        search: z.string().default('').exactOptional(),
        library_id: z.string().exactOptional(),
        collection_id: z.string().exactOptional(),
        series_id: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/authors/names',
    sValidator('query', z.object({ search: z.string().default('').exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/authors/roles', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/books',
    sValidator(
      'query',
      z.object({
        search: z.string().exactOptional(),
        library_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        media_status: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['UNKNOWN', 'ERROR', 'READY', 'UNSUPPORTED', 'OUTDATED'])),
          )
          .exactOptional(),
        read_status: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['UNREAD', 'READ', 'IN_PROGRESS'])),
          )
          .exactOptional(),
        released_after: z.iso.date().exactOptional(),
        tag: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unpaged: z.stringbool().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/books/duplicates',
    sValidator(
      'query',
      z.object({
        unpaged: z.stringbool().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/books/import', sValidator('json', BookImportBatchDtoSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/books/latest',
    sValidator(
      'query',
      z.object({
        unpaged: z.stringbool().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/books/list',
    sValidator(
      'query',
      z.object({
        unpaged: z.stringbool().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    sValidator('json', BookSearchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/books/metadata',
    sValidator(
      'json',
      z
        .record(z.string(), BookMetadataUpdateDtoSchema)
        .meta({
          description:
            "A map of book IDs which values are the metadata fields to update. Set a field to null to unset the metadata. You can omit fields you don't want to update.",
        }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/books/ondeck',
    sValidator(
      'query',
      z.object({
        library_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/books/thumbnails',
    sValidator('query', z.object({ for_bigger_result_only: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/books/:bookId', sValidator('param', z.object({ bookId: z.string() })), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/books/:bookId/analyze',
    sValidator('param', z.object({ bookId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/books/:bookId/file',
    sValidator('param', z.object({ bookId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/books/:bookId/file',
    sValidator('param', z.object({ bookId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/books/:bookId/file/*',
    sValidator('param', z.object({ bookId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/books/:bookId/manifest',
    sValidator('param', z.object({ bookId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/books/:bookId/manifest/divina',
    sValidator('param', z.object({ bookId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/books/:bookId/manifest/epub',
    sValidator('param', z.object({ bookId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/books/:bookId/manifest/pdf',
    sValidator('param', z.object({ bookId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/books/:bookId/metadata',
    sValidator('param', z.object({ bookId: z.string() })),
    sValidator('json', BookMetadataUpdateDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/books/:bookId/metadata/refresh',
    sValidator('param', z.object({ bookId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/books/:bookId/next',
    sValidator('param', z.object({ bookId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/books/:bookId/pages',
    sValidator('param', z.object({ bookId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/books/:bookId/pages/:pageNumber',
    sValidator(
      'param',
      z.object({
        bookId: z.string(),
        pageNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    sValidator(
      'query',
      z.object({
        convert: z.enum(['jpeg', 'png']).exactOptional(),
        zero_based: z.stringbool().default(false).exactOptional(),
        contentNegotiation: z.stringbool().default(true).exactOptional(),
      }),
    ),
    sValidator(
      'header',
      z.object({
        accept: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.object({
                charset: z.string().exactOptional(),
                concrete: z.stringbool().exactOptional(),
                parameters: z.record(z.string(), z.string()).exactOptional(),
                qualityValue: z
                  .preprocess(
                    (val) =>
                      typeof val === 'string' &&
                      /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                        ? Number(val)
                        : val,
                    z.number(),
                  )
                  .exactOptional(),
                subtype: z.string().exactOptional(),
                subtypeSuffix: z.string().exactOptional(),
                type: z.string().exactOptional(),
                wildcardSubtype: z.stringbool().exactOptional(),
                wildcardType: z.stringbool().exactOptional(),
              }),
            ),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/books/:bookId/pages/:pageNumber/raw',
    sValidator(
      'param',
      z.object({
        bookId: z.string(),
        pageNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/books/:bookId/pages/:pageNumber/thumbnail',
    sValidator(
      'param',
      z.object({
        bookId: z.string(),
        pageNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/books/:bookId/positions',
    sValidator('param', z.object({ bookId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/books/:bookId/previous',
    sValidator('param', z.object({ bookId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/books/:bookId/progression',
    sValidator('param', z.object({ bookId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/books/:bookId/progression',
    sValidator('param', z.object({ bookId: z.string() })),
    sValidator('json', R2ProgressionSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/books/:bookId/read-progress',
    sValidator('param', z.object({ bookId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/books/:bookId/read-progress',
    sValidator('param', z.object({ bookId: z.string() })),
    sValidator('json', ReadProgressUpdateDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/books/:bookId/readlists',
    sValidator('param', z.object({ bookId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/books/:bookId/resource/:resource',
    sValidator('param', z.object({ bookId: z.string(), resource: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/books/:bookId/thumbnail',
    sValidator('param', z.object({ bookId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/books/:bookId/thumbnails',
    sValidator('param', z.object({ bookId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/books/:bookId/thumbnails',
    sValidator('param', z.object({ bookId: z.string() })),
    sValidator('query', z.object({ selected: z.stringbool().exactOptional() })),
    sValidator('form', z.object({ file: z.file() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/books/:bookId/thumbnails/:thumbnailId',
    sValidator('param', z.object({ bookId: z.string(), thumbnailId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/books/:bookId/thumbnails/:thumbnailId',
    sValidator('param', z.object({ bookId: z.string(), thumbnailId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/books/:bookId/thumbnails/:thumbnailId/selected',
    sValidator('param', z.object({ bookId: z.string(), thumbnailId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/claim', (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/claim',
    sValidator(
      'header',
      z.object({ 'x-komga-email': z.string(), 'x-komga-password': z.string().min(1) }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/client-settings/global',
    sValidator(
      'json',
      z.array(z.string()).refine((val) => new Set(val).size === val.length),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/client-settings/global',
    sValidator('json', z.record(z.string(), ClientSettingGlobalUpdateDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/client-settings/global/list', (c) => { throw new Error('Not implemented') })
  .delete(
    '/api/v1/client-settings/user',
    sValidator(
      'json',
      z.array(z.string()).refine((val) => new Set(val).size === val.length),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/client-settings/user',
    sValidator('json', z.record(z.string(), ClientSettingUserUpdateDtoSchema)),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/client-settings/user/list', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/collections',
    sValidator(
      'query',
      z.object({
        search: z.string().exactOptional(),
        library_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unpaged: z.stringbool().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/collections', sValidator('json', CollectionCreationDtoSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/v1/collections/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/api/v1/collections/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/api/v1/collections/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', CollectionUpdateDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/collections/:id/series',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        library_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        status: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['ENDED', 'ONGOING', 'ABANDONED', 'HIATUS'])),
          )
          .exactOptional(),
        read_status: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['UNREAD', 'READ', 'IN_PROGRESS'])),
          )
          .exactOptional(),
        publisher: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        language: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        genre: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        tag: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        age_rating: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        release_year: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        deleted: z.stringbool().exactOptional(),
        complete: z.stringbool().exactOptional(),
        unpaged: z.stringbool().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        author: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/collections/:id/thumbnail',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/collections/:id/thumbnails',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/collections/:id/thumbnails',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ selected: z.stringbool().exactOptional() })),
    sValidator('form', z.object({ file: z.file() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/collections/:id/thumbnails/:thumbnailId',
    sValidator('param', z.object({ id: z.string(), thumbnailId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/collections/:id/thumbnails/:thumbnailId',
    sValidator('param', z.object({ id: z.string(), thumbnailId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/collections/:id/thumbnails/:thumbnailId/selected',
    sValidator('param', z.object({ id: z.string(), thumbnailId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/filesystem', sValidator('json', DirectoryRequestDtoSchema), (c) => { throw new Error('Not implemented') })
  .get('/api/v1/fonts/families', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/fonts/resource/:fontFamily/css',
    sValidator('param', z.object({ fontFamily: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/fonts/resource/:fontFamily/:fontFile',
    sValidator('param', z.object({ fontFamily: z.string(), fontFile: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/genres',
    sValidator(
      'query',
      z.object({
        library_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        collection_id: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/history',
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/languages',
    sValidator(
      'query',
      z.object({
        library_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        collection_id: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/libraries', (c) => { throw new Error('Not implemented') })
  .post('/api/v1/libraries', sValidator('json', LibraryCreationDtoSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/libraries/:libraryId',
    sValidator('param', z.object({ libraryId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/libraries/:libraryId',
    sValidator('param', z.object({ libraryId: z.string() })),
    sValidator('json', LibraryUpdateDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/libraries/:libraryId',
    sValidator('param', z.object({ libraryId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/libraries/:libraryId',
    sValidator('param', z.object({ libraryId: z.string() })),
    sValidator('json', LibraryUpdateDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/libraries/:libraryId/analyze',
    sValidator('param', z.object({ libraryId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/libraries/:libraryId/empty-trash',
    sValidator('param', z.object({ libraryId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/libraries/:libraryId/metadata/refresh',
    sValidator('param', z.object({ libraryId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/libraries/:libraryId/scan',
    sValidator('param', z.object({ libraryId: z.string() })),
    sValidator('query', z.object({ deep: z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/login/set-cookie', (c) => { throw new Error('Not implemented') })
  .get('/api/v1/oauth2/providers', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/page-hashes',
    sValidator(
      'query',
      z.object({
        action: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['DELETE_AUTO', 'DELETE_MANUAL', 'IGNORE'])),
          )
          .exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put('/api/v1/page-hashes', sValidator('json', PageHashCreationDtoSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/page-hashes/unknown',
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/page-hashes/unknown/:pageHash/thumbnail',
    sValidator('param', z.object({ pageHash: z.string() })),
    sValidator(
      'query',
      z.object({
        resize: z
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
    '/api/v1/page-hashes/:pageHash',
    sValidator('param', z.object({ pageHash: z.string() })),
    sValidator(
      'query',
      z.object({
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/page-hashes/:pageHash/delete-all',
    sValidator('param', z.object({ pageHash: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/page-hashes/:pageHash/delete-match',
    sValidator('param', z.object({ pageHash: z.string() })),
    sValidator('json', PageHashMatchDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/page-hashes/:pageHash/thumbnail',
    sValidator('param', z.object({ pageHash: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/publishers',
    sValidator(
      'query',
      z.object({
        library_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        collection_id: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/readlists',
    sValidator(
      'query',
      z.object({
        search: z.string().exactOptional(),
        library_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        unpaged: z.stringbool().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/api/v1/readlists', sValidator('json', ReadListCreationDtoSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/readlists/match/comicrack',
    sValidator('form', z.object({ file: z.file() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/readlists/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .delete('/api/v1/readlists/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/api/v1/readlists/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', ReadListUpdateDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/readlists/:id/books',
    sValidator('param', z.object({ id: z.string() })),
    sValidator(
      'query',
      z.object({
        library_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        read_status: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['UNREAD', 'READ', 'IN_PROGRESS'])),
          )
          .exactOptional(),
        tag: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        media_status: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['UNKNOWN', 'ERROR', 'READY', 'UNSUPPORTED', 'OUTDATED'])),
          )
          .exactOptional(),
        deleted: z.stringbool().exactOptional(),
        unpaged: z.stringbool().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        author: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/readlists/:id/books/:bookId/next',
    sValidator('param', z.object({ id: z.string(), bookId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/readlists/:id/books/:bookId/previous',
    sValidator('param', z.object({ id: z.string(), bookId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/readlists/:id/file', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/readlists/:id/read-progress/tachiyomi',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/readlists/:id/read-progress/tachiyomi',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', TachiyomiReadProgressUpdateDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/readlists/:id/thumbnail',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/readlists/:id/thumbnails',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/readlists/:id/thumbnails',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ selected: z.stringbool().exactOptional() })),
    sValidator('form', z.object({ file: z.file() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/readlists/:id/thumbnails/:thumbnailId',
    sValidator('param', z.object({ id: z.string(), thumbnailId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/readlists/:id/thumbnails/:thumbnailId',
    sValidator('param', z.object({ id: z.string(), thumbnailId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/readlists/:id/thumbnails/:thumbnailId/selected',
    sValidator('param', z.object({ id: z.string(), thumbnailId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/releases', (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/series',
    sValidator(
      'query',
      z.object({
        search: z.string().exactOptional(),
        library_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        collection_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        status: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['ENDED', 'ONGOING', 'ABANDONED', 'HIATUS'])),
          )
          .exactOptional(),
        read_status: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['UNREAD', 'READ', 'IN_PROGRESS'])),
          )
          .exactOptional(),
        publisher: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        language: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        genre: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        tag: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        age_rating: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        release_year: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        sharing_label: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        deleted: z.stringbool().exactOptional(),
        complete: z.stringbool().exactOptional(),
        oneshot: z.stringbool().exactOptional(),
        unpaged: z.stringbool().exactOptional(),
        search_regex: z.string().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        author: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/series/alphabetical-groups',
    sValidator(
      'query',
      z.object({
        search: z.string().exactOptional(),
        library_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        collection_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        status: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['ENDED', 'ONGOING', 'ABANDONED', 'HIATUS'])),
          )
          .exactOptional(),
        read_status: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['UNREAD', 'READ', 'IN_PROGRESS'])),
          )
          .exactOptional(),
        publisher: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        language: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        genre: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        tag: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        age_rating: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        release_year: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        sharing_label: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        deleted: z.stringbool().exactOptional(),
        complete: z.stringbool().exactOptional(),
        oneshot: z.stringbool().exactOptional(),
        search_regex: z.string().exactOptional(),
        author: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/series/latest',
    sValidator(
      'query',
      z.object({
        library_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        deleted: z.stringbool().exactOptional(),
        oneshot: z.stringbool().exactOptional(),
        unpaged: z.stringbool().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/series/list',
    sValidator(
      'query',
      z.object({
        unpaged: z.stringbool().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    sValidator('json', SeriesSearchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/series/list/alphabetical-groups',
    sValidator('json', SeriesSearchSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/series/new',
    sValidator(
      'query',
      z.object({
        library_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        deleted: z.stringbool().exactOptional(),
        oneshot: z.stringbool().exactOptional(),
        unpaged: z.stringbool().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/series/release-dates',
    sValidator(
      'query',
      z.object({
        library_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        collection_id: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/series/updated',
    sValidator(
      'query',
      z.object({
        library_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        deleted: z.stringbool().exactOptional(),
        oneshot: z.stringbool().exactOptional(),
        unpaged: z.stringbool().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/series/:seriesId',
    sValidator('param', z.object({ seriesId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/series/:seriesId/analyze',
    sValidator('param', z.object({ seriesId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/series/:seriesId/books',
    sValidator('param', z.object({ seriesId: z.string() })),
    sValidator(
      'query',
      z.object({
        media_status: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['UNKNOWN', 'ERROR', 'READY', 'UNSUPPORTED', 'OUTDATED'])),
          )
          .exactOptional(),
        read_status: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.enum(['UNREAD', 'READ', 'IN_PROGRESS'])),
          )
          .exactOptional(),
        tag: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        deleted: z.stringbool().exactOptional(),
        unpaged: z.stringbool().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
        author: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/series/:seriesId/collections',
    sValidator('param', z.object({ seriesId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/series/:seriesId/file',
    sValidator('param', z.object({ seriesId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/series/:seriesId/file',
    sValidator('param', z.object({ seriesId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v1/series/:seriesId/metadata',
    sValidator('param', z.object({ seriesId: z.string() })),
    sValidator('json', SeriesMetadataUpdateDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/series/:seriesId/metadata/refresh',
    sValidator('param', z.object({ seriesId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/series/:seriesId/read-progress',
    sValidator('param', z.object({ seriesId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/series/:seriesId/read-progress',
    sValidator('param', z.object({ seriesId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/series/:seriesId/thumbnail',
    sValidator('param', z.object({ seriesId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/series/:seriesId/thumbnails',
    sValidator('param', z.object({ seriesId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/api/v1/series/:seriesId/thumbnails',
    sValidator('param', z.object({ seriesId: z.string() })),
    sValidator('query', z.object({ selected: z.stringbool().exactOptional() })),
    sValidator('form', z.object({ file: z.file() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/series/:seriesId/thumbnails/:thumbnailId',
    sValidator('param', z.object({ seriesId: z.string(), thumbnailId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/series/:seriesId/thumbnails/:thumbnailId',
    sValidator('param', z.object({ seriesId: z.string(), thumbnailId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v1/series/:seriesId/thumbnails/:thumbnailId/selected',
    sValidator('param', z.object({ seriesId: z.string(), thumbnailId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v1/settings', (c) => { throw new Error('Not implemented') })
  .patch('/api/v1/settings', sValidator('json', SettingsUpdateDtoSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v1/sharing-labels',
    sValidator(
      'query',
      z.object({
        library_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        collection_id: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/api/v1/syncpoints/me',
    sValidator(
      'query',
      z.object({
        key_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tags',
    sValidator(
      'query',
      z.object({
        library_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        collection_id: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tags/book',
    sValidator(
      'query',
      z.object({
        series_id: z.string().exactOptional(),
        readlist_id: z.string().exactOptional(),
        library_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/tags/series',
    sValidator(
      'query',
      z.object({
        library_id: z.string().exactOptional(),
        collection_id: z.string().exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete('/api/v1/tasks', (c) => { throw new Error('Not implemented') })
  .post('/api/v1/transient-books', sValidator('json', ScanRequestDtoSchema), (c) => { throw new Error('Not implemented') })
  .post(
    '/api/v1/transient-books/:id/analyze',
    sValidator('param', z.object({ id: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v1/transient-books/:id/pages/:pageNumber',
    sValidator(
      'param',
      z.object({
        id: z.string(),
        pageNumber: z.preprocess(
          (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
          z.int32(),
        ),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/age-ratings',
    sValidator(
      'query',
      z.object({
        library_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        collection_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        unpaged: z.stringbool().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/authors',
    sValidator(
      'query',
      z.object({
        search: z.string().exactOptional(),
        role: z.string().exactOptional(),
        library_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        collection_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        series_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        readlist_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        unpaged: z.stringbool().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/authors/names',
    sValidator(
      'query',
      z.object({
        search: z.string().exactOptional(),
        role: z.string().exactOptional(),
        library_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        collection_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        series_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        readlist_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        unpaged: z.stringbool().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/authors/roles',
    sValidator(
      'query',
      z.object({
        library_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        collection_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        series_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        readlist_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        unpaged: z.stringbool().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/genres',
    sValidator(
      'query',
      z.object({
        search: z.string().exactOptional(),
        library_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        collection_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        unpaged: z.stringbool().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/languages',
    sValidator(
      'query',
      z.object({
        search: z.string().exactOptional(),
        library_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        collection_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        unpaged: z.stringbool().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/publishers',
    sValidator(
      'query',
      z.object({
        search: z.string().exactOptional(),
        library_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        collection_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        unpaged: z.stringbool().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/series/release-years',
    sValidator(
      'query',
      z.object({
        library_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        collection_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        unpaged: z.stringbool().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/series/:seriesId/read-progress/tachiyomi',
    sValidator('param', z.object({ seriesId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/api/v2/series/:seriesId/read-progress/tachiyomi',
    sValidator('param', z.object({ seriesId: z.string() })),
    sValidator('json', TachiyomiReadProgressUpdateV2DtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/sharing-labels',
    sValidator(
      'query',
      z.object({
        search: z.string().exactOptional(),
        library_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        collection_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        unpaged: z.stringbool().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/tags',
    sValidator(
      'query',
      z.object({
        search: z.string().exactOptional(),
        library_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        collection_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        series_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        readlist_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        include: z.enum(['SERIES', 'BOOK', 'BOTH']).exactOptional(),
        unpaged: z.stringbool().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/users', (c) => { throw new Error('Not implemented') })
  .post('/api/v2/users', sValidator('json', UserCreationDtoSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/api/v2/users/authentication-activity',
    sValidator(
      'query',
      z.object({
        unpaged: z.stringbool().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(20)
          .exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/me',
    sValidator('query', z.object({ 'remember-me': z.stringbool().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get('/api/v2/users/me/api-keys', (c) => { throw new Error('Not implemented') })
  .post('/api/v2/users/me/api-keys', sValidator('json', ApiKeyRequestDtoSchema), (c) => { throw new Error('Not implemented') })
  .delete(
    '/api/v2/users/me/api-keys/:keyId',
    sValidator('param', z.object({ keyId: z.string() })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/me/authentication-activity',
    sValidator(
      'query',
      z.object({
        unpaged: z.stringbool().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(0)
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .default(20)
          .exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch('/api/v2/users/me/password', sValidator('json', PasswordUpdateDtoSchema), (c) => { throw new Error('Not implemented') })
  .delete('/api/v2/users/:id', sValidator('param', z.object({ id: z.string() })), (c) => { throw new Error('Not implemented') })
  .patch(
    '/api/v2/users/:id',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', UserUpdateDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v2/users/:id/authentication-activity/latest',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('query', z.object({ apikey_id: z.string().exactOptional() })),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/api/v2/users/:id/password',
    sValidator('param', z.object({ id: z.string() })),
    sValidator('json', PasswordUpdateDtoSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/notable-entities',
    sValidator(
      'query',
      z.object({
        search: z.string().exactOptional(),
        kind: z.string().exactOptional(),
        library_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        collection_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        series_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        readlist_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        unpaged: z.stringbool().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/notable-entities/kinds',
    sValidator(
      'query',
      z.object({
        library_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        collection_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        series_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        readlist_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        unpaged: z.stringbool().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/api/v3/notable-entities/names',
    sValidator(
      'query',
      z.object({
        search: z.string().exactOptional(),
        kind: z.string().exactOptional(),
        library_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        collection_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        series_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        readlist_id: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string()).refine((val) => new Set(val).size === val.length),
          )
          .exactOptional(),
        unpaged: z.stringbool().exactOptional(),
        page: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
        size: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.number().int(),
          )
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
