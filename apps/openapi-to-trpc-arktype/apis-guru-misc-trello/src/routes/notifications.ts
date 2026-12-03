import { initTRPC, TRPCError } from '@trpc/server'
import { type } from 'arktype'

const t = initTRPC.create()

export const notificationsRouter = t.router({
  postNotificationsAllRead: t.procedure
    .input(type({ key: 'string', token: 'string' }))
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsIdNotification: t.procedure
    .input(
      type({
        idNotification: 'string',
        'display?': 'string',
        'entities?': 'string',
        'fields?': 'string',
        'memberCreator?': 'string',
        'memberCreator_fields?': 'string',
        'board?': 'string',
        'board_fields?': 'string',
        'list?': 'string',
        'card?': 'string',
        'card_fields?': 'string',
        'organization?': 'string',
        'organization_fields?': 'string',
        'member?': 'string',
        'member_fields?': 'string',
        key: 'string',
        token: 'string',
      }),
    )
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNotificationsIdNotification: t.procedure
    .input(
      type({
        idNotification: 'string',
        key: 'string',
        token: 'string',
        'unread?': type('string').describe(' true or false'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsIdNotificationBoard: t.procedure
    .input(type({ idNotification: 'string', 'fields?': 'string', key: 'string', token: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsIdNotificationBoardField: t.procedure
    .input(type({ idNotification: 'string', field: 'string', key: 'string', token: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsIdNotificationCard: t.procedure
    .input(type({ idNotification: 'string', 'fields?': 'string', key: 'string', token: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsIdNotificationCardField: t.procedure
    .input(type({ idNotification: 'string', field: 'string', key: 'string', token: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsIdNotificationDisplay: t.procedure
    .input(type({ idNotification: 'string', key: 'string', token: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsIdNotificationEntities: t.procedure
    .input(type({ idNotification: 'string', key: 'string', token: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsIdNotificationList: t.procedure
    .input(type({ idNotification: 'string', 'fields?': 'string', key: 'string', token: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsIdNotificationListField: t.procedure
    .input(type({ idNotification: 'string', field: 'string', key: 'string', token: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsIdNotificationMember: t.procedure
    .input(type({ idNotification: 'string', 'fields?': 'string', key: 'string', token: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsIdNotificationMemberField: t.procedure
    .input(type({ idNotification: 'string', field: 'string', key: 'string', token: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsIdNotificationMemberCreator: t.procedure
    .input(type({ idNotification: 'string', 'fields?': 'string', key: 'string', token: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsIdNotificationMemberCreatorField: t.procedure
    .input(type({ idNotification: 'string', field: 'string', key: 'string', token: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsIdNotificationOrganization: t.procedure
    .input(type({ idNotification: 'string', 'fields?': 'string', key: 'string', token: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsIdNotificationOrganizationField: t.procedure
    .input(type({ idNotification: 'string', field: 'string', key: 'string', token: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  putNotificationsIdNotificationUnread: t.procedure
    .input(
      type({
        idNotification: 'string',
        key: 'string',
        token: 'string',
        'value?': type('string').describe(' true or false'),
      }),
    )
    .mutation(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
  getNotificationsIdNotificationField: t.procedure
    .input(type({ idNotification: 'string', field: 'string', key: 'string', token: 'string' }))
    .query(() => {
      throw new TRPCError({ code: 'NOT_IMPLEMENTED' })
    }),
})
