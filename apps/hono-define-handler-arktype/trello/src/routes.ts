import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const PosStringOrNumberSchema = type("'top' | 'bottom'").or(
  type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
)

export type PosStringOrNumber = typeof PosStringOrNumberSchema.infer

export const APIKeySchema = type('string').and(/^[0-9a-fA-F]{32}$/)

export type APIKey = typeof APIKeySchema.infer

export const APITokenSchema = type('string')

export type APIToken = typeof APITokenSchema.infer

export const ActionFieldsSchema = type(
  "'id' | 'idMemberCreator' | 'data' | 'type' | 'date' | 'limits' | 'display' | 'memberCreator'",
)

export type ActionFields = typeof ActionFieldsSchema.infer

export const TrelloIDSchema = type('string').and(/^[0-9a-fA-F]{24}$/)

export type TrelloID = typeof TrelloIDSchema.infer

export const ActionSchema = type({
  'id?': TrelloIDSchema,
  'idMemberCreator?': TrelloIDSchema,
  'data?': type({
    'text?': 'string',
    'card?': type({
      'id?': TrelloIDSchema,
      'name?': 'string',
      'idShort?': 'number.integer',
      'shortLink?': 'string',
    }),
    'board?': type({ 'id?': TrelloIDSchema, 'name?': 'string', 'shortLink?': 'string' }),
    'list?': type({ 'id?': TrelloIDSchema, 'name?': 'string' }),
  }),
  'type?': 'string',
  'date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'limits?': type({
    'reactions?': type({
      'perAction?': type({ 'status?': 'string', 'disableAt?': 'number', 'warnAt?': 'number' }),
      'uniquePerAction?': type({
        'status?': 'string',
        'disableAt?': 'number',
        'warnAt?': 'number',
      }),
    }),
  }),
  'display?': type({
    'translationKey?': 'string',
    'entities?': type({
      'contextOn?': type({
        'type?': 'string',
        'translationKey?': 'string',
        'hideIfContext?': 'boolean',
        'idContext?': TrelloIDSchema,
      }),
      'card?': type({
        'type?': 'string',
        'hideIfContext?': 'boolean',
        'id?': TrelloIDSchema,
        'shortLink?': 'string',
        'text?': 'string',
      }),
      'comment?': type({ 'type?': 'string', 'text?': 'string' }),
      'memberCreator?': type({
        'type?': 'string',
        'id?': TrelloIDSchema,
        'username?': 'string',
        'text?': 'string',
      }),
    }),
  }),
  'memberCreator?': type({
    'id?': TrelloIDSchema,
    'activityBlocked?': 'boolean',
    'avatarHash?': 'string',
    'avatarUrl?': 'string.url',
    'fullName?': 'string',
    'idMemberReferrer?': type(TrelloIDSchema).or('null'),
    'initials?': 'string',
    'username?': 'string',
  }),
})

export type Action = typeof ActionSchema.infer

export const AttachmentFieldsSchema = type(
  "'id' | 'bytes' | 'date' | 'edgeColor' | 'idMember' | 'isUpload' | 'mimeType' | 'name' | 'previews' | 'url' | 'pos'",
)

export type AttachmentFields = typeof AttachmentFieldsSchema.infer

export const ColorSchema = type(
  "'yellow' | 'purple' | 'blue' | 'red' | 'green' | 'orange' | 'black' | 'sky' | 'pink' | 'lime' | null",
)

export type Color = typeof ColorSchema.infer

export const AttachmentSchema = type({
  'id?': TrelloIDSchema,
  'bytes?': 'string | null',
  'date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'edgeColor?': type(ColorSchema).or('null'),
  'idMember?': TrelloIDSchema,
  'isUpload?': 'boolean',
  'mimeType?': 'string',
  'name?': 'string',
  'previews?': 'string[]',
  'url?': 'string.url',
  'pos?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
})

export type Attachment = typeof AttachmentSchema.infer

export const BlockedKeySchema = type(
  "'notification_comment_card' | 'notification_added_a_due_date' | 'notification_changed_due_date' | 'notification_card_due_soon' | 'notification_removed_from_card' | 'notification_added_attachment_to_card' | 'notification_created_card' | 'notification_moved_card' | 'notification_archived_card' | 'notification_unarchived_card'",
)

export type BlockedKey = typeof BlockedKeySchema.infer

export const BoardFieldsSchema = type(
  "'id' | 'name' | 'desc' | 'descData' | 'closed' | 'idMemberCreator' | 'idOrganization' | 'pinned' | 'url' | 'shortUrl' | 'prefs' | 'labelNames' | 'starred' | 'limits' | 'memberships' | 'enterpriseOwned'",
)

export type BoardFields = typeof BoardFieldsSchema.infer

export const CardAgingSchema = type("'pirate' | 'regular'")

export type CardAging = typeof CardAgingSchema.infer

export const ImageDescriptorSchema = type({
  'width?': type('number.integer').describe('The width of the image.'),
  'height?': type('number.integer').describe('The height of the image.'),
  'url?': type('string.url').describe('The URL of the image.'),
})

export type ImageDescriptor = typeof ImageDescriptorSchema.infer

export const PrefsSchema = type({
  'permissionLevel?': "'org' | 'board'",
  'hideVotes?': 'boolean',
  'voting?': "'disabled' | 'enabled'",
  'comments?': 'string',
  'invitations?': "'admins' | 'members'",
  'selfJoin?': 'boolean',
  'cardCovers?': 'boolean',
  'isTemplate?': 'boolean',
  'cardAging?': CardAgingSchema,
  'calendarFeedEnabled?': 'boolean',
  'background?': TrelloIDSchema,
  'backgroundImage?': 'string.url',
  'backgroundImageScaled?': type(ImageDescriptorSchema).array(),
  'backgroundTile?': 'boolean',
  'backgroundBrightness?': 'string',
  'backgroundBottomColor?': 'string',
  'backgroundTopColor?': 'string',
  'canBePublic?': 'boolean',
  'canBeEnterprise?': 'boolean',
  'canBeOrg?': 'boolean',
  'canBePrivate?': 'boolean',
  'canInvite?': 'boolean',
})

export type Prefs = typeof PrefsSchema.infer

export const LimitsObjectSchema = type({
  'status?': "'ok' | 'warning'",
  'disableAt?': 'number',
  'warnAt?': 'number',
})

export type LimitsObject = typeof LimitsObjectSchema.infer

export const LimitsSchema = type({ 'attachments?': type({ 'perBoard?': LimitsObjectSchema }) })

export type Limits = typeof LimitsSchema.infer

export const BoardSchema = type({
  id: TrelloIDSchema,
  'name?': type('string').describe('The name of the board.'),
  'desc?': 'string',
  'descData?': 'string',
  'closed?': 'boolean',
  'idMemberCreator?': TrelloIDSchema,
  'idOrganization?': TrelloIDSchema,
  'pinned?': 'boolean',
  'url?': 'string.url',
  'shortUrl?': 'string.url',
  'prefs?': PrefsSchema,
  'labelNames?': type({
    'green?': 'string',
    'yellow?': 'string',
    'orange?': 'string',
    'red?': 'string',
    'purple?': 'string',
    'blue?': 'string',
    'sky?': 'string',
    'lime?': 'string',
    'pink?': 'string',
    'black?': 'string',
  }),
  'limits?': LimitsSchema,
  'starred?': 'boolean',
  'memberships?': 'string',
  'shortLink?': 'string',
  'subscribed?': 'boolean',
  'powerUps?': 'string',
  'dateLastActivity?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'dateLastView?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'idTags?': 'string',
  'datePluginDisable?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).or('null'),
  'creationMethod?': 'string | null',
  'ixUpdate?': 'number.integer',
  'templateGallery?': 'string | null',
  'enterpriseOwned?': 'boolean',
})

export type Board = typeof BoardSchema.infer

export const BoardBackgroundSchema = type({ 'id?': TrelloIDSchema })

export type BoardBackground = typeof BoardBackgroundSchema.infer

export const BoardStarsSchema = type({
  'id?': TrelloIDSchema,
  'idBoard?': TrelloIDSchema,
  'pos?': 'number.integer',
})

export type BoardStars = typeof BoardStarsSchema.infer

export const ChannelSchema = type("'email'")

export type Channel = typeof ChannelSchema.infer

export const CheckItemSchema = type({
  'idChecklist?': TrelloIDSchema,
  'state?': "'complete' | 'incomplete'",
  'id?': TrelloIDSchema,
  'name?': 'string',
  'nameData?': 'string | null',
  'pos?': 'string',
})

export type CheckItem = typeof CheckItemSchema.infer

export const ChecklistSchema = type({ 'id?': TrelloIDSchema })

export type Checklist = typeof ChecklistSchema.infer

