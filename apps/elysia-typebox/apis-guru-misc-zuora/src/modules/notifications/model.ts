import { t, type UnwrapSchema } from 'elysia'

export const NotificationsModel = {
  GET_Query_Email_TemplatesQuery: t.Object({
    start: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 100, default: 20 })),
    eventTypeName: t.Optional(t.String()),
    name: t.Optional(t.String()),
  }),
  GET_Query_Email_TemplatesHeaders: t.Object({
    authorization: t.String(),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  POST_Create_Email_TemplateHeaders: t.Object({
    authorization: t.String(),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  GET_Get_Email_TemplateParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  GET_Get_Email_TemplateHeaders: t.Object({
    authorization: t.String(),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  PUT_Update_Email_TemplateParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  PUT_Update_Email_TemplateHeaders: t.Object({
    authorization: t.String(),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  DELETE_Delete_Email_TemplateParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  DELETE_Delete_Email_TemplateHeaders: t.Object({
    authorization: t.String(),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  DELETE_Delete_Notification_History_For_AccountQuery: t.Object({
    accountId: t.String({ format: 'uuid' }),
  }),
  DELETE_Delete_Notification_History_For_AccountHeaders: t.Object({
    authorization: t.String(),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  GET_Get_Notification_History_Deletion_TaskParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  GET_Get_Notification_History_Deletion_TaskHeaders: t.Object({
    authorization: t.String(),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  GET_Query_Notification_DefinitionsQuery: t.Object({
    start: t.Optional(
      t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647, default: 1 }),
    ),
    limit: t.Optional(t.Integer({ format: 'int32', minimum: 1, maximum: 100, default: 20 })),
    profileId: t.Optional(t.String({ format: 'uuid' })),
    eventTypeName: t.Optional(t.String()),
    emailTemplateId: t.Optional(t.String({ format: 'uuid' })),
  }),
  GET_Query_Notification_DefinitionsHeaders: t.Object({
    authorization: t.String(),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  POST_Create_Notification_DefinitionHeaders: t.Object({
    authorization: t.String(),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  GET_Get_Notification_DefinitionParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  GET_Get_Notification_DefinitionHeaders: t.Object({
    authorization: t.String(),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  PUT_Update_Notification_DefinitionParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  PUT_Update_Notification_DefinitionHeaders: t.Object({
    authorization: t.String(),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
  DELETE_Delete_Notification_DefinitionParams: t.Object({ id: t.String({ format: 'uuid' }) }),
  DELETE_Delete_Notification_DefinitionHeaders: t.Object({
    authorization: t.String(),
    'zuora-track-id': t.Optional(t.String({ maxLength: 64 })),
    'zuora-entity-ids': t.Optional(t.String()),
  }),
} as const

export type NotificationsModel = {
  [k in keyof typeof NotificationsModel]: UnwrapSchema<(typeof NotificationsModel)[k]>
}
