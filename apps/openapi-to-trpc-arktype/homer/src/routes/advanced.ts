import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  GlobalSettingListResponseSchema,
  GlobalSettingResponseSchema,
  GlobalSettingUpsertSchema,
  IdResponseSchema,
} from '../components'

const t = initTRPC.create()

export const advancedRouter = t.router({
  getAdvanced: t.procedure
    .input(
      type({
        'page[limit]?': 'number.integer >= 1 & number.integer <= 1000',
        'filter[category]?': 'string',
        'filter[param]?': 'string',
      }),
    )
    .output(GlobalSettingListResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postAdvanced: t.procedure
    .input(GlobalSettingUpsertSchema)
    .output(IdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getAdvancedGuid: t.procedure
    .input(type({ guid: 'string' }))
    .output(GlobalSettingResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putAdvancedGuid: t.procedure
    .input(
      type({
        guid: 'string',
        'partid?': 'number.integer',
        category: 'string',
        'param?': 'string',
        'data?': type({}),
      }),
    )
    .output(IdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteAdvancedGuid: t.procedure.input(type({ guid: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