export const LabelSchema = type({
  'id?': TrelloIDSchema.describe('The ID of the label.'),
  'idBoard?': TrelloIDSchema.describe('The ID of the board the label is on.'),
  'name?': type(
    type('string')
      .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
      .narrow((data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters')),
  )
    .or('null')
    .describe('The name displayed for the label.'),
  'color?': ColorSchema.describe(
    'The color of the label. Null means no color and the label will not be shown on the front of Cards.',
  ),
})

export type Label = typeof LabelSchema.infer

export const CardSchema = type({
  'id?': TrelloIDSchema,
  'address?': 'string | null',
  'badges?': type({
    'attachmentsByType?': type({ 'trello?': type({ 'board?': 'number', 'card?': 'number' }) }),
    'location?': 'boolean',
    'votes?': 'number.integer',
    'viewingMemberVoted?': 'boolean',
    'subscribed?': 'boolean',
    'fogbugz?': 'string',
    'checkItems?': 'number.integer',
    'checkItemsChecked?': 'number.integer',
    'comments?': 'number.integer',
    'attachments?': 'number.integer',
    'description?': 'boolean',
    'due?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).or('null'),
    'start?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).or('null'),
    'dueComplete?': 'boolean',
  }),
  'cardRole?': "'separator' | 'board' | 'mirror' | 'link' | null",
  'checkItemStates?': 'string[]',
  'closed?': 'boolean',
  'coordinates?': 'string | null',
  'creationMethod?': 'string | null',
  'dateLastActivity?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'desc?': 'string',
  'descData?': type({ 'emoji?': type({}) }),
  'due?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).or('null'),
  'dueReminder?': 'string | null',
  'idBoard?': TrelloIDSchema,
  'idChecklists?': type(type(ChecklistSchema).or(TrelloIDSchema)).array(),
  'idLabels?': type(type(LabelSchema).or(TrelloIDSchema)).array(),
  'idList?': TrelloIDSchema,
  'idMembers?': type(TrelloIDSchema).array(),
  'idMembersVoted?': type(TrelloIDSchema).array(),
  'idShort?': 'number.integer',
  'idAttachmentCover?': type(TrelloIDSchema).or('null'),
  'labels?': type(TrelloIDSchema).array(),
  'limits?': LimitsSchema,
  'locationName?': 'string | null',
  'manualCoverAttachment?': 'boolean',
  'mirrorSourceId?': type(TrelloIDSchema).or('null'),
  'name?': 'string',
  'pos?': type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38),
  'shortLink?': 'string',
  'shortUrl?': 'string.url',
  'subscribed?': 'boolean',
  'url?': 'string.url',
  'cover?': type({
    'idAttachment?': type(TrelloIDSchema).or('null'),
    'color?': type(ColorSchema).or('null'),
    'idUploadedBackground?': 'boolean | null',
    'size?': "'normal'",
    'brightness?': "'light' | 'dark'",
    'isTemplate?': 'boolean',
  }),
})

export type Card = typeof CardSchema.infer

export const CardFieldsSchema = type
  .enumerated(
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
  )
  .describe('The fields on a Card.')

export type CardFields = typeof CardFieldsSchema.infer

export const ClaimableOrganizationsSchema = type({
  'organizations?': type(
    type({
      'name?': 'string',
      'displayName?': 'string',
      'activeMembershipCount?': 'number',
      'idActiveAdmins?': type(TrelloIDSchema).array(),
      'products?': 'number[]',
      'id?': TrelloIDSchema,
      'logoUrl?': 'string | null',
      'dateLastActive?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      )
        .or('null')
        .describe(
          'The date of the most recent activity on any of the boards in the workspace. If the workspace has no boards, or the boards have no activity, this value will be null.',
        ),
    }),
  ).array(),
  'claimableCount?': 'number',
})

export type ClaimableOrganizations = typeof ClaimableOrganizationsSchema.infer

export const CustomEmojiSchema = type({
  'id?': TrelloIDSchema,
  'url?': 'string.url',
  'name?': 'string',
})

export type CustomEmoji = typeof CustomEmojiSchema.infer

export const CustomFieldSchema = type({
  'id?': TrelloIDSchema,
  'idModel?': 'string',
  'modelType?': "'card' | 'board' | 'member'",
  'fieldGroup?': 'string',
  'display?': type({
    'cardFront?': 'boolean',
    'name?': 'string',
    'pos?': 'string',
    'options?': type(
      type({
        'id?': TrelloIDSchema,
        'idCustomField?': TrelloIDSchema,
        'value?': type({ 'text?': 'string' }),
        'color?': 'string',
        'pos?': 'number',
      }),
    ).array(),
  }),
  'type?': 'string',
})

export type CustomField = typeof CustomFieldSchema.infer

export const CustomFieldItemsSchema = type({
  'id?': TrelloIDSchema,
  'value?': type({ 'checked?': 'string' }),
  'idCustomField?': TrelloIDSchema,
  'idModel?': TrelloIDSchema,
  'modelType?': "'card' | 'board' | 'member'",
})

export type CustomFieldItems = typeof CustomFieldItemsSchema.infer

export const CustomStickerSchema = type({
  'id?': TrelloIDSchema,
  'url?': 'string.url',
  'scaled?': type(type({ 'id?': TrelloIDSchema })).array(),
})

export type CustomSticker = typeof CustomStickerSchema.infer

export const EmojiSchema = type({
  'trello?': type(
    type({
      'unified?': 'string',
      'name?': 'string',
      'native?': 'string',
      'shortName?': 'string',
      'shortNames?': 'string[]',
      'text?': 'string',
      'texts?': 'string | null',
      'category?': 'string',
      'sheetX?': 'number',
      'sheetY?': 'number',
      'tts?': 'string',
      'keywords?': 'string[]',
    }),
  ).array(),
})

export type Emoji = typeof EmojiSchema.infer

export const OrganizationPrefsSchema = type({
  'boardVisibilityRestrict?': type({}),
  'boardDeleteRestrict?': type({}),
  'attachmentRestrictions?': type(
    "'computer' | 'trello' | 'google-drive' | 'box' | 'onedrive' | 'link'",
  ).array(),
  'permissionLevel?': "'org' | 'private' | 'public' | 'enterprise' | 'domain'",
})

export type OrganizationPrefs = typeof OrganizationPrefsSchema.infer

export const EnterpriseSchema = type({
  'id?': TrelloIDSchema,
  'name?': 'string',
  'displayName?': 'string',
  'logoHash?': 'string | null',
  'logoUrl?': 'string | null',
  'prefs?': type({
    'ssoOnly?': 'boolean',
    'signup?': type({ 'banner?': 'string', 'bannerHtml?': 'string' }),
    'mandatoryTransferDate?': type(
      type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).or('null'),
    'brandingColor?': 'string',
    'autoJoinOrganizations?': 'boolean',
    'notifications?': type({}),
    'maxMembers?': 'number | null',
  }),
  'organizationPrefs?': OrganizationPrefsSchema,
  'ssoActivationFailed?': 'boolean',
  'idAdmins?': type(TrelloIDSchema).array(),
  'enterpriseDomains?': 'string.url[]',
  'isRealEnterprise?': 'boolean',
  'pluginWhitelistingEnabled?': type(TrelloIDSchema).array(),
  'idOrganizations?': type(TrelloIDSchema).array(),
  'products?': 'number[]',
  'licenses?': type({
    'maxMembers?': 'number | null',
    'totalMembers?': 'number',
    'relatedEnterprises?': type(
      type({ 'name?': 'string', 'displayName?': 'string', 'count?': 'number' }),
    ).array(),
  }),
  'domains?': 'string.url[]',
  'dateOrganizationPrefsLastUpdated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'idp?': type({
    'requestSigned?': 'boolean',
    'certificate?': 'string | null',
    'loginUrl?': 'string.url | null',
  }),
})

export type Enterprise = typeof EnterpriseSchema.infer

export const EnterpriseAdminSchema = type({
  'id?': TrelloIDSchema,
  'fullName?': 'string',
  'username?': 'string',
})

export type EnterpriseAdmin = typeof EnterpriseAdminSchema.infer

export const EnterpriseAuditLogSchema = type({
  'idAction?': TrelloIDSchema,
  'type?': 'string',
  'date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'memberCreator?': type({ 'id?': TrelloIDSchema, 'username?': 'string', 'fullName?': 'string' }),
  'organization?': type({
    'enterpriseJoinRequest?': type(
      type({
        'idEnterprise?': TrelloIDSchema,
        'idMember?': TrelloIDSchema,
        'date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      }),
    ).or('null'),
    'id?': TrelloIDSchema,
    'name?': 'string',
  }),
  'member?': type({ 'id?': TrelloIDSchema, 'username?': 'string', 'fullName?': 'string' }),
})

export type EnterpriseAuditLog = typeof EnterpriseAuditLogSchema.infer

export const ExportSchema = type({
  'id?': TrelloIDSchema,
  'status?': type({ 'attempts?': 'number', 'finished?': 'boolean', 'stage?': 'string' }),
  'startedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'size?': 'string | null',
  'exportUrl?': 'string | null',
})

export type Export = typeof ExportSchema.infer

export const ViewFilterSchema = type("'all' | 'closed' | 'none' | 'open'")

export type ViewFilter = typeof ViewFilterSchema.infer

export const ListFieldsSchema = type("'id'")

export type ListFields = typeof ListFieldsSchema.infer

export const TrelloListSchema = type({
  'id?': TrelloIDSchema,
  'name?': type('string').describe('The name of the list'),
  'closed?': 'boolean',
  'pos?': 'number',
  'softLimit?': 'string',
  'idBoard?': 'string',
  'subscribed?': 'boolean',
  'limits?': LimitsSchema,
})

export type TrelloList = typeof TrelloListSchema.infer

export const MemberFieldsSchema = type("'id'")

export type MemberFields = typeof MemberFieldsSchema.infer

export const MembershipSchema = type({
  'managed?': 'boolean',
  'licensed?': 'boolean',
  'admin?': 'boolean',
  'deactivated?': 'boolean',
  'collaborator?': 'boolean',
  'member?': type({
    'id?': 'string',
    'fullname?': 'string',
    'username?': 'string',
    'dateLastImpression?': 'string',
    'email?': 'string',
    'initials?': 'string',
    'avatarURL?': 'string',
    'memberType?': 'string',
    'confirmed?': 'boolean',
  }),
})

export type Membership = typeof MembershipSchema.infer

export const MemberPrefsSchema = type({
  'timezoneInfo?': type({
    'offsetCurrent?': 'number.integer',
    'timezoneCurrent?': 'string',
    'offsetNext?': 'number.integer',
    'dateNext?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
    'timezoneNext?': 'string',
  }),
  'privacy?': type({
    'fullName?': "'public' | 'private' | 'collaborator'",
    'avatar?': "'public' | 'private' | 'collaborator'",
  }),
  'sendSummaries?': 'boolean',
  'minutesBetweenSummaries?': 'number.integer',
  'minutesBeforeDeadlineToNotify?': 'number.integer',
  'colorBlind?': 'boolean',
  'locale?': 'string',
  'timezone?': 'string',
  'twoFactor?': type({ 'enabled?': 'boolean', 'needsNewBackups?': 'boolean' }),
})

export type MemberPrefs = typeof MemberPrefsSchema.infer

export const MemberSchema = type({
  'id?': TrelloIDSchema,
  'activityBlocked?': 'boolean',
  'avatarHash?': 'string',
  'avatarUrl?': 'string.url',
  'bio?': 'string',
  'bioData?': type({ 'emoji?': type({}) }),
  'confirmed?': 'boolean',
  'fullName?': 'string',
  'idEnterprise?': TrelloIDSchema,
  'idEnterprisesDeactivated?': 'string[]',
  'idMemberReferrer?': type(TrelloIDSchema).or('null'),
  'idPremOrgsAdmin?': type(TrelloIDSchema).array(),
  'initials?': 'string',
  'memberType?': "'normal' | 'ghost'",
  'nonPublic?': type({
    'fullName?': 'string',
    'initials?': 'string',
    'avatarUrl?': type('string.url').describe(
      'A URL that references the non-public avatar for the member',
    ),
    'avatarHash?': 'string',
  }).describe(
    'Profile data with restricted visibility. These fields are visible only to members of the\nsame organization. The values here (full name, for example) may differ from the values\nat the top level of the response.\n',
  ),
  'nonPublicAvailable?': type('boolean').describe(
    'Whether the response contains non-public profile data for the member',
  ),
  'products?': 'number.integer[]',
  'url?': 'string.url',
  'username?': 'string',
  'status?': "'disconnected'",
  'aaEmail?': 'string.email | null',
  'aaEnrolledDate?': 'string | null',
  'aaId?': 'string | null',
  'avatarSource?': "'gravatar' | 'upload'",
  'email?': 'string',
  'gravatarHash?': 'string',
  'idBoards?': type(TrelloIDSchema).array(),
  'idOrganizations?': type(TrelloIDSchema).array(),
  'idEnterprisesAdmin?': type(TrelloIDSchema).array(),
  'limits?': LimitsObjectSchema,
  'loginTypes?': type("'password' | 'saml'").array(),
  'marketingOptIn?': type({
    'optedIn?': 'boolean',
    'date?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  }),
  'messagesDismissed?': type({
    'name?': 'string',
    'count?': 'string',
    'lastDismissed?': type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
    '_id?': TrelloIDSchema,
  }),
  'oneTimeMessagesDismissed?': 'string[]',
  'prefs?': MemberPrefsSchema,
  'trophies?': 'string[]',
  'uploadedAvatarHash?': 'string',
  'uploadedAvatarUrl?': 'string.url',
  'premiumFeatures?': 'string[]',
  'isAaMastered?': 'boolean',
  'ixUpdate?': 'number',
  'idBoardsPinned?': type(type(TrelloIDSchema).array()).or('null'),
})

export type Member = typeof MemberSchema.infer

export const MembershipsSchema = type({ 'id?': TrelloIDSchema }).describe('')

export type Memberships = typeof MembershipsSchema.infer

export const NotificationFieldsSchema = type(
  "'id' | 'unread' | 'type' | 'date' | 'dateRead' | 'data' | 'card' | 'board' | 'idMemberCreator' | 'idAction' | 'reactions'",
)

export type NotificationFields = typeof NotificationFieldsSchema.infer

export const NotificationSchema = type({
  'id?': 'string',
  'unread?': 'boolean',
  'type?': "'cardDueSoon'",
  'date?': 'string',
  'dateRead?': 'string',
  'data?': 'string',
  'card?': CardSchema,
  'board?': BoardSchema,
  'idMemberCreator?': type(TrelloIDSchema).or('null'),
  'idAction?': type(TrelloIDSchema).or('null'),
  'reactions?': 'unknown[]',
})

export type Notification = typeof NotificationSchema.infer

export const NotificationChannelSettingsSchema = type({
  'id?': 'string',
  'idMember?': TrelloIDSchema,
  'blockedKeys?': type(BlockedKeySchema).array(),
  'channel?': ChannelSchema,
})

export type NotificationChannelSettings = typeof NotificationChannelSettingsSchema.infer

export const OrganizationFieldsSchema = type("'id' | 'name'")

export type OrganizationFields = typeof OrganizationFieldsSchema.infer

export const OrganizationSchema = type({
  'id?': TrelloIDSchema,
  'name?': 'string',
  'displayName?': 'string',
  'dateLastActivity?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'prefs?': OrganizationPrefsSchema,
  'idEnterprise?': TrelloIDSchema,
  'offering?': 'string',
  'url?': 'string.url',
  'idBoards?': type(TrelloIDSchema).array(),
  'memberships?': type(TrelloIDSchema).array(),
  'premiumFeatures?': 'string[]',
})

export type Organization = typeof OrganizationSchema.infer

export const PendingOrganizationsSchema = type({
  'id?': TrelloIDSchema,
  'idMember?': TrelloIDSchema,
  'memberRequestor?': type({ 'id?': TrelloIDSchema, 'fullName?': 'string' }),
  'date?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
  ),
  'displayName?': 'string',
  'membershipCount?': 'number',
  'logoUrl?': 'string | null',
  'transferability?': type({
    'transferrable?': 'boolean',
    'newBillableMembers?': type(
      type({
        'id?': TrelloIDSchema,
        'fullName?': 'string',
        'username?': 'string',
        'initials?': 'string',
        'avatarHash?': 'string',
      }),
    ).array(),
    'restrictedMembers?': type(
      type({
        'id?': TrelloIDSchema,
        'fullName?': 'string',
        'username?': 'string',
        'initials?': 'string',
        'avatarHash?': 'string',
      }),
    ).array(),
  }),
})

export type PendingOrganizations = typeof PendingOrganizationsSchema.infer

export const PluginSchema = type({ 'id?': TrelloIDSchema })

export type Plugin = typeof PluginSchema.infer

export const PluginDataSchema = type({
  'id?': TrelloIDSchema,
  'idPlugin?': TrelloIDSchema,
  'scope?': "'member' | 'board' | 'organization' | 'card'",
  'idModel?': TrelloIDSchema,
  'value?': 'string',
  'access?': "'private' | 'shared'",
})

export type PluginData = typeof PluginDataSchema.infer

export const PluginListingSchema = type({
  'id?': TrelloIDSchema,
  'name?': 'string',
  'locale?': 'string',
  'description?': 'string',
  'overview?': 'string',
})

export type PluginListing = typeof PluginListingSchema.infer

export const SavedSearchSchema = type({
  'id?': TrelloIDSchema,
  'name?': 'string',
  'query?': 'string',
  'pos?': PosStringOrNumberSchema,
})

export type SavedSearch = typeof SavedSearchSchema.infer

export const TagSchema = type({ 'id?': TrelloIDSchema, 'name?': 'string' })

export type Tag = typeof TagSchema.infer

export const TokenPermissionSchema = type({
  'idModel?': type(TrelloIDSchema).or("'*'"),
  'modelType?': "'board' | 'member' | 'organization' | 'enterprise'",
  'read?': 'boolean',
  'write?': 'boolean',
})

export type TokenPermission = typeof TokenPermissionSchema.infer

export const TokenFieldsSchema = type(
  "'identifier' | 'idMember' | 'dateCreated' | 'dateExpires' | 'permissions'",
)

export type TokenFields = typeof TokenFieldsSchema.infer

export const TokenSchema = type({
  'id?': TrelloIDSchema,
  'identifier?': 'string',
  'idMember?': TrelloIDSchema,
  'dateCreated?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'dateExpires?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).or('null'),
  'permissions?': type(TokenPermissionSchema).array(),
})

export type Token = typeof TokenSchema.infer

export const TransferrableOrganizationSchema = type({
  'transferrable?': 'boolean',
  'newBillableMembers?': type(
    type({
      'id?': TrelloIDSchema,
      'fullName?': 'string',
      'username?': 'string',
      'initials?': 'string',
      'avatarHash?': 'string',
    }),
  ).array(),
  'restrictedMembers?': type(
    type({
      'id?': TrelloIDSchema,
      'fullName?': 'string',
      'username?': 'string',
      'initials?': 'string',
      'avatarHash?': 'string',
    }),
  ).array(),
})

export type TransferrableOrganization = typeof TransferrableOrganizationSchema.infer

export const WebhookSchema = type({
  'id?': TrelloIDSchema,
  'description?': 'string',
  'idModel?': TrelloIDSchema,
  'callbackURL?': 'string.url',
  'active?': 'boolean',
  'consecutiveFailures?': 'number',
  'firstConsecutiveFailDate?': type(
    type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
    ),
  ).or('null'),
})

export type Webhook = typeof WebhookSchema.infer

export const ErrorSchema = type({ code: 'string', message: 'string' })

export type Error = typeof ErrorSchema.infer

export const CFValueSchema = type({ 'number?': 'string' })

export type CFValue = typeof CFValueSchema.infer

export const CustomFieldItemValueSchema = type({ 'value?': type({}) })

export type CustomFieldItemValue = typeof CustomFieldItemValueSchema.infer

export const APIKeySecurityScheme = { type: 'apiKey', in: 'query', name: 'key' }
export const APITokenSecurityScheme = { in: 'query', name: 'token', type: 'apiKey' }
export const OAuth2SecurityScheme = {
  type: 'oauth2',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://auth.atlassian.com/authorize',
      tokenUrl: 'https://auth.atlassian.com/authorize/oauth/token',
      scopes: {
        'read:board:trello': 'Read cards, lists, and comments in boards.',
        'write:board:trello': 'Create and update cards, lists, and comments in boards.',
        'write:board:membership:trello': 'Add, remove, or modify memberships on boards.',
        'read:organization:trello': 'Read workspaces.',
        'write:organization:trello': 'Update workspaces.',
        'write:organization:membership:trello': 'Add, remove, or modify memberships on workspaces.',
        'read:member:trello':
          'Read email address, public name, public avatar, and memberships of boards, workspaces, and enterprises.',
        'write:member:trello': 'Upload custom emojis and stickers, star boards, and save searches.',
        'read:enterprise:trello': 'Read enterprises.',
        'write:enterprise:trello': 'Update and manage enterprises.',
      },
    },
  },
}

