import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  ActionFieldsSchema,
  ActionSchema,
  BoardFieldsSchema,
  BoardSchema,
  CardFieldsSchema,
  CardSchema,
  ListFieldsSchema,
  MemberFieldsSchema,
  MemberSchema,
  OrganizationFieldsSchema,
  OrganizationSchema,
  TrelloIDSchema,
  TrelloListSchema,
} from '../components'

const t = initTRPC.create()

export const actionsRouter = t.router({
  getActionsId: t.procedure
    .input(
      type({
        id: TrelloIDSchema,
        'display?': 'boolean',
        'entities?': 'boolean',
        'fields?': 'string',
        'member?': 'boolean',
        'member_fields?': 'string',
        'memberCreator?': 'boolean',
        'memberCreator_fields?': 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putActionsId: t.procedure.input(type({ id: TrelloIDSchema, text: 'string' })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  deleteActionsId: t.procedure.input(type({ id: TrelloIDSchema })).mutation(() => {
    throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
  }),
  getActionsIdField: t.procedure
    .input(type({ id: TrelloIDSchema, field: ActionFieldsSchema }))
    .output(ActionSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActionsIdBoard: t.procedure
    .input(type({ id: TrelloIDSchema, 'fields?': BoardFieldsSchema }))
    .output(BoardSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActionsIdCard: t.procedure
    .input(type({ id: TrelloIDSchema, 'fields?': CardFieldsSchema }))
    .output(CardSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActionsIdList: t.procedure
    .input(type({ id: TrelloIDSchema, 'fields?': ListFieldsSchema }))
    .output(TrelloListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActionsIdMember: t.procedure
    .input(type({ id: TrelloIDSchema, 'fields?': MemberFieldsSchema }))
    .output(MemberSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActionsIdMemberCreator: t.procedure
    .input(type({ id: TrelloIDSchema, 'fields?': MemberFieldsSchema }))
    .output(MemberSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActionsIdOrganization: t.procedure
    .input(type({ id: TrelloIDSchema, 'fields?': OrganizationFieldsSchema }))
    .output(OrganizationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putActionsIdText: t.procedure
    .input(type({ id: TrelloIDSchema, value: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActionsIdActionReactions: t.procedure
    .input(type({ idAction: TrelloIDSchema, 'member?': 'boolean', 'emoji?': 'boolean' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postActionsIdActionReactions: t.procedure
    .input(
      type({
        idAction: TrelloIDSchema,
        'shortName?': type('string').describe(
          'The primary `shortName` of the emoji to add. See [/emoji](#emoji)',
        ),
        'skinVariation?': type('string').describe(
          'The `skinVariation` of the emoji to add. See [/emoji](#emoji)',
        ),
        'native?': type('string').describe(
          'The emoji to add as a native unicode emoji. See [/emoji](#emoji)',
        ),
        'unified?': type('string').describe(
          'The `unified` value of the emoji to add. See [/emoji](#emoji)',
        ),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActionsIdActionReactionsId: t.procedure
    .input(
      type({
        idAction: TrelloIDSchema,
        id: TrelloIDSchema,
        'member?': 'boolean',
        'emoji?': 'boolean',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  deleteActionsIdActionReactionsId: t.procedure
    .input(type({ idAction: TrelloIDSchema, id: TrelloIDSchema }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getActionsIdActionReactionsSummary: t.procedure
    .input(type({ idAction: TrelloIDSchema }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
