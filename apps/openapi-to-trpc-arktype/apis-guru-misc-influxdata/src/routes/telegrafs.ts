import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  LabelResponseSchema,
  LabelsResponseSchema,
  ResourceMemberSchema,
  ResourceMembersSchema,
  ResourceOwnerSchema,
  ResourceOwnersSchema,
  TelegrafRequestSchema,
  TelegrafSchema,
  TelegrafsSchema,
} from '../components'

const t = initTRPC.create()

export const telegrafsRouter = t.router({
  getTelegrafs: t.procedure
    .input(type({ 'orgID?': 'string' }))
    .output(TelegrafsSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTelegrafs: t.procedure
    .input(TelegrafRequestSchema)
    .output(TelegrafSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTelegrafsTelegrafID: t.procedure
    .input(type({ telegrafID: 'string' }))
    .output(TelegrafSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putTelegrafsTelegrafID: t.procedure
    .input(
      type({
        telegrafID: 'string',
        'config?': 'string',
        'description?': 'string',
        'metadata?': type({ 'buckets?': 'string[]' }),
        'name?': 'string',
        'orgID?': 'string',
      }),
    )
    .output(TelegrafSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTelegrafsTelegrafID: t.procedure.input(type({ telegrafID: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getTelegrafsTelegrafIDLabels: t.procedure
    .input(type({ telegrafID: 'string' }))
    .output(LabelsResponseSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTelegrafsTelegrafIDLabels: t.procedure
    .input(type({ telegrafID: 'string', 'labelID?': 'string' }))
    .output(LabelResponseSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTelegrafsTelegrafIDLabelsLabelID: t.procedure
    .input(type({ telegrafID: 'string', labelID: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTelegrafsTelegrafIDMembers: t.procedure
    .input(type({ telegrafID: 'string' }))
    .output(ResourceMembersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTelegrafsTelegrafIDMembers: t.procedure
    .input(type({ telegrafID: 'string', id: 'string', 'name?': 'string' }))
    .output(ResourceMemberSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTelegrafsTelegrafIDMembersUserID: t.procedure
    .input(type({ userID: 'string', telegrafID: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getTelegrafsTelegrafIDOwners: t.procedure
    .input(type({ telegrafID: 'string' }))
    .output(ResourceOwnersSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postTelegrafsTelegrafIDOwners: t.procedure
    .input(type({ telegrafID: 'string', id: 'string', 'name?': 'string' }))
    .output(ResourceOwnerSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteTelegrafsTelegrafIDOwnersUserID: t.procedure
    .input(type({ userID: 'string', telegrafID: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
