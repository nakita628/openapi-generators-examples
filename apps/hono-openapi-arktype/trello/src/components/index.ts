import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const PosStringOrNumberSchema = type("'top' | 'bottom'")
  .or(type('number').atLeast(-3.4028234663852886e38).atMost(3.4028234663852886e38))
  .configure({ ref: 'posStringOrNumber' })

export type PosStringOrNumber = typeof PosStringOrNumberSchema.infer

export const APIKeySchema = type('string')
  .and(/^[0-9a-fA-F]{32}$/)
  .configure({ ref: 'APIKey' })

export type APIKey = typeof APIKeySchema.infer

export const APITokenSchema = type('string').configure({ ref: 'APIToken' })

export type APIToken = typeof APITokenSchema.infer

export const ActionFieldsSchema = type(
  "'id' | 'idMemberCreator' | 'data' | 'type' | 'date' | 'limits' | 'display' | 'memberCreator'",
).configure({ ref: 'ActionFields' })

export type ActionFields = typeof ActionFieldsSchema.infer

export const TrelloIDSchema = type('string')
  .and(/^[0-9a-fA-F]{24}$/)
  .configure({ ref: 'TrelloID' })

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
}).configure({ ref: 'Action' })

export type Action = typeof ActionSchema.infer

export const AttachmentFieldsSchema = type(
  "'id' | 'bytes' | 'date' | 'edgeColor' | 'idMember' | 'isUpload' | 'mimeType' | 'name' | 'previews' | 'url' | 'pos'",
).configure({ ref: 'AttachmentFields' })

export type AttachmentFields = typeof AttachmentFieldsSchema.infer

export const ColorSchema = type(
  "'yellow' | 'purple' | 'blue' | 'red' | 'green' | 'orange' | 'black' | 'sky' | 'pink' | 'lime' | null",
).configure({ ref: 'Color' })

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
}).configure({ ref: 'Attachment' })

export type Attachment = typeof AttachmentSchema.infer

export const BlockedKeySchema = type(
  "'notification_comment_card' | 'notification_added_a_due_date' | 'notification_changed_due_date' | 'notification_card_due_soon' | 'notification_removed_from_card' | 'notification_added_attachment_to_card' | 'notification_created_card' | 'notification_moved_card' | 'notification_archived_card' | 'notification_unarchived_card'",
).configure({ ref: 'BlockedKey' })

export type BlockedKey = typeof BlockedKeySchema.infer

export const BoardFieldsSchema = type(
  "'id' | 'name' | 'desc' | 'descData' | 'closed' | 'idMemberCreator' | 'idOrganization' | 'pinned' | 'url' | 'shortUrl' | 'prefs' | 'labelNames' | 'starred' | 'limits' | 'memberships' | 'enterpriseOwned'",
).configure({ ref: 'BoardFields' })

export type BoardFields = typeof BoardFieldsSchema.infer

export const CardAgingSchema = type("'pirate' | 'regular'").configure({ ref: 'CardAging' })

export type CardAging = typeof CardAgingSchema.infer

export const ImageDescriptorSchema = type({
  'width?': type('number.integer').describe('The width of the image.'),
  'height?': type('number.integer').describe('The height of the image.'),
  'url?': type('string.url').describe('The URL of the image.'),
}).configure({ ref: 'ImageDescriptor' })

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
}).configure({ ref: 'Prefs' })

export type Prefs = typeof PrefsSchema.infer

export const LimitsObjectSchema = type({
  'status?': "'ok' | 'warning'",
  'disableAt?': 'number',
  'warnAt?': 'number',
}).configure({ ref: 'LimitsObject' })

export type LimitsObject = typeof LimitsObjectSchema.infer

export const LimitsSchema = type({
  'attachments?': type({ 'perBoard?': LimitsObjectSchema }),
}).configure({ ref: 'Limits' })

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
}).configure({ ref: 'Board' })

export type Board = typeof BoardSchema.infer

export const BoardBackgroundSchema = type({ 'id?': TrelloIDSchema }).configure({
  ref: 'BoardBackground',
})

export type BoardBackground = typeof BoardBackgroundSchema.infer