export const NotFoundResponse = {
  description: 'The specified resource was not found',
  content: { 'application/json': { schema: ErrorSchema } },
}
export const UnauthorizedResponse = {
  description: 'Unauthorized',
  content: { 'application/json': { schema: ErrorSchema } },
}

export const getActionsIdHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
  query: {
    '~standard': type({
      'display?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'entities?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'fields?': 'string',
      'member?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'member_fields?': 'string',
      'memberCreator?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'memberCreator_fields?': 'string',
    })['~standard'],
  },
})

export const putActionsIdHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
  query: { '~standard': type({ text: 'string' })['~standard'] },
})

export const deleteActionsIdHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
})

export const getActionsIdFieldHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema, field: ActionFieldsSchema })['~standard'] },
  response: { '~standard': ActionSchema['~standard'] },
})

export const getActionsIdBoardHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
  query: { '~standard': type({ 'fields?': BoardFieldsSchema })['~standard'] },
  response: { '~standard': BoardSchema['~standard'] },
})

export const getActionsIdCardHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
  query: { '~standard': type({ 'fields?': CardFieldsSchema })['~standard'] },
  response: { '~standard': CardSchema['~standard'] },
})

export const getActionsIdListHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
  query: { '~standard': type({ 'fields?': ListFieldsSchema })['~standard'] },
  response: { '~standard': TrelloListSchema['~standard'] },
})

export const getActionsIdMemberHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
  query: { '~standard': type({ 'fields?': MemberFieldsSchema })['~standard'] },
  response: { '~standard': MemberSchema['~standard'] },
})

export const getActionsIdMemberCreatorHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
  query: { '~standard': type({ 'fields?': MemberFieldsSchema })['~standard'] },
  response: { '~standard': MemberSchema['~standard'] },
})

export const getActionsIdOrganizationHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
  query: { '~standard': type({ 'fields?': OrganizationFieldsSchema })['~standard'] },
  response: { '~standard': OrganizationSchema['~standard'] },
})

export const putActionsIdTextHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
  query: { '~standard': type({ value: 'string' })['~standard'] },
})

export const getActionsIdActionReactionsHandler = defineHandler({
  param: { '~standard': type({ idAction: TrelloIDSchema })['~standard'] },
  query: {
    '~standard': type({
      'member?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'emoji?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const postActionsIdActionReactionsHandler = defineHandler({
  param: { '~standard': type({ idAction: TrelloIDSchema })['~standard'] },
  json: {
    '~standard': type({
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
    })['~standard'],
  },
})

export const getActionsIdActionReactionsIdHandler = defineHandler({
  param: { '~standard': type({ idAction: TrelloIDSchema, id: TrelloIDSchema })['~standard'] },
  query: {
    '~standard': type({
      'member?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'emoji?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const deleteActionsIdActionReactionsIdHandler = defineHandler({
  param: { '~standard': type({ idAction: TrelloIDSchema, id: TrelloIDSchema })['~standard'] },
})

export const getActionsIdActionReactionsSummaryHandler = defineHandler({
  param: { '~standard': type({ idAction: TrelloIDSchema })['~standard'] },
})

export const getApplicationsKeyComplianceHandler = defineHandler({
  param: { '~standard': type({ key: 'string' })['~standard'] },
})

export const getBatchHandler = defineHandler({
  query: { '~standard': type({ urls: 'string' })['~standard'] },
})

export const getBoardsIdMembershipsHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
  query: {
    '~standard': type({
      'filter?': "'admins' | 'all' | 'none' | 'normal'",
      'activity?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'orgMemberType?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'member?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'member_fields?': MemberFieldsSchema,
    })['~standard'],
  },
  response: { '~standard': MembershipsSchema['~standard'] },
})

export const getBoardsIdHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
  query: {
    '~standard': type({
      'actions?': 'string',
      'boardStars?': 'string',
      'cards?': 'string',
      'card_pluginData?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'checklists?': 'string',
      'customFields?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'fields?': 'string',
      'labels?': 'string',
      'lists?': 'string',
      'members?': 'string',
      'memberships?': 'string',
      'pluginData?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'organization?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'organization_pluginData?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'myPrefs?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'tags?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': BoardSchema['~standard'] },
})

export const putBoardsIdHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
  query: {
    '~standard': type({
      'name?': 'string',
      'desc?': 'string',
      'closed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'subscribed?': TrelloIDSchema,
      'idOrganization?': 'string',
      'prefs/permissionLevel?': 'string',
      'prefs/selfJoin?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'prefs/cardCovers?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'prefs/hideVotes?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'prefs/invitations?': 'string',
      'prefs/voting?': 'string',
      'prefs/comments?': 'string',
      'prefs/background?': 'string',
      'prefs/cardAging?': 'string',
      'prefs/calendarFeedEnabled?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
    })['~standard'],
  },
})

export const deleteBoardsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const getBoardsIdFieldHandler = defineHandler({
  param: { '~standard': type({ id: 'string', field: 'string' })['~standard'] },
})

export const getBoardsBoardIdActionsHandler = defineHandler({
  param: { '~standard': type({ boardId: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields?': type({
        'id?': TrelloIDSchema,
        'idMemberCreator?': TrelloIDSchema,
        'data?': type({
          'text?': 'string',
          'card?': type({
            'id?': TrelloIDSchema,
            'name?': 'string',
            'idShort?': type('string').pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
              return Number.isSafeInteger(value) ? value : ctx.error('an integer')
            }),
            'shortLink?': 'string',
          }),
          'board?': type({ 'id?': TrelloIDSchema, 'name?': 'string', 'shortLink?': 'string' }),
          'list?': type({ 'id?': TrelloIDSchema, 'name?': 'string' }),
        }),
        'type?': 'string',
        'date?': type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
        'limits?': type({
          'reactions?': type({
            'perAction?': type({
              'status?': 'string',
              'disableAt?': type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
              'warnAt?': type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
            }),
            'uniquePerAction?': type({
              'status?': 'string',
              'disableAt?': type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
              'warnAt?': type('string').pipe((data, ctx) => {
                const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                  ? Number(data)
                  : Number.NaN
                return Number.isFinite(value) ? value : ctx.error('a number')
              }),
            }),
          }),
        }),
        'display?': type({
          'translationKey?': 'string',
          'entities?': type({
            'contextOn?': type({
              'type?': 'string',
              'translationKey?': 'string',
              'hideIfContext?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
              'idContext?': TrelloIDSchema,
            }),
            'card?': type({
              'type?': 'string',
              'hideIfContext?': type(
                /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
              ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
              'id?': TrelloIDSchema,
              'shortLink?': 'string',
              'text?': 'string',
            }),
            'comment?': type({ 'type?': 'string', 'text?': 'string' }),
            'memberCreator?': type({
              'type?': 'string',
              'id?': TrelloIDSchema,
              'username?': 'string',
              'text?': 'string',
            }),
          }),
        }),
        'memberCreator?': type({
          'id?': TrelloIDSchema,
          'activityBlocked?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
            (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
          'avatarHash?': 'string',
          'avatarUrl?': 'string.url',
          'fullName?': 'string',
          'idMemberReferrer?': type(TrelloIDSchema).or('null'),
          'initials?': 'string',
          'username?': 'string',
        }),
      }),
      'filter?': 'string',
      'format?': 'string',
      'idModels?': 'string',
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'member?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'member_fields?': 'string',
      'memberCreator?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'memberCreator_fields?': 'string',
      'page?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
          ? Number(data)
          : Number.NaN
        return Number.isFinite(value) ? value : ctx.error('a number')
      }),
      'reactions?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'before?': 'string',
      'since?': 'string',
    })['~standard'],
  },
})

export const getBoardsBoardIdBoardStarsHandler = defineHandler({
  param: { '~standard': type({ boardId: 'string' })['~standard'] },
  query: { '~standard': type({ 'filter?': 'string' })['~standard'] },
  response: { '~standard': type(BoardStarsSchema).array()['~standard'] },
})

export const getBoardsIdChecklistsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const getBoardsIdCardsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
})

