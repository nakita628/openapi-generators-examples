import { Hono } from 'hono'
import { sValidator } from '@hono/standard-validator'
import * as z from 'zod'
import {
  FileUpdateInputSchema,
  FolderInputSchema,
  FolderUpdateInputSchema,
  ImportFromUrlInputSchema,
} from '../components'

export const filesHandler = new Hono()
  .post(
    '/files/2026-09/files',
    sValidator(
      'form',
      z
        .object({
          charsetHunch: z
            .string()
            .meta({ examples: [null] })
            .exactOptional(),
          file: z
            .file()
            .meta({ examples: [null] })
            .exactOptional(),
          fileName: z
            .string()
            .meta({ examples: [null] })
            .exactOptional(),
          folderId: z
            .string()
            .meta({ examples: [null] })
            .exactOptional(),
          folderPath: z
            .string()
            .meta({ examples: [null] })
            .exactOptional(),
          options: z
            .string()
            .meta({ examples: [null] })
            .exactOptional(),
        })
        .meta({ examples: [null] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post(
    '/files/2026-09/files/import-from-url/async',
    sValidator('json', ImportFromUrlInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/2026-09/files/import-from-url/async/tasks/:taskId/status',
    sValidator('param', z.object({ taskId: z.string().meta({ examples: [null] }) })),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/2026-09/files/search',
    sValidator(
      'query',
      z.object({
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        allowsAnonymousAccess: z
          .stringbool()
          .meta({ examples: [null] })
          .exactOptional(),
        before: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        createdAt: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        createdAtGte: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        createdAtLte: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        encoding: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        expiresAt: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        expiresAtGte: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        expiresAtLte: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        extension: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        fileMd5: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        height: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        heightGte: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        heightLte: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        idGte: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [null] })
          .exactOptional(),
        idLte: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [null] })
          .exactOptional(),
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.coerce
                .bigint()
                .pipe(z.int64())
                .meta({ examples: [null] }),
            ),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        isUsableInContent: z
          .stringbool()
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        parentFolderIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.coerce
                .bigint()
                .pipe(z.int64())
                .meta({ examples: [null] }),
            ),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        path: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        properties: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().meta({ examples: [null] })),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        size: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [null] })
          .exactOptional(),
        sizeGte: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [null] })
          .exactOptional(),
        sizeLte: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [null] })
          .exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().meta({ examples: [null] })),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        type: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        updatedAt: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        updatedAtGte: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        updatedAtLte: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        url: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        width: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        widthGte: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        widthLte: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/2026-09/files/stat/:path',
    sValidator(
      'param',
      z.object({
        path: z
          .string()
          .regex(/.+/)
          .meta({ examples: [null] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        properties: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().meta({ examples: [null] })),
          )
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/2026-09/files/:fileId',
    sValidator(
      'param',
      z.object({
        fileId: z
          .string()
          .regex(/\d+/)
          .meta({ examples: [null] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        properties: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().meta({ examples: [null] })),
          )
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .put(
    '/files/2026-09/files/:fileId',
    sValidator(
      'param',
      z.object({
        fileId: z
          .string()
          .regex(/\d+/)
          .meta({ examples: [null] }),
      }),
    ),
    sValidator(
      'form',
      z
        .object({
          charsetHunch: z
            .string()
            .meta({ examples: [null] })
            .exactOptional(),
          file: z
            .file()
            .meta({ examples: [null] })
            .exactOptional(),
          options: z
            .string()
            .meta({ examples: [null] })
            .exactOptional(),
        })
        .meta({ examples: [null] }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/files/2026-09/files/:fileId',
    sValidator(
      'param',
      z.object({
        fileId: z
          .string()
          .regex(/\d+/)
          .meta({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/files/2026-09/files/:fileId',
    sValidator(
      'param',
      z.object({
        fileId: z
          .string()
          .regex(/\d+/)
          .meta({ examples: [null] }),
      }),
    ),
    sValidator('json', FileUpdateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/2026-09/files/:fileId/download',
    sValidator(
      'param',
      z.object({
        fileId: z
          .string()
          .regex(/\d+/)
          .meta({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/files/2026-09/files/:fileId/gdpr-delete',
    sValidator(
      'param',
      z.object({
        fileId: z
          .string()
          .regex(/\d+/)
          .meta({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/2026-09/files/:fileId/signed-url',
    sValidator(
      'param',
      z.object({
        fileId: z
          .string()
          .regex(/\d+/)
          .meta({ examples: [null] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        expirationSeconds: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [null] })
          .exactOptional(),
        size: z
          .enum(['icon', 'medium', 'preview', 'thumb'])
          .meta({ examples: [null] })
          .exactOptional(),
        upscale: z
          .stringbool()
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .post('/files/2026-09/folders', sValidator('json', FolderInputSchema), (c) => { throw new Error('Not implemented') })
  .get(
    '/files/2026-09/folders/search',
    sValidator(
      'query',
      z.object({
        after: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        before: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        createdAt: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        createdAtGte: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        createdAtLte: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        idGte: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [null] })
          .exactOptional(),
        idLte: z.coerce
          .bigint()
          .pipe(z.int64())
          .meta({ examples: [null] })
          .exactOptional(),
        ids: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.coerce
                .bigint()
                .pipe(z.int64())
                .meta({ examples: [null] }),
            ),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        limit: z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
            z.int32(),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        parentFolderIds: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(
              z.coerce
                .bigint()
                .pipe(z.int64())
                .meta({ examples: [null] }),
            ),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        path: z
          .string()
          .meta({ examples: [null] })
          .exactOptional(),
        properties: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().meta({ examples: [null] })),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        sort: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().meta({ examples: [null] })),
          )
          .meta({ examples: [null] })
          .exactOptional(),
        updatedAt: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        updatedAtGte: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
        updatedAtLte: z.iso
          .datetime({ offset: true })
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/2026-09/folders/:folderId',
    sValidator(
      'param',
      z.object({
        folderId: z
          .string()
          .regex(/\d+/)
          .meta({ examples: [null] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        properties: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().meta({ examples: [null] })),
          )
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/files/2026-09/folders/:folderId',
    sValidator(
      'param',
      z.object({
        folderId: z
          .string()
          .regex(/\d+/)
          .meta({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .patch(
    '/files/2026-09/folders/:folderId',
    sValidator(
      'param',
      z.object({
        folderId: z
          .string()
          .regex(/\d+/)
          .meta({ examples: [null] }),
      }),
    ),
    sValidator('json', FolderUpdateInputSchema),
    (c) => { throw new Error('Not implemented') },
  )
  .get(
    '/files/2026-09/folders/:folderPath',
    sValidator(
      'param',
      z.object({
        folderPath: z
          .string()
          .regex(/.+/)
          .meta({ examples: [null] }),
      }),
    ),
    sValidator(
      'query',
      z.object({
        properties: z
          .preprocess(
            (val) => (val === undefined || Array.isArray(val) ? val : [val]),
            z.array(z.string().meta({ examples: [null] })),
          )
          .meta({ examples: [null] })
          .exactOptional(),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
  .delete(
    '/files/2026-09/folders/:folderPath',
    sValidator(
      'param',
      z.object({
        folderPath: z
          .string()
          .regex(/.+/)
          .meta({ examples: [null] }),
      }),
    ),
    (c) => { throw new Error('Not implemented') },
  )
