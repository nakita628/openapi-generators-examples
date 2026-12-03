import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  DefsOkTrueSchema,
  DefsUserIdSchema,
  ObjsCommentsSchema,
  ObjsFileSchema,
  ObjsPagingSchema,
  ObjsResponseMetadataSchema,
} from '../components'

const t = initTRPC.create()

export const filesInfoRouter = t.router({
  getFilesInfo: t.procedure
    .input(
      type({
        'token?': 'string',
        'file?': 'string',
        'count?': 'string',
        'page?': 'string',
        'limit?': 'number.integer',
        'cursor?': 'string',
      }),
    )
    .output(
      type({
        comments: ObjsCommentsSchema,
        'content_html?': 'unknown | null',
        'editor?': DefsUserIdSchema,
        file: ObjsFileSchema,
        ok: DefsOkTrueSchema,
        'paging?': ObjsPagingSchema,
        'response_metadata?': ObjsResponseMetadataSchema,
        '+': 'reject',
      }).describe('Schema for successful response from files.info method'),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
