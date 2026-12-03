import { t, type UnwrapSchema } from 'elysia'

export const ActionsModel = {
  getActionsByIdActionParams: t.Object({ idAction: t.String() }),
  getActionsByIdActionQuery: t.Object({
    display: t.Optional(t.String()),
    entities: t.Optional(t.String()),
    fields: t.Optional(t.String({ default: 'all' })),
    member: t.Optional(t.String()),
    member_fields: t.Optional(t.String({ default: 'avatarHash, fullName, initials and username' })),
    memberCreator: t.Optional(t.String()),
    memberCreator_fields: t.Optional(
      t.String({ default: 'avatarHash, fullName, initials and username' }),
    ),
    key: t.String(),
    token: t.String(),
  }),
  updateActionsByIdActionParams: t.Object({ idAction: t.String() }),
  updateActionsByIdActionQuery: t.Object({ key: t.String(), token: t.String() }),
  deleteActionsByIdActionParams: t.Object({ idAction: t.String() }),
  deleteActionsByIdActionQuery: t.Object({ key: t.String(), token: t.String() }),
  getActionsBoardByIdActionParams: t.Object({ idAction: t.String() }),
  getActionsBoardByIdActionQuery: t.Object({
    fields: t.Optional(t.String({ default: 'all' })),
    key: t.String(),
    token: t.String(),
  }),
  getActionsBoardByIdActionByFieldParams: t.Object({ idAction: t.String(), field: t.String() }),
  getActionsBoardByIdActionByFieldQuery: t.Object({ key: t.String(), token: t.String() }),
  getActionsCardByIdActionParams: t.Object({ idAction: t.String() }),
  getActionsCardByIdActionQuery: t.Object({
    fields: t.Optional(t.String({ default: 'all' })),
    key: t.String(),
    token: t.String(),
  }),
  getActionsCardByIdActionByFieldParams: t.Object({ idAction: t.String(), field: t.String() }),
  getActionsCardByIdActionByFieldQuery: t.Object({ key: t.String(), token: t.String() }),
  getActionsDisplayByIdActionParams: t.Object({ idAction: t.String() }),
  getActionsDisplayByIdActionQuery: t.Object({ key: t.String(), token: t.String() }),
  getActionsEntitiesByIdActionParams: t.Object({ idAction: t.String() }),
  getActionsEntitiesByIdActionQuery: t.Object({ key: t.String(), token: t.String() }),
  getActionsListByIdActionParams: t.Object({ idAction: t.String() }),
  getActionsListByIdActionQuery: t.Object({
    fields: t.Optional(t.String({ default: 'all' })),
    key: t.String(),
    token: t.String(),
  }),
  getActionsListByIdActionByFieldParams: t.Object({ idAction: t.String(), field: t.String() }),
  getActionsListByIdActionByFieldQuery: t.Object({ key: t.String(), token: t.String() }),
  getActionsMemberByIdActionParams: t.Object({ idAction: t.String() }),
  getActionsMemberByIdActionQuery: t.Object({
    fields: t.Optional(t.String({ default: 'all' })),
    key: t.String(),
    token: t.String(),
  }),
  getActionsMemberByIdActionByFieldParams: t.Object({ idAction: t.String(), field: t.String() }),
  getActionsMemberByIdActionByFieldQuery: t.Object({ key: t.String(), token: t.String() }),
  getActionsMemberCreatorByIdActionParams: t.Object({ idAction: t.String() }),
  getActionsMemberCreatorByIdActionQuery: t.Object({
    fields: t.Optional(t.String({ default: 'all' })),
    key: t.String(),
    token: t.String(),
  }),
  getActionsMemberCreatorByIdActionByFieldParams: t.Object({
    idAction: t.String(),
    field: t.String(),
  }),
  getActionsMemberCreatorByIdActionByFieldQuery: t.Object({ key: t.String(), token: t.String() }),
  getActionsOrganizationByIdActionParams: t.Object({ idAction: t.String() }),
  getActionsOrganizationByIdActionQuery: t.Object({
    fields: t.Optional(t.String({ default: 'all' })),
    key: t.String(),
    token: t.String(),
  }),
  getActionsOrganizationByIdActionByFieldParams: t.Object({
    idAction: t.String(),
    field: t.String(),
  }),
  getActionsOrganizationByIdActionByFieldQuery: t.Object({ key: t.String(), token: t.String() }),
  updateActionsTextByIdActionParams: t.Object({ idAction: t.String() }),
  updateActionsTextByIdActionQuery: t.Object({ key: t.String(), token: t.String() }),
  getActionsByIdActionByFieldParams: t.Object({ idAction: t.String(), field: t.String() }),
  getActionsByIdActionByFieldQuery: t.Object({ key: t.String(), token: t.String() }),
} as const

export type ActionsModel = {
  [k in keyof typeof ActionsModel]: UnwrapSchema<(typeof ActionsModel)[k]>
}
