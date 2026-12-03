import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'
import {
  BoardFieldsSchema,
  BoardSchema,
  CardFieldsSchema,
  CardSchema,
  ListFieldsSchema,
  MemberFieldsSchema,
  MemberSchema,
  NotificationFieldsSchema,
  NotificationSchema,
  OrganizationFieldsSchema,
  OrganizationSchema,
  TrelloIDSchema,
  TrelloListSchema,
} from '../components'

const t = initTRPC.create()

export const notificationsRouter = t.router({
  getNotificationsId: t.procedure
    .input(
      type({
        id: TrelloIDSchema,
        'board?': 'boolean',
        'board_fields?': BoardFieldsSchema,
        'card?': 'boolean',
        'card_fields?': CardFieldsSchema,
        'display?': 'boolean',
        'entities?': 'boolean',
        'fields?': NotificationFieldsSchema,
        'list?': 'boolean',
        'member?': 'boolean',
        'member_fields?': MemberFieldsSchema,
        'memberCreator?': 'boolean',
        'memberCreator_fields?': MemberFieldsSchema,
        'organization?': 'boolean',
        'organization_fields?': OrganizationFieldsSchema,
      }),
    )
    .output(NotificationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNotificationsId: t.procedure
    .input(type({ id: TrelloIDSchema, 'unread?': 'boolean' }))
    .output(NotificationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsIdField: t.procedure
    .input(type({ id: TrelloIDSchema, field: NotificationFieldsSchema }))
    .output(NotificationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  postNotificationsAllRead: t.procedure
    .input(type({ 'read?': 'boolean', 'ids?': type(TrelloIDSchema).array() }))
    .output(NotificationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNotificationsIdUnread: t.procedure
    .input(type({ id: TrelloIDSchema, 'value?': 'string' }))
    .output(NotificationSchema)
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsIdBoard: t.procedure
    .input(type({ id: TrelloIDSchema, 'fields?': BoardFieldsSchema }))
    .output(BoardSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsIdCard: t.procedure
    .input(type({ id: TrelloIDSchema, 'fields?': CardFieldsSchema }))
    .output(CardSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsIdList: t.procedure
    .input(type({ id: TrelloIDSchema, 'fields?': ListFieldsSchema }))
    .output(TrelloListSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsIdMember: t.procedure
    .input(type({ id: TrelloIDSchema, 'fields?': MemberFieldsSchema }))
    .output(MemberSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsIdMemberCreator: t.procedure
    .input(type({ id: TrelloIDSchema, 'fields?': MemberFieldsSchema }))
    .output(MemberSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsIdOrganization: t.procedure
    .input(type({ id: TrelloIDSchema, 'fields?': OrganizationFieldsSchema }))
    .output(OrganizationSchema)
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
