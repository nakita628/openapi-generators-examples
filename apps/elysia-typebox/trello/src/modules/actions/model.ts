import { t, type UnwrapSchema } from 'elysia'

export const ActionsModel = {
  getActionsIdParams: t.Object({
    idAction: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  getActionsIdQuery: t.Object({
    display: t.Optional(t.Boolean({ default: true })),
    entities: t.Optional(t.Boolean({ default: false })),
    fields: t.Optional(t.String({ default: 'all' })),
    member: t.Optional(t.Boolean({ default: true })),
    member_fields: t.Optional(t.String({ default: 'avatarHash,fullName,initials,username' })),
    memberCreator: t.Optional(t.Boolean({ default: true })),
    memberCreator_fields: t.Optional(
      t.String({ default: 'avatarHash,fullName,initials,username' }),
    ),
  }),
  putActionsIdParams: t.Object({
    idAction: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  putActionsIdQuery: t.Object({ text: t.String() }),
  deleteActionsIdParams: t.Object({
    idAction: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  getActionsIdFieldParams: t.Object({
    idAction: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
    field: t.UnionEnum(
      ['id', 'idMemberCreator', 'data', 'type', 'date', 'limits', 'display', 'memberCreator'],
      { default: undefined },
    ),
  }),
  getActionsIdBoardParams: t.Object({
    idAction: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  getActionsIdBoardQuery: t.Object({
    fields: t.Optional(
      t.UnionEnum(
        [
          'id',
          'name',
          'desc',
          'descData',
          'closed',
          'idMemberCreator',
          'idOrganization',
          'pinned',
          'url',
          'shortUrl',
          'prefs',
          'labelNames',
          'starred',
          'limits',
          'memberships',
          'enterpriseOwned',
        ],
        { default: undefined },
      ),
    ),
  }),
  getActionsIdCardParams: t.Object({
    idAction: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  getActionsIdCardQuery: t.Object({
    fields: t.Optional(
      t.UnionEnum(
        [
          'id',
          'address',
          'badges',
          'checkItemStates',
          'closed',
          'coordinates',
          'creationMethod',
          'dueComplete',
          'dateLastActivity',
          'desc',
          'descData',
          'due',
          'dueReminder',
          'idBoard',
          'idChecklists',
          'idLabels',
          'idList',
          'idMembers',
          'idMembersVoted',
          'idShort',
          'idAttachmentCover',
          'labels',
          'limits',
          'locationName',
          'manualCoverAttachment',
          'name',
          'pos',
          'shortLink',
          'shortUrl',
          'subscribed',
          'url',
          'cover',
          'isTemplate',
        ],
        { description: 'The fields on a Card.', default: 'all' },
      ),
    ),
  }),
  getActionsIdListParams: t.Object({
    idAction: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  getActionsIdListQuery: t.Object({ fields: t.Optional(t.Literal('id', { default: 'all' })) }),
  getActionsIdMemberParams: t.Object({
    idAction: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  getActionsIdMemberQuery: t.Object({ fields: t.Optional(t.Literal('id', { default: 'all' })) }),
  getActionsIdMembercreatorParams: t.Object({
    idAction: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  getActionsIdMembercreatorQuery: t.Object({
    fields: t.Optional(t.Literal('id', { default: 'all' })),
  }),
  getActionsIdOrganizationParams: t.Object({
    idAction: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  getActionsIdOrganizationQuery: t.Object({
    fields: t.Optional(t.UnionEnum(['id', 'name'], { default: 'all' })),
  }),
  putActionsIdTextParams: t.Object({
    idAction: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  putActionsIdTextQuery: t.Object({ value: t.String() }),
  getActionsIdactionReactionsParams: t.Object({
    idAction: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  getActionsIdactionReactionsQuery: t.Object({
    member: t.Optional(t.Boolean({ default: true })),
    emoji: t.Optional(t.Boolean({ default: true })),
  }),
  postActionsIdactionReactionsParams: t.Object({
    idAction: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  postActionsIdactionReactionsBody: t.Object({
    shortName: t.Optional(
      t.String({
        description: 'The primary `shortName` of the emoji to add. See [/emoji](#emoji)',
      }),
    ),
    skinVariation: t.Optional(
      t.String({ description: 'The `skinVariation` of the emoji to add. See [/emoji](#emoji)' }),
    ),
    native: t.Optional(
      t.String({ description: 'The emoji to add as a native unicode emoji. See [/emoji](#emoji)' }),
    ),
    unified: t.Optional(
      t.String({ description: 'The `unified` value of the emoji to add. See [/emoji](#emoji)' }),
    ),
  }),
  getActionsIdactionReactionsIdParams: t.Object({
    idAction: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
    id: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  getActionsIdactionReactionsIdQuery: t.Object({
    member: t.Optional(t.Boolean({ default: true })),
    emoji: t.Optional(t.Boolean({ default: true })),
  }),
  deleteActionsIdactionReactionsIdParams: t.Object({
    idAction: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
    id: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  getActionsIdactionReactionsummaryParams: t.Object({
    idAction: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
} as const

export type ActionsModel = {
  [k in keyof typeof ActionsModel]: UnwrapSchema<(typeof ActionsModel)[k]>
}
