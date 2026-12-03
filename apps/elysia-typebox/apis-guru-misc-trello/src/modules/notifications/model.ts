import { t, type UnwrapSchema } from 'elysia'

export const NotificationsModel = {
  addNotificationsAllReadQuery: t.Object({ key: t.String(), token: t.String() }),
  getNotificationsByIdNotificationParams: t.Object({ idNotification: t.String() }),
  getNotificationsByIdNotificationQuery: t.Object({
    display: t.Optional(t.String()),
    entities: t.Optional(t.String()),
    fields: t.Optional(t.String({ default: 'all' })),
    memberCreator: t.Optional(t.String()),
    memberCreator_fields: t.Optional(
      t.String({ default: 'avatarHash, fullName, initials and username' }),
    ),
    board: t.Optional(t.String()),
    board_fields: t.Optional(t.String({ default: 'name' })),
    list: t.Optional(t.String()),
    card: t.Optional(t.String()),
    card_fields: t.Optional(t.String({ default: 'name' })),
    organization: t.Optional(t.String()),
    organization_fields: t.Optional(t.String({ default: 'displayName' })),
    member: t.Optional(t.String()),
    member_fields: t.Optional(t.String({ default: 'avatarHash, fullName, initials and username' })),
    key: t.String(),
    token: t.String(),
  }),
  updateNotificationsByIdNotificationParams: t.Object({ idNotification: t.String() }),
  updateNotificationsByIdNotificationQuery: t.Object({ key: t.String(), token: t.String() }),
  getNotificationsBoardByIdNotificationParams: t.Object({ idNotification: t.String() }),
  getNotificationsBoardByIdNotificationQuery: t.Object({
    fields: t.Optional(t.String({ default: 'all' })),
    key: t.String(),
    token: t.String(),
  }),
  getNotificationsBoardByIdNotificationByFieldParams: t.Object({
    idNotification: t.String(),
    field: t.String(),
  }),
  getNotificationsBoardByIdNotificationByFieldQuery: t.Object({
    key: t.String(),
    token: t.String(),
  }),
  getNotificationsCardByIdNotificationParams: t.Object({ idNotification: t.String() }),
  getNotificationsCardByIdNotificationQuery: t.Object({
    fields: t.Optional(t.String({ default: 'all' })),
    key: t.String(),
    token: t.String(),
  }),
  getNotificationsCardByIdNotificationByFieldParams: t.Object({
    idNotification: t.String(),
    field: t.String(),
  }),
  getNotificationsCardByIdNotificationByFieldQuery: t.Object({
    key: t.String(),
    token: t.String(),
  }),
  getNotificationsDisplayByIdNotificationParams: t.Object({ idNotification: t.String() }),
  getNotificationsDisplayByIdNotificationQuery: t.Object({ key: t.String(), token: t.String() }),
  getNotificationsEntitiesByIdNotificationParams: t.Object({ idNotification: t.String() }),
  getNotificationsEntitiesByIdNotificationQuery: t.Object({ key: t.String(), token: t.String() }),
  getNotificationsListByIdNotificationParams: t.Object({ idNotification: t.String() }),
  getNotificationsListByIdNotificationQuery: t.Object({
    fields: t.Optional(t.String({ default: 'all' })),
    key: t.String(),
    token: t.String(),
  }),
  getNotificationsListByIdNotificationByFieldParams: t.Object({
    idNotification: t.String(),
    field: t.String(),
  }),
  getNotificationsListByIdNotificationByFieldQuery: t.Object({
    key: t.String(),
    token: t.String(),
  }),
  getNotificationsMemberByIdNotificationParams: t.Object({ idNotification: t.String() }),
  getNotificationsMemberByIdNotificationQuery: t.Object({
    fields: t.Optional(t.String({ default: 'all' })),
    key: t.String(),
    token: t.String(),
  }),
  getNotificationsMemberByIdNotificationByFieldParams: t.Object({
    idNotification: t.String(),
    field: t.String(),
  }),
  getNotificationsMemberByIdNotificationByFieldQuery: t.Object({
    key: t.String(),
    token: t.String(),
  }),
  getNotificationsMemberCreatorByIdNotificationParams: t.Object({ idNotification: t.String() }),
  getNotificationsMemberCreatorByIdNotificationQuery: t.Object({
    fields: t.Optional(t.String({ default: 'all' })),
    key: t.String(),
    token: t.String(),
  }),
  getNotificationsMemberCreatorByIdNotificationByFieldParams: t.Object({
    idNotification: t.String(),
    field: t.String(),
  }),
  getNotificationsMemberCreatorByIdNotificationByFieldQuery: t.Object({
    key: t.String(),
    token: t.String(),
  }),
  getNotificationsOrganizationByIdNotificationParams: t.Object({ idNotification: t.String() }),
  getNotificationsOrganizationByIdNotificationQuery: t.Object({
    fields: t.Optional(t.String({ default: 'all' })),
    key: t.String(),
    token: t.String(),
  }),
  getNotificationsOrganizationByIdNotificationByFieldParams: t.Object({
    idNotification: t.String(),
    field: t.String(),
  }),
  getNotificationsOrganizationByIdNotificationByFieldQuery: t.Object({
    key: t.String(),
    token: t.String(),
  }),
  updateNotificationsUnreadByIdNotificationParams: t.Object({ idNotification: t.String() }),
  updateNotificationsUnreadByIdNotificationQuery: t.Object({ key: t.String(), token: t.String() }),
  getNotificationsByIdNotificationByFieldParams: t.Object({
    idNotification: t.String(),
    field: t.String(),
  }),
  getNotificationsByIdNotificationByFieldQuery: t.Object({ key: t.String(), token: t.String() }),
} as const

export type NotificationsModel = {
  [k in keyof typeof NotificationsModel]: UnwrapSchema<(typeof NotificationsModel)[k]>
}
