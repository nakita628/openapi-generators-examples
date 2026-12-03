import { t } from 'elysia'

export const PosStringOrNumberSchema = t.Union([
  t.UnionEnum(['top', 'bottom'], { default: undefined }),
  t.Number({ format: 'float', example: 1293.5 }),
])

export const APIKeySchema = t.String({
  pattern: '^[0-9a-fA-F]{32}$',
  example: '0471642aefef5fa1fa76530ce1ba4c85',
})

export const APITokenSchema = t.String({
  example: '9eb76d9a9d02b8dd40c2f3e5df18556c831d4d1fadbe2c45f8310e6c93b5c548',
})

export const ActionFieldsSchema = t.UnionEnum(
  ['id', 'idMemberCreator', 'data', 'type', 'date', 'limits', 'display', 'memberCreator'],
  { default: undefined },
)

export const TrelloIDSchema = t.String({
  pattern: '^[0-9a-fA-F]{24}$',
  example: '5abbe4b7ddc1b351ef961414',
})

export const ActionSchema = t.Object({
  id: t.Optional(TrelloIDSchema),
  idMemberCreator: t.Optional(TrelloIDSchema),
  data: t.Optional(
    t.Object({
      text: t.Optional(t.String({ example: 'Can never go wrong with bowie' })),
      card: t.Optional(
        t.Object({
          id: t.Optional(TrelloIDSchema),
          name: t.Optional(t.String({ example: 'Bowie' })),
          idShort: t.Optional(t.Integer({ maximum: 9007199254740991, example: 7 })),
          shortLink: t.Optional(t.String({ example: '3CsPkqOF' })),
        }),
      ),
      board: t.Optional(
        t.Object({
          id: t.Optional(TrelloIDSchema),
          name: t.Optional(t.String({ example: 'Mullets' })),
          shortLink: t.Optional(t.String({ example: '3CsPkqOF' })),
        }),
      ),
      list: t.Optional(
        t.Object({
          id: t.Optional(TrelloIDSchema),
          name: t.Optional(t.String({ example: 'Amazing' })),
        }),
      ),
    }),
  ),
  type: t.Optional(t.String({ example: 'commentCard' })),
  date: t.Optional(t.Date({ example: '2020-03-09T19:41:51.396Z' })),
  limits: t.Optional(
    t.Object({
      reactions: t.Optional(
        t.Object({
          perAction: t.Optional(
            t.Object({
              status: t.Optional(t.String({ example: 'ok' })),
              disableAt: t.Optional(t.Number({ example: 1000 })),
              warnAt: t.Optional(t.Number({ example: 900 })),
            }),
          ),
          uniquePerAction: t.Optional(
            t.Object({
              status: t.Optional(t.String({ example: 'ok' })),
              disableAt: t.Optional(t.Number({ example: 1000 })),
              warnAt: t.Optional(t.Number({ example: 900 })),
            }),
          ),
        }),
      ),
    }),
  ),
  display: t.Optional(
    t.Object({
      translationKey: t.Optional(t.String({ example: 'action_comment_on_card' })),
      entities: t.Optional(
        t.Object({
          contextOn: t.Optional(
            t.Object({
              type: t.Optional(t.String({ example: 'translatable' })),
              translationKey: t.Optional(t.String({ example: 'action_on' })),
              hideIfContext: t.Optional(t.Boolean()),
              idContext: t.Optional(TrelloIDSchema),
            }),
          ),
          card: t.Optional(
            t.Object({
              type: t.Optional(t.String({ example: 'card' })),
              hideIfContext: t.Optional(t.Boolean()),
              id: t.Optional(TrelloIDSchema),
              shortLink: t.Optional(t.String({ example: '3CsPkqOF' })),
              text: t.Optional(t.String({ example: 'Bowie' })),
            }),
          ),
          comment: t.Optional(
            t.Object({
              type: t.Optional(t.String({ example: 'comment' })),
              text: t.Optional(t.String({ example: 'Can never go wrong with bowie' })),
            }),
          ),
          memberCreator: t.Optional(
            t.Object({
              type: t.Optional(t.String({ example: 'member' })),
              id: t.Optional(TrelloIDSchema),
              username: t.Optional(t.String({ example: 'bobloblaw' })),
              text: t.Optional(t.String({ example: 'Bob Loblaw (World)' })),
            }),
          ),
        }),
      ),
    }),
  ),
  memberCreator: t.Optional(
    t.Object({
      id: t.Optional(TrelloIDSchema),
      activityBlocked: t.Optional(t.Boolean({ example: false })),
      avatarHash: t.Optional(t.String({ example: 'db2adf80c2e6c26b76e1f10400eb4c45' })),
      avatarUrl: t.Optional(
        t.String({
          format: 'url',
          example:
            'https://trello-members.s3.amazonaws.com/5b02e7f4e1facdc393169f9d/db2adf80c2e6c26b76e1f10400eb4c45',
        }),
      ),
      fullName: t.Optional(t.String({ example: 'Bob Loblaw (Trello)' })),
      idMemberReferrer: t.Optional(TrelloIDSchema),
      initials: t.Optional(t.String({ example: 'BL' })),
      username: t.Optional(t.String({ example: 'bobloblaw' })),
    }),
  ),
})

export const AttachmentFieldsSchema = t.UnionEnum(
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
)

export const ColorSchema = t.Union([
  t.UnionEnum(
    ['yellow', 'purple', 'blue', 'red', 'green', 'orange', 'black', 'sky', 'pink', 'lime'],
    { default: undefined },
  ),
  t.Null(),
])

