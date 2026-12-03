import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import { CommandSchema, CommandTypeSchema } from '../components'

const t = initTRPC.create()

export const commandsRouter = t.router({
  getCommands: t.procedure
    .input(
      type({
        'all?': 'boolean',
        'userId?': 'number.integer',
        'deviceId?': 'number.integer',
        'groupId?': 'number.integer',
        'refresh?': 'boolean',
      }),
    )
    .output(type(CommandSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommands: t.procedure
    .input(CommandSchema)
    .output(CommandSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommandsSend: t.procedure
    .input(type({ 'deviceId?': 'number.integer' }))
    .output(type(CommandSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postCommandsSend: t.procedure
    .input(CommandSchema)
    .output(CommandSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommandsTypes: t.procedure
    .input(
      type({ 'deviceId?': 'number.integer', 'protocol?': 'string', 'textChannel?': 'boolean' }),
    )
    .output(type(CommandTypeSchema).array())
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putCommandsId: t.procedure
    .input(
      type({
        id: 'number.integer',
        'attributes?': type({}),
        'description?': 'string',
        'deviceId?': 'number.integer',
        'type?': 'string',
      }),
    )
    .output(CommandSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCommandsId: t.procedure.input(type({ id: 'number.integer' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
