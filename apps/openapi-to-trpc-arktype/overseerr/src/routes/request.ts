import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { MediaRequestSchema, PageInfoSchema } from '../components'

const t = initTRPC.create()

export const requestRouter = t.router({
  getRequest: t.procedure
    .input(
      type({
        'take?': 'number | null',
        'skip?': 'number | null',
        'filter?':
          "'all' | 'approved' | 'available' | 'pending' | 'processing' | 'unavailable' | 'failed' | 'deleted' | 'completed' | null",
        'sort?': "'added' | 'modified'",
        'requestedBy?': 'number | null',
      }),
    )
    .output(type({ 'pageInfo?': PageInfoSchema, 'results?': type(MediaRequestSchema).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRequest: t.procedure
    .input(
      type({
        mediaType: "'movie' | 'tv'",
        mediaId: 'number',
        'tvdbId?': 'number',
        'seasons?': "number >= 0[] | 'all'",
        'is4k?': 'boolean',
        'serverId?': 'number',
        'profileId?': 'number',
        'rootFolder?': 'string',
        'languageProfileId?': 'number',
        'userId?': 'number | null',
      }),
    )
    .output(MediaRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRequestCount: t.procedure
    .output(
      type({
        'total?': 'number',
        'movie?': 'number',
        'tv?': 'number',
        'pending?': 'number',
        'approved?': 'number',
        'declined?': 'number',
        'processing?': 'number',
        'available?': 'number',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getRequestRequestId: t.procedure
    .input(type({ requestId: 'string' }))
    .output(MediaRequestSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putRequestRequestId: t.procedure
    .input(
      type({
        requestId: 'string',
        mediaType: "'movie' | 'tv'",
        'seasons?': 'number >= 0[]',
        'is4k?': 'boolean',
        'serverId?': 'number',
        'profileId?': 'number',
        'rootFolder?': 'string',
        'languageProfileId?': 'number',
        'userId?': 'number | null',
      }),
    )
    .output(MediaRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteRequestRequestId: t.procedure.input(type({ requestId: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postRequestRequestIdRetry: t.procedure
    .input(type({ requestId: 'string' }))
    .output(MediaRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postRequestRequestIdStatus: t.procedure
    .input(type({ requestId: 'string', status: "'approve' | 'decline'" }))
    .output(MediaRequestSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
