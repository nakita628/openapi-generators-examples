import { initTRPC, TRPCError } from '@trpc/server'
import {
  CreateCommandRequestSchema,
  CreateCommandResponseSchema,
  DeleteCommandResponseSchema,
  GetCommandResponseSchema,
  ListCommandsResponseSchema,
  UpdateCommandRequestSchema,
  UpdateCommandResponseSchema,
} from '../components'

const t = initTRPC.create()

export const commandsRouter = t.router({
  getCommands: t.procedure.output(ListCommandsResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  postCommands: t.procedure
    .input(CreateCommandRequestSchema)
    .output(CreateCommandResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getCommandsName: t.procedure.output(GetCommandResponseSchema).query(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  putCommandsName: t.procedure
    .input(UpdateCommandRequestSchema)
    .output(UpdateCommandResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteCommandsName: t.procedure.output(DeleteCommandResponseSchema).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
})