export const AttachmentSchema = t.Object({
  id: t.Optional(TrelloIDSchema),
  bytes: t.Optional(t.Union([t.String({ example: null }), t.Null()])),
  date: t.Optional(t.Date({ example: '2018-10-17T19:10:14.808Z' })),
  edgeColor: t.Optional(ColorSchema),
  idMember: t.Optional(TrelloIDSchema),
  isUpload: t.Optional(t.Boolean({ example: false })),
  mimeType: t.Optional(t.String({ example: '' })),
  name: t.Optional(t.String({ example: 'Deprecation Extension Notice' })),
  previews: t.Optional(t.Array(t.String(), { example: [] })),
  url: t.Optional(
    t.String({ format: 'url', example: 'https://admin.typeform.com/form/RzExEM/share#/link' }),
  ),
  pos: t.Optional(t.Number({ format: 'float', example: 1638 })),
})

export const BlockedKeySchema = t.UnionEnum(
  [
    'notification_comment_card',
    'notification_added_a_due_date',
    'notification_changed_due_date',
    'notification_card_due_soon',
    'notification_removed_from_card',
    'notification_added_attachment_to_card',
    'notification_created_card',
    'notification_moved_card',
    'notification_archived_card',
    'notification_unarchived_card',
  ],
  { example: 'notification_comment_card', default: undefined },
)

export const BoardFieldsSchema = t.UnionEnum(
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
)

export const CardAgingSchema = t.UnionEnum(['pirate', 'regular'], { default: undefined })

export const ImageDescriptorSchema = t.Object({
  width: t.Optional(
    t.Integer({ maximum: 9007199254740991, example: 100, description: 'The width of the image.' }),
  ),
  height: t.Optional(
    t.Integer({ maximum: 9007199254740991, example: 64, description: 'The height of the image.' }),
  ),
  url: t.Optional(
    t.String({
      format: 'url',
      example:
        'https://trello-backgrounds.s3.amazonaws.com/SharedBackground/100x64/abc/photo-123.jpg',
      description: 'The URL of the image.',
    }),
  ),
})

export const PrefsSchema = t.Object({
  permissionLevel: t.Optional(t.UnionEnum(['org', 'board'], { default: undefined })),
  hideVotes: t.Optional(t.Boolean()),
  voting: t.Optional(t.UnionEnum(['disabled', 'enabled'], { default: undefined })),
  comments: t.Optional(t.String()),
  invitations: t.Optional(t.UnionEnum(['admins', 'members'], { default: undefined })),
  selfJoin: t.Optional(t.Boolean()),
  cardCovers: t.Optional(t.Boolean()),
  isTemplate: t.Optional(t.Boolean()),
  cardAging: t.Optional(CardAgingSchema),
  calendarFeedEnabled: t.Optional(t.Boolean()),
  background: t.Optional(TrelloIDSchema),
  backgroundImage: t.Optional(t.String({ format: 'uri' })),
  backgroundImageScaled: t.Optional(t.Array(ImageDescriptorSchema)),
  backgroundTile: t.Optional(t.Boolean()),
  backgroundBrightness: t.Optional(t.String({ example: 'dark' })),
  backgroundBottomColor: t.Optional(t.String({ example: '#1e2e00' })),
  backgroundTopColor: t.Optional(t.String({ example: '#ffffff' })),
  canBePublic: t.Optional(t.Boolean()),
  canBeEnterprise: t.Optional(t.Boolean()),
  canBeOrg: t.Optional(t.Boolean()),
  canBePrivate: t.Optional(t.Boolean()),
  canInvite: t.Optional(t.Boolean()),
})

export const LimitsObjectSchema = t.Object({
  status: t.Optional(t.UnionEnum(['ok', 'warning'], { default: undefined })),
  disableAt: t.Optional(t.Number({ example: 36000 })),
  warnAt: t.Optional(t.Number({ example: 32400 })),
})

export const LimitsSchema = t.Object({
  attachments: t.Optional(t.Object({ perBoard: t.Optional(LimitsObjectSchema) })),
})

export const BoardSchema = t.Object({
  id: TrelloIDSchema,
  name: t.Optional(
    t.String({ example: 'Trello Platform Changes', description: 'The name of the board.' }),
  ),
  desc: t.Optional(t.String({ example: "Track changes to Trello's Platform on this board." })),
  descData: t.Optional(t.String()),
  closed: t.Optional(t.Boolean({ example: false })),
  idMemberCreator: t.Optional(TrelloIDSchema),
  idOrganization: t.Optional(TrelloIDSchema),
  pinned: t.Optional(t.Boolean({ example: false })),
  url: t.Optional(
    t.String({ format: 'url', example: 'https://trello.com/b/dQHqCohZ/trello-platform-changelog' }),
  ),
  shortUrl: t.Optional(t.String({ format: 'url', example: 'https://trello.com/b/dQHqCohZ' })),
  prefs: t.Optional(PrefsSchema),
  labelNames: t.Optional(
    t.Object({
      green: t.Optional(t.String({ example: 'Addition' })),
      yellow: t.Optional(t.String({ example: 'Update' })),
      orange: t.Optional(t.String({ example: 'Deprecation' })),
      red: t.Optional(t.String({ example: 'Deletion' })),
      purple: t.Optional(t.String({ example: 'Power-Ups' })),
      blue: t.Optional(t.String({ example: 'News' })),
      sky: t.Optional(t.String({ example: 'Announcement' })),
      lime: t.Optional(t.String({ example: 'Delight' })),
      pink: t.Optional(t.String({ example: 'REST API' })),
      black: t.Optional(t.String({ example: 'Capabilties' })),
    }),
  ),
  limits: t.Optional(LimitsSchema),
  starred: t.Optional(t.Boolean()),
  memberships: t.Optional(t.String()),
  shortLink: t.Optional(t.String()),
  subscribed: t.Optional(t.Boolean()),
  powerUps: t.Optional(t.String()),
  dateLastActivity: t.Optional(t.Date()),
  dateLastView: t.Optional(t.Date()),
  idTags: t.Optional(t.String()),
  datePluginDisable: t.Optional(t.Union([t.Date(), t.Null()])),
  creationMethod: t.Optional(t.Union([t.String(), t.Null()])),
  ixUpdate: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  templateGallery: t.Optional(t.Union([t.String(), t.Null()])),
  enterpriseOwned: t.Optional(t.Boolean()),
})

