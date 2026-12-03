import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  IdResponseSchema,
  MessageResponseSchema,
  UserProfileResponseSchema,
  UserSettingListResponseSchema,
} from '../components'

const t = initTRPC.create()

export const meRouter = t.router({
  getMe: t.procedure.output(UserProfileResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getMeSettings: t.procedure.output(UserSettingListResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putMeSettingsCategory: t.procedure
    .input(type({ category: 'string', param: 'string', data: type({}) }))
    .output(IdResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteMeSettingsCategory: t.procedure.input(type({ category: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postMeDashboardsReset: t.procedure.output(MessageResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