export const getBoardsIdCardsFilterHandler = defineHandler({
  param: {
    '~standard': type({
      id: 'string',
      filter: "'all' | 'closed' | 'complete' | 'incomplete' | 'none' | 'open' | 'visible'",
    })['~standard'],
  },
})

export const getBoardsIdCustomFieldsHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
  response: { '~standard': type(CustomFieldSchema).array()['~standard'] },
})

export const getBoardsIdLabelsHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
  query: {
    '~standard': type({
      'fields?': LabelSchema,
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 1000',
        ),
    })['~standard'],
  },
})

export const postBoardsIdLabelsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ name: 'string', color: 'string' })['~standard'] },
})

export const getBoardsIdListsHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
  query: {
    '~standard': type({
      'cards?': ViewFilterSchema,
      'card_fields?': 'string',
      'filter?': ViewFilterSchema,
      'fields?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(TrelloListSchema).array()['~standard'] },
})

export const postBoardsIdListsHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
  query: { '~standard': type({ name: 'string', 'pos?': 'string' })['~standard'] },
  response: { '~standard': TrelloListSchema['~standard'] },
})

export const getBoardsIdListsFilterHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema, filter: ViewFilterSchema })['~standard'] },
})

export const getBoardsIdMembersHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
})

export const putBoardsIdMembersHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
  query: {
    '~standard': type({ email: 'string.email', 'type?': "'admin' | 'normal' | 'observer'" })[
      '~standard'
    ],
  },
  json: {
    '~standard': type({
      'fullName?': type('string').describe(
        'The full name of the user to as a member of the board. Must have a length of at least 1 and cannot begin nor end with a space.',
      ),
    })['~standard'],
  },
})

export const putBoardsIdMembersIdMemberHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema, idMember: TrelloIDSchema })['~standard'] },
  query: {
    '~standard': type({
      type: "'admin' | 'normal' | 'observer'",
      'allowBillableGuest?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const deleteBoardsIdMembersIdMemberHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema, idMember: TrelloIDSchema })['~standard'] },
})

export const putBoardsIdMembershipsIdMembershipHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema, idMembership: TrelloIDSchema })['~standard'] },
  query: {
    '~standard': type({
      type: "'admin' | 'normal' | 'observer'",
      'member_fields?':
        "'all' | 'avatarHash' | 'bio' | 'bioData' | 'confirmed' | 'fullName' | 'idPremOrgsAdmin' | 'initials' | 'memberType' | 'products' | 'status' | 'url' | 'username'",
    })['~standard'],
  },
})

export const putBoardsIdMyPrefsEmailPositionHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
  query: { '~standard': type({ value: "'bottom' | 'top'" })['~standard'] },
})

export const putBoardsIdMyPrefsIdEmailListHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
  query: { '~standard': type({ value: TrelloIDSchema })['~standard'] },
})

export const putBoardsIdMyPrefsShowSidebarHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
  query: {
    '~standard': type({
      value: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const putBoardsIdMyPrefsShowSidebarActivityHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
  query: {
    '~standard': type({
      value: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const putBoardsIdMyPrefsShowSidebarBoardActionsHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
  query: {
    '~standard': type({
      value: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const putBoardsIdMyPrefsShowSidebarMembersHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
  query: {
    '~standard': type({
      value: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const postBoardsIndexHandler = defineHandler({
  query: {
    '~standard': type({
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters')),
      'defaultLabels?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'defaultLists?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'desc?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters')),
      'idOrganization?': TrelloIDSchema,
      'idBoardSource?': TrelloIDSchema,
      'keepFromSource?': "'cards' | 'none'",
      'powerUps?': "'all' | 'calendar' | 'cardAging' | 'recap' | 'voting'",
      'prefs_permissionLevel?': "'org' | 'private' | 'public'",
      'prefs_voting?': "'disabled' | 'members' | 'observers' | 'org' | 'public'",
      'prefs_comments?': "'disabled' | 'members' | 'observers' | 'org' | 'public'",
      'prefs_invitations?': "'members' | 'admins'",
      'prefs_selfJoin?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'prefs_cardCovers?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'prefs_background?':
        "'blue' | 'orange' | 'green' | 'red' | 'purple' | 'pink' | 'lime' | 'sky' | 'grey'",
      'prefs_cardAging?': "'pirate' | 'regular'",
    })['~standard'],
  },
})

export const postBoardsIdCalendarKeyGenerateHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
})

export const postBoardsIdEmailKeyGenerateHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
})

export const postBoardsIdIdTagsHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
  query: { '~standard': type({ value: TrelloIDSchema })['~standard'] },
})

export const postBoardsIdMarkAsViewedHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
})

export const getBoardsIdBoardPluginsHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
  response: { '~standard': type(PluginSchema).array()['~standard'] },
})

export const postBoardsIdBoardPluginsHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
  query: { '~standard': type({ 'idPlugin?': TrelloIDSchema })['~standard'] },
})

export const deleteBoardsIdBoardPluginsIdPluginHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema, idPlugin: TrelloIDSchema })['~standard'] },
})

export const getBoardsIdPluginsHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
  query: { '~standard': type({ 'filter?': "'enabled' | 'available'" })['~standard'] },
  response: { '~standard': PluginSchema['~standard'] },
})

export const postBoardsIdExportsHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
  query: {
    '~standard': type({
      'attachments?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'attachment_age?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number >= 0 & number <= 3650'),
    })['~standard'],
  },
  response: { '~standard': ExportSchema['~standard'] },
})

export const getBoardsIdExportsIdExportHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema, idExport: TrelloIDSchema })['~standard'] },
  response: { '~standard': ExportSchema['~standard'] },
})

export const deleteBoardsIdExportsIdExportHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema, idExport: TrelloIDSchema })['~standard'] },
})

export const getBoardsIdExportsIdExportDownloadHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema, idExport: TrelloIDSchema })['~standard'] },
})

export const getBoardsIdExportsMostRecentHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
  response: { '~standard': ExportSchema['~standard'] },
})

export const postCardsHandler = defineHandler({
  query: {
    '~standard': type({
      'name?': 'string',
      'desc?': 'string',
      'pos?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type("'top' | 'bottom'"),
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                ? Number(data)
                : Number.NaN
              return Number.isFinite(value) ? value : ctx.error('a number')
            })
            .pipe(
              type('number')
                .atLeast(-3.4028234663852886e38)
                .atMost(3.4028234663852886e38)
                .atLeast(0),
            ),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'due?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'start?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).or('null'),
      'dueComplete?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      idList: TrelloIDSchema,
      'idMembers?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(TrelloIDSchema).array(),
      ),
      'idLabels?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(TrelloIDSchema).array(),
      ),
      'urlSource?': 'string.url',
      'fileSource?': 'File',
      'mimeType?': 'string',
      'idCardSource?': TrelloIDSchema,
      'keepFromSource?':
        "'all' | 'attachments' | 'checklists' | 'comments' | 'customFields' | 'due' | 'start' | 'labels' | 'members' | 'start' | 'stickers'",
      'address?': 'string',
      'locationName?': 'string',
      'coordinates?': 'string',
      'cardRole?': "'separator' | 'board' | 'mirror' | 'link' | null",
    })['~standard'],
  },
  response: { '~standard': CardSchema['~standard'] },
})

export const getCardsIdHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
  query: {
    '~standard': type({
      'fields?': 'string',
      'actions?': 'string',
      'attachments?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type("'cover'"),
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'attachment_fields?': 'string',
      'members?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'member_fields?': 'string',
      'membersVoted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'memberVoted_fields?': 'string',
      'checkItemStates?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'checklists?': 'string',
      'checklist_fields?': 'string',
      'board?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'board_fields?': 'string',
      'list?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'pluginData?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'stickers?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'sticker_fields?': 'string',
      'customFieldItems?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': CardSchema['~standard'] },
})

export const putCardsIdHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
  query: {
    '~standard': type({
      'name?': 'string',
      'desc?': 'string',
      'closed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'idMembers?': TrelloIDSchema,
      'idAttachmentCover?': TrelloIDSchema,
      'idList?': TrelloIDSchema,
      'idLabels?': TrelloIDSchema,
      'idBoard?': TrelloIDSchema,
      'pos?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type("'top' | 'bottom'"),
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                ? Number(data)
                : Number.NaN
              return Number.isFinite(value) ? value : ctx.error('a number')
            })
            .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'due?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).or('null'),
      'start?': type(
        type(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ).or('null'),
      'dueComplete?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'subscribed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'address?': 'string',
      'locationName?': 'string',
      'coordinates?': 'string',
      'cover?': type({
        'value?': type({
          'color?': type(
            "'pink' | 'yellow' | 'lime' | 'blue' | 'black' | 'orange' | 'red' | 'purple' | 'sky' | 'green'",
          ).describe('One of: `pink, yellow, lime, blue, black, orange, red, purple, sky, green`'),
          'brightness?': type("'dark' | 'light'").describe(
            'Determines whether the text on the cover should be dark or light. Setting it to `light` will make the text on the card cover dark. And vice versa, setting it to dark will make the text on the card cover light',
          ),
          'url?': type('string.url').describe(
            'Used if making an image the cover. Only Unsplash URLs (https://images.unsplash.com/) work.',
          ),
        }).describe(
          "An object containing information regarding the card's cover \n `brightness` can be sent alongside any of the other parameters, but all of the other parameters are mutually exclusive; you can not have the cover be a color and an `idAttachment` at the same time.",
        ),
      }),
    })['~standard'],
  },
  response: { '~standard': CardSchema['~standard'] },
})

export const deleteCardsIdHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
})

export const getCardsIdFieldHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema, field: CardFieldsSchema })['~standard'] },
  response: { '~standard': CardSchema['~standard'] },
})

export const getCardsIdActionsHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
  query: {
    '~standard': type({
      'filter?': 'string',
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number <= 19'),
    })['~standard'],
  },
  response: { '~standard': type(ActionSchema).array()['~standard'] },
})

export const getCardsIdAttachmentsHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
  query: { '~standard': type({ 'fields?': 'string', 'filter?': 'string' })['~standard'] },
  response: { '~standard': type(AttachmentSchema).array()['~standard'] },
})

export const postCardsIdAttachmentsHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
  query: {
    '~standard': type({
      'name?': 'string',
      'file?': 'File',
      'mimeType?': 'string',
      'url?': 'string',
      'setCover?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type(AttachmentSchema).array()['~standard'] },
})

export const getCardsIdAttachmentsIdAttachmentHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema, idAttachment: TrelloIDSchema })['~standard'] },
  query: {
    '~standard': type({
      'fields?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(AttachmentFieldsSchema).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': type(AttachmentSchema).array()['~standard'] },
})

export const deleteCardsIdAttachmentsIdAttachmentHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema, idAttachment: TrelloIDSchema })['~standard'] },
})

export const getCardsIdBoardHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
  query: { '~standard': type({ 'fields?': 'string' })['~standard'] },
})

export const getCardsIdCheckItemStatesHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
  query: { '~standard': type({ 'fields?': 'string' })['~standard'] },
})

export const getCardsIdChecklistsHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
  query: {
    '~standard': type({
      'checkItems?': "'all' | 'none'",
      'checkItem_fields?':
        "'name' | 'nameData' | 'pos' | 'state' | 'type' | 'due' | 'dueReminder' | 'idMember'",
      'filter?': "'all' | 'none'",
      'fields?': "'all' | 'name' | 'nameData' | 'pos' | 'state' | 'type'",
    })['~standard'],
  },
})

export const postCardsIdChecklistsHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
  query: {
    '~standard': type({
      'name?': 'string',
      'idChecklistSource?': TrelloIDSchema,
      'pos?': 'string',
    })['~standard'],
  },
})

export const getCardsIdCheckItemIdCheckItemHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema, idCheckItem: TrelloIDSchema })['~standard'] },
  query: { '~standard': type({ 'fields?': 'string' })['~standard'] },
})

export const putCardsIdCheckItemIdCheckItemHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema, idCheckItem: TrelloIDSchema })['~standard'] },
  query: {
    '~standard': type({
      'name?': 'string',
      'state?': "'complete' | 'incomplete'",
      'idChecklist?': TrelloIDSchema,
      'pos?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type("'top' | 'bottom'"),
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                ? Number(data)
                : Number.NaN
              return Number.isFinite(value) ? value : ctx.error('a number')
            })
            .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'due?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'dueReminder?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          }),
        ).or('null'),
      ),
      'idMember?': TrelloIDSchema,
    })['~standard'],
  },
})