export const BoardBackgroundSchema = t.Object({ id: t.Optional(TrelloIDSchema) })

export const BoardStarsSchema = t.Object({
  id: t.Optional(TrelloIDSchema),
  idBoard: t.Optional(TrelloIDSchema),
  pos: t.Optional(t.Integer({ maximum: 9007199254740991, example: 32768 })),
})

export const ChannelSchema = t.Literal('email', { example: 'email' })

export const CheckItemSchema = t.Object({
  idChecklist: t.Optional(TrelloIDSchema),
  state: t.Optional(
    t.UnionEnum(['complete', 'incomplete'], { example: 'incomplete', default: undefined }),
  ),
  id: t.Optional(TrelloIDSchema),
  name: t.Optional(t.String()),
  nameData: t.Optional(t.Union([t.String({ example: null }), t.Null()])),
  pos: t.Optional(t.String({ example: 1673 })),
})

export const ChecklistSchema = t.Object({ id: t.Optional(TrelloIDSchema) })

export const LabelSchema = t.Object({
  id: t.Optional(TrelloIDSchema),
  idBoard: t.Optional(TrelloIDSchema),
  name: t.Optional(
    t.Union([
      t.String({
        minLength: 0,
        maxLength: 16384,
        example: 'Overdue',
        description: 'The name displayed for the label.',
      }),
      t.Null(),
    ]),
  ),
  color: t.Optional(ColorSchema),
})

export const CardSchema = t.Object({
  id: t.Optional(TrelloIDSchema),
  address: t.Optional(t.Union([t.String(), t.Null()])),
  badges: t.Optional(
    t.Object({
      attachmentsByType: t.Optional(
        t.Object({
          trello: t.Optional(
            t.Object({ board: t.Optional(t.Number()), card: t.Optional(t.Number()) }),
          ),
        }),
      ),
      location: t.Optional(t.Boolean()),
      votes: t.Optional(t.Integer({ maximum: 9007199254740991 })),
      viewingMemberVoted: t.Optional(t.Boolean({ example: false })),
      subscribed: t.Optional(t.Boolean({ example: false })),
      fogbugz: t.Optional(t.String()),
      checkItems: t.Optional(t.Integer({ maximum: 9007199254740991, example: 0 })),
      checkItemsChecked: t.Optional(t.Integer({ maximum: 9007199254740991, example: 0 })),
      comments: t.Optional(t.Integer({ maximum: 9007199254740991, example: 0 })),
      attachments: t.Optional(t.Integer({ maximum: 9007199254740991, example: 0 })),
      description: t.Optional(t.Boolean()),
      due: t.Optional(t.Union([t.Date(), t.Null()])),
      start: t.Optional(t.Union([t.Date(), t.Null()])),
      dueComplete: t.Optional(t.Boolean()),
    }),
  ),
  cardRole: t.Optional(
    t.Union([
      t.UnionEnum(['separator', 'board', 'mirror', 'link'], {
        example: 'mirror',
        default: undefined,
      }),
      t.Null(),
    ]),
  ),
  checkItemStates: t.Optional(t.Array(t.String())),
  closed: t.Optional(t.Boolean()),
  coordinates: t.Optional(t.Union([t.String(), t.Null()])),
  creationMethod: t.Optional(t.Union([t.String(), t.Null()])),
  dateLastActivity: t.Optional(t.Date({ example: '2019-09-16T16:19:17.156Z' })),
  desc: t.Optional(
    t.String({
      example:
        "👋Hey there,\n\nTrello's Platform team uses this board to keep developers up-to-date.",
    }),
  ),
  descData: t.Optional(t.Object({ emoji: t.Optional(t.Object({})) })),
  due: t.Optional(t.Union([t.Date(), t.Null()])),
  dueReminder: t.Optional(t.Union([t.String(), t.Null()])),
  idBoard: t.Optional(TrelloIDSchema),
  idChecklists: t.Optional(t.Array(t.Union([ChecklistSchema, TrelloIDSchema]))),
  idLabels: t.Optional(t.Array(t.Union([LabelSchema, TrelloIDSchema]))),
  idList: t.Optional(TrelloIDSchema),
  idMembers: t.Optional(t.Array(TrelloIDSchema)),
  idMembersVoted: t.Optional(t.Array(TrelloIDSchema)),
  idShort: t.Optional(t.Integer({ maximum: 9007199254740991 })),
  idAttachmentCover: t.Optional(TrelloIDSchema),
  labels: t.Optional(t.Array(TrelloIDSchema)),
  limits: t.Optional(LimitsSchema),
  locationName: t.Optional(t.Union([t.String(), t.Null()])),
  manualCoverAttachment: t.Optional(t.Boolean({ example: false })),
  mirrorSourceId: t.Optional(TrelloIDSchema),
  name: t.Optional(t.String({ example: '👋 What? Why? How?' })),
  pos: t.Optional(t.Number({ format: 'float', example: 65535 })),
  shortLink: t.Optional(t.String({ example: 'H0TZyzbK' })),
  shortUrl: t.Optional(t.String({ format: 'url', example: 'https://trello.com/c/H0TZyzbK' })),
  subscribed: t.Optional(t.Boolean({ example: false })),
  url: t.Optional(
    t.String({
      format: 'url',
      example: 'https://trello.com/c/H0TZyzbK/4-%F0%9F%91%8B-what-why-how',
    }),
  ),
  cover: t.Optional(
    t.Object({
      idAttachment: t.Optional(TrelloIDSchema),
      color: t.Optional(ColorSchema),
      idUploadedBackground: t.Optional(t.Union([t.Boolean(), t.Null()])),
      size: t.Optional(t.Literal('normal')),
      brightness: t.Optional(t.UnionEnum(['light', 'dark'], { default: undefined })),
      isTemplate: t.Optional(t.Boolean({ example: false })),
    }),
  ),
})

