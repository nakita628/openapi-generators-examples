import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ListTagsForResourceResponseSchema,
  TagKeySchema,
  TagResourceResponseSchema,
  TagSchema,
  UntagResourceResponseSchema,
} from '../components'

const t = initTRPC.create()

export const resourcesRouter = t.router({
  getResourcesResourceArnTags: t.procedure
    .input(type({ ResourceArn: 'string' }))
    .output(ListTagsForResourceResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postResourcesResourceArnTags: t.procedure
    .input(
      type({
        ResourceArn: 'string',
        Tags: type(type(TagSchema).array())
          .and(type('1 <= unknown[] <= 200'))
          .describe(
            'Contains a map of the key-value pairs for the resource tag or tags assigned to the resource.',
          ),
      }),
    )
    .output(TagResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteResourcesResourceArnTagsKeys: t.procedure
    .input(
      type({
        ResourceArn: 'string',
        keys: type(type(TagKeySchema).array()).and(type('1 <= unknown[] <= 200')),
      }),
    )
    .output(UntagResourceResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