export const deleteCardsIdCheckItemIdCheckItemHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema, idCheckItem: TrelloIDSchema })['~standard'] },
})

export const getCardsIdListHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
  query: { '~standard': type({ 'fields?': 'string' })['~standard'] },
})

export const getCardsIdMembersHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
  query: { '~standard': type({ 'fields?': 'string' })['~standard'] },
})

export const getCardsIdMembersVotedHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
  query: { '~standard': type({ 'fields?': 'string' })['~standard'] },
})

export const postCardsIdMembersVotedHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
  query: { '~standard': type({ value: TrelloIDSchema })['~standard'] },
})

export const getCardsIdPluginDataHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
})

export const getCardsIdStickersHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
  query: { '~standard': type({ 'fields?': 'string' })['~standard'] },
})

export const postCardsIdStickersHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
  query: {
    '~standard': type({
      image: 'string',
      top: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(
          type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .atLeast(-60)
            .atMost(100),
        ),
      left: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(
          type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .atLeast(-60)
            .atMost(100),
        ),
      zIndex: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'rotate?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(
          type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .atLeast(0)
            .atMost(360),
        ),
    })['~standard'],
  },
})

export const getCardsIdStickersIdStickerHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema, idSticker: TrelloIDSchema })['~standard'] },
  query: { '~standard': type({ 'fields?': 'string' })['~standard'] },
})

export const putCardsIdStickersIdStickerHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema, idSticker: TrelloIDSchema })['~standard'] },
  query: {
    '~standard': type({
      top: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(
          type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .atLeast(-60)
            .atMost(100),
        ),
      left: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(
          type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .atLeast(-60)
            .atMost(100),
        ),
      zIndex: type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'rotate?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .pipe(
          type('number')
            .atLeast(-3.4028234663852886e38)
            .atMost(3.4028234663852886e38)
            .atLeast(0)
            .atMost(360),
        ),
    })['~standard'],
  },
})

export const deleteCardsIdStickersIdStickerHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema, idSticker: TrelloIDSchema })['~standard'] },
})

export const putCardsIdActionsIdActionCommentsHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema, idAction: TrelloIDSchema })['~standard'] },
  query: { '~standard': type({ text: 'string' })['~standard'] },
})

export const deleteCardsIdActionsIdActionCommentsHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema, idAction: TrelloIDSchema })['~standard'] },
})

export const putCardsIdCardCustomFieldIdCustomFieldItemHandler = defineHandler({
  param: {
    '~standard': type({ idCard: TrelloIDSchema, idCustomField: TrelloIDSchema })['~standard'],
  },
  json: {
    '~standard': type(
      type({
        'value?': type({
          'text?': 'string',
          'checked?': 'boolean',
          'date?': type(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
          'number?': 'string',
        }).describe(
          "An object containing the key and value to set for the card's Custom Field value. The key used to set the value should match the type of Custom Field defined.",
        ),
      }),
    ).or(
      type({
        'idValue?': TrelloIDSchema.describe('The ID of the option for the list type Custom Field'),
      }),
    )['~standard'],
  },
})

export const putCardsIdCardCustomFieldsHandler = defineHandler({
  json: {
    '~standard': type({
      'customFieldItems?': type(
        type({
          'idCustomField?': type('unknown').describe('The ID of the Custom Field'),
          'value?': type({
            'text?': 'string',
            'checked?': 'boolean',
            'date?': type(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
            'number?': 'string',
          }).describe(
            "An object containing the key and value to set for the card's Custom Field value. The key used to set the value should match the type of Custom Field defined. This is optional if Custom Field is list type.",
          ),
          'idValue?': type('unknown').describe(
            'The ID of the option for the list type Custom Field. This is optional if Custom Field is not list type.',
          ),
        }),
      )
        .array()
        .describe(
          'An array of objects containing the custom field ID, key and value, and ID of list type option.',
        ),
    })['~standard'],
  },
})

export const getCardsIdCustomFieldItemsHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
  response: { '~standard': type(CustomFieldItemsSchema).array()['~standard'] },
})

export const postCardsIdActionsCommentsHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
  query: { '~standard': type({ text: 'string' })['~standard'] },
  response: { '~standard': ActionSchema['~standard'] },
})

export const postCardsIdIdLabelsHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
  query: { '~standard': type({ 'value?': TrelloIDSchema })['~standard'] },
})

export const postCardsIdIdMembersHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
  query: { '~standard': type({ 'value?': TrelloIDSchema })['~standard'] },
})

export const postCardsIdLabelsHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
  query: { '~standard': type({ color: 'string', 'name?': 'string' })['~standard'] },
})

export const postCardsIdMarkAssociatedNotificationsReadHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
})

export const deleteCardsIdIdLabelsIdLabelHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema, idLabel: TrelloIDSchema })['~standard'] },
})

export const deleteCardsIdIdMembersIdMemberHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema, idMember: TrelloIDSchema })['~standard'] },
})

export const deleteCardsIdMembersVotedIdMemberHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema, idMember: TrelloIDSchema })['~standard'] },
})

export const putCardsIdCardChecklistIdChecklistCheckItemIdCheckItemHandler = defineHandler({
  param: {
    '~standard': type({
      idCard: TrelloIDSchema,
      idCheckItem: TrelloIDSchema,
      idChecklist: TrelloIDSchema,
    })['~standard'],
  },
  query: {
    '~standard': type({
      'pos?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type("'top' | 'bottom'"),
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                ? Number(data)
                : Number.NaN
              return Number.isFinite(value) ? value : ctx.error('a number')
            })
            .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
    })['~standard'],
  },
  response: { '~standard': CheckItemSchema['~standard'] },
})

export const deleteCardsIdChecklistsIdChecklistHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema, idChecklist: TrelloIDSchema })['~standard'] },
})

export const postChecklistsHandler = defineHandler({
  query: {
    '~standard': type({
      idCard: TrelloIDSchema,
      'name?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters')),
      'pos?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type("'top' | 'bottom'"),
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                ? Number(data)
                : Number.NaN
              return Number.isFinite(value) ? value : ctx.error('a number')
            })
            .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'idChecklistSource?': TrelloIDSchema,
    })['~standard'],
  },
})

export const getChecklistsIdHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
  query: {
    '~standard': type({
      'cards?': "'all' | 'closed' | 'none' | 'open' | 'visible'",
      'checkItems?': "'all' | 'none'",
      'checkItem_fields?':
        "'all' | 'name' | 'nameData' | 'pos' | 'state' | 'type' | 'due' | 'dueReminder' | 'idMember'",
      'fields?': 'string',
    })['~standard'],
  },
})

export const putChecklistsIdHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
  query: {
    '~standard': type({
      'name?': 'string',
      'pos?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type("'top' | 'bottom'"),
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                ? Number(data)
                : Number.NaN
              return Number.isFinite(value) ? value : ctx.error('a number')
            })
            .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
    })['~standard'],
  },
})

export const deleteChecklistsIdHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
})

export const getChecklistsIdFieldHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema, field: "'name' | 'pos'" })['~standard'] },
})

export const putChecklistsIdFieldHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema, field: "'name' | 'pos'" })['~standard'] },
  query: {
    '~standard': type({
      value: type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type("'top' | 'bottom'"),
              type('string')
                .pipe((data, ctx) => {
                  const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                    ? Number(data)
                    : Number.NaN
                  return Number.isFinite(value) ? value : ctx.error('a number')
                })
                .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
          TrelloIDSchema,
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
    })['~standard'],
  },
})

export const getChecklistsIdBoardHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
  query: { '~standard': type({ 'fields?': "'all' | 'name'" })['~standard'] },
})

export const getChecklistsIdCardsHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
})

export const getChecklistsIdCheckItemsHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
  query: {
    '~standard': type({
      'filter?': "'all' | 'none'",
      'fields?':
        "'all' | 'name' | 'nameData' | 'pos' | 'state' | 'type' | 'due' | 'dueReminder' | 'idMember'",
    })['~standard'],
  },
})

export const postChecklistsIdCheckItemsHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
  query: {
    '~standard': type({
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters')),
      'pos?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type("'top' | 'bottom'"),
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                ? Number(data)
                : Number.NaN
              return Number.isFinite(value) ? value : ctx.error('a number')
            })
            .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'checked?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'due?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
      'dueReminder?': type('unknown').pipe(
        (data) => (data === 'null' ? null : data),
        type(
          type('string').pipe((data, ctx) => {
            const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
              ? Number(data)
              : Number.NaN
            return Number.isFinite(value) ? value : ctx.error('a number')
          }),
        ).or('null'),
      ),
      'idMember?': TrelloIDSchema,
    })['~standard'],
  },
})

export const getChecklistsIdCheckItemsIdCheckItemHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema, idCheckItem: TrelloIDSchema })['~standard'] },
  query: {
    '~standard': type({
      'fields?':
        "'all' | 'name' | 'nameData' | 'pos' | 'state' | 'type' | 'due' | 'dueReminder' | 'idMember'",
    })['~standard'],
  },
})

export const deleteChecklistsIdCheckItemsIdCheckItemHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema, idCheckItem: TrelloIDSchema })['~standard'] },
})

export const postCustomFieldsHandler = defineHandler({
  json: {
    '~standard': type({
      idModel: TrelloIDSchema.describe(
        'The ID of the model for which the Custom Field is being defined. This should always be the ID of a board.',
      ),
      modelType: type("'board'").describe(
        'The type of model that the Custom Field is being defined on. This should always be `board`.',
      ),
      name: type('string').describe('The name of the Custom Field'),
      type: type("'checkbox' | 'list' | 'number' | 'text' | 'date'").describe(
        'The type of Custom Field to create.',
      ),
      'options?': type('string').describe('If the type is `checkbox` '),
      pos: PosStringOrNumberSchema.describe(''),
      'display_cardFront?': type('boolean').describe(
        'Whether this Custom Field should be shown on the front of Cards',
      ),
    })['~standard'],
  },
  response: { '~standard': CustomFieldSchema['~standard'] },
})

export const getCustomFieldsIdHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
  response: { '~standard': CustomFieldSchema['~standard'] },
})

export const putCustomFieldsIdHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
  json: {
    '~standard': type({
      'name?': type('string').describe('The name of the Custom Field'),
      'pos?': PosStringOrNumberSchema,
      'display/cardFront?': type('boolean').describe(
        'Whether to display this custom field on the front of cards',
      ),
    })['~standard'],
  },
  response: { '~standard': CustomFieldSchema['~standard'] },
})

export const deleteCustomFieldsIdHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
})

export const getCustomFieldsIdOptionsHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
})

export const postCustomFieldsIdOptionsHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
})

export const getCustomFieldsIdOptionsIdCustomFieldOptionHandler = defineHandler({
  param: {
    '~standard': type({ id: TrelloIDSchema, idCustomFieldOption: TrelloIDSchema })['~standard'],
  },
})

export const deleteCustomFieldsIdOptionsIdCustomFieldOptionHandler = defineHandler({
  param: {
    '~standard': type({ id: TrelloIDSchema, idCustomFieldOption: TrelloIDSchema })['~standard'],
  },
})

export const getEmojiHandler = defineHandler({
  query: {
    '~standard': type({
      'locale?': 'string',
      'spritesheets?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': EmojiSchema['~standard'] },
})

export const getEnterprisesIdHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
  query: {
    '~standard': type({
      'fields?': 'string',
      'members?': 'string',
      'member_fields?': 'string',
      'member_filter?': 'string',
      'member_sort?': 'string',
      'member_sortBy?': 'string',
      'member_sortOrder?': 'string',
      'member_startIndex?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'member_count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'organizations?': 'string',
      'organization_fields?': 'string',
      'organization_paid_accounts?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'organization_memberships?': 'string',
    })['~standard'],
  },
  response: { '~standard': EnterpriseSchema['~standard'] },
})

export const getEnterprisesIdAuditlogHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
  response: { '~standard': type(EnterpriseAuditLogSchema).array()['~standard'] },
})

export const getEnterprisesIdAdminsHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
  query: { '~standard': type({ 'fields?': 'string' })['~standard'] },
  response: { '~standard': EnterpriseAdminSchema['~standard'] },
})

export const getEnterprisesIdSignupUrlHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
  query: {
    '~standard': type({
      'authenticate?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'confirmationAccepted?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'returnUrl?': 'string.url | null',
      'tosAccepted?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type({ 'signupUrl?': 'string' })['~standard'] },
})

export const getEnterprisesIdMembersQueryHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
  query: {
    '~standard': type({
      'licensed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'deactivated?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'collaborator?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'managed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'admin?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'activeSince?': 'string',
      'inactiveSince?': 'string',
      'search?': 'string',
      'cursor?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(MembershipSchema).array()['~standard'] },
})

export const getEnterprisesIdMembersHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
  query: {
    '~standard': type({
      'fields?': 'string',
      'filter?': 'string | null',
      'sort?': 'string',
      'sortBy?': 'string',
      'sortOrder?': "'ascending' | 'descending' | 'asc' | 'desc' | null",
      'startIndex?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 9999',
        ),
      'count?': 'string',
      'organization_fields?': 'string',
      'board_fields?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(MemberSchema).array()['~standard'] },
})

export const getEnterprisesIdMembersIdMemberHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema, idMember: TrelloIDSchema })['~standard'] },
  query: {
    '~standard': type({
      'fields?': 'string',
      'organization_fields?': 'string',
      'board_fields?': 'string',
    })['~standard'],
  },
  response: { '~standard': MemberSchema['~standard'] },
})

export const getEnterprisesIdTransferrableOrganizationIdOrganizationHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema, idOrganization: TrelloIDSchema })['~standard'] },
  response: { '~standard': TransferrableOrganizationSchema['~standard'] },
})

export const getEnterprisesIdTransferrableBulkIdOrganizationsHandler = defineHandler({
  param: {
    '~standard': type({
      id: TrelloIDSchema,
      idOrganizations: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type({
                'id?': TrelloIDSchema,
                'name?': 'string',
                'displayName?': 'string',
                'dateLastActivity?': type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
                'prefs?': type({
                  'boardVisibilityRestrict?': type({}),
                  'boardDeleteRestrict?': type({}),
                  'attachmentRestrictions?': type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      "'computer' | 'trello' | 'google-drive' | 'box' | 'onedrive' | 'link'",
                    ).array(),
                  ),
                  'permissionLevel?': "'org' | 'private' | 'public' | 'enterprise' | 'domain'",
                }),
                'idEnterprise?': TrelloIDSchema,
                'offering?': 'string',
                'url?': 'string.url',
                'idBoards?': type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(TrelloIDSchema).array(),
                ),
                'memberships?': type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(TrelloIDSchema).array(),
                ),
                'premiumFeatures?': type('unknown')
                  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                  .to('string[]'),
              }),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': type(TransferrableOrganizationSchema).array()['~standard'] },
})

export const putEnterprisesIdEnterpriseJoinRequestBulkHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
  query: {
    '~standard': type({
      idOrganizations: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type({
                'id?': TrelloIDSchema,
                'name?': 'string',
                'displayName?': 'string',
                'dateLastActivity?': type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
                'prefs?': type({
                  'boardVisibilityRestrict?': type({}),
                  'boardDeleteRestrict?': type({}),
                  'attachmentRestrictions?': type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      "'computer' | 'trello' | 'google-drive' | 'box' | 'onedrive' | 'link'",
                    ).array(),
                  ),
                  'permissionLevel?': "'org' | 'private' | 'public' | 'enterprise' | 'domain'",
                }),
                'idEnterprise?': TrelloIDSchema,
                'offering?': 'string',
                'url?': 'string.url',
                'idBoards?': type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(TrelloIDSchema).array(),
                ),
                'memberships?': type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(TrelloIDSchema).array(),
                ),
                'premiumFeatures?': type('unknown')
                  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                  .to('string[]'),
              }),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).array(),
      ),
    })['~standard'],
  },
})

export const getEnterprisesIdClaimableOrganizationsHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
  query: {
    '~standard': type({
      'limit?': type('string').pipe((data, ctx) => {
        const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
        return Number.isSafeInteger(value) ? value : ctx.error('an integer')
      }),
      'cursor?': 'string',
      'name?': 'string',
      'activeSince?': 'string',
      'inactiveSince?': 'string',
    })['~standard'],
  },
  response: { '~standard': ClaimableOrganizationsSchema['~standard'] },
})

export const getEnterprisesIdPendingOrganizationsHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
  query: {
    '~standard': type({ 'activeSince?': 'string', 'inactiveSince?': 'string' })['~standard'],
  },
  response: { '~standard': type(PendingOrganizationsSchema).array()['~standard'] },
})

export const postEnterprisesIdTokensHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'expiration?': 'string' })['~standard'] },
})

export const getEnterprisesIdOrganizationsHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
  query: {
    '~standard': type({
      'fields?': OrganizationFieldsSchema,
      'filter?': 'string',
      'startIndex?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 9999',
        ),
      'count?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 100',
        ),
    })['~standard'],
  },
  response: { '~standard': type(OrganizationSchema).array()['~standard'] },
})

export const putEnterprisesIdOrganizationsHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
  query: { '~standard': type({ idOrganization: 'string' })['~standard'] },
  response: { '~standard': type(OrganizationSchema).array()['~standard'] },
})

export const putEnterprisesIdMembersIdMemberLicensedHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema, idMember: TrelloIDSchema })['~standard'] },
  query: {
    '~standard': type({
      value: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': MemberSchema['~standard'] },
})

export const putEnterprisesIdMembersIdMemberDeactivatedHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema, idMember: TrelloIDSchema })['~standard'] },
  query: {
    '~standard': type({
      value: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'fields?': MemberFieldsSchema,
      'organization_fields?': OrganizationFieldsSchema,
      'board_fields?': BoardFieldsSchema,
    })['~standard'],
  },
})

export const putEnterprisesIdAdminsIdMemberHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema, idMember: TrelloIDSchema })['~standard'] },
})

export const deleteEnterprisesIdAdminsIdMemberHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema, idMember: TrelloIDSchema })['~standard'] },
})

export const deleteEnterprisesIdOrganizationsIdOrgHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema, idOrg: TrelloIDSchema })['~standard'] },
})

export const getEnterprisesIdOrganizationsBulkIdOrganizationsHandler = defineHandler({
  param: {
    '~standard': type({
      id: TrelloIDSchema,
      idOrganizations: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type('unknown').pipe((data, ctx) => {
            for (const branch of [
              type({
                'id?': TrelloIDSchema,
                'name?': 'string',
                'displayName?': 'string',
                'dateLastActivity?': type(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
                'prefs?': type({
                  'boardVisibilityRestrict?': type({}),
                  'boardDeleteRestrict?': type({}),
                  'attachmentRestrictions?': type('unknown').pipe(
                    (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                    type(
                      "'computer' | 'trello' | 'google-drive' | 'box' | 'onedrive' | 'link'",
                    ).array(),
                  ),
                  'permissionLevel?': "'org' | 'private' | 'public' | 'enterprise' | 'domain'",
                }),
                'idEnterprise?': TrelloIDSchema,
                'offering?': 'string',
                'url?': 'string.url',
                'idBoards?': type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(TrelloIDSchema).array(),
                ),
                'memberships?': type('unknown').pipe(
                  (data) => (data === undefined || Array.isArray(data) ? data : [data]),
                  type(TrelloIDSchema).array(),
                ),
                'premiumFeatures?': type('unknown')
                  .pipe((data) => (data === undefined || Array.isArray(data) ? data : [data]))
                  .to('string[]'),
              }),
            ]) {
              const out = branch(data)
              if (!(out instanceof type.errors)) return out
            }
            return ctx.error('one of the members')
          }),
        ).array(),
      ),
    })['~standard'],
  },
})

export const getLabelsIdHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
  query: { '~standard': type({ 'fields?': 'string' })['~standard'] },
})

export const putLabelsIdHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
  query: { '~standard': type({ 'name?': 'string', 'color?': ColorSchema })['~standard'] },
})

export const deleteLabelsIdHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
})

export const putLabelsIdFieldHandler = defineHandler({
  param: { '~standard': type({ id: 'string', field: "'color' | 'name'" })['~standard'] },
  query: { '~standard': type({ value: TrelloIDSchema })['~standard'] },
})

export const postLabelsHandler = defineHandler({
  query: {
    '~standard': type({ name: 'string', color: ColorSchema, idBoard: 'string' })['~standard'],
  },
})

export const getListsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'fields?': 'string' })['~standard'] },
})

export const putListsIdHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'name?': 'string',
      'closed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'idBoard?': TrelloIDSchema,
      'pos?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                ? Number(data)
                : Number.NaN
              return Number.isFinite(value) ? value : ctx.error('a number')
            })
            .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
          type("'top' | 'bottom'"),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
      'subscribed?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const postListsHandler = defineHandler({
  query: {
    '~standard': type({
      name: 'string',
      idBoard: TrelloIDSchema,
      'idListSource?': TrelloIDSchema,
      'pos?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                ? Number(data)
                : Number.NaN
              return Number.isFinite(value) ? value : ctx.error('a number')
            })
            .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
          type("'top' | 'bottom'"),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
    })['~standard'],
  },
})

export const postListsIdArchiveAllCardsHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
})

export const postListsIdMoveAllCardsHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
  query: { '~standard': type({ idBoard: TrelloIDSchema, idList: TrelloIDSchema })['~standard'] },
})

export const putListsIdClosedHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
  query: { '~standard': type({ 'value?': TrelloIDSchema })['~standard'] },
})

export const putListsIdIdBoardHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
  query: { '~standard': type({ value: TrelloIDSchema })['~standard'] },
})

export const putListsIdFieldHandler = defineHandler({
  param: {
    '~standard': type({ id: TrelloIDSchema, field: "'name' | 'pos' | 'subscribed'" })['~standard'],
  },
  query: {
    '~standard': type({
      'value?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type('string').describe('The new name for the List'),
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                ? Number(data)
                : Number.NaN
              return Number.isFinite(value) ? value : ctx.error('a number')
            })
            .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
            .describe('The new position for the List'),
          type("'top' | 'bottom'").describe('The new position for the List'),
          type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
            /^(?:true|1|yes|on|y|enabled)$/i.test(data),
          ),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
    })['~standard'],
  },
})

export const getListsIdActionsHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'filter?': 'string' })['~standard'] },
})

export const getListsIdBoardHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ 'fields?': 'string' })['~standard'] },
})

export const getListsIdCardsHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
  response: { '~standard': type(CardSchema).array()['~standard'] },
})

export const getMembersIdHandler = defineHandler({
  param: { '~standard': type({ id: type(TrelloIDSchema).or('string') })['~standard'] },
  query: {
    '~standard': type({
      'actions?': 'string',
      'boards?': 'string',
      'boardBackgrounds?': "'all' | 'custom' | 'default' | 'none' | 'premium'",
      'boardsInvited?':
        "'closed' | 'members' | 'open' | 'organization' | 'pinned' | 'public' | 'starred' | 'unpinned'",
      'boardsInvited_fields?': BoardFieldsSchema,
      'boardStars?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'cards?': 'string',
      'customBoardBackgrounds?': "'all' | 'none'",
      'customEmoji?': "'all' | 'none'",
      'customStickers?': "'all' | 'none'",
      'fields?': MemberFieldsSchema,
      'notifications?': 'string',
      'organizations?': "'all' | 'members' | 'none' | 'public'",
      'organization_fields?': OrganizationFieldsSchema,
      'organization_paid_account?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'organizationsInvited?': "'all' | 'members' | 'none' | 'public'",
      'organizationsInvited_fields?': OrganizationFieldsSchema,
      'paid_account?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'savedSearches?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'tokens?': "'all' | 'none'",
    })['~standard'],
  },
  response: { '~standard': MemberSchema['~standard'] },
})

export const putMembersIdHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
  query: {
    '~standard': type({
      'fullName?': 'string',
      'initials?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 4 || ctx.mustBe('at most 4 characters')),
      'username?': 'string',
      'bio?': 'string',
      'avatarSource?': "'gravatar' | 'none' | 'upload'",
      'prefs/colorBlind?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'prefs/locale?': 'string',
      'prefs/minutesBetweenSummaries?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': MemberSchema['~standard'] },
})

export const getMembersIdFieldHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema, field: MemberFieldsSchema })['~standard'] },
  response: { '~standard': MemberSchema['~standard'] },
})

export const getMembersIdActionsHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
  query: { '~standard': type({ 'filter?': 'string' })['~standard'] },
  response: { '~standard': type(MemberSchema).array()['~standard'] },
})

export const getMembersIdBoardBackgroundsHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
  query: {
    '~standard': type({ 'filter?': "'all' | 'custom' | 'default' | 'none' | 'premium'" })[
      '~standard'
    ],
  },
  response: { '~standard': type(BoardBackgroundSchema).array()['~standard'] },
})

export const postMembersIdBoardBackgroundsHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
  query: { '~standard': type({ file: 'File' })['~standard'] },
  response: { '~standard': type(BoardBackgroundSchema).array()['~standard'] },
})

export const getMembersIdBoardBackgroundsIdBackgroundHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema, idBackground: TrelloIDSchema })['~standard'] },
  query: {
    '~standard': type({ 'fields?': "'all' | 'brightness' | 'fullSizeUrl' | 'scaled' | 'tile'" })[
      '~standard'
    ],
  },
  response: { '~standard': BoardBackgroundSchema['~standard'] },
})

export const putMembersIdBoardBackgroundsIdBackgroundHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema, idBackground: TrelloIDSchema })['~standard'] },
  query: {
    '~standard': type({
      'brightness?': "'dark' | 'light' | 'unknown'",
      'tile?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': BoardBackgroundSchema['~standard'] },
})

export const deleteMembersIdBoardBackgroundsIdBackgroundHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema, idBackground: TrelloIDSchema })['~standard'] },
})

export const getMembersIdBoardStarsHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
})

export const postMembersIdBoardStarsHandler = defineHandler({
  param: { '~standard': type({ id: type(TrelloIDSchema).or('string') })['~standard'] },
  query: {
    '~standard': type({
      idBoard: TrelloIDSchema,
      pos: type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type("'top' | 'bottom'"),
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                ? Number(data)
                : Number.NaN
              return Number.isFinite(value) ? value : ctx.error('a number')
            })
            .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
    })['~standard'],
  },
  response: { '~standard': type(BoardStarsSchema).array()['~standard'] },
})

export const getMembersIdBoardStarsIdStarHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema, idStar: TrelloIDSchema })['~standard'] },
  response: { '~standard': BoardStarsSchema['~standard'] },
})

export const putMembersIdBoardStarsIdStarHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema, idStar: TrelloIDSchema })['~standard'] },
  query: {
    '~standard': type({
      'pos?': type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type("'top' | 'bottom'"),
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                ? Number(data)
                : Number.NaN
              return Number.isFinite(value) ? value : ctx.error('a number')
            })
            .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
    })['~standard'],
  },
})

export const deleteMembersIdBoardStarsIdStarHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema, idStar: TrelloIDSchema })['~standard'] },
})

export const getMembersIdBoardsHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
  query: {
    '~standard': type({
      'filter?': "'all' | 'closed' | 'members' | 'open' | 'organization' | 'public' | 'starred'",
      'fields?': BoardFieldsSchema,
      'lists?': "'all' | 'closed' | 'none' | 'open'",
      'organization?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'organization_fields?': OrganizationFieldsSchema,
    })['~standard'],
  },
  response: { '~standard': type(BoardSchema).array()['~standard'] },
})

export const getMembersIdBoardsInvitedHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
  query: { '~standard': type({ 'fields?': BoardFieldsSchema })['~standard'] },
  response: { '~standard': type(BoardSchema).array()['~standard'] },
})

export const getMembersIdCardsHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
  query: {
    '~standard': type({
      'filter?': "'all' | 'closed' | 'complete' | 'incomplete' | 'none' | 'open' | 'visible'",
    })['~standard'],
  },
  response: { '~standard': type(CardSchema).array()['~standard'] },
})

export const getMembersIdCustomBoardBackgroundsHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
  response: { '~standard': type(BoardBackgroundSchema).array()['~standard'] },
})

export const postMembersIdCustomBoardBackgroundsHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
  query: { '~standard': type({ file: 'File' })['~standard'] },
  response: { '~standard': BoardBackgroundSchema['~standard'] },
})

export const getMembersIdCustomBoardBackgroundsIdBackgroundHandler = defineHandler({
  param: {
    '~standard': type({ id: type(TrelloIDSchema).or('string'), idBackground: TrelloIDSchema })[
      '~standard'
    ],
  },
  response: { '~standard': BoardBackgroundSchema['~standard'] },
})

export const putMembersIdCustomBoardBackgroundsIdBackgroundHandler = defineHandler({
  param: {
    '~standard': type({ id: type(TrelloIDSchema).or('string'), idBackground: TrelloIDSchema })[
      '~standard'
    ],
  },
  query: {
    '~standard': type({
      'brightness?': "'dark' | 'light' | 'unknown'",
      'tile?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': BoardBackgroundSchema['~standard'] },
})

export const deleteMembersIdCustomBoardBackgroundsIdBackgroundHandler = defineHandler({
  param: {
    '~standard': type({ id: type(TrelloIDSchema).or('string'), idBackground: TrelloIDSchema })[
      '~standard'
    ],
  },
})

export const getMembersIdCustomEmojiHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
  response: { '~standard': type(CustomEmojiSchema).array()['~standard'] },
})

export const postMembersIdCustomEmojiHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
  query: {
    '~standard': type({
      file: 'File',
      name: type('string')
        .narrow((data, ctx) => [...data].length >= 2 || ctx.mustBe('at least 2 characters'))
        .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters')),
    })['~standard'],
  },
  response: { '~standard': CustomEmojiSchema['~standard'] },
})

export const getMembersIdCustomEmojiIdEmojiHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema, idEmoji: TrelloIDSchema })['~standard'] },
  query: { '~standard': type({ 'fields?': "'name' | 'url' | 'all'" })['~standard'] },
  response: { '~standard': CustomEmojiSchema['~standard'] },
})

export const getMembersIdCustomStickersHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
  response: { '~standard': type(CustomStickerSchema).array()['~standard'] },
})

export const postMembersIdCustomStickersHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
  query: { '~standard': type({ file: 'File' })['~standard'] },
  response: { '~standard': CustomStickerSchema['~standard'] },
})

export const getMembersIdCustomStickersIdStickerHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema, idSticker: TrelloIDSchema })['~standard'] },
  query: { '~standard': type({ 'fields?': "'scaled' | 'url' | 'all'" })['~standard'] },
  response: { '~standard': CustomStickerSchema['~standard'] },
})

export const deleteMembersIdCustomStickersIdStickerHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema, idSticker: TrelloIDSchema })['~standard'] },
})

export const getMembersIdNotificationsHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
  query: {
    '~standard': type({
      'entities?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'display?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'filter?': 'string',
      'read_filter?': 'string',
      'fields?': 'string',
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'before?': 'string',
      'since?': 'string',
      'memberCreator?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'memberCreator_fields?': 'string',
    })['~standard'],
  },
  response: { '~standard': type(NotificationSchema).array()['~standard'] },
})

export const getMembersIdOrganizationsHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
  query: {
    '~standard': type({
      'filter?': "'all' | 'members' | 'none' | 'public'",
      'fields?': OrganizationFieldsSchema,
      'paid_account?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type(OrganizationSchema).array()['~standard'] },
})

export const getMembersIdOrganizationsInvitedHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
  query: { '~standard': type({ 'fields?': OrganizationFieldsSchema })['~standard'] },
  response: { '~standard': type(OrganizationSchema).array()['~standard'] },
})

export const getMembersIdSavedSearchesHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
  response: { '~standard': type(SavedSearchSchema).array()['~standard'] },
})

export const postMembersIdSavedSearchesHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
  query: {
    '~standard': type({
      name: 'string',
      query: 'string',
      pos: type('unknown').pipe((data, ctx) => {
        for (const branch of [
          type("'top' | 'bottom'"),
          type('string')
            .pipe((data, ctx) => {
              const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
                ? Number(data)
                : Number.NaN
              return Number.isFinite(value) ? value : ctx.error('a number')
            })
            .pipe(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38)),
        ]) {
          const out = branch(data)
          if (!(out instanceof type.errors)) return out
        }
        return ctx.error('one of the members')
      }),
    })['~standard'],
  },
  response: { '~standard': SavedSearchSchema['~standard'] },
})

export const getMembersIdSavedSearchesIdSearchHandler = defineHandler({
  param: { '~standard': type({ id: 'string', idSearch: 'string' })['~standard'] },
  response: { '~standard': SavedSearchSchema['~standard'] },
})

export const putMembersIdSavedSearchesIdSearchHandler = defineHandler({
  param: { '~standard': type({ id: 'string', idSearch: 'string' })['~standard'] },
  query: {
    '~standard': type({ 'name?': 'string', 'query?': 'string', 'pos?': 'string' })['~standard'],
  },
  response: { '~standard': SavedSearchSchema['~standard'] },
})

export const deleteMembersIdSavedSearchesIdSearchHandler = defineHandler({
  param: { '~standard': type({ id: 'string', idSearch: 'string' })['~standard'] },
})

export const getMembersIdTokensHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
  query: {
    '~standard': type({
      'webhooks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type(TokenSchema).array()['~standard'] },
})

export const postMembersIdAvatarHandler = defineHandler({
  param: { '~standard': type({ id: 'string' })['~standard'] },
  query: { '~standard': type({ file: 'File' })['~standard'] },
})

export const postMembersIdOneTimeMessagesDismissedHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
  query: { '~standard': type({ value: TrelloIDSchema })['~standard'] },
})

export const getMembersIdNotificationChannelSettingsHandler = defineHandler({
  param: { '~standard': type({ id: type(TrelloIDSchema).or('string') })['~standard'] },
  response: { '~standard': type(NotificationChannelSettingsSchema).array()['~standard'] },
})

export const putMembersIdNotificationChannelSettingsHandler = defineHandler({
  param: { '~standard': type({ id: type(TrelloIDSchema).or('string') })['~standard'] },
  json: {
    '~standard': type({
      channel: ChannelSchema,
      blockedKeys: type(BlockedKeySchema)
        .or(type(BlockedKeySchema).array())
        .describe('Blocked key or array of blocked keys.'),
    })['~standard'],
  },
  response: { '~standard': NotificationChannelSettingsSchema['~standard'] },
})

export const getMembersIdNotificationChannelSettingsChannelHandler = defineHandler({
  param: {
    '~standard': type({ id: type(TrelloIDSchema).or('string'), channel: ChannelSchema })[
      '~standard'
    ],
  },
  response: { '~standard': NotificationChannelSettingsSchema['~standard'] },
})

export const putMembersIdNotificationChannelSettingsChannelHandler = defineHandler({
  param: {
    '~standard': type({ id: type(TrelloIDSchema).or('string'), channel: ChannelSchema })[
      '~standard'
    ],
  },
  json: {
    '~standard': type({
      blockedKeys: type(BlockedKeySchema)
        .or(type(BlockedKeySchema).array())
        .describe('Singular key or array of notification keys'),
    })['~standard'],
  },
  response: { '~standard': NotificationChannelSettingsSchema['~standard'] },
})

export const putMembersIdNotificationChannelSettingsChannelBlockedKeysHandler = defineHandler({
  param: {
    '~standard': type({
      id: type(TrelloIDSchema).or('string'),
      channel: ChannelSchema,
      blockedKeys: BlockedKeySchema,
    })['~standard'],
  },
  response: { '~standard': NotificationChannelSettingsSchema['~standard'] },
})

export const getNotificationsIdHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
  query: {
    '~standard': type({
      'board?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'board_fields?': BoardFieldsSchema,
      'card?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'card_fields?': CardFieldsSchema,
      'display?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'entities?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'fields?': NotificationFieldsSchema,
      'list?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'member?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'member_fields?': MemberFieldsSchema,
      'memberCreator?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'memberCreator_fields?': MemberFieldsSchema,
      'organization?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'organization_fields?': OrganizationFieldsSchema,
    })['~standard'],
  },
  response: { '~standard': NotificationSchema['~standard'] },
})

export const putNotificationsIdHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
  query: {
    '~standard': type({
      'unread?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': NotificationSchema['~standard'] },
})

export const getNotificationsIdFieldHandler = defineHandler({
  param: {
    '~standard': type({ id: TrelloIDSchema, field: NotificationFieldsSchema })['~standard'],
  },
  response: { '~standard': NotificationSchema['~standard'] },
})

export const postNotificationsAllReadHandler = defineHandler({
  query: {
    '~standard': type({
      'read?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'ids?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(TrelloIDSchema).array(),
      ),
    })['~standard'],
  },
  response: { '~standard': NotificationSchema['~standard'] },
})

export const putNotificationsIdUnreadHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
  query: { '~standard': type({ 'value?': 'string' })['~standard'] },
  response: { '~standard': NotificationSchema['~standard'] },
})

