import { t, type UnwrapSchema } from 'elysia'
import {
  ActionSchema,
  AttachmentSchema,
  CustomFieldItemsSchema,
  TrelloIDSchema,
} from '../../components/schemas'

export const CardsModel = {
  postCardsQuery: t.Object({
    name: t.Optional(t.String()),
    desc: t.Optional(t.String()),
    pos: t.Optional(
      t.Union([
        t.UnionEnum(['top', 'bottom'], { default: undefined }),
        t.Number({ format: 'float', minimum: 0 }),
      ]),
    ),
    due: t.Optional(t.Date()),
    start: t.Optional(t.Union([t.Date(), t.Null()])),
    dueComplete: t.Optional(t.Boolean()),
    idList: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
    idMembers: t.Optional(
      t.Array(t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' })),
    ),
    idLabels: t.Optional(
      t.Array(t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' })),
    ),
    urlSource: t.Optional(t.String({ format: 'url' })),
    fileSource: t.Optional(t.File()),
    mimeType: t.Optional(t.String()),
    idCardSource: t.Optional(
      t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
    ),
    keepFromSource: t.Optional(
      t.UnionEnum(
        [
          'all',
          'attachments',
          'checklists',
          'comments',
          'customFields',
          'due',
          'start',
          'labels',
          'members',
          'start',
          'stickers',
        ],
        { default: 'all' },
      ),
    ),
    address: t.Optional(t.String()),
    locationName: t.Optional(t.String()),
    coordinates: t.Optional(t.String()),
    cardRole: t.Optional(
      t.Union([
        t.UnionEnum(['separator', 'board', 'mirror', 'link'], { default: undefined }),
        t.Null(),
      ]),
    ),
  }),
  getCardsIdParams: t.Object({
    idCard: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  getCardsIdQuery: t.Object({
    fields: t.Optional(t.String()),
    actions: t.Optional(t.String()),
    attachments: t.Optional(t.Union([t.Literal('cover'), t.Boolean()], { default: false })),
    attachment_fields: t.Optional(t.String({ default: 'all' })),
    members: t.Optional(t.Boolean({ default: false })),
    member_fields: t.Optional(t.String()),
    membersVoted: t.Optional(t.Boolean({ default: false })),
    memberVoted_fields: t.Optional(t.String()),
    checkItemStates: t.Optional(t.Boolean({ default: false })),
    checklists: t.Optional(t.String({ default: 'none' })),
    checklist_fields: t.Optional(t.String({ default: 'all' })),
    board: t.Optional(t.Boolean({ default: false })),
    board_fields: t.Optional(t.String()),
    list: t.Optional(t.Boolean({ default: false })),
    pluginData: t.Optional(t.Boolean({ default: false })),
    stickers: t.Optional(t.Boolean({ default: false })),
    sticker_fields: t.Optional(t.String({ default: 'all' })),
    customFieldItems: t.Optional(t.Boolean({ default: false })),
  }),
  putCardsIdParams: t.Object({
    idCard: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  putCardsIdQuery: t.Object({
    name: t.Optional(t.String()),
    desc: t.Optional(t.String()),
    closed: t.Optional(t.Boolean()),
    idMembers: t.Optional(
      t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
    ),
    idAttachmentCover: t.Optional(
      t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
    ),
    idList: t.Optional(
      t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
    ),
    idLabels: t.Optional(
      t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
    ),
    idBoard: t.Optional(
      t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
    ),
    pos: t.Optional(
      t.Union([
        t.UnionEnum(['top', 'bottom'], { default: undefined }),
        t.Number({ format: 'float' }),
      ]),
    ),
    due: t.Optional(t.Union([t.Date(), t.Null()])),
    start: t.Optional(t.Union([t.Date(), t.Null()])),
    dueComplete: t.Optional(t.Boolean()),
    subscribed: t.Optional(t.Boolean()),
    address: t.Optional(t.String()),
    locationName: t.Optional(t.String()),
    coordinates: t.Optional(t.String()),
    cover: t.Optional(
      t.ObjectString({
        value: t.Optional(
          t.Object(
            {
              color: t.Optional(
                t.UnionEnum(
                  [
                    'pink',
                    'yellow',
                    'lime',
                    'blue',
                    'black',
                    'orange',
                    'red',
                    'purple',
                    'sky',
                    'green',
                  ],
                  {
                    example: 'pink',
                    description:
                      'One of: `pink, yellow, lime, blue, black, orange, red, purple, sky, green`',
                    default: undefined,
                  },
                ),
              ),
              brightness: t.Optional(
                t.UnionEnum(['dark', 'light'], {
                  description:
                    'Determines whether the text on the cover should be dark or light. Setting it to `light` will make the text on the card cover dark. And vice versa, setting it to dark will make the text on the card cover light',
                  default: undefined,
                }),
              ),
              url: t.Optional(
                t.String({
                  format: 'url',
                  description:
                    'Used if making an image the cover. Only Unsplash URLs (https://images.unsplash.com/) work.',
                }),
              ),
            },
            {
              description:
                "An object containing information regarding the card's cover \n `brightness` can be sent alongside any of the other parameters, but all of the other parameters are mutually exclusive; you can not have the cover be a color and an `idAttachment` at the same time.",
            },
          ),
        ),
      }),
    ),
  }),
  deleteCardsIdParams: t.Object({
    idCard: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  getCardsIdFieldParams: t.Object({
    idCard: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
    field: t.UnionEnum(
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
      { description: 'The fields on a Card.', default: undefined },
    ),
  }),
  getCardsIdActionsParams: t.Object({
    idCard: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  getCardsIdActionsQuery: t.Object({
    filter: t.Optional(t.String({ default: 'commentCard, updateCard:idList' })),
    page: t.Optional(t.Number({ maximum: 19, default: 0 })),
  }),
  getCardsIdActionsResponse200: t.Array(ActionSchema),
  getCardsIdAttachmentsParams: t.Object({
    idCard: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  getCardsIdAttachmentsQuery: t.Object({
    fields: t.Optional(t.String({ default: 'all' })),
    filter: t.Optional(t.String({ default: 'false' })),
  }),
  getCardsIdAttachmentsResponse200: t.Array(AttachmentSchema),
  postCardsIdAttachmentsParams: t.Object({
    idCard: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  postCardsIdAttachmentsQuery: t.Object({
    name: t.Optional(t.String()),
    file: t.Optional(t.File()),
    mimeType: t.Optional(t.String()),
    url: t.Optional(t.String()),
    setCover: t.Optional(t.Boolean({ default: false })),
  }),
  postCardsIdAttachmentsResponse200: t.Array(AttachmentSchema),
  getCardsIdAttachmentsIdattachmentParams: t.Object({
    idCard: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
    idAttachment: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  getCardsIdAttachmentsIdattachmentQuery: t.Object({
    fields: t.Optional(
      t.Array(
        t.UnionEnum(
          [
            'id',
            'bytes',
            'date',
            'edgeColor',
            'idMember',
            'isUpload',
            'mimeType',
            'name',
            'previews',
            'url',
            'pos',
          ],
          { default: undefined },
        ),
        { default: ['all'] },
      ),
    ),
  }),
  getCardsIdAttachmentsIdattachmentResponse200: t.Array(AttachmentSchema),
  deletedCardsIdAttachmentsIdattachmentParams: t.Object({
    idCard: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
    idAttachment: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  getCardsIdBoardParams: t.Object({
    idCard: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  getCardsIdBoardQuery: t.Object({ fields: t.Optional(t.String({ default: 'all' })) }),
  getCardsIdCheckitemstatesParams: t.Object({
    idCard: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  getCardsIdCheckitemstatesQuery: t.Object({ fields: t.Optional(t.String({ default: 'all' })) }),
  getCardsIdChecklistsParams: t.Object({
    idCard: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  getCardsIdChecklistsQuery: t.Object({
    checkItems: t.Optional(t.UnionEnum(['all', 'none'], { default: 'all' })),
    checkItem_fields: t.Optional(
      t.UnionEnum(['name', 'nameData', 'pos', 'state', 'type', 'due', 'dueReminder', 'idMember'], {
        default: 'name,nameData,pos,state,due,dueReminder,idMember',
      }),
    ),
    filter: t.Optional(t.UnionEnum(['all', 'none'], { default: 'all' })),
    fields: t.Optional(
      t.UnionEnum(['all', 'name', 'nameData', 'pos', 'state', 'type'], { default: 'all' }),
    ),
  }),
  postCardsIdChecklistsParams: t.Object({
    idCard: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  postCardsIdChecklistsQuery: t.Object({
    name: t.Optional(t.String()),
    idChecklistSource: t.Optional(
      t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
    ),
    pos: t.Optional(t.String()),
  }),
  getCardsIdCheckitemIdcheckitemParams: t.Object({
    idCard: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
    idCheckItem: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  getCardsIdCheckitemIdcheckitemQuery: t.Object({
    fields: t.Optional(t.String({ default: 'name,nameData,pos,state,due,dueReminder,idMember' })),
  }),
  putCardsIdCheckitemIdcheckitemParams: t.Object({
    idCard: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
    idCheckItem: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  putCardsIdCheckitemIdcheckitemQuery: t.Object({
    name: t.Optional(t.String()),
    state: t.Optional(t.UnionEnum(['complete', 'incomplete'], { default: undefined })),
    idChecklist: t.Optional(
      t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
    ),
    pos: t.Optional(
      t.Union([
        t.UnionEnum(['top', 'bottom'], { default: undefined }),
        t.Number({ format: 'float', example: 1293.5 }),
      ]),
    ),
    due: t.Optional(t.Date()),
    dueReminder: t.Optional(
      t
        .Transform(t.Union([t.Literal('null'), t.Union([t.Number(), t.Null()])]))
        .Decode((v) => (v === 'null' ? null : v))
        .Encode((v) => v),
    ),
    idMember: t.Optional(
      t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
    ),
  }),
  deleteCardsIdCheckitemIdcheckitemParams: t.Object({
    idCard: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
    idCheckItem: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  getCardsIdListParams: t.Object({
    idCard: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  getCardsIdListQuery: t.Object({ fields: t.Optional(t.String({ default: 'all' })) }),
  getCardsIdMembersParams: t.Object({
    idCard: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  getCardsIdMembersQuery: t.Object({
    fields: t.Optional(t.String({ default: 'avatarHash,fullName,initials,username' })),
  }),
  getCardsIdMembersvotedParams: t.Object({
    idCard: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  getCardsIdMembersvotedQuery: t.Object({
    fields: t.Optional(t.String({ default: 'avatarHash,fullName,initials,username' })),
  }),
  cardsidmembersvoted1Params: t.Object({
    idCard: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  cardsidmembersvoted1Query: t.Object({
    value: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  getCardsIdPlugindataParams: t.Object({
    idCard: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  getCardsIdStickersParams: t.Object({
    idCard: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  getCardsIdStickersQuery: t.Object({ fields: t.Optional(t.String({ default: 'all' })) }),
  postCardsIdStickersParams: t.Object({
    idCard: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  postCardsIdStickersQuery: t.Object({
    image: t.String(),
    top: t.Number({ format: 'float', minimum: -60, maximum: 100 }),
    left: t.Number({ format: 'float', minimum: -60, maximum: 100 }),
    zIndex: t.Integer({ maximum: 9007199254740991 }),
    rotate: t.Optional(t.Number({ format: 'float', minimum: 0, maximum: 360, default: 0 })),
  }),
  getCardsIdStickersIdstickerParams: t.Object({
    idCard: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
    idSticker: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  getCardsIdStickersIdstickerQuery: t.Object({ fields: t.Optional(t.String({ default: 'all' })) }),
  putCardsIdStickersIdstickerParams: t.Object({
    idCard: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
    idSticker: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  putCardsIdStickersIdstickerQuery: t.Object({
    top: t.Number({ format: 'float', minimum: -60, maximum: 100 }),
    left: t.Number({ format: 'float', minimum: -60, maximum: 100 }),
    zIndex: t.Integer({ maximum: 9007199254740991 }),
    rotate: t.Optional(t.Number({ format: 'float', minimum: 0, maximum: 360, default: 0 })),
  }),
  deleteCardsIdStickersIdstickerParams: t.Object({
    idCard: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
    idSticker: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  putCardsIdActionsIdactionCommentsParams: t.Object({
    idCard: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
    idAction: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  putCardsIdActionsIdactionCommentsQuery: t.Object({ text: t.String() }),
  deleteCardsIdActionsIdCommentsParams: t.Object({
    idCard: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
    idAction: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  putCardsIdcardCustomfieldIdcustomfieldItemParams: t.Object({
    idCard: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
    idCustomField: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  putCardsIdcardCustomfieldIdcustomfieldItemBody: t.Union([
    t.Object({
      value: t.Optional(
        t.Object(
          {
            text: t.Optional(t.String()),
            checked: t.Optional(t.Boolean()),
            date: t.Optional(t.Date({ example: '2018-03-13T16:00:00.000Z' })),
            number: t.Optional(t.String({ example: '2154' })),
          },
          {
            description:
              "An object containing the key and value to set for the card's Custom Field value. The key used to set the value should match the type of Custom Field defined.",
          },
        ),
      ),
    }),
    t.Object({ idValue: t.Optional(TrelloIDSchema) }),
  ]),
  putCardsIdcardCustomfieldsBody: t.Object({
    customFieldItems: t.Optional(
      t.Array(
        t.Object({
          idCustomField: t.Optional(t.Unknown()),
          value: t.Optional(
            t.Object(
              {
                text: t.Optional(t.String()),
                checked: t.Optional(t.Boolean()),
                date: t.Optional(t.Date({ example: '2018-03-13T16:00:00.000Z' })),
                number: t.Optional(t.String({ example: '2154' })),
              },
              {
                description:
                  "An object containing the key and value to set for the card's Custom Field value. The key used to set the value should match the type of Custom Field defined. This is optional if Custom Field is list type.",
              },
            ),
          ),
          idValue: t.Optional(t.Unknown()),
        }),
        {
          description:
            'An array of objects containing the custom field ID, key and value, and ID of list type option.',
        },
      ),
    ),
  }),
  getCardsIdCustomfielditemsParams: t.Object({
    idCard: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  getCardsIdCustomfielditemsResponse200: t.Array(CustomFieldItemsSchema),
  postCardsIdActionsCommentsParams: t.Object({
    idCard: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  postCardsIdActionsCommentsQuery: t.Object({ text: t.String() }),
  postCardsIdIdlabelsParams: t.Object({
    idCard: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  postCardsIdIdlabelsQuery: t.Object({
    value: t.Optional(
      t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
    ),
  }),
  postCardsIdIdmembersParams: t.Object({
    idCard: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  postCardsIdIdmembersQuery: t.Object({
    value: t.Optional(
      t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
    ),
  }),
  postCardsIdLabelsParams: t.Object({
    idCard: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  postCardsIdLabelsQuery: t.Object({ color: t.String(), name: t.Optional(t.String()) }),
  postCardsIdMarkassociatednotificationsreadParams: t.Object({
    idCard: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  deleteCardsIdIdlabelsIdlabelParams: t.Object({
    idCard: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
    idLabel: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  deleteIdIdmembersIdmemberParams: t.Object({
    idCard: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
    idMember: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  deleteCardsIdMembersvotedIdmemberParams: t.Object({
    idCard: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
    idMember: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  putCardsIdcardChecklistIdchecklistCheckitemIdcheckitemParams: t.Object({
    idCard: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
    idCheckItem: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
    idChecklist: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
  putCardsIdcardChecklistIdchecklistCheckitemIdcheckitemQuery: t.Object({
    pos: t.Optional(
      t.Union([
        t.UnionEnum(['top', 'bottom'], { default: undefined }),
        t.Number({ format: 'float', example: 1293.5 }),
      ]),
    ),
  }),
  deleteCardsIdChecklistsIdchecklistParams: t.Object({
    idCard: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
    idChecklist: t.String({ pattern: '^[0-9a-fA-F]{24}$', example: '5abbe4b7ddc1b351ef961414' }),
  }),
} as const

export type CardsModel = { [k in keyof typeof CardsModel]: UnwrapSchema<(typeof CardsModel)[k]> }