export const CardFieldsSchema = t.UnionEnum(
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
)

export const ClaimableOrganizationsSchema = t.Object({
  organizations: t.Optional(
    t.Array(
      t.Object({
        name: t.Optional(t.String({ example: 'organization_name' })),
        displayName: t.Optional(t.String({ example: 'Organization Name' })),
        activeMembershipCount: t.Optional(t.Number({ example: 5 })),
        idActiveAdmins: t.Optional(t.Array(TrelloIDSchema)),
        products: t.Optional(t.Array(t.Number({ format: 'integer' }))),
        id: t.Optional(TrelloIDSchema),
        logoUrl: t.Optional(t.Union([t.String({ example: null }), t.Null()])),
        dateLastActive: t.Optional(
          t.Union([
            t.Date({
              example: '2019-08-22T18:15:53.546Z',
              description:
                'The date of the most recent activity on any of the boards in the workspace. If the workspace has no boards, or the boards have no activity, this value will be null.',
            }),
            t.Null(),
          ]),
        ),
      }),
    ),
  ),
  claimableCount: t.Optional(t.Number({ example: 2 })),
})

export const CustomEmojiSchema = t.Object({
  id: t.Optional(TrelloIDSchema),
  url: t.Optional(
    t.String({
      format: 'url',
      example:
        'https://trello-emoji.s3.amazonaws.com/5589c3ea49b40cedc28cf70e/b40d9925f4e75495104b5e560881d8e4/chorizo.png',
    }),
  ),
  name: t.Optional(t.String({ example: 'chorizo' })),
})

export const CustomFieldSchema = t.Object({
  id: t.Optional(TrelloIDSchema),
  idModel: t.Optional(t.String({ example: '586e8f681d4fe9b06a928307' })),
  modelType: t.Optional(
    t.UnionEnum(['card', 'board', 'member'], { example: 'board', default: undefined }),
  ),
  fieldGroup: t.Optional(
    t.String({ example: 'f6177ba6839d6fff0f73922c1cea105e793fda8a1433d466104dacc0b7c56955' }),
  ),
  display: t.Optional(
    t.Object({
      cardFront: t.Optional(t.Boolean({ example: true })),
      name: t.Optional(t.String({ example: 'Priority 🏔' })),
      pos: t.Optional(t.String({ example: '98304,' })),
      options: t.Optional(
        t.Array(
          t.Object({
            id: t.Optional(TrelloIDSchema),
            idCustomField: t.Optional(TrelloIDSchema),
            value: t.Optional(t.Object({ text: t.Optional(t.String({ example: 'High' })) })),
            color: t.Optional(t.String({ example: 'red' })),
            pos: t.Optional(t.Number({ example: 16384 })),
          }),
        ),
      ),
    }),
  ),
  type: t.Optional(t.String({ example: 'list' })),
})

export const CustomFieldItemsSchema = t.Object({
  id: t.Optional(TrelloIDSchema),
  value: t.Optional(t.Object({ checked: t.Optional(t.String({ example: 'true' })) })),
  idCustomField: t.Optional(TrelloIDSchema),
  idModel: t.Optional(TrelloIDSchema),
  modelType: t.Optional(
    t.UnionEnum(['card', 'board', 'member'], { example: 'card', default: undefined }),
  ),
})

export const CustomStickerSchema = t.Object({
  id: t.Optional(TrelloIDSchema),
  url: t.Optional(t.String({ format: 'url' })),
  scaled: t.Optional(t.Array(t.Object({ id: t.Optional(TrelloIDSchema) }))),
})

export const EmojiSchema = t.Object({
  trello: t.Optional(
    t.Array(
      t.Object({
        unified: t.Optional(t.String({ example: '1F600' })),
        name: t.Optional(t.String({ example: 'GRINNING FACE' })),
        native: t.Optional(t.String({ example: '😀' })),
        shortName: t.Optional(t.String({ example: 'grinning' })),
        shortNames: t.Optional(t.Array(t.String({ example: 'grinning"' }))),
        text: t.Optional(t.String({ example: ':)' })),
        texts: t.Optional(t.Union([t.String({ example: null }), t.Null()])),
        category: t.Optional(t.String({ example: 'Smileys & People' })),
        sheetX: t.Optional(t.Number({ example: 30 })),
        sheetY: t.Optional(t.Number({ example: 24 })),
        tts: t.Optional(t.String({ example: 'grinning face' })),
        keywords: t.Optional(t.Array(t.String({ example: 'face' }))),
      }),
    ),
  ),
})

export const OrganizationPrefsSchema = t.Object({
  boardVisibilityRestrict: t.Optional(t.Object({})),
  boardDeleteRestrict: t.Optional(t.Object({})),
  attachmentRestrictions: t.Optional(
    t.Array(
      t.UnionEnum(['computer', 'trello', 'google-drive', 'box', 'onedrive', 'link'], {
        default: undefined,
      }),
    ),
  ),
  permissionLevel: t.Optional(
    t.UnionEnum(['org', 'private', 'public', 'enterprise', 'domain'], {
      example: 'private',
      default: undefined,
    }),
  ),
})

