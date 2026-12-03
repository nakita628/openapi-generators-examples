import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreateClipResponseSchema,
  GetClipsDownloadResponseSchema,
  GetClipsResponseSchema,
} from '../components'

const t = initTRPC.create()

export const clipsRouter = t.router({
  getClips: t.procedure
    .input(
      type({
        'broadcaster_id?': 'string',
        'game_id?': 'string',
        'id?': 'string[]',
        'started_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'ended_at?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'first?': 'number.integer >= -2147483648 & number.integer <= 2147483647',
        'before?': 'string',
        'after?': 'string',
        'is_featured?': 'boolean',
      }),
    )
    .output(GetClipsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postClips: t.procedure
    .input(
      type({
        broadcaster_id: 'string',
        'title?': 'string',
        'duration?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
      }),
    )
    .output(CreateClipResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getClipsDownloads: t.procedure
    .input(type({ editor_id: 'string', broadcaster_id: 'string', clip_id: 'string[]' }))
    .output(GetClipsDownloadResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