export const BoardStarsSchema = type({
  'id?': TrelloIDSchema,
  'idBoard?': TrelloIDSchema,
  'pos?': 'number.integer',
}).configure({ ref: 'BoardStars' })

export type BoardStars = typeof BoardStarsSchema.infer

export const ChannelSchema = type("'email'").configure({ ref: 'Channel' })

export type Channel = typeof ChannelSchema.infer

export const CheckItemSchema = type({
  'idChecklist?': TrelloIDSchema,
  'state?': "'complete' | 'incomplete'",
  'id?': TrelloIDSchema,
  'name?': 'string',
  'nameData?': 'string | null',
  'pos?': 'string',
}).configure({ ref: 'CheckItem' })

export type CheckItem = typeof CheckItemSchema.infer

export const ChecklistSchema = type({ 'id?': TrelloIDSchema }).configure({ ref: 'Checklist' })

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
}).configure({ ref: 'Label' })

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
}).configure({ ref: 'Card' })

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
  .configure({ ref: 'CardFields' })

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
}).configure({ ref: 'ClaimableOrganizations' })

export type ClaimableOrganizations = typeof ClaimableOrganizationsSchema.infer

export const CustomEmojiSchema = type({
  'id?': TrelloIDSchema,
  'url?': 'string.url',
  'name?': 'string',
}).configure({ ref: 'CustomEmoji' })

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
}).configure({ ref: 'CustomField' })

export type CustomField = typeof CustomFieldSchema.infer

export const CustomFieldItemsSchema = type({
  'id?': TrelloIDSchema,
  'value?': type({ 'checked?': 'string' }),
  'idCustomField?': TrelloIDSchema,
  'idModel?': TrelloIDSchema,
  'modelType?': "'card' | 'board' | 'member'",
}).configure({ ref: 'CustomFieldItems' })

export type CustomFieldItems = typeof CustomFieldItemsSchema.infer

export const CustomStickerSchema = type({
  'id?': TrelloIDSchema,
  'url?': 'string.url',
  'scaled?': type(type({ 'id?': TrelloIDSchema })).array(),
}).configure({ ref: 'CustomSticker' })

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
}).configure({ ref: 'Emoji' })

export type Emoji = typeof EmojiSchema.infer

export const OrganizationPrefsSchema = type({
  'boardVisibilityRestrict?': type({}),
  'boardDeleteRestrict?': type({}),
  'attachmentRestrictions?': type(
    "'computer' | 'trello' | 'google-drive' | 'box' | 'onedrive' | 'link'",
  ).array(),
  'permissionLevel?': "'org' | 'private' | 'public' | 'enterprise' | 'domain'",
}).configure({ ref: 'OrganizationPrefs' })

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
}).configure({ ref: 'Enterprise' })

export type Enterprise = typeof EnterpriseSchema.infer

export const EnterpriseAdminSchema = type({
  'id?': TrelloIDSchema,
  'fullName?': 'string',
  'username?': 'string',
}).configure({ ref: 'EnterpriseAdmin' })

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
}).configure({ ref: 'EnterpriseAuditLog' })

export type EnterpriseAuditLog = typeof EnterpriseAuditLogSchema.infer

export const ExportSchema = type({
  'id?': TrelloIDSchema,
  'status?': type({ 'attempts?': 'number', 'finished?': 'boolean', 'stage?': 'string' }),
  'startedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'size?': 'string | null',
  'exportUrl?': 'string | null',
}).configure({ ref: 'Export' })

export type Export = typeof ExportSchema.infer

export const ViewFilterSchema = type("'all' | 'closed' | 'none' | 'open'").configure({
  ref: 'ViewFilter',
})

export type ViewFilter = typeof ViewFilterSchema.infer

export const ListFieldsSchema = type("'id'").configure({ ref: 'ListFields' })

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
}).configure({ ref: 'TrelloList' })

export type TrelloList = typeof TrelloListSchema.infer

export const MemberFieldsSchema = type("'id'").configure({ ref: 'MemberFields' })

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
}).configure({ ref: 'Membership' })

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
}).configure({ ref: 'MemberPrefs' })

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
}).configure({ ref: 'Member' })