export const getNotificationsIdBoardHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
  query: { '~standard': type({ 'fields?': BoardFieldsSchema })['~standard'] },
  response: { '~standard': BoardSchema['~standard'] },
})

export const getNotificationsIdCardHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
  query: { '~standard': type({ 'fields?': CardFieldsSchema })['~standard'] },
  response: { '~standard': CardSchema['~standard'] },
})

export const getNotificationsIdListHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
  query: { '~standard': type({ 'fields?': ListFieldsSchema })['~standard'] },
  response: { '~standard': TrelloListSchema['~standard'] },
})

export const getNotificationsIdMemberHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
  query: { '~standard': type({ 'fields?': MemberFieldsSchema })['~standard'] },
  response: { '~standard': MemberSchema['~standard'] },
})

export const getNotificationsIdMemberCreatorHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
  query: { '~standard': type({ 'fields?': MemberFieldsSchema })['~standard'] },
  response: { '~standard': MemberSchema['~standard'] },
})

export const getNotificationsIdOrganizationHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
  query: { '~standard': type({ 'fields?': OrganizationFieldsSchema })['~standard'] },
  response: { '~standard': OrganizationSchema['~standard'] },
})

export const postOrganizationsHandler = defineHandler({
  query: {
    '~standard': type({
      displayName: 'string',
      'desc?': 'string',
      'name?': type('string').narrow(
        (data, ctx) => [...data].length >= 3 || ctx.mustBe('at least 3 characters'),
      ),
      'website?': 'string.url',
    })['~standard'],
  },
  response: { '~standard': OrganizationSchema['~standard'] },
})

export const getOrganizationsIdHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
  response: { '~standard': OrganizationSchema['~standard'] },
})

export const putOrganizationsIdHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
  query: {
    '~standard': type({
      'name?': 'string',
      'displayName?': 'string',
      'desc?': 'string',
      'website?': 'string',
      'prefs/associatedDomain?': 'string',
      'prefs/externalMembersDisabled?': type(
        /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
      ).pipe((data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data)),
      'prefs/googleAppsVersion?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'prefs/boardVisibilityRestrict/org?': 'string',
      'prefs/boardVisibilityRestrict/private?': 'string',
      'prefs/boardVisibilityRestrict/public?': 'string',
      'prefs/orgInviteRestrict?': 'string',
      'prefs/permissionLevel?': 'string',
    })['~standard'],
  },
  response: { '~standard': OrganizationSchema['~standard'] },
})

export const deleteOrganizationsIdHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
})

export const getOrganizationsIdFieldHandler = defineHandler({
  param: {
    '~standard': type({ id: TrelloIDSchema, field: OrganizationFieldsSchema })['~standard'],
  },
  response: { '~standard': OrganizationSchema['~standard'] },
})

export const getOrganizationsIdActionsHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
  response: { '~standard': type(ActionSchema).array()['~standard'] },
})

export const getOrganizationsIdBoardsHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
  query: {
    '~standard': type({
      'filter?': "'all' | 'open' | 'closed' | 'members' | 'organization' | 'public'",
      'fields?': BoardFieldsSchema,
    })['~standard'],
  },
  response: { '~standard': type(BoardSchema).array()['~standard'] },
})

export const getOrganizationsIdExportsHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
  response: { '~standard': type(ExportSchema).array()['~standard'] },
})

export const postOrganizationsIdExportsHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
  query: {
    '~standard': type({
      'attachments?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': ExportSchema['~standard'] },
})

export const getOrganizationsIdMembersHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
  response: { '~standard': type(MemberSchema).array()['~standard'] },
})

export const putOrganizationsIdMembersHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
  query: {
    '~standard': type({
      email: 'string.email',
      fullName: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      'type?': "'admin' | 'normal'",
    })['~standard'],
  },
})

export const getOrganizationsIdMembershipsHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
  query: {
    '~standard': type({
      'filter?': "'all' | 'active' | 'admin' | 'deactivated' | 'me' | 'normal'",
      'member?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type(MembershipsSchema).array()['~standard'] },
})

export const getOrganizationsIdMembershipsIdMembershipHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema, idMembership: TrelloIDSchema })['~standard'] },
  query: {
    '~standard': type({
      'member?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': MembershipsSchema['~standard'] },
})

export const getOrganizationsIdPluginDataHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
  response: { '~standard': type(PluginDataSchema).array()['~standard'] },
})

export const getOrganizationsIdTagsHandler = defineHandler({
  param: { '~standard': type({ id: type('string').or(TrelloIDSchema) })['~standard'] },
  response: { '~standard': type(TagSchema).array()['~standard'] },
})

export const postOrganizationsIdTagsHandler = defineHandler({
  param: { '~standard': type({ id: type('string').or(TrelloIDSchema) })['~standard'] },
  response: { '~standard': TagSchema['~standard'] },
})

export const putOrganizationsIdMembersIdMemberHandler = defineHandler({
  param: {
    '~standard': type({ id: TrelloIDSchema, idMember: type('string').or(TrelloIDSchema) })[
      '~standard'
    ],
  },
  query: { '~standard': type({ type: "'admin' | 'normal'" })['~standard'] },
  response: { '~standard': MemberSchema['~standard'] },
})

export const deleteOrganizationsIdMembersIdMemberHandler = defineHandler({
  param: {
    '~standard': type({
      id: type(TrelloIDSchema).or(type('string').describe('Name of the organization')),
      idMember: TrelloIDSchema,
    })['~standard'],
  },
})

export const putOrganizationsIdMembersIdMemberDeactivatedHandler = defineHandler({
  param: {
    '~standard': type({ id: TrelloIDSchema, idMember: type(TrelloIDSchema).or('string') })[
      '~standard'
    ],
  },
  query: {
    '~standard': type({
      value: type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
})

export const postOrganizationsIdLogoHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
  query: { '~standard': type({ 'file?': 'File' })['~standard'] },
  response: { '~standard': OrganizationSchema['~standard'] },
})

export const deleteOrganizationsIdLogoHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
})

export const deleteOrganizationsIdMembersIdMemberAllHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema, idMember: TrelloIDSchema })['~standard'] },
})

export const deleteOrganizationsIdPrefsAssociatedDomainHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
})

export const deleteOrganizationsIdPrefsOrgInviteRestrictHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
})

export const deleteOrganizationsIdTagsIdTagHandler = defineHandler({
  param: { '~standard': type({ id: 'string', idTag: 'string' })['~standard'] },
})

export const getOrganizationsIdNewBillableGuestsIdBoardHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema, idBoard: TrelloIDSchema })['~standard'] },
})

export const getPluginsIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
  response: { '~standard': PluginSchema['~standard'] },
})

export const putPluginsIdIndexHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
  response: { '~standard': PluginSchema['~standard'] },
})

export const postPluginsIdPluginListingsHandler = defineHandler({
  param: { '~standard': type({ idPlugin: TrelloIDSchema })['~standard'] },
  json: {
    '~standard': type({
      'description?': type('string').describe('The description to show for the given locale'),
      'locale?': type('string').describe('The locale that this listing should be displayed for.'),
      'overview?': type('string').describe('The overview to show for the given locale.'),
      'name?': type('string').describe('The name to use for the given locale.'),
    })['~standard'],
  },
  response: { '~standard': PluginListingSchema['~standard'] },
})

export const getPluginsIdComplianceMemberPrivacyHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
})

export const putPluginsIdPluginListingsIdListingHandler = defineHandler({
  param: {
    '~standard': type({ idPlugin: TrelloIDSchema, idListing: TrelloIDSchema })['~standard'],
  },
  json: {
    '~standard': type({
      'description?': type('string').describe('The description to show for the given locale'),
      'locale?': type('string').describe('The locale that this listing should be displayed for.'),
      'overview?': type('string').describe('The overview to show for the given locale.'),
      'name?': type('string').describe('The name to use for the given locale.'),
    })['~standard'],
  },
  response: { '~standard': PluginListingSchema['~standard'] },
})

export const getSearchHandler = defineHandler({
  query: {
    '~standard': type({
      query: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 16834 || ctx.mustBe('at most 16834 characters')),
      'idBoards?': type("'mine'").or(TrelloIDSchema),
      'idOrganizations?': 'string',
      'idCards?': 'string',
      'modelTypes?': 'string',
      'board_fields?': 'string',
      'boards_limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 1000'),
      'board_organization?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'card_fields?': 'string',
      'cards_limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer <= 1000'),
      'cards_page?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(data)
            ? Number(data)
            : Number.NaN
          return Number.isFinite(value) ? value : ctx.error('a number')
        })
        .to('number <= 100'),
      'card_board?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'card_list?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'card_members?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'card_stickers?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
      'card_attachments?': 'string',
      'organization_fields?': 'string',
      'organizations_limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'member_fields?': 'string',
      'members_limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      'partial?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: {
    '~standard': type(
      type(type(type(MemberSchema).or(CardSchema)).or(BoardSchema)).or(OrganizationSchema),
    ).array()['~standard'],
  },
})

export const getSearchMembersIndexHandler = defineHandler({
  query: {
    '~standard': type({
      query: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 16394 || ctx.mustBe('at most 16394 characters')),
      'limit?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer <= 20'),
      'idBoard?': TrelloIDSchema,
      'idOrganization?': TrelloIDSchema,
      'onlyOrgMembers?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe(
        (data) => /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': type(MemberSchema).array()['~standard'] },
})

export const getTokensTokenHandler = defineHandler({
  param: { '~standard': type({ token: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'fields?': TokenFieldsSchema,
      'webhooks?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': TokenSchema['~standard'] },
})

export const getTokensTokenMemberHandler = defineHandler({
  param: { '~standard': type({ token: 'string' })['~standard'] },
  query: { '~standard': type({ 'fields?': MemberFieldsSchema })['~standard'] },
  response: { '~standard': MemberSchema['~standard'] },
})

export const getTokensTokenWebhooksHandler = defineHandler({
  param: { '~standard': type({ token: 'string' })['~standard'] },
  response: { '~standard': type(WebhookSchema).array()['~standard'] },
})

export const postTokensTokenWebhooksHandler = defineHandler({
  param: { '~standard': type({ token: 'string' })['~standard'] },
  query: {
    '~standard': type({
      'description?': 'string',
      callbackURL: 'string.url',
      idModel: TrelloIDSchema,
    })['~standard'],
  },
  response: { '~standard': WebhookSchema['~standard'] },
})

export const getTokensTokenWebhooksIdWebhookHandler = defineHandler({
  param: { '~standard': type({ token: 'string', idWebhook: TrelloIDSchema })['~standard'] },
  response: { '~standard': WebhookSchema['~standard'] },
})

export const putTokensTokenWebhooksIdWebhookHandler = defineHandler({
  param: { '~standard': type({ token: 'string', idWebhook: TrelloIDSchema })['~standard'] },
  query: {
    '~standard': type({
      'description?': 'string',
      'callbackURL?': 'string.url',
      'idModel?': TrelloIDSchema,
    })['~standard'],
  },
})

export const deleteTokensTokenWebhooksIdWebhookHandler = defineHandler({
  param: { '~standard': type({ token: 'string', idWebhook: TrelloIDSchema })['~standard'] },
})

export const deleteTokensTokenIndexHandler = defineHandler({
  param: { '~standard': type({ token: 'string' })['~standard'] },
})

export const postWebhooksIndexHandler = defineHandler({
  query: {
    '~standard': type({
      'description?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters')),
      callbackURL: 'string.url',
      idModel: TrelloIDSchema,
      'active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': WebhookSchema['~standard'] },
})

export const getWebhooksIdHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
  response: { '~standard': WebhookSchema['~standard'] },
})

export const putWebhooksIdHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
  query: {
    '~standard': type({
      'description?': type('string')
        .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
        .narrow((data, ctx) => [...data].length <= 16384 || ctx.mustBe('at most 16384 characters')),
      'callbackURL?': 'string.url',
      'idModel?': TrelloIDSchema,
      'active?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  response: { '~standard': WebhookSchema['~standard'] },
})

export const deleteWebhooksIdHandler = defineHandler({
  param: { '~standard': type({ id: TrelloIDSchema })['~standard'] },
})

export const getWebhooksIdFieldHandler = defineHandler({
  param: {
    '~standard': type({
      id: TrelloIDSchema,
      field:
        "'active' | 'callbackURL' | 'description' | 'idModel' | 'consecutiveFailures' | 'firstConsecutiveFailDate'",
    })['~standard'],
  },
})