export const EnterpriseSchema = t.Object({
  id: t.Optional(TrelloIDSchema),
  name: t.Optional(t.String({ example: 'bentley_test' })),
  displayName: t.Optional(t.String({ example: "Bentley's Test Enterprise!" })),
  logoHash: t.Optional(t.Union([t.String({ example: null }), t.Null()])),
  logoUrl: t.Optional(t.Union([t.String({ example: null }), t.Null()])),
  prefs: t.Optional(
    t.Object({
      ssoOnly: t.Optional(t.Boolean({ example: false })),
      signup: t.Optional(
        t.Object({
          banner: t.Optional(t.String()),
          bannerHtml: t.Optional(t.String({ example: '<p>Hello</p>\n' })),
        }),
      ),
      mandatoryTransferDate: t.Optional(t.Union([t.Date({ example: null }), t.Null()])),
      brandingColor: t.Optional(t.String()),
      autoJoinOrganizations: t.Optional(t.Boolean({ example: false })),
      notifications: t.Optional(t.Object({})),
      maxMembers: t.Optional(t.Union([t.Number({ example: null }), t.Null()])),
    }),
  ),
  organizationPrefs: t.Optional(OrganizationPrefsSchema),
  ssoActivationFailed: t.Optional(t.Boolean()),
  idAdmins: t.Optional(t.Array(TrelloIDSchema)),
  enterpriseDomains: t.Optional(t.Array(t.String({ format: 'url' }))),
  isRealEnterprise: t.Optional(t.Boolean({ example: true })),
  pluginWhitelistingEnabled: t.Optional(t.Array(TrelloIDSchema)),
  idOrganizations: t.Optional(t.Array(TrelloIDSchema)),
  products: t.Optional(t.Array(t.Number({ format: 'integer' }))),
  licenses: t.Optional(
    t.Object({
      maxMembers: t.Optional(t.Union([t.Number({ format: 'integer', example: null }), t.Null()])),
      totalMembers: t.Optional(t.Number({ format: 'integer', example: 5 })),
      relatedEnterprises: t.Optional(
        t.Array(
          t.Object({
            name: t.Optional(t.String({ example: 'enterprise_name' })),
            displayName: t.Optional(t.String({ example: 'My Test Enterprise!' })),
            count: t.Optional(t.Number({ format: 'integer', example: 5 })),
          }),
        ),
      ),
    }),
  ),
  domains: t.Optional(t.Array(t.String({ format: 'url' }))),
  dateOrganizationPrefsLastUpdated: t.Optional(t.Date({ example: '2019-08-22T18:15:53.546Z' })),
  idp: t.Optional(
    t.Object({
      requestSigned: t.Optional(t.Boolean({ example: false })),
      certificate: t.Optional(t.Union([t.String({ example: null }), t.Null()])),
      loginUrl: t.Optional(t.Union([t.String({ format: 'url', example: null }), t.Null()])),
    }),
  ),
})

export const EnterpriseAdminSchema = t.Object({
  id: t.Optional(TrelloIDSchema),
  fullName: t.Optional(t.String({ example: 'Bob Loblaw' })),
  username: t.Optional(t.String({ example: 'bobloblaw' })),
})

export const EnterpriseAuditLogSchema = t.Object({
  idAction: t.Optional(TrelloIDSchema),
  type: t.Optional(t.String({ example: 'addOrganizationToEnterprise' })),
  date: t.Optional(t.Date({ example: '2018-04-26T17:03:25.155Z' })),
  memberCreator: t.Optional(
    t.Object({
      id: t.Optional(TrelloIDSchema),
      username: t.Optional(t.String({ example: 'bobloblaw' })),
      fullName: t.Optional(t.String({ example: 'Bob Loblaw (Trello)' })),
    }),
  ),
  organization: t.Optional(
    t.Object({
      enterpriseJoinRequest: t.Optional(
        t.Union([
          t.Object({
            idEnterprise: t.Optional(TrelloIDSchema),
            idMember: t.Optional(TrelloIDSchema),
            date: t.Optional(t.Date({ example: '2018-04-26T17:03:25.155Z' })),
          }),
          t.Null(),
        ]),
      ),
      id: t.Optional(TrelloIDSchema),
      name: t.Optional(t.String({ example: 'organization name' })),
    }),
  ),
  member: t.Optional(
    t.Object({
      id: t.Optional(TrelloIDSchema),
      username: t.Optional(t.String({ example: 'bentleycook' })),
      fullName: t.Optional(t.String({ example: 'Bentley Cook' })),
    }),
  ),
})

export const ExportSchema = t.Object({
  id: t.Optional(TrelloIDSchema),
  status: t.Optional(
    t.Object({
      attempts: t.Optional(t.Number({ example: 0 })),
      finished: t.Optional(t.Boolean({ example: false })),
      stage: t.Optional(t.String({ example: 'Export_queued' })),
    }),
  ),
  startedAt: t.Optional(t.Date({ example: '2019-11-15T16:55:02.000Z' })),
  size: t.Optional(t.Union([t.String({ example: null }), t.Null()])),
  exportUrl: t.Optional(t.Union([t.String({ example: null }), t.Null()])),
})

export const ViewFilterSchema = t.UnionEnum(['all', 'closed', 'none', 'open'], {
  default: undefined,
})

export const ListFieldsSchema = t.Literal('id')

export const TrelloListSchema = t.Object({
  id: t.Optional(TrelloIDSchema),
  name: t.Optional(
    t.String({ example: 'Things to buy today', description: 'The name of the list' }),
  ),
  closed: t.Optional(t.Boolean()),
  pos: t.Optional(t.Number()),
  softLimit: t.Optional(t.String()),
  idBoard: t.Optional(t.String()),
  subscribed: t.Optional(t.Boolean()),
  limits: t.Optional(LimitsSchema),
})

