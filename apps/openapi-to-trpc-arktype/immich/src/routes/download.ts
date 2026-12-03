import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { DownloadResponseDtoSchema } from '../components'

const t = initTRPC.create()

export const downloadRouter = t.router({
  postDownloadArchive: t.procedure
    .input(
      type({
        'key?': 'string',
        'slug?': 'string',
        'archiveName?': type('string').describe(
          'The name of the archive to download, without extension',
        ),
        assetIds: type(
          type('string.uuid').and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        )
          .array()
          .describe('Asset IDs'),
        'edited?': type('boolean').describe('Download edited asset if available'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postDownloadInfo: t.procedure
    .input(
      type({
        'key?': 'string',
        'slug?': 'string',
        'albumId?': type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          )
          .describe('Album ID to download'),
        'archiveSize?': type('number.integer >= 1 & number.integer <= 9007199254740991').describe(
          'Archive size limit in bytes',
        ),
        'assetIds?': type(
          type('string.uuid').and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          ),
        )
          .array()
          .describe('Asset IDs to download'),
        'userId?': type('string.uuid')
          .and(
            /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-4[0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12})$/,
          )
          .describe('User ID to download assets from'),
      }),
    )
    .output(DownloadResponseDtoSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
