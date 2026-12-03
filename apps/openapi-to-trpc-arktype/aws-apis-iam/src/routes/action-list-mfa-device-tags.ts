import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const ActionListMFADeviceTagsRouter = t.router({
  getActionListMFADeviceTags: t.procedure
    .input(
      type({
        SerialNumber: type('string')
          .and(/[\w+=\/:,.@-]+/)
          .narrow((data, ctx) => [...data].length >= 9 || ctx.mustBe('at least 9 characters'))
          .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters')),
        'Marker?': type('string')
          .and(/[\u0020-\u00FF]+/)
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 320 || ctx.mustBe('at most 320 characters')),
        'MaxItems?': 'number.integer >= 1 & number.integer <= 1000',
        Action: "'ListMFADeviceTags'",
        Version: "'2010-05-08'",
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionListMFADeviceTags: t.procedure
    .input(
      type({
        'MaxItems?': 'string',
        'Marker?': 'string',
        Action: "'ListMFADeviceTags'",
        Version: "'2010-05-08'",
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