export const MemberFieldsSchema = t.Literal('id')

export const MembershipSchema = t.Object({
  managed: t.Optional(t.Boolean()),
  licensed: t.Optional(t.Boolean()),
  admin: t.Optional(t.Boolean()),
  deactivated: t.Optional(t.Boolean()),
  collaborator: t.Optional(t.Boolean()),
  member: t.Optional(
    t.Object(
      {
        id: t.Optional(t.String()),
        fullname: t.Optional(t.String()),
        username: t.Optional(t.String()),
        dateLastImpression: t.Optional(t.String()),
        email: t.Optional(t.String()),
        initials: t.Optional(t.String()),
        avatarURL: t.Optional(t.String()),
        memberType: t.Optional(t.String()),
        confirmed: t.Optional(t.Boolean()),
      },
      {
        example: {
          id: '646e92a0a016198d3cf81e8a',
          fullname: 'Lex Math',
          username: 'amath',
          dateLastImpression: '2023-05-24T22:41:36.406Z',
          email: 'amath@trello.com',
          initials: 'AM',
          avatarURL: 'trello.com/avatarURL',
          memberType: 'Admin',
          confirmed: true,
        },
      },
    ),
  ),
})

export const MemberPrefsSchema = t.Object({
  timezoneInfo: t.Optional(
    t.Object({
      offsetCurrent: t.Optional(t.Integer({ maximum: 9007199254740991, example: 360 })),
      timezoneCurrent: t.Optional(t.String({ example: 'CST' })),
      offsetNext: t.Optional(t.Integer({ maximum: 9007199254740991, example: 300 })),
      dateNext: t.Optional(t.Date({ example: '2020-03-08T08:00:00.000Z' })),
      timezoneNext: t.Optional(t.String({ example: 'CDT' })),
    }),
  ),
  privacy: t.Optional(
    t.Object({
      fullName: t.Optional(
        t.UnionEnum(['public', 'private', 'collaborator'], {
          example: 'public',
          default: undefined,
        }),
      ),
      avatar: t.Optional(
        t.UnionEnum(['public', 'private', 'collaborator'], {
          example: 'public',
          default: undefined,
        }),
      ),
    }),
  ),
  sendSummaries: t.Optional(t.Boolean({ example: true })),
  minutesBetweenSummaries: t.Optional(t.Integer({ maximum: 9007199254740991, example: 60 })),
  minutesBeforeDeadlineToNotify: t.Optional(
    t.Integer({ maximum: 9007199254740991, example: 1440 }),
  ),
  colorBlind: t.Optional(t.Boolean({ example: true })),
  locale: t.Optional(t.String({ example: 'en-AU' })),
  timezone: t.Optional(t.String({ example: 'America/Chicago' })),
  twoFactor: t.Optional(
    t.Object({
      enabled: t.Optional(t.Boolean({ example: true })),
      needsNewBackups: t.Optional(t.Boolean({ example: false })),
    }),
  ),
})

export const MemberSchema = t.Object({
  id: t.Optional(TrelloIDSchema),
  activityBlocked: t.Optional(t.Boolean({ example: false })),
  avatarHash: t.Optional(t.String({ example: 'fc8faaaee46666a4eb8b626c08933e16' })),
  avatarUrl: t.Optional(
    t.String({
      format: 'url',
      example: 'https://trello-avatars.s3.amazonaws.com/fc8faaaee46666a4eb8b626c08933e16',
    }),
  ),
  bio: t.Optional(t.String({ example: "👋 I'm a developer advocate at Trello!" })),
  bioData: t.Optional(t.Object({ emoji: t.Optional(t.Object({})) })),
  confirmed: t.Optional(t.Boolean({ example: true })),
  fullName: t.Optional(t.String({ example: 'Bentley Cook' })),
  idEnterprise: t.Optional(TrelloIDSchema),
  idEnterprisesDeactivated: t.Optional(t.Array(t.String())),
  idMemberReferrer: t.Optional(TrelloIDSchema),
  idPremOrgsAdmin: t.Optional(t.Array(TrelloIDSchema)),
  initials: t.Optional(t.String({ example: 'BC' })),
  memberType: t.Optional(
    t.UnionEnum(['normal', 'ghost'], { example: 'normal', default: undefined }),
  ),
  nonPublic: t.Optional(
    t.Object(
      {
        fullName: t.Optional(t.String({ example: 'Bentley Cook' })),
        initials: t.Optional(t.String({ example: 'BC' })),
        avatarUrl: t.Optional(
          t.String({
            format: 'url',
            example:
              'https://trello-members.s3.amazonaws.com/5b02e7f4e1facdc393169f9d/db2adf80c2e6c26b76e1f10400eb4c45',
            description: 'A URL that references the non-public avatar for the member',
          }),
        ),
        avatarHash: t.Optional(t.String({ example: 'db2adf80c2e6c26b76e1f10400eb4c45' })),
      },
      {
        description:
          'Profile data with restricted visibility. These fields are visible only to members of the\nsame organization. The values here (full name, for example) may differ from the values\nat the top level of the response.\n',
      },
    ),
  ),
  nonPublicAvailable: t.Optional(
    t.Boolean({
      example: false,
      description: 'Whether the response contains non-public profile data for the member',
    }),
  ),
  products: t.Optional(t.Array(t.Integer({ maximum: 9007199254740991 }))),
  url: t.Optional(t.String({ format: 'url', example: 'https://trello.com/bentleycook' })),
  username: t.Optional(t.String({ example: 'bentleycook' })),
  status: t.Optional(t.Literal('disconnected', { example: 'disconnected' })),
  aaEmail: t.Optional(t.Union([t.String({ format: 'email', example: null }), t.Null()])),
  aaEnrolledDate: t.Optional(t.Union([t.String({ example: null }), t.Null()])),
  aaId: t.Optional(t.Union([t.String({ example: null }), t.Null()])),
  avatarSource: t.Optional(
    t.UnionEnum(['gravatar', 'upload'], { example: 'gravatar', default: undefined }),
  ),
  email: t.Optional(t.String({ example: 'bcook@atlassian.com' })),
  gravatarHash: t.Optional(t.String({ example: '0a1e804f6e35a65ae5e1f7ef4c92471c' })),
  idBoards: t.Optional(t.Array(TrelloIDSchema)),
  idOrganizations: t.Optional(t.Array(TrelloIDSchema)),
  idEnterprisesAdmin: t.Optional(t.Array(TrelloIDSchema)),
  limits: t.Optional(LimitsObjectSchema),
  loginTypes: t.Optional(
    t.Array(t.UnionEnum(['password', 'saml'], { example: 'password', default: undefined })),
  ),
  marketingOptIn: t.Optional(
    t.Object({
      optedIn: t.Optional(t.Boolean({ example: false })),
      date: t.Optional(t.Date({ example: '2018-04-26T17:03:25.155Z' })),
    }),
  ),
  messagesDismissed: t.Optional(
    t.Object({
      name: t.Optional(t.String({ example: 'ad-security-features' })),
      count: t.Optional(t.String({ example: 4 })),
      lastDismissed: t.Optional(t.Date({ example: '2019-03-11T20:19:46.809Z' })),
      _id: t.Optional(TrelloIDSchema),
    }),
  ),
  oneTimeMessagesDismissed: t.Optional(t.Array(t.String())),
  prefs: t.Optional(MemberPrefsSchema),
  trophies: t.Optional(t.Array(t.String())),
  uploadedAvatarHash: t.Optional(t.String({ example: 'dac3ad49ff117829dd63a79bb2ea3426' })),
  uploadedAvatarUrl: t.Optional(
    t.String({
      format: 'url',
      example: 'https://trello-avatars.s3.amazonaws.com/dac3ad49ff117829dd63a79bb2ea3426',
    }),
  ),
  premiumFeatures: t.Optional(t.Array(t.String())),
  isAaMastered: t.Optional(t.Boolean({ example: false })),
  ixUpdate: t.Optional(t.Number({ example: '48427' })),
  idBoardsPinned: t.Optional(t.Union([t.Array(TrelloIDSchema), t.Null()])),
})

