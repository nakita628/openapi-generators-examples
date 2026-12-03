import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BaseItemDtoQueryResultSchema,
  CollectionTypeSchema,
  SpecialViewOptionDtoSchema,
} from '../components'

const t = initTRPC.create()

export const UserViewsRouter = t.router({
  getUserViews: t.procedure
    .input(
      type({
        'userId?': 'string.uuid',
        'includeExternalContent?': 'boolean',
        'presetViews?': type(CollectionTypeSchema).array(),
        'includeHidden?': 'boolean',
      }),
    )
    .output(BaseItemDtoQueryResultSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getUserViewsGroupingOptions: t.procedure
    .input(type({ 'userId?': 'string.uuid' }))
    .output(type(SpecialViewOptionDtoSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