export type Member = typeof MemberSchema.infer

export const MembershipsSchema = type({ 'id?': TrelloIDSchema })
  .describe('')
  .configure({ ref: 'Memberships' })

export type Memberships = typeof MembershipsSchema.infer

export const NotificationFieldsSchema = type(
  "'id' | 'unread' | 'type' | 'date' | 'dateRead' | 'data' | 'card' | 'board' | 'idMemberCreator' | 'idAction' | 'reactions'",
).configure({ ref: 'NotificationFields' })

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
}).configure({ ref: 'Notification' })

export type Notification = typeof NotificationSchema.infer

export const NotificationChannelSettingsSchema = type({
  'id?': 'string',
  'idMember?': TrelloIDSchema,
  'blockedKeys?': type(BlockedKeySchema).array(),
  'channel?': ChannelSchema,
}).configure({ ref: 'NotificationChannelSettings' })

export type NotificationChannelSettings = typeof NotificationChannelSettingsSchema.infer

export const OrganizationFieldsSchema = type("'id' | 'name'").configure({
  ref: 'OrganizationFields',
})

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
}).configure({ ref: 'Organization' })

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
}).configure({ ref: 'PendingOrganizations' })

export type PendingOrganizations = typeof PendingOrganizationsSchema.infer

export const PluginSchema = type({ 'id?': TrelloIDSchema }).configure({ ref: 'Plugin' })

export type Plugin = typeof PluginSchema.infer

export const PluginDataSchema = type({
  'id?': TrelloIDSchema,
  'idPlugin?': TrelloIDSchema,
  'scope?': "'member' | 'board' | 'organization' | 'card'",
  'idModel?': TrelloIDSchema,
  'value?': 'string',
  'access?': "'private' | 'shared'",
}).configure({ ref: 'PluginData' })

export type PluginData = typeof PluginDataSchema.infer

export const PluginListingSchema = type({
  'id?': TrelloIDSchema,
  'name?': 'string',
  'locale?': 'string',
  'description?': 'string',
  'overview?': 'string',
}).configure({ ref: 'PluginListing' })

export type PluginListing = typeof PluginListingSchema.infer

export const SavedSearchSchema = type({
  'id?': TrelloIDSchema,
  'name?': 'string',
  'query?': 'string',
  'pos?': PosStringOrNumberSchema,
}).configure({ ref: 'SavedSearch' })

export type SavedSearch = typeof SavedSearchSchema.infer

export const TagSchema = type({ 'id?': TrelloIDSchema, 'name?': 'string' }).configure({
  ref: 'Tag',
})

export type Tag = typeof TagSchema.infer

export const TokenPermissionSchema = type({
  'idModel?': type(TrelloIDSchema).or("'*'"),
  'modelType?': "'board' | 'member' | 'organization' | 'enterprise'",
  'read?': 'boolean',
  'write?': 'boolean',
}).configure({ ref: 'TokenPermission' })

export type TokenPermission = typeof TokenPermissionSchema.infer

export const TokenFieldsSchema = type(
  "'identifier' | 'idMember' | 'dateCreated' | 'dateExpires' | 'permissions'",
).configure({ ref: 'TokenFields' })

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
}).configure({ ref: 'Token' })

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
}).configure({ ref: 'TransferrableOrganization' })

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
}).configure({ ref: 'Webhook' })

export type Webhook = typeof WebhookSchema.infer

export const ErrorSchema = type({ code: 'string', message: 'string' }).configure({ ref: 'Error' })

export type Error = typeof ErrorSchema.infer

export const CFValueSchema = type({ 'number?': 'string' }).configure({ ref: 'CFValue' })

export type CFValue = typeof CFValueSchema.infer

export const CustomFieldItemValueSchema = type({ 'value?': type({}) }).configure({
  ref: 'customFieldItemValue',
})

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
  content: { 'application/json': { schema: resolver(ErrorSchema) } },
}
export const UnauthorizedResponse = {
  description: 'Unauthorized',
  content: { 'application/json': { schema: resolver(ErrorSchema) } },
}