export const MembershipsSchema = t.Object({ id: t.Optional(TrelloIDSchema) }, { description: '' })

export const NotificationFieldsSchema = t.UnionEnum(
  [
    'id',
    'unread',
    'type',
    'date',
    'dateRead',
    'data',
    'card',
    'board',
    'idMemberCreator',
    'idAction',
    'reactions',
  ],
  { default: undefined },
)

export const NotificationSchema = t.Object({
  id: t.Optional(t.String({ example: '5dc591ac425f2a223aba0a8e' })),
  unread: t.Optional(t.Boolean({ example: true })),
  type: t.Optional(t.Literal('cardDueSoon', { example: 'cardDueSoon' })),
  date: t.Optional(t.String({ example: '2019-11-08T16:02:52.763Z' })),
  dateRead: t.Optional(t.String({ example: null })),
  data: t.Optional(t.String({ example: null })),
  card: t.Optional(CardSchema),
  board: t.Optional(BoardSchema),
  idMemberCreator: t.Optional(TrelloIDSchema),
  idAction: t.Optional(TrelloIDSchema),
  reactions: t.Optional(t.Array(t.Unknown(), { example: [] })),
})

export const NotificationChannelSettingsSchema = t.Object({
  id: t.Optional(t.String({ example: '5dc591ac425f2a223aba0a8e' })),
  idMember: t.Optional(TrelloIDSchema),
  blockedKeys: t.Optional(t.Array(BlockedKeySchema)),
  channel: t.Optional(ChannelSchema),
})

export const OrganizationFieldsSchema = t.UnionEnum(['id', 'name'], { default: undefined })

export const OrganizationSchema = t.Object({
  id: t.Optional(TrelloIDSchema),
  name: t.Optional(t.String()),
  displayName: t.Optional(t.String({ example: 'Organization Name' })),
  dateLastActivity: t.Optional(t.Date({ example: '2018-10-17T19:10:14.808Z' })),
  prefs: t.Optional(OrganizationPrefsSchema),
  idEnterprise: t.Optional(TrelloIDSchema),
  offering: t.Optional(t.String({ example: 'trello.enterprise' })),
  url: t.Optional(t.String({ format: 'url', example: 'https://trello.com/w/<name>' })),
  idBoards: t.Optional(t.Array(TrelloIDSchema)),
  memberships: t.Optional(t.Array(TrelloIDSchema)),
  premiumFeatures: t.Optional(t.Array(t.String())),
})

