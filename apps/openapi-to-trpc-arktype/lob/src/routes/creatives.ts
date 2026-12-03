import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  CreativeWritableSchema,
  CrvIdSchema,
  FromAttributeSchema,
  MetadataSchema,
  ResourceDescriptionSchema,
} from '../components'

const t = initTRPC.create()

export const creativesRouter = t.router({
  postCreatives: t.procedure.input(CreativeWritableSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getCreativesCrvId: t.procedure.input(type({ crv_id: CrvIdSchema })).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  patchCreativesCrvId: t.procedure
    .input(
      type({
        crv_id: CrvIdSchema,
        'from?': FromAttributeSchema,
        'description?': ResourceDescriptionSchema,
        'metadata?': MetadataSchema,
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
