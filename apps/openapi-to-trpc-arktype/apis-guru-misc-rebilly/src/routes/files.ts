import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  FileCreateFromInlineSchema,
  FileCreateFromUrlSchema,
  FileDownloadLinkSchema,
  FileSchema,
  PermalinkLinkSchema,
  SelfLinkSchema,
  ServerTimestampSchema,
  SignedLinkLinkSchema,
} from '../components'

const t = initTRPC.create()

export const filesRouter = t.router({
  getFiles: t.procedure
    .input(
      type({
        'limit?': 'number.integer >= 0 & number.integer <= 1000',
        'offset?': 'number.integer >= 0',
        'filter?': 'string',
        'q?': 'string',
        'expand?': 'string',
        'fields?': 'string',
        'sort?': 'string[]',
      }),
    )
    .output(type(FileSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postFiles: t.procedure
    .input(type(FileCreateFromInlineSchema).or(FileCreateFromUrlSchema))
    .output(FileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilesId: t.procedure
    .input(
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
    .output(FileSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putFilesId: t.procedure
    .input(
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        '_links?': type(
          type(
            type(type(type(SelfLinkSchema).or(FileDownloadLinkSchema)).or(SignedLinkLinkSchema)).or(
              PermalinkLinkSchema,
            ),
          ).array(),
        )
          .and(type('unknown[] >= 3'))
          .describe('The links related to resource.'),
        'createdTime?': ServerTimestampSchema.describe('The upload date/time.'),
        'description?': type('string').describe('The File description.'),
        'extension?': type('string').describe('The File extension.'),
        'height?': type('number.integer').describe('Image height, applicable to images only.'),
        'isPublic?': type('boolean').describe(
          'Is the file available publicly (without authentication). If true, the permalink in the _links section contains the public URL.',
        ),
        'mime?': type(
          "'image/png' | 'image/jpeg' | 'image/gif' | 'application/pdf' | 'audio/mpeg'",
        ).describe('The mime type.'),
        'name?': type('string').describe('Original File name.'),
        'sha1?': type('string').describe('Hash sum of the file.'),
        'size?': type('number.integer').describe('The File size in bytes.'),
        'tags?': type('string[]').describe('The tags list.'),
        'updatedTime?': ServerTimestampSchema.describe('The latest update date/time.'),
        'width?': type('number.integer').describe('Image width, applicable to images only.'),
      }),
    )
    .output(FileSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteFilesId: t.procedure
    .input(
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilesIdDownload: t.procedure
    .input(
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        'imageSize?': type('string').and(/^[1-9]{1}[0-9]{1,3}x[1-9]{1}[0-9]{1,3}$/),
      }),
    )
    .output(type('string'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getFilesIdDownloadExtension: t.procedure
    .input(
      type({
        id: type('string')
          .and(/^[@~\-\.\w]+$/)
          .narrow((data, ctx) => [...data].length <= 50 || ctx.mustBe('at most 50 characters')),
        extension: "'.png' | '.jpg' | '.gif'",
      }),
    )
    .output(type('string'))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