export const PendingOrganizationsSchema = t.Object({
  id: t.Optional(TrelloIDSchema),
  idMember: t.Optional(TrelloIDSchema),
  memberRequestor: t.Optional(
    t.Object({
      id: t.Optional(TrelloIDSchema),
      fullName: t.Optional(t.String({ example: 'Bob Loblaw (Trello)' })),
    }),
  ),
  date: t.Optional(t.Date({ example: '2018-10-17T19:10:14.808Z' })),
  displayName: t.Optional(t.String({ example: 'Organization Name' })),
  membershipCount: t.Optional(t.Number({ example: 2 })),
  logoUrl: t.Optional(t.Union([t.String({ example: null }), t.Null()])),
  transferability: t.Optional(
    t.Object({
      transferrable: t.Optional(t.Boolean({ example: true })),
      newBillableMembers: t.Optional(
        t.Array(
          t.Object({
            id: t.Optional(TrelloIDSchema),
            fullName: t.Optional(t.String({ example: 'Bob Loblaw' })),
            username: t.Optional(t.String({ example: 'bobloblaw' })),
            initials: t.Optional(t.String({ example: 'BL' })),
            avatarHash: t.Optional(t.String({ example: 'fc8faaaee46666a4eb8b626c08933e16' })),
          }),
        ),
      ),
      restrictedMembers: t.Optional(
        t.Array(
          t.Object({
            id: t.Optional(TrelloIDSchema),
            fullName: t.Optional(t.String({ example: 'Bob Loblaw' })),
            username: t.Optional(t.String({ example: 'bobloblaw' })),
            initials: t.Optional(t.String({ example: 'BL' })),
            avatarHash: t.Optional(t.String({ example: 'fc8faaaee46666a4eb8b626c08933e16' })),
          }),
        ),
      ),
    }),
  ),
})

export const PluginSchema = t.Object({ id: t.Optional(TrelloIDSchema) })

export const PluginDataSchema = t.Object({
  id: t.Optional(TrelloIDSchema),
  idPlugin: t.Optional(TrelloIDSchema),
  scope: t.Optional(
    t.UnionEnum(['member', 'board', 'organization', 'card'], {
      example: 'organization',
      default: undefined,
    }),
  ),
  idModel: t.Optional(TrelloIDSchema),
  value: t.Optional(
    t.String({
      example:
        '{"token":"S=s458:U=bda7cda:E=16fd2e21f55:C=1687b30f2c0:P=185:A=it-team-0604:V=2:H=3b0f3bac9c2a2af766202ebb9530a4a5"}',
    }),
  ),
  access: t.Optional(
    t.UnionEnum(['private', 'shared'], { example: 'private', default: undefined }),
  ),
})

export const PluginListingSchema = t.Object({
  id: t.Optional(TrelloIDSchema),
  name: t.Optional(t.String({ example: 'Attachment Section Example' })),
  locale: t.Optional(t.String({ example: 'en-US' })),
  description: t.Optional(
    t.String({ example: 'The [Glitch](https://glitch.com) Power-Up allows you to...' }),
  ),
  overview: t.Optional(t.String({ example: '' })),
})

export const SavedSearchSchema = t.Object({
  id: t.Optional(TrelloIDSchema),
  name: t.Optional(t.String({ example: 'My Cards' })),
  query: t.Optional(t.String({ example: '@me' })),
  pos: t.Optional(PosStringOrNumberSchema),
})

export const TagSchema = t.Object({
  id: t.Optional(TrelloIDSchema),
  name: t.Optional(t.String({ example: 'My Collection' })),
})

export const TokenPermissionSchema = t.Object({
  idModel: t.Optional(t.Union([TrelloIDSchema, t.Literal('*')])),
  modelType: t.Optional(
    t.UnionEnum(['board', 'member', 'organization', 'enterprise'], { default: undefined }),
  ),
  read: t.Optional(t.Boolean()),
  write: t.Optional(t.Boolean()),
})

export const TokenFieldsSchema = t.UnionEnum(
  ['identifier', 'idMember', 'dateCreated', 'dateExpires', 'permissions'],
  { default: undefined },
)

export const TokenSchema = t.Object({
  id: t.Optional(TrelloIDSchema),
  identifier: t.Optional(t.String({ example: 'App Name' })),
  idMember: t.Optional(TrelloIDSchema),
  dateCreated: t.Optional(t.Date({ example: '2019-10-16T14:27:17.304Z' })),
  dateExpires: t.Optional(t.Union([t.Date({ example: null }), t.Null()])),
  permissions: t.Optional(t.Array(TokenPermissionSchema)),
})

export const TransferrableOrganizationSchema = t.Object({
  transferrable: t.Optional(t.Boolean({ example: true })),
  newBillableMembers: t.Optional(
    t.Array(
      t.Object({
        id: t.Optional(TrelloIDSchema),
        fullName: t.Optional(t.String({ example: 'Bob Loblaw' })),
        username: t.Optional(t.String({ example: 'bobloblaw' })),
        initials: t.Optional(t.String({ example: 'BL' })),
        avatarHash: t.Optional(t.String({ example: 'fc8faaaee46666a4eb8b626c08933e16' })),
      }),
    ),
  ),
  restrictedMembers: t.Optional(
    t.Array(
      t.Object({
        id: t.Optional(TrelloIDSchema),
        fullName: t.Optional(t.String({ example: 'Bob Loblaw' })),
        username: t.Optional(t.String({ example: 'bobloblaw' })),
        initials: t.Optional(t.String({ example: 'BL' })),
        avatarHash: t.Optional(t.String({ example: 'fc8faaaee46666a4eb8b626c08933e16' })),
      }),
    ),
  ),
})

export const WebhookSchema = t.Object({
  id: t.Optional(TrelloIDSchema),
  description: t.Optional(t.String({ example: 'Board Webhook' })),
  idModel: t.Optional(TrelloIDSchema),
  callbackURL: t.Optional(
    t.String({ format: 'url', example: 'https://mywebhookurl.com/?type=board' }),
  ),
  active: t.Optional(t.Boolean({ example: true })),
  consecutiveFailures: t.Optional(t.Number({ example: 0 })),
  firstConsecutiveFailDate: t.Optional(t.Union([t.Date({ example: null }), t.Null()])),
})

export const ErrorSchema = t.Object({ code: t.String(), message: t.String() })

export const CFValueSchema = t.Object({ number: t.Optional(t.String()) })

export const CustomFieldItemValueSchema = t.Object({ value: t.Optional(t.Object({})) })
