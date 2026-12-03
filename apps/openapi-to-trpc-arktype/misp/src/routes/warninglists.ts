import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { WarninglistIdSchema, WarninglistSchema } from '../components'

const t = initTRPC.create()

export const warninglistsRouter = t.router({
  getWarninglists: t.procedure
    .output(type({ 'Warninglists?': type(type({ 'Warninglist?': WarninglistSchema })).array() }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWarninglists: t.procedure
    .output(type({ 'Warninglists?': type(type({ 'Warninglist?': WarninglistSchema })).array() }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWarninglistsToggleEnable: t.procedure
    .output(type({ 'saved?': 'boolean', 'success?': 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getWarninglistsViewWarninglistId: t.procedure
    .input(type({ warninglistId: WarninglistIdSchema }))
    .output(type({ 'Warninglist?': WarninglistSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWarninglistsCheckValue: t.procedure
    .input(type('string[]'))
    .output(type({}))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postWarninglistsUpdate: t.procedure
    .output(
      type({
        'saved?': 'boolean',
        'success?': 'boolean | null',
        'name?': 'string',
        'message?': 'string',
        'url?': 'string',
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
