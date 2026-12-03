import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const PosStringOrNumberSchema = v.union([
  v.picklist(['top', 'bottom']),
  v.pipe(
    v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
    v.metadata({ examples: [1293.5] }),
  ),
])

export type PosStringOrNumber = v.InferOutput<typeof PosStringOrNumberSchema>

export const APIKeySchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[0-9a-fA-F]{32}$/)),
  v.metadata({ examples: ['0471642aefef5fa1fa76530ce1ba4c85'] }),
)

export type APIKey = v.InferOutput<typeof APIKeySchema>

export const APITokenSchema = v.pipe(
  v.string(),
  v.metadata({ examples: ['9eb76d9a9d02b8dd40c2f3e5df18556c831d4d1fadbe2c45f8310e6c93b5c548'] }),
)

export type APIToken = v.InferOutput<typeof APITokenSchema>

export const ActionFieldsSchema = v.picklist([
  'id',
  'idMemberCreator',
  'data',
  'type',
  'date',
  'limits',
  'display',
  'memberCreator',
])

export type ActionFields = v.InferOutput<typeof ActionFieldsSchema>

export const TrelloIDSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[0-9a-fA-F]{24}$/)),
  v.metadata({ examples: ['5abbe4b7ddc1b351ef961414'] }),
)

export type TrelloID = v.InferOutput<typeof TrelloIDSchema>

export const ActionSchema = v.partial(
  v.object({
    id: TrelloIDSchema,
    idMemberCreator: TrelloIDSchema,
    data: v.partial(
      v.object({
        text: v.pipe(v.string(), v.metadata({ examples: ['Can never go wrong with bowie'] })),
        card: v.partial(
          v.object({
            id: TrelloIDSchema,
            name: v.pipe(v.string(), v.metadata({ examples: ['Bowie'] })),
            idShort: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [7] })),
            shortLink: v.pipe(v.string(), v.metadata({ examples: ['3CsPkqOF'] })),
          }),
        ),
        board: v.partial(
          v.object({
            id: TrelloIDSchema,
            name: v.pipe(v.string(), v.metadata({ examples: ['Mullets'] })),
            shortLink: v.pipe(v.string(), v.metadata({ examples: ['3CsPkqOF'] })),
          }),
        ),
        list: v.partial(
          v.object({
            id: TrelloIDSchema,
            name: v.pipe(v.string(), v.metadata({ examples: ['Amazing'] })),
          }),
        ),
      }),
    ),
    type: v.pipe(v.string(), v.metadata({ examples: ['commentCard'] })),
    date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ examples: ['2020-03-09T19:41:51.396Z'] }),
    ),
    limits: v.partial(
      v.object({
        reactions: v.partial(
          v.object({
            perAction: v.partial(
              v.object({
                status: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
                disableAt: v.pipe(v.number(), v.metadata({ examples: [1000] })),
                warnAt: v.pipe(v.number(), v.metadata({ examples: [900] })),
              }),
            ),
            uniquePerAction: v.partial(
              v.object({
                status: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
                disableAt: v.pipe(v.number(), v.metadata({ examples: [1000] })),
                warnAt: v.pipe(v.number(), v.metadata({ examples: [900] })),
              }),
            ),
          }),
        ),
      }),
    ),
    display: v.partial(
      v.object({
        translationKey: v.pipe(v.string(), v.metadata({ examples: ['action_comment_on_card'] })),
        entities: v.partial(
          v.object({
            contextOn: v.partial(
              v.object({
                type: v.pipe(v.string(), v.metadata({ examples: ['translatable'] })),
                translationKey: v.pipe(v.string(), v.metadata({ examples: ['action_on'] })),
                hideIfContext: v.boolean(),
                idContext: TrelloIDSchema,
              }),
            ),
            card: v.partial(
              v.object({
                type: v.pipe(v.string(), v.metadata({ examples: ['card'] })),
                hideIfContext: v.boolean(),
                id: TrelloIDSchema,
                shortLink: v.pipe(v.string(), v.metadata({ examples: ['3CsPkqOF'] })),
                text: v.pipe(v.string(), v.metadata({ examples: ['Bowie'] })),
              }),
            ),
            comment: v.partial(
              v.object({
                type: v.pipe(v.string(), v.metadata({ examples: ['comment'] })),
                text: v.pipe(
                  v.string(),
                  v.metadata({ examples: ['Can never go wrong with bowie'] }),
                ),
              }),
            ),
            memberCreator: v.partial(
              v.object({
                type: v.pipe(v.string(), v.metadata({ examples: ['member'] })),
                id: TrelloIDSchema,
                username: v.pipe(v.string(), v.metadata({ examples: ['bobloblaw'] })),
                text: v.pipe(v.string(), v.metadata({ examples: ['Bob Loblaw (World)'] })),
              }),
            ),
          }),
        ),
      }),
    ),
    memberCreator: v.partial(
      v.object({
        id: v.pipe(TrelloIDSchema, v.metadata({ examples: ['5b02e7f4e1facdc393169f9d'] })),
        activityBlocked: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
        avatarHash: v.pipe(
          v.string(),
          v.metadata({ examples: ['db2adf80c2e6c26b76e1f10400eb4c45'] }),
        ),
        avatarUrl: v.pipe(
          v.pipe(v.string(), v.url()),
          v.metadata({
            examples: [
              'https://trello-members.s3.amazonaws.com/5b02e7f4e1facdc393169f9d/db2adf80c2e6c26b76e1f10400eb4c45',
            ],
          }),
        ),
        fullName: v.pipe(v.string(), v.metadata({ examples: ['Bob Loblaw (Trello)'] })),
        idMemberReferrer: v.pipe(v.nullable(TrelloIDSchema), v.metadata({ examples: [null] })),
        initials: v.pipe(v.string(), v.metadata({ examples: ['BL'] })),
        username: v.pipe(v.string(), v.metadata({ examples: ['bobloblaw'] })),
      }),
    ),
  }),
)

export type Action = v.InferOutput<typeof ActionSchema>

export const AttachmentFieldsSchema = v.picklist([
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
])

export type AttachmentFields = v.InferOutput<typeof AttachmentFieldsSchema>

export const ColorSchema = v.nullable(
  v.picklist([
    'yellow',
    'purple',
    'blue',
    'red',
    'green',
    'orange',
    'black',
    'sky',
    'pink',
    'lime',
  ]),
)

export type Color = v.InferOutput<typeof ColorSchema>

export const AttachmentSchema = v.partial(
  v.object({
    id: v.pipe(TrelloIDSchema, v.metadata({ examples: ['5bc79d4206526d2279c1e6ea'] })),
    bytes: v.pipe(v.nullable(v.string()), v.metadata({ examples: [null] })),
    date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.metadata({ examples: ['2018-10-17T19:10:14.808Z'] }),
    ),
    edgeColor: v.pipe(v.nullable(ColorSchema), v.metadata({ examples: [null] })),
    idMember: v.pipe(TrelloIDSchema, v.metadata({ examples: ['5bc79d4206526d2279c1e6eb'] })),
    isUpload: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
    mimeType: v.pipe(v.string(), v.metadata({ examples: [''] })),
    name: v.pipe(v.string(), v.metadata({ examples: ['Deprecation Extension Notice'] })),
    previews: v.pipe(v.array(v.string()), v.metadata({ examples: [[]] })),
    url: v.pipe(
      v.pipe(v.string(), v.url()),
      v.metadata({ examples: ['https://admin.typeform.com/form/RzExEM/share#/link'] }),
    ),
    pos: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.metadata({ examples: [1638] }),
    ),
  }),
)

export type Attachment = v.InferOutput<typeof AttachmentSchema>

export const BlockedKeySchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ examples: ['notification_comment_card'] }),
)

export type BlockedKey = v.InferOutput<typeof BlockedKeySchema>

export const BoardFieldsSchema = v.picklist([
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
])

export type BoardFields = v.InferOutput<typeof BoardFieldsSchema>

export const CardAgingSchema = v.picklist(['pirate', 'regular'])

export type CardAging = v.InferOutput<typeof CardAgingSchema>

export const ImageDescriptorSchema = v.partial(
  v.object({
    width: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The width of the image.'),
      v.metadata({ examples: [100] }),
    ),
    height: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('The height of the image.'),
      v.metadata({ examples: [64] }),
    ),
    url: v.pipe(
      v.pipe(v.string(), v.url()),
      v.description('The URL of the image.'),
      v.metadata({
        examples: [
          'https://trello-backgrounds.s3.amazonaws.com/SharedBackground/100x64/abc/photo-123.jpg',
        ],
      }),
    ),
  }),
)

export type ImageDescriptor = v.InferOutput<typeof ImageDescriptorSchema>

export const PrefsSchema = v.partial(
  v.object({
    permissionLevel: v.picklist(['org', 'board']),
    hideVotes: v.boolean(),
    voting: v.picklist(['disabled', 'enabled']),
    comments: v.string(),
    invitations: v.picklist(['admins', 'members']),
    selfJoin: v.boolean(),
    cardCovers: v.boolean(),
    isTemplate: v.boolean(),
    cardAging: CardAgingSchema,
    calendarFeedEnabled: v.boolean(),
    background: TrelloIDSchema,
    backgroundImage: v.pipe(v.string(), v.url()),
    backgroundImageScaled: v.array(ImageDescriptorSchema),
    backgroundTile: v.boolean(),
    backgroundBrightness: v.pipe(v.string(), v.metadata({ examples: ['dark'] })),
    backgroundBottomColor: v.pipe(v.string(), v.metadata({ examples: ['#1e2e00'] })),
    backgroundTopColor: v.pipe(v.string(), v.metadata({ examples: ['#ffffff'] })),
    canBePublic: v.boolean(),
    canBeEnterprise: v.boolean(),
    canBeOrg: v.boolean(),
    canBePrivate: v.boolean(),
    canInvite: v.boolean(),
  }),
)

export type Prefs = v.InferOutput<typeof PrefsSchema>

export const LimitsObjectSchema = v.partial(
  v.object({
    status: v.picklist(['ok', 'warning']),
    disableAt: v.pipe(v.number(), v.metadata({ examples: [36000] })),
    warnAt: v.pipe(v.number(), v.metadata({ examples: [32400] })),
  }),
)

export type LimitsObject = v.InferOutput<typeof LimitsObjectSchema>

export const LimitsSchema = v.partial(
  v.object({ attachments: v.partial(v.object({ perBoard: LimitsObjectSchema })) }),
)

export type Limits = v.InferOutput<typeof LimitsSchema>

export const BoardSchema = v.object({
  id: TrelloIDSchema,
  name: v.optional(
    v.pipe(
      v.string(),
      v.description('The name of the board.'),
      v.metadata({ examples: ['Trello Platform Changes'] }),
    ),
  ),
  desc: v.optional(
    v.pipe(
      v.string(),
      v.metadata({ examples: ["Track changes to Trello's Platform on this board."] }),
    ),
  ),
  descData: v.optional(v.string()),
  closed: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
  idMemberCreator: v.optional(TrelloIDSchema),
  idOrganization: v.optional(TrelloIDSchema),
  pinned: v.optional(v.pipe(v.boolean(), v.metadata({ examples: [false] }))),
  url: v.optional(
    v.pipe(
      v.pipe(v.string(), v.url()),
      v.metadata({ examples: ['https://trello.com/b/dQHqCohZ/trello-platform-changelog'] }),
    ),
  ),
  shortUrl: v.optional(
    v.pipe(
      v.pipe(v.string(), v.url()),
      v.metadata({ examples: ['https://trello.com/b/dQHqCohZ'] }),
    ),
  ),
  prefs: v.optional(PrefsSchema),
  labelNames: v.optional(
    v.partial(
      v.object({
        green: v.pipe(v.string(), v.metadata({ examples: ['Addition'] })),
        yellow: v.pipe(v.string(), v.metadata({ examples: ['Update'] })),
        orange: v.pipe(v.string(), v.metadata({ examples: ['Deprecation'] })),
        red: v.pipe(v.string(), v.metadata({ examples: ['Deletion'] })),
        purple: v.pipe(v.string(), v.metadata({ examples: ['Power-Ups'] })),
        blue: v.pipe(v.string(), v.metadata({ examples: ['News'] })),
        sky: v.pipe(v.string(), v.metadata({ examples: ['Announcement'] })),
        lime: v.pipe(v.string(), v.metadata({ examples: ['Delight'] })),
        pink: v.pipe(v.string(), v.metadata({ examples: ['REST API'] })),
        black: v.pipe(v.string(), v.metadata({ examples: ['Capabilties'] })),
      }),
    ),
  ),
  limits: v.optional(LimitsSchema),
  starred: v.optional(v.boolean()),
  memberships: v.optional(v.string()),
  shortLink: v.optional(v.string()),
  subscribed: v.optional(v.boolean()),
  powerUps: v.optional(v.string()),
  dateLastActivity: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  dateLastView: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  idTags: v.optional(v.string()),
  datePluginDisable: v.optional(
    v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
  ),
  creationMethod: v.optional(v.nullable(v.string())),
  ixUpdate: v.optional(v.pipe(v.number(), v.integer())),
  templateGallery: v.optional(v.nullable(v.string())),
  enterpriseOwned: v.optional(v.boolean()),
})

export type Board = v.InferOutput<typeof BoardSchema>

export const BoardBackgroundSchema = v.partial(v.object({ id: TrelloIDSchema }))

export type BoardBackground = v.InferOutput<typeof BoardBackgroundSchema>

export const BoardStarsSchema = v.partial(
  v.object({
    id: v.pipe(TrelloIDSchema, v.metadata({ examples: ['585063850027165010be15a8'] })),
    idBoard: v.pipe(TrelloIDSchema, v.metadata({ examples: ['57f7df684f1ca8c2877162e0'] })),
    pos: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [32768] })),
  }),
)

export type BoardStars = v.InferOutput<typeof BoardStarsSchema>

export const ChannelSchema = v.pipe(v.literal('email'), v.metadata({ examples: ['email'] }))

export type Channel = v.InferOutput<typeof ChannelSchema>

export const CheckItemSchema = v.partial(
  v.object({
    idChecklist: v.pipe(TrelloIDSchema, v.metadata({ examples: ['5dc9b507756e182c76007621'] })),
    state: v.pipe(v.picklist(['complete', 'incomplete']), v.metadata({ examples: ['incomplete'] })),
    id: v.pipe(TrelloIDSchema, v.metadata({ examples: ['5dc9b509f02f4314edc4303a'] })),
    name: v.string(),
    nameData: v.pipe(v.nullable(v.string()), v.metadata({ examples: [null] })),
    pos: v.pipe(v.string(), v.metadata({ examples: [1673] })),
  }),
)

export type CheckItem = v.InferOutput<typeof CheckItemSchema>

export const ChecklistSchema = v.partial(v.object({ id: TrelloIDSchema }))

export type Checklist = v.InferOutput<typeof ChecklistSchema>

export const LabelSchema = v.partial(
  v.object({
    id: v.pipe(TrelloIDSchema, v.description('The ID of the label.')),
    idBoard: v.pipe(
      TrelloIDSchema,
      v.description('The ID of the board the label is on.'),
      v.metadata({ examples: ['5abbe4b7ddc1b351ef961414'] }),
    ),
    name: v.pipe(
      v.nullable(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(16384))),
      v.description('The name displayed for the label.'),
      v.metadata({ examples: ['Overdue'] }),
    ),
    color: v.pipe(
      ColorSchema,
      v.description(
        'The color of the label. Null means no color and the label will not be shown on the front of Cards.',
      ),
    ),
  }),
)

export type Label = v.InferOutput<typeof LabelSchema>

export const CardSchema = v.partial(
  v.object({
    id: TrelloIDSchema,
    address: v.nullable(v.string()),
    badges: v.partial(
      v.object({
        attachmentsByType: v.partial(
          v.object({ trello: v.partial(v.object({ board: v.number(), card: v.number() })) }),
        ),
        location: v.boolean(),
        votes: v.pipe(v.number(), v.integer()),
        viewingMemberVoted: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
        subscribed: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
        fogbugz: v.string(),
        checkItems: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
        checkItemsChecked: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
        comments: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
        attachments: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [0] })),
        description: v.boolean(),
        due: v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        start: v.nullable(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
        dueComplete: v.boolean(),
      }),
    ),
    cardRole: v.pipe(
      v.nullable(v.picklist(['separator', 'board', 'mirror', 'link'])),
      v.metadata({ examples: ['mirror'] }),
    ),
    checkItemStates: v.array(v.union([v.string()])),
    closed: v.boolean(),
    coordinates: v.nullable(v.string()),
    creationMethod: v.nullable(v.string()),
    dateLastActivity: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ examples: ['2019-09-16T16:19:17.156Z'] }),
    ),
    desc: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          "👋Hey there,\n\nTrello's Platform team uses this board to keep developers up-to-date.",
        ],
      }),
    ),
    descData: v.partial(v.object({ emoji: v.object({}) })),
    due: v.nullable(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    dueReminder: v.nullable(v.string()),
    idBoard: v.pipe(TrelloIDSchema, v.metadata({ examples: ['5abbe4b7ddc1b351ef961414'] })),
    idChecklists: v.array(v.union([ChecklistSchema, TrelloIDSchema])),
    idLabels: v.array(v.union([LabelSchema, TrelloIDSchema])),
    idList: v.pipe(TrelloIDSchema, v.metadata({ examples: ['5abbe4b7ddc1b351ef961415'] })),
    idMembers: v.array(v.union([TrelloIDSchema])),
    idMembersVoted: v.array(v.union([TrelloIDSchema])),
    idShort: v.pipe(v.number(), v.integer()),
    idAttachmentCover: v.pipe(
      v.nullable(TrelloIDSchema),
      v.metadata({ examples: ['5abbe4b7ddc1b351ef961415'] }),
    ),
    labels: v.array(v.union([TrelloIDSchema])),
    limits: LimitsSchema,
    locationName: v.nullable(v.string()),
    manualCoverAttachment: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
    mirrorSourceId: v.nullable(TrelloIDSchema),
    name: v.pipe(v.string(), v.metadata({ examples: ['👋 What? Why? How?'] })),
    pos: v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.metadata({ examples: [65535] }),
    ),
    shortLink: v.pipe(v.string(), v.metadata({ examples: ['H0TZyzbK'] })),
    shortUrl: v.pipe(
      v.pipe(v.string(), v.url()),
      v.metadata({ examples: ['https://trello.com/c/H0TZyzbK'] }),
    ),
    subscribed: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
    url: v.pipe(
      v.pipe(v.string(), v.url()),
      v.metadata({ examples: ['https://trello.com/c/H0TZyzbK/4-%F0%9F%91%8B-what-why-how'] }),
    ),
    cover: v.partial(
      v.object({
        idAttachment: v.nullable(TrelloIDSchema),
        color: v.nullable(ColorSchema),
        idUploadedBackground: v.nullable(v.boolean()),
        size: v.literal('normal'),
        brightness: v.picklist(['light', 'dark']),
        isTemplate: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
      }),
    ),
  }),
)

export type Card = v.InferOutput<typeof CardSchema>

export const CardFieldsSchema = v.pipe(
  v.picklist([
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
  ]),
  v.description('The fields on a Card.'),
)

export type CardFields = v.InferOutput<typeof CardFieldsSchema>

export const ClaimableOrganizationsSchema = v.partial(
  v.object({
    organizations: v.array(
      v.partial(
        v.object({
          name: v.pipe(v.string(), v.metadata({ examples: ['organization_name'] })),
          displayName: v.pipe(v.string(), v.metadata({ examples: ['Organization Name'] })),
          activeMembershipCount: v.pipe(v.number(), v.metadata({ examples: [5] })),
          idActiveAdmins: v.array(TrelloIDSchema),
          products: v.array(v.number()),
          id: v.pipe(TrelloIDSchema, v.metadata({ examples: ['617abd5995eae45169a11059'] })),
          logoUrl: v.pipe(v.nullable(v.string()), v.metadata({ examples: [null] })),
          dateLastActive: v.pipe(
            v.nullable(
              v.pipe(
                v.string(),
                v.regex(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ),
            ),
            v.description(
              'The date of the most recent activity on any of the boards in the workspace. If the workspace has no boards, or the boards have no activity, this value will be null.',
            ),
            v.metadata({ examples: ['2019-08-22T18:15:53.546Z'] }),
          ),
        }),
      ),
    ),
    claimableCount: v.pipe(v.number(), v.metadata({ examples: [2] })),
  }),
)

export type ClaimableOrganizations = v.InferOutput<typeof ClaimableOrganizationsSchema>

export const CustomEmojiSchema = v.partial(
  v.object({
    id: v.pipe(TrelloIDSchema, v.metadata({ examples: ['5900ac11ed55d6d2c355c5d6'] })),
    url: v.pipe(
      v.pipe(v.string(), v.url()),
      v.metadata({
        examples: [
          'https://trello-emoji.s3.amazonaws.com/5589c3ea49b40cedc28cf70e/b40d9925f4e75495104b5e560881d8e4/chorizo.png',
        ],
      }),
    ),
    name: v.pipe(v.string(), v.metadata({ examples: ['chorizo'] })),
  }),
)

export type CustomEmoji = v.InferOutput<typeof CustomEmojiSchema>

export const CustomFieldSchema = v.partial(
  v.object({
    id: v.pipe(TrelloIDSchema, v.metadata({ examples: ['5ab10be237846c43015f108e'] })),
    idModel: v.pipe(v.string(), v.metadata({ examples: ['586e8f681d4fe9b06a928307'] })),
    modelType: v.pipe(v.picklist(['card', 'board', 'member']), v.metadata({ examples: ['board'] })),
    fieldGroup: v.pipe(
      v.string(),
      v.metadata({
        examples: ['f6177ba6839d6fff0f73922c1cea105e793fda8a1433d466104dacc0b7c56955'],
      }),
    ),
    display: v.partial(
      v.object({
        cardFront: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
        name: v.pipe(v.string(), v.metadata({ examples: ['Priority 🏔'] })),
        pos: v.pipe(v.string(), v.metadata({ examples: ['98304,'] })),
        options: v.array(
          v.partial(
            v.object({
              id: v.pipe(TrelloIDSchema, v.metadata({ examples: ['5ab10be237846c43015f1091'] })),
              idCustomField: v.pipe(
                TrelloIDSchema,
                v.metadata({ examples: ['5ab10be237846c43015f108e'] }),
              ),
              value: v.partial(
                v.object({ text: v.pipe(v.string(), v.metadata({ examples: ['High'] })) }),
              ),
              color: v.pipe(v.string(), v.metadata({ examples: ['red'] })),
              pos: v.pipe(v.number(), v.metadata({ examples: [16384] })),
            }),
          ),
        ),
      }),
    ),
    type: v.pipe(v.string(), v.metadata({ examples: ['list'] })),
  }),
)

export type CustomField = v.InferOutput<typeof CustomFieldSchema>

export const CustomFieldItemsSchema = v.partial(
  v.object({
    id: TrelloIDSchema,
    value: v.partial(v.object({ checked: v.pipe(v.string(), v.metadata({ examples: ['true'] })) })),
    idCustomField: v.pipe(TrelloIDSchema, v.metadata({ examples: ['5b080fd8017bd1653b5480fa'] })),
    idModel: v.pipe(TrelloIDSchema, v.metadata({ examples: ['5b080ff194611b41aaaa9570'] })),
    modelType: v.pipe(v.picklist(['card', 'board', 'member']), v.metadata({ examples: ['card'] })),
  }),
)

export type CustomFieldItems = v.InferOutput<typeof CustomFieldItemsSchema>

export const CustomStickerSchema = v.partial(
  v.object({
    id: TrelloIDSchema,
    url: v.pipe(v.string(), v.url()),
    scaled: v.array(v.partial(v.object({ id: TrelloIDSchema }))),
  }),
)

export type CustomSticker = v.InferOutput<typeof CustomStickerSchema>

export const EmojiSchema = v.partial(
  v.object({
    trello: v.array(
      v.partial(
        v.object({
          unified: v.pipe(v.string(), v.metadata({ examples: ['1F600'] })),
          name: v.pipe(v.string(), v.metadata({ examples: ['GRINNING FACE'] })),
          native: v.pipe(v.string(), v.metadata({ examples: ['😀'] })),
          shortName: v.pipe(v.string(), v.metadata({ examples: ['grinning'] })),
          shortNames: v.array(v.pipe(v.string(), v.metadata({ examples: ['grinning"'] }))),
          text: v.pipe(v.string(), v.metadata({ examples: [':)'] })),
          texts: v.pipe(v.nullable(v.string()), v.metadata({ examples: [null] })),
          category: v.pipe(v.string(), v.metadata({ examples: ['Smileys & People'] })),
          sheetX: v.pipe(v.number(), v.metadata({ examples: [30] })),
          sheetY: v.pipe(v.number(), v.metadata({ examples: [24] })),
          tts: v.pipe(v.string(), v.metadata({ examples: ['grinning face'] })),
          keywords: v.array(v.pipe(v.string(), v.metadata({ examples: ['face'] }))),
        }),
      ),
    ),
  }),
)

export type Emoji = v.InferOutput<typeof EmojiSchema>

export const OrganizationPrefsSchema = v.partial(
  v.object({
    boardVisibilityRestrict: v.object({}),
    boardDeleteRestrict: v.object({}),
    attachmentRestrictions: v.array(
      v.picklist(['computer', 'trello', 'google-drive', 'box', 'onedrive', 'link']),
    ),
    permissionLevel: v.pipe(
      v.picklist(['org', 'private', 'public', 'enterprise', 'domain']),
      v.metadata({ examples: ['private'] }),
    ),
  }),
)

export type OrganizationPrefs = v.InferOutput<typeof OrganizationPrefsSchema>

export const EnterpriseSchema = v.partial(
  v.object({
    id: v.pipe(TrelloIDSchema, v.metadata({ examples: ['59c15d19566e197b23665901'] })),
    name: v.pipe(v.string(), v.metadata({ examples: ['bentley_test'] })),
    displayName: v.pipe(v.string(), v.metadata({ examples: ["Bentley's Test Enterprise!"] })),
    logoHash: v.pipe(v.nullable(v.string()), v.metadata({ examples: [null] })),
    logoUrl: v.pipe(v.nullable(v.string()), v.metadata({ examples: [null] })),
    prefs: v.partial(
      v.object({
        ssoOnly: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
        signup: v.partial(
          v.object({
            banner: v.string(),
            bannerHtml: v.pipe(v.string(), v.metadata({ examples: ['<p>Hello</p>\n'] })),
          }),
        ),
        mandatoryTransferDate: v.pipe(
          v.nullable(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ),
          v.metadata({ examples: [null] }),
        ),
        brandingColor: v.string(),
        autoJoinOrganizations: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
        notifications: v.object({}),
        maxMembers: v.pipe(v.nullable(v.number()), v.metadata({ examples: [null] })),
      }),
    ),
    organizationPrefs: OrganizationPrefsSchema,
    ssoActivationFailed: v.boolean(),
    idAdmins: v.array(TrelloIDSchema),
    enterpriseDomains: v.array(v.pipe(v.string(), v.url())),
    isRealEnterprise: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
    pluginWhitelistingEnabled: v.array(TrelloIDSchema),
    idOrganizations: v.array(TrelloIDSchema),
    products: v.array(v.number()),
    licenses: v.partial(
      v.object({
        maxMembers: v.pipe(v.nullable(v.number()), v.metadata({ examples: [null] })),
        totalMembers: v.pipe(v.number(), v.metadata({ examples: [5] })),
        relatedEnterprises: v.array(
          v.partial(
            v.object({
              name: v.pipe(v.string(), v.metadata({ examples: ['enterprise_name'] })),
              displayName: v.pipe(v.string(), v.metadata({ examples: ['My Test Enterprise!'] })),
              count: v.pipe(v.number(), v.metadata({ examples: [5] })),
            }),
          ),
        ),
      }),
    ),
    domains: v.array(v.pipe(v.string(), v.url())),
    dateOrganizationPrefsLastUpdated: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.metadata({ examples: ['2019-08-22T18:15:53.546Z'] }),
    ),
    idp: v.partial(
      v.object({
        requestSigned: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
        certificate: v.pipe(v.nullable(v.string()), v.metadata({ examples: [null] })),
        loginUrl: v.pipe(v.nullable(v.pipe(v.string(), v.url())), v.metadata({ examples: [null] })),
      }),
    ),
  }),
)

export type Enterprise = v.InferOutput<typeof EnterpriseSchema>

export const EnterpriseAdminSchema = v.partial(
  v.object({
    id: v.pipe(TrelloIDSchema, v.metadata({ examples: ['5dced8665015383ed5ca248c'] })),
    fullName: v.pipe(v.string(), v.metadata({ examples: ['Bob Loblaw'] })),
    username: v.pipe(v.string(), v.metadata({ examples: ['bobloblaw'] })),
  }),
)

export type EnterpriseAdmin = v.InferOutput<typeof EnterpriseAdminSchema>

export const EnterpriseAuditLogSchema = v.partial(
  v.object({
    idAction: v.pipe(TrelloIDSchema, v.metadata({ examples: ['5dced8665015383ed5ca248c'] })),
    type: v.pipe(v.string(), v.metadata({ examples: ['addOrganizationToEnterprise'] })),
    date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.metadata({ examples: ['2018-04-26T17:03:25.155Z'] }),
    ),
    memberCreator: v.partial(
      v.object({
        id: v.pipe(TrelloIDSchema, v.metadata({ examples: ['5bc79d4206526d2279c1e6ea'] })),
        username: v.pipe(v.string(), v.metadata({ examples: ['bobloblaw'] })),
        fullName: v.pipe(v.string(), v.metadata({ examples: ['Bob Loblaw (Trello)'] })),
      }),
    ),
    organization: v.partial(
      v.object({
        enterpriseJoinRequest: v.nullable(
          v.partial(
            v.object({
              idEnterprise: v.pipe(
                TrelloIDSchema,
                v.metadata({ examples: ['617ac9070293e6612650e0ca'] }),
              ),
              idMember: v.pipe(
                TrelloIDSchema,
                v.metadata({ examples: ['5bc79d4206526d2279c1e6ea'] }),
              ),
              date: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.metadata({ examples: ['2018-04-26T17:03:25.155Z'] }),
              ),
            }),
          ),
        ),
        id: v.pipe(TrelloIDSchema, v.metadata({ examples: ['617ac9070293e6612650e0ca'] })),
        name: v.pipe(v.string(), v.metadata({ examples: ['organization name'] })),
      }),
    ),
    member: v.partial(
      v.object({
        id: v.pipe(TrelloIDSchema, v.metadata({ examples: ['5bc79d4206526d2279c1e6ea'] })),
        username: v.pipe(v.string(), v.metadata({ examples: ['bentleycook'] })),
        fullName: v.pipe(v.string(), v.metadata({ examples: ['Bentley Cook'] })),
      }),
    ),
  }),
)

export type EnterpriseAuditLog = v.InferOutput<typeof EnterpriseAuditLogSchema>

export const ExportSchema = v.partial(
  v.object({
    id: v.pipe(TrelloIDSchema, v.metadata({ examples: ['5dced8665015383ed5ca248c'] })),
    status: v.partial(
      v.object({
        attempts: v.pipe(v.number(), v.metadata({ examples: [0] })),
        finished: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
        stage: v.pipe(v.string(), v.metadata({ examples: ['Export_queued'] })),
      }),
    ),
    startedAt: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ examples: ['2019-11-15T16:55:02.000Z'] }),
    ),
    size: v.pipe(v.nullable(v.string()), v.metadata({ examples: [null] })),
    exportUrl: v.pipe(v.nullable(v.string()), v.metadata({ examples: [null] })),
  }),
)

export type Export = v.InferOutput<typeof ExportSchema>

export const ViewFilterSchema = v.picklist(['all', 'closed', 'none', 'open'])

export type ViewFilter = v.InferOutput<typeof ViewFilterSchema>

export const ListFieldsSchema = v.literal('id')

export type ListFields = v.InferOutput<typeof ListFieldsSchema>

export const TrelloListSchema = v.partial(
  v.object({
    id: TrelloIDSchema,
    name: v.pipe(
      v.string(),
      v.description('The name of the list'),
      v.metadata({ examples: ['Things to buy today'] }),
    ),
    closed: v.boolean(),
    pos: v.number(),
    softLimit: v.string(),
    idBoard: v.string(),
    subscribed: v.boolean(),
    limits: LimitsSchema,
  }),
)

export type TrelloList = v.InferOutput<typeof TrelloListSchema>

export const MemberFieldsSchema = v.literal('id')

export type MemberFields = v.InferOutput<typeof MemberFieldsSchema>

export const MembershipSchema = v.partial(
  v.object({
    managed: v.boolean(),
    licensed: v.boolean(),
    admin: v.boolean(),
    deactivated: v.boolean(),
    collaborator: v.boolean(),
    member: v.pipe(
      v.partial(
        v.object({
          id: v.string(),
          fullname: v.string(),
          username: v.string(),
          dateLastImpression: v.string(),
          email: v.string(),
          initials: v.string(),
          avatarURL: v.string(),
          memberType: v.string(),
          confirmed: v.boolean(),
        }),
      ),
      v.metadata({
        examples: [
          {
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
        ],
      }),
    ),
  }),
)

export type Membership = v.InferOutput<typeof MembershipSchema>

export const MemberPrefsSchema = v.partial(
  v.object({
    timezoneInfo: v.partial(
      v.object({
        offsetCurrent: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [360] })),
        timezoneCurrent: v.pipe(v.string(), v.metadata({ examples: ['CST'] })),
        offsetNext: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [300] })),
        dateNext: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.metadata({ examples: ['2020-03-08T08:00:00.000Z'] }),
        ),
        timezoneNext: v.pipe(v.string(), v.metadata({ examples: ['CDT'] })),
      }),
    ),
    privacy: v.partial(
      v.object({
        fullName: v.pipe(
          v.picklist(['public', 'private', 'collaborator']),
          v.metadata({ examples: ['public'] }),
        ),
        avatar: v.pipe(
          v.picklist(['public', 'private', 'collaborator']),
          v.metadata({ examples: ['public'] }),
        ),
      }),
    ),
    sendSummaries: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
    minutesBetweenSummaries: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.metadata({ examples: [60] }),
    ),
    minutesBeforeDeadlineToNotify: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.metadata({ examples: [1440] }),
    ),
    colorBlind: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
    locale: v.pipe(v.string(), v.metadata({ examples: ['en-AU'] })),
    timezone: v.pipe(v.string(), v.metadata({ examples: ['America/Chicago'] })),
    twoFactor: v.partial(
      v.object({
        enabled: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
        needsNewBackups: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
      }),
    ),
  }),
)

export type MemberPrefs = v.InferOutput<typeof MemberPrefsSchema>

export const MemberSchema = v.partial(
  v.object({
    id: TrelloIDSchema,
    activityBlocked: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
    avatarHash: v.pipe(v.string(), v.metadata({ examples: ['fc8faaaee46666a4eb8b626c08933e16'] })),
    avatarUrl: v.pipe(
      v.pipe(v.string(), v.url()),
      v.metadata({
        examples: ['https://trello-avatars.s3.amazonaws.com/fc8faaaee46666a4eb8b626c08933e16'],
      }),
    ),
    bio: v.pipe(v.string(), v.metadata({ examples: ["👋 I'm a developer advocate at Trello!"] })),
    bioData: v.partial(v.object({ emoji: v.object({}) })),
    confirmed: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
    fullName: v.pipe(v.string(), v.metadata({ examples: ['Bentley Cook'] })),
    idEnterprise: TrelloIDSchema,
    idEnterprisesDeactivated: v.array(v.string()),
    idMemberReferrer: v.pipe(v.nullable(TrelloIDSchema), v.metadata({ examples: [null] })),
    idPremOrgsAdmin: v.array(TrelloIDSchema),
    initials: v.pipe(v.string(), v.metadata({ examples: ['BC'] })),
    memberType: v.pipe(v.picklist(['normal', 'ghost']), v.metadata({ examples: ['normal'] })),
    nonPublic: v.pipe(
      v.partial(
        v.object({
          fullName: v.pipe(v.string(), v.metadata({ examples: ['Bentley Cook'] })),
          initials: v.pipe(v.string(), v.metadata({ examples: ['BC'] })),
          avatarUrl: v.pipe(
            v.pipe(v.string(), v.url()),
            v.description('A URL that references the non-public avatar for the member'),
            v.metadata({
              examples: [
                'https://trello-members.s3.amazonaws.com/5b02e7f4e1facdc393169f9d/db2adf80c2e6c26b76e1f10400eb4c45',
              ],
            }),
          ),
          avatarHash: v.pipe(
            v.string(),
            v.metadata({ examples: ['db2adf80c2e6c26b76e1f10400eb4c45'] }),
          ),
        }),
      ),
      v.description(
        'Profile data with restricted visibility. These fields are visible only to members of the\nsame organization. The values here (full name, for example) may differ from the values\nat the top level of the response.\n',
      ),
    ),
    nonPublicAvailable: v.pipe(
      v.boolean(),
      v.description('Whether the response contains non-public profile data for the member'),
      v.metadata({ examples: [false] }),
    ),
    products: v.array(v.pipe(v.number(), v.integer())),
    url: v.pipe(
      v.pipe(v.string(), v.url()),
      v.metadata({ examples: ['https://trello.com/bentleycook'] }),
    ),
    username: v.pipe(v.string(), v.metadata({ examples: ['bentleycook'] })),
    status: v.pipe(v.literal('disconnected'), v.metadata({ examples: ['disconnected'] })),
    aaEmail: v.pipe(v.nullable(v.pipe(v.string(), v.email())), v.metadata({ examples: [null] })),
    aaEnrolledDate: v.pipe(v.nullable(v.string()), v.metadata({ examples: [null] })),
    aaId: v.pipe(v.nullable(v.string()), v.metadata({ examples: [null] })),
    avatarSource: v.pipe(
      v.picklist(['gravatar', 'upload']),
      v.metadata({ examples: ['gravatar'] }),
    ),
    email: v.pipe(v.string(), v.metadata({ examples: ['bcook@atlassian.com'] })),
    gravatarHash: v.pipe(
      v.string(),
      v.metadata({ examples: ['0a1e804f6e35a65ae5e1f7ef4c92471c'] }),
    ),
    idBoards: v.array(TrelloIDSchema),
    idOrganizations: v.array(TrelloIDSchema),
    idEnterprisesAdmin: v.array(TrelloIDSchema),
    limits: LimitsObjectSchema,
    loginTypes: v.array(
      v.pipe(v.picklist(['password', 'saml']), v.metadata({ examples: ['password'] })),
    ),
    marketingOptIn: v.partial(
      v.object({
        optedIn: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
        date: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.metadata({ examples: ['2018-04-26T17:03:25.155Z'] }),
        ),
      }),
    ),
    messagesDismissed: v.partial(
      v.object({
        name: v.pipe(v.string(), v.metadata({ examples: ['ad-security-features'] })),
        count: v.pipe(v.string(), v.metadata({ examples: [4] })),
        lastDismissed: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
          v.metadata({ examples: ['2019-03-11T20:19:46.809Z'] }),
        ),
        _id: v.pipe(TrelloIDSchema, v.metadata({ examples: ['5995d44573d197eada632a32'] })),
      }),
    ),
    oneTimeMessagesDismissed: v.array(v.string()),
    prefs: MemberPrefsSchema,
    trophies: v.array(v.string()),
    uploadedAvatarHash: v.pipe(
      v.string(),
      v.metadata({ examples: ['dac3ad49ff117829dd63a79bb2ea3426'] }),
    ),
    uploadedAvatarUrl: v.pipe(
      v.pipe(v.string(), v.url()),
      v.metadata({
        examples: ['https://trello-avatars.s3.amazonaws.com/dac3ad49ff117829dd63a79bb2ea3426'],
      }),
    ),
    premiumFeatures: v.array(v.string()),
    isAaMastered: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
    ixUpdate: v.pipe(v.number(), v.metadata({ examples: ['48427'] })),
    idBoardsPinned: v.nullable(v.array(TrelloIDSchema)),
  }),
)

export type Member = v.InferOutput<typeof MemberSchema>

export const MembershipsSchema = v.pipe(
  v.partial(v.object({ id: TrelloIDSchema })),
  v.description(''),
)

export type Memberships = v.InferOutput<typeof MembershipsSchema>

export const NotificationFieldsSchema = v.picklist([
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
])

export type NotificationFields = v.InferOutput<typeof NotificationFieldsSchema>

export const NotificationSchema = v.partial(
  v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['5dc591ac425f2a223aba0a8e'] })),
    unread: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
    type: v.pipe(v.literal('cardDueSoon'), v.metadata({ examples: ['cardDueSoon'] })),
    date: v.pipe(v.string(), v.metadata({ examples: ['2019-11-08T16:02:52.763Z'] })),
    dateRead: v.pipe(v.string(), v.metadata({ examples: [null] })),
    data: v.pipe(v.string(), v.metadata({ examples: [null] })),
    card: CardSchema,
    board: BoardSchema,
    idMemberCreator: v.pipe(v.nullable(TrelloIDSchema), v.metadata({ examples: [null] })),
    idAction: v.pipe(v.nullable(TrelloIDSchema), v.metadata({ examples: [null] })),
    reactions: v.pipe(v.array(v.any()), v.metadata({ examples: [[]] })),
  }),
)

export type Notification = v.InferOutput<typeof NotificationSchema>

export const NotificationChannelSettingsSchema = v.partial(
  v.object({
    id: v.pipe(v.string(), v.metadata({ examples: ['5dc591ac425f2a223aba0a8e'] })),
    idMember: v.pipe(TrelloIDSchema, v.metadata({ examples: ['5589c3ea49b40cedc28cf70e'] })),
    blockedKeys: v.array(BlockedKeySchema),
    channel: ChannelSchema,
  }),
)

export type NotificationChannelSettings = v.InferOutput<typeof NotificationChannelSettingsSchema>

export const OrganizationFieldsSchema = v.picklist(['id', 'name'])

export type OrganizationFields = v.InferOutput<typeof OrganizationFieldsSchema>

export const OrganizationSchema = v.partial(
  v.object({
    id: TrelloIDSchema,
    name: v.string(),
    displayName: v.pipe(v.string(), v.metadata({ examples: ['Organization Name'] })),
    dateLastActivity: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.metadata({ examples: ['2018-10-17T19:10:14.808Z'] }),
    ),
    prefs: OrganizationPrefsSchema,
    idEnterprise: TrelloIDSchema,
    offering: v.pipe(v.string(), v.metadata({ examples: ['trello.enterprise'] })),
    url: v.pipe(
      v.pipe(v.string(), v.url()),
      v.metadata({ examples: ['https://trello.com/w/<name>'] }),
    ),
    idBoards: v.array(TrelloIDSchema),
    memberships: v.array(TrelloIDSchema),
    premiumFeatures: v.array(v.string()),
  }),
)

export type Organization = v.InferOutput<typeof OrganizationSchema>

export const PendingOrganizationsSchema = v.partial(
  v.object({
    id: v.pipe(TrelloIDSchema, v.metadata({ examples: ['617ac9070293e6612650e0ca'] })),
    idMember: v.pipe(TrelloIDSchema, v.metadata({ examples: ['5589c3ea49b40cedc28cf70e'] })),
    memberRequestor: v.partial(
      v.object({
        id: v.pipe(TrelloIDSchema, v.metadata({ examples: ['59cd149051aa57a706962996'] })),
        fullName: v.pipe(v.string(), v.metadata({ examples: ['Bob Loblaw (Trello)'] })),
      }),
    ),
    date: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      v.metadata({ examples: ['2018-10-17T19:10:14.808Z'] }),
    ),
    displayName: v.pipe(v.string(), v.metadata({ examples: ['Organization Name'] })),
    membershipCount: v.pipe(v.number(), v.metadata({ examples: [2] })),
    logoUrl: v.pipe(v.nullable(v.string()), v.metadata({ examples: [null] })),
    transferability: v.partial(
      v.object({
        transferrable: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
        newBillableMembers: v.array(
          v.partial(
            v.object({
              id: v.pipe(TrelloIDSchema, v.metadata({ examples: ['5ab10be237846c43015f1091'] })),
              fullName: v.pipe(v.string(), v.metadata({ examples: ['Bob Loblaw'] })),
              username: v.pipe(v.string(), v.metadata({ examples: ['bobloblaw'] })),
              initials: v.pipe(v.string(), v.metadata({ examples: ['BL'] })),
              avatarHash: v.pipe(
                v.string(),
                v.metadata({ examples: ['fc8faaaee46666a4eb8b626c08933e16'] }),
              ),
            }),
          ),
        ),
        restrictedMembers: v.array(
          v.partial(
            v.object({
              id: v.pipe(TrelloIDSchema, v.metadata({ examples: ['5ab10be237846c43015f1091'] })),
              fullName: v.pipe(v.string(), v.metadata({ examples: ['Bob Loblaw'] })),
              username: v.pipe(v.string(), v.metadata({ examples: ['bobloblaw'] })),
              initials: v.pipe(v.string(), v.metadata({ examples: ['BL'] })),
              avatarHash: v.pipe(
                v.string(),
                v.metadata({ examples: ['fc8faaaee46666a4eb8b626c08933e16'] }),
              ),
            }),
          ),
        ),
      }),
    ),
  }),
)

export type PendingOrganizations = v.InferOutput<typeof PendingOrganizationsSchema>

export const PluginSchema = v.partial(v.object({ id: TrelloIDSchema }))

export type Plugin = v.InferOutput<typeof PluginSchema>

export const PluginDataSchema = v.partial(
  v.object({
    id: v.pipe(TrelloIDSchema, v.metadata({ examples: ['5c487f39294cab6ac1d6b305'] })),
    idPlugin: v.pipe(TrelloIDSchema, v.metadata({ examples: ['55a5d915446f517774210003'] })),
    scope: v.pipe(
      v.picklist(['member', 'board', 'organization', 'card']),
      v.metadata({ examples: ['organization'] }),
    ),
    idModel: v.pipe(TrelloIDSchema, v.metadata({ examples: ['586e8d7b1af892b26d5b76b1'] })),
    value: v.pipe(
      v.string(),
      v.metadata({
        examples: [
          '{"token":"S=s458:U=bda7cda:E=16fd2e21f55:C=1687b30f2c0:P=185:A=it-team-0604:V=2:H=3b0f3bac9c2a2af766202ebb9530a4a5"}',
        ],
      }),
    ),
    access: v.pipe(v.picklist(['private', 'shared']), v.metadata({ examples: ['private'] })),
  }),
)

export type PluginData = v.InferOutput<typeof PluginDataSchema>

export const PluginListingSchema = v.partial(
  v.object({
    id: v.pipe(TrelloIDSchema, v.metadata({ examples: ['5a7cd2f8f99c517f58da1579'] })),
    name: v.pipe(v.string(), v.metadata({ examples: ['Attachment Section Example'] })),
    locale: v.pipe(v.string(), v.metadata({ examples: ['en-US'] })),
    description: v.pipe(
      v.string(),
      v.metadata({ examples: ['The [Glitch](https://glitch.com) Power-Up allows you to...'] }),
    ),
    overview: v.pipe(v.string(), v.metadata({ examples: [''] })),
  }),
)

export type PluginListing = v.InferOutput<typeof PluginListingSchema>

export const SavedSearchSchema = v.partial(
  v.object({
    id: v.pipe(TrelloIDSchema, v.metadata({ examples: ['5589b47349b40cedc28ceae2'] })),
    name: v.pipe(v.string(), v.metadata({ examples: ['My Cards'] })),
    query: v.pipe(v.string(), v.metadata({ examples: ['@me'] })),
    pos: v.pipe(PosStringOrNumberSchema, v.metadata({ examples: [1638] })),
  }),
)

export type SavedSearch = v.InferOutput<typeof SavedSearchSchema>

export const TagSchema = v.partial(
  v.object({
    id: v.pipe(TrelloIDSchema, v.metadata({ examples: ['58dd6dcaf8b86744d3cb4cde'] })),
    name: v.pipe(v.string(), v.metadata({ examples: ['My Collection'] })),
  }),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const TokenPermissionSchema = v.partial(
  v.object({
    idModel: v.union([TrelloIDSchema, v.literal('*')]),
    modelType: v.picklist(['board', 'member', 'organization', 'enterprise']),
    read: v.boolean(),
    write: v.boolean(),
  }),
)

export type TokenPermission = v.InferOutput<typeof TokenPermissionSchema>

export const TokenFieldsSchema = v.picklist([
  'identifier',
  'idMember',
  'dateCreated',
  'dateExpires',
  'permissions',
])

export type TokenFields = v.InferOutput<typeof TokenFieldsSchema>

export const TokenSchema = v.partial(
  v.object({
    id: v.pipe(TrelloIDSchema, v.metadata({ examples: ['5da728c55235b443c5b97181'] })),
    identifier: v.pipe(v.string(), v.metadata({ examples: ['App Name'] })),
    idMember: v.pipe(TrelloIDSchema, v.metadata({ examples: ['5589c3ea49b40cedc28cf70e'] })),
    dateCreated: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      v.metadata({ examples: ['2019-10-16T14:27:17.304Z'] }),
    ),
    dateExpires: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
      ),
      v.metadata({ examples: [null] }),
    ),
    permissions: v.array(TokenPermissionSchema),
  }),
)

export type Token = v.InferOutput<typeof TokenSchema>

export const TransferrableOrganizationSchema = v.partial(
  v.object({
    transferrable: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
    newBillableMembers: v.array(
      v.partial(
        v.object({
          id: v.pipe(TrelloIDSchema, v.metadata({ examples: ['5ab10be237846c43015f1091'] })),
          fullName: v.pipe(v.string(), v.metadata({ examples: ['Bob Loblaw'] })),
          username: v.pipe(v.string(), v.metadata({ examples: ['bobloblaw'] })),
          initials: v.pipe(v.string(), v.metadata({ examples: ['BL'] })),
          avatarHash: v.pipe(
            v.string(),
            v.metadata({ examples: ['fc8faaaee46666a4eb8b626c08933e16'] }),
          ),
        }),
      ),
    ),
    restrictedMembers: v.array(
      v.partial(
        v.object({
          id: v.pipe(TrelloIDSchema, v.metadata({ examples: ['5ab10be237846c43015f1091'] })),
          fullName: v.pipe(v.string(), v.metadata({ examples: ['Bob Loblaw'] })),
          username: v.pipe(v.string(), v.metadata({ examples: ['bobloblaw'] })),
          initials: v.pipe(v.string(), v.metadata({ examples: ['BL'] })),
          avatarHash: v.pipe(
            v.string(),
            v.metadata({ examples: ['fc8faaaee46666a4eb8b626c08933e16'] }),
          ),
        }),
      ),
    ),
  }),
)

export type TransferrableOrganization = v.InferOutput<typeof TransferrableOrganizationSchema>

export const WebhookSchema = v.partial(
  v.object({
    id: v.pipe(TrelloIDSchema, v.metadata({ examples: ['58dd6dcaf8b86744d3cb4cde'] })),
    description: v.pipe(v.string(), v.metadata({ examples: ['Board Webhook'] })),
    idModel: v.pipe(TrelloIDSchema, v.metadata({ examples: ['59cd149051aa57a706962996'] })),
    callbackURL: v.pipe(
      v.pipe(v.string(), v.url()),
      v.metadata({ examples: ['https://mywebhookurl.com/?type=board'] }),
    ),
    active: v.pipe(v.boolean(), v.metadata({ examples: [true] })),
    consecutiveFailures: v.pipe(v.number(), v.metadata({ examples: [0] })),
    firstConsecutiveFailDate: v.pipe(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
)

export type Webhook = v.InferOutput<typeof WebhookSchema>

export const ErrorSchema = v.object({ code: v.string(), message: v.string() })

export type Error = v.InferOutput<typeof ErrorSchema>

export const CFValueSchema = v.partial(v.object({ number: v.string() }))

export type CFValue = v.InferOutput<typeof CFValueSchema>

export const CustomFieldItemValueSchema = v.partial(v.object({ value: v.object({}) }))

export type CustomFieldItemValue = v.InferOutput<typeof CustomFieldItemValueSchema>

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
  param: v.object({ id: TrelloIDSchema }),
  query: v.object({
    display: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    entities: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    fields: v.optional(v.string(), 'all'),
    member: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    member_fields: v.optional(v.string(), 'avatarHash,fullName,initials,username'),
    memberCreator: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    memberCreator_fields: v.optional(v.string(), 'avatarHash,fullName,initials,username'),
  }),
})

export const putActionsIdHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
  query: v.object({ text: v.string() }),
})

export const deleteActionsIdHandler = defineHandler({ param: v.object({ id: TrelloIDSchema }) })

export const getActionsIdFieldHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema, field: ActionFieldsSchema }),
  response: ActionSchema,
})

export const getActionsIdBoardHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
  query: v.partial(v.object({ fields: BoardFieldsSchema })),
  response: BoardSchema,
})

export const getActionsIdCardHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
  query: v.object({ fields: v.optional(CardFieldsSchema, 'all') }),
  response: CardSchema,
})

export const getActionsIdListHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
  query: v.object({ fields: v.optional(ListFieldsSchema, 'all') }),
  response: TrelloListSchema,
})

export const getActionsIdMemberHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
  query: v.object({ fields: v.optional(MemberFieldsSchema, 'all') }),
  response: MemberSchema,
})

export const getActionsIdMemberCreatorHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
  query: v.object({ fields: v.optional(MemberFieldsSchema, 'all') }),
  response: MemberSchema,
})

export const getActionsIdOrganizationHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
  query: v.object({ fields: v.optional(OrganizationFieldsSchema, 'all') }),
  response: OrganizationSchema,
})

export const putActionsIdTextHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
  query: v.object({ value: v.string() }),
})

export const getActionsIdActionReactionsHandler = defineHandler({
  param: v.object({ idAction: TrelloIDSchema }),
  query: v.object({
    member: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    emoji: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
})

export const postActionsIdActionReactionsHandler = defineHandler({
  param: v.object({ idAction: TrelloIDSchema }),
  json: v.partial(
    v.object({
      shortName: v.pipe(
        v.string(),
        v.description('The primary `shortName` of the emoji to add. See [/emoji](#emoji)'),
      ),
      skinVariation: v.pipe(
        v.string(),
        v.description('The `skinVariation` of the emoji to add. See [/emoji](#emoji)'),
      ),
      native: v.pipe(
        v.string(),
        v.description('The emoji to add as a native unicode emoji. See [/emoji](#emoji)'),
      ),
      unified: v.pipe(
        v.string(),
        v.description('The `unified` value of the emoji to add. See [/emoji](#emoji)'),
      ),
    }),
  ),
})

export const getActionsIdActionReactionsIdHandler = defineHandler({
  param: v.object({ idAction: TrelloIDSchema, id: TrelloIDSchema }),
  query: v.object({
    member: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    emoji: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
})

export const deleteActionsIdActionReactionsIdHandler = defineHandler({
  param: v.object({ idAction: TrelloIDSchema, id: TrelloIDSchema }),
})

export const getActionsIdActionReactionsSummaryHandler = defineHandler({
  param: v.object({ idAction: TrelloIDSchema }),
})

export const getApplicationsKeyComplianceHandler = defineHandler({
  param: v.object({ key: v.string() }),
})

export const getBatchHandler = defineHandler({ query: v.object({ urls: v.string() }) })

export const getBoardsIdMembershipsHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
  query: v.object({
    filter: v.optional(v.picklist(['admins', 'all', 'none', 'normal']), 'all'),
    activity: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    orgMemberType: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    member: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    member_fields: v.optional(MemberFieldsSchema, 'fullname,username'),
  }),
  response: MembershipsSchema,
})

export const getBoardsIdHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
  query: v.object({
    actions: v.optional(v.string(), 'all'),
    boardStars: v.optional(v.string(), 'none'),
    cards: v.optional(v.string(), 'none'),
    card_pluginData: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    checklists: v.optional(v.string(), 'none'),
    customFields: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    fields: v.optional(
      v.string(),
      'name,desc,descData,closed,idOrganization,pinned,url,shortUrl,prefs,labelNames',
    ),
    labels: v.optional(v.string()),
    lists: v.optional(v.string(), 'open'),
    members: v.optional(v.string(), 'none'),
    memberships: v.optional(v.string(), 'none'),
    pluginData: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    organization: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    organization_pluginData: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    myPrefs: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    tags: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: BoardSchema,
})

export const putBoardsIdHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
  query: v.partial(
    v.object({
      name: v.string(),
      desc: v.string(),
      closed: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      subscribed: TrelloIDSchema,
      idOrganization: v.string(),
      'prefs/permissionLevel': v.string(),
      'prefs/selfJoin': v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'prefs/cardCovers': v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'prefs/hideVotes': v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'prefs/invitations': v.string(),
      'prefs/voting': v.string(),
      'prefs/comments': v.string(),
      'prefs/background': v.string(),
      'prefs/cardAging': v.string(),
      'prefs/calendarFeedEnabled': v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
})

export const deleteBoardsIdHandler = defineHandler({ param: v.object({ id: v.string() }) })

export const getBoardsIdFieldHandler = defineHandler({
  param: v.object({ id: v.string(), field: v.string() }),
})

export const getBoardsBoardIdActionsHandler = defineHandler({
  param: v.object({ boardId: v.string() }),
  query: v.object({
    fields: v.optional(
      v.partial(
        v.object({
          id: TrelloIDSchema,
          idMemberCreator: TrelloIDSchema,
          data: v.partial(
            v.object({
              text: v.pipe(v.string(), v.metadata({ examples: ['Can never go wrong with bowie'] })),
              card: v.partial(
                v.object({
                  id: TrelloIDSchema,
                  name: v.pipe(v.string(), v.metadata({ examples: ['Bowie'] })),
                  idShort: v.pipe(
                    v.pipe(
                      v.string(),
                      v.regex(/^-?(?:0|[1-9]\d*)$/),
                      v.metadata({ type: 'integer' }),
                      v.transform((input) => Number(input)),
                      v.number(),
                      v.safeInteger(),
                    ),
                    v.metadata({ examples: [7] }),
                  ),
                  shortLink: v.pipe(v.string(), v.metadata({ examples: ['3CsPkqOF'] })),
                }),
              ),
              board: v.partial(
                v.object({
                  id: TrelloIDSchema,
                  name: v.pipe(v.string(), v.metadata({ examples: ['Mullets'] })),
                  shortLink: v.pipe(v.string(), v.metadata({ examples: ['3CsPkqOF'] })),
                }),
              ),
              list: v.partial(
                v.object({
                  id: TrelloIDSchema,
                  name: v.pipe(v.string(), v.metadata({ examples: ['Amazing'] })),
                }),
              ),
            }),
          ),
          type: v.pipe(v.string(), v.metadata({ examples: ['commentCard'] })),
          date: v.pipe(
            v.pipe(
              v.string(),
              v.regex(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ),
            v.metadata({ examples: ['2020-03-09T19:41:51.396Z'] }),
          ),
          limits: v.partial(
            v.object({
              reactions: v.partial(
                v.object({
                  perAction: v.partial(
                    v.object({
                      status: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
                      disableAt: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          v.metadata({ type: 'number' }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.finite(),
                        ),
                        v.metadata({ examples: [1000] }),
                      ),
                      warnAt: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          v.metadata({ type: 'number' }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.finite(),
                        ),
                        v.metadata({ examples: [900] }),
                      ),
                    }),
                  ),
                  uniquePerAction: v.partial(
                    v.object({
                      status: v.pipe(v.string(), v.metadata({ examples: ['ok'] })),
                      disableAt: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          v.metadata({ type: 'number' }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.finite(),
                        ),
                        v.metadata({ examples: [1000] }),
                      ),
                      warnAt: v.pipe(
                        v.pipe(
                          v.string(),
                          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                          v.metadata({ type: 'number' }),
                          v.transform((input) => Number(input)),
                          v.number(),
                          v.finite(),
                        ),
                        v.metadata({ examples: [900] }),
                      ),
                    }),
                  ),
                }),
              ),
            }),
          ),
          display: v.partial(
            v.object({
              translationKey: v.pipe(
                v.string(),
                v.metadata({ examples: ['action_comment_on_card'] }),
              ),
              entities: v.partial(
                v.object({
                  contextOn: v.partial(
                    v.object({
                      type: v.pipe(v.string(), v.metadata({ examples: ['translatable'] })),
                      translationKey: v.pipe(v.string(), v.metadata({ examples: ['action_on'] })),
                      hideIfContext: v.pipe(
                        v.string(),
                        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                      ),
                      idContext: TrelloIDSchema,
                    }),
                  ),
                  card: v.partial(
                    v.object({
                      type: v.pipe(v.string(), v.metadata({ examples: ['card'] })),
                      hideIfContext: v.pipe(
                        v.string(),
                        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                      ),
                      id: TrelloIDSchema,
                      shortLink: v.pipe(v.string(), v.metadata({ examples: ['3CsPkqOF'] })),
                      text: v.pipe(v.string(), v.metadata({ examples: ['Bowie'] })),
                    }),
                  ),
                  comment: v.partial(
                    v.object({
                      type: v.pipe(v.string(), v.metadata({ examples: ['comment'] })),
                      text: v.pipe(
                        v.string(),
                        v.metadata({ examples: ['Can never go wrong with bowie'] }),
                      ),
                    }),
                  ),
                  memberCreator: v.partial(
                    v.object({
                      type: v.pipe(v.string(), v.metadata({ examples: ['member'] })),
                      id: TrelloIDSchema,
                      username: v.pipe(v.string(), v.metadata({ examples: ['bobloblaw'] })),
                      text: v.pipe(v.string(), v.metadata({ examples: ['Bob Loblaw (World)'] })),
                    }),
                  ),
                }),
              ),
            }),
          ),
          memberCreator: v.partial(
            v.object({
              id: v.pipe(TrelloIDSchema, v.metadata({ examples: ['5b02e7f4e1facdc393169f9d'] })),
              activityBlocked: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                  v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
                ),
                v.metadata({ examples: [false] }),
              ),
              avatarHash: v.pipe(
                v.string(),
                v.metadata({ examples: ['db2adf80c2e6c26b76e1f10400eb4c45'] }),
              ),
              avatarUrl: v.pipe(
                v.pipe(v.string(), v.url()),
                v.metadata({
                  examples: [
                    'https://trello-members.s3.amazonaws.com/5b02e7f4e1facdc393169f9d/db2adf80c2e6c26b76e1f10400eb4c45',
                  ],
                }),
              ),
              fullName: v.pipe(v.string(), v.metadata({ examples: ['Bob Loblaw (Trello)'] })),
              idMemberReferrer: v.pipe(
                v.nullable(TrelloIDSchema),
                v.metadata({ examples: [null] }),
              ),
              initials: v.pipe(v.string(), v.metadata({ examples: ['BL'] })),
              username: v.pipe(v.string(), v.metadata({ examples: ['bobloblaw'] })),
            }),
          ),
        }),
      ),
    ),
    filter: v.optional(v.string()),
    format: v.optional(v.string(), 'list'),
    idModels: v.optional(v.string()),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
    member: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    member_fields: v.optional(
      v.string(),
      'activityBlocked,avatarHash,avatarUrl,fullName,idMemberReferrer,initials,nonPublic,nonPublicAvailable,username',
    ),
    memberCreator: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    memberCreator_fields: v.optional(
      v.string(),
      'activityBlocked,avatarHash,avatarUrl,fullName,idMemberReferrer,initials,nonPublic,nonPublicAvailable,username',
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number' }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    reactions: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    before: v.optional(v.string()),
    since: v.optional(v.string()),
  }),
})

export const getBoardsBoardIdBoardStarsHandler = defineHandler({
  param: v.object({ boardId: v.string() }),
  query: v.object({ filter: v.optional(v.string(), 'mine') }),
  response: v.array(v.union([BoardStarsSchema])),
})

export const getBoardsIdChecklistsHandler = defineHandler({ param: v.object({ id: v.string() }) })

export const getBoardsIdCardsHandler = defineHandler({ param: v.object({ id: v.string() }) })

export const getBoardsIdCardsFilterHandler = defineHandler({
  param: v.object({
    id: v.string(),
    filter: v.picklist(['all', 'closed', 'complete', 'incomplete', 'none', 'open', 'visible']),
  }),
})

export const getBoardsIdCustomFieldsHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
  response: v.array(CustomFieldSchema),
})

export const getBoardsIdLabelsHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
  query: v.object({
    fields: v.optional(LabelSchema),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 0, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(0),
          v.maxValue(1000),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
  }),
})

export const postBoardsIdLabelsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({ name: v.string(), color: v.string() }),
})

export const getBoardsIdListsHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
  query: v.object({
    cards: v.optional(ViewFilterSchema),
    card_fields: v.optional(v.string(), 'all'),
    filter: v.optional(ViewFilterSchema),
    fields: v.optional(v.string(), 'all'),
  }),
  response: v.array(TrelloListSchema),
})

export const postBoardsIdListsHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
  query: v.object({ name: v.string(), pos: v.optional(v.string(), 'top') }),
  response: TrelloListSchema,
})

export const getBoardsIdListsFilterHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema, filter: ViewFilterSchema }),
})

export const getBoardsIdMembersHandler = defineHandler({ param: v.object({ id: TrelloIDSchema }) })

export const putBoardsIdMembersHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
  query: v.object({
    email: v.pipe(v.string(), v.email()),
    type: v.optional(v.picklist(['admin', 'normal', 'observer']), 'normal'),
  }),
  json: v.partial(
    v.object({
      fullName: v.pipe(
        v.string(),
        v.description(
          'The full name of the user to as a member of the board. Must have a length of at least 1 and cannot begin nor end with a space.',
        ),
      ),
    }),
  ),
})

export const putBoardsIdMembersIdMemberHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema, idMember: TrelloIDSchema }),
  query: v.object({
    type: v.picklist(['admin', 'normal', 'observer']),
    allowBillableGuest: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
})

export const deleteBoardsIdMembersIdMemberHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema, idMember: TrelloIDSchema }),
})

export const putBoardsIdMembershipsIdMembershipHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema, idMembership: TrelloIDSchema }),
  query: v.object({
    type: v.picklist(['admin', 'normal', 'observer']),
    member_fields: v.optional(
      v.picklist([
        'all',
        'avatarHash',
        'bio',
        'bioData',
        'confirmed',
        'fullName',
        'idPremOrgsAdmin',
        'initials',
        'memberType',
        'products',
        'status',
        'url',
        'username',
      ]),
    ),
  }),
})

export const putBoardsIdMyPrefsEmailPositionHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
  query: v.object({ value: v.picklist(['bottom', 'top']) }),
})

export const putBoardsIdMyPrefsIdEmailListHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
  query: v.object({ value: TrelloIDSchema }),
})

export const putBoardsIdMyPrefsShowSidebarHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
  query: v.object({
    value: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    ),
  }),
})

export const putBoardsIdMyPrefsShowSidebarActivityHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
  query: v.object({
    value: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    ),
  }),
})

export const putBoardsIdMyPrefsShowSidebarBoardActionsHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
  query: v.object({
    value: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    ),
  }),
})

export const putBoardsIdMyPrefsShowSidebarMembersHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
  query: v.object({
    value: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    ),
  }),
})

export const postBoardsIndexHandler = defineHandler({
  query: v.object({
    name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(16384)),
    defaultLabels: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    defaultLists: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    desc: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(16384))),
    idOrganization: v.optional(TrelloIDSchema),
    idBoardSource: v.optional(TrelloIDSchema),
    keepFromSource: v.optional(v.picklist(['cards', 'none']), 'none'),
    powerUps: v.optional(v.picklist(['all', 'calendar', 'cardAging', 'recap', 'voting'])),
    prefs_permissionLevel: v.optional(v.picklist(['org', 'private', 'public']), 'private'),
    prefs_voting: v.optional(
      v.picklist(['disabled', 'members', 'observers', 'org', 'public']),
      'disabled',
    ),
    prefs_comments: v.optional(
      v.picklist(['disabled', 'members', 'observers', 'org', 'public']),
      'members',
    ),
    prefs_invitations: v.optional(v.picklist(['members', 'admins']), 'members'),
    prefs_selfJoin: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    prefs_cardCovers: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    prefs_background: v.optional(
      v.picklist(['blue', 'orange', 'green', 'red', 'purple', 'pink', 'lime', 'sky', 'grey']),
      'blue',
    ),
    prefs_cardAging: v.optional(v.picklist(['pirate', 'regular']), 'regular'),
  }),
})

export const postBoardsIdCalendarKeyGenerateHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
})

export const postBoardsIdEmailKeyGenerateHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
})

export const postBoardsIdIdTagsHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
  query: v.object({ value: TrelloIDSchema }),
})

export const postBoardsIdMarkAsViewedHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
})

export const getBoardsIdBoardPluginsHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
  response: v.array(PluginSchema),
})

export const postBoardsIdBoardPluginsHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
  query: v.partial(v.object({ idPlugin: TrelloIDSchema })),
})

export const deleteBoardsIdBoardPluginsIdPluginHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema, idPlugin: TrelloIDSchema }),
})

export const getBoardsIdPluginsHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
  query: v.object({ filter: v.optional(v.picklist(['enabled', 'available']), 'enabled') }),
  response: PluginSchema,
})

export const postBoardsIdExportsHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
  query: v.object({
    attachments: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    attachment_age: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', minimum: 0, maximum: 3650 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(0),
          v.maxValue(3650),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
  }),
  response: ExportSchema,
})

export const getBoardsIdExportsIdExportHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema, idExport: TrelloIDSchema }),
  response: ExportSchema,
})

export const deleteBoardsIdExportsIdExportHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema, idExport: TrelloIDSchema }),
})

export const getBoardsIdExportsIdExportDownloadHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema, idExport: TrelloIDSchema }),
})

export const getBoardsIdExportsMostRecentHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
  response: ExportSchema,
})

export const postCardsHandler = defineHandler({
  query: v.object({
    name: v.optional(v.string()),
    desc: v.optional(v.string()),
    pos: v.optional(
      v.union([
        v.picklist(['top', 'bottom']),
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', minimum: 0, maximum: 3.4028234663852886e38 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
          v.minValue(0),
        ),
      ]),
    ),
    due: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    start: v.optional(
      v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
    ),
    dueComplete: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    idList: TrelloIDSchema,
    idMembers: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.union([TrelloIDSchema])),
      ),
    ),
    idLabels: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.union([TrelloIDSchema])),
      ),
    ),
    urlSource: v.optional(v.pipe(v.string(), v.url())),
    fileSource: v.optional(v.file()),
    mimeType: v.optional(v.string()),
    idCardSource: v.optional(TrelloIDSchema),
    keepFromSource: v.optional(
      v.picklist([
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
      ]),
      'all',
    ),
    address: v.optional(v.string()),
    locationName: v.optional(v.string()),
    coordinates: v.optional(v.string()),
    cardRole: v.optional(v.nullable(v.picklist(['separator', 'board', 'mirror', 'link']))),
  }),
  response: CardSchema,
})

export const getCardsIdHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
  query: v.object({
    fields: v.optional(v.string()),
    actions: v.optional(v.string()),
    attachments: v.optional(
      v.union([
        v.literal('cover'),
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ]),
      'false',
    ),
    attachment_fields: v.optional(v.string(), 'all'),
    members: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    member_fields: v.optional(v.string()),
    membersVoted: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    memberVoted_fields: v.optional(v.string()),
    checkItemStates: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    checklists: v.optional(v.string(), 'none'),
    checklist_fields: v.optional(v.string(), 'all'),
    board: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    board_fields: v.optional(v.string()),
    list: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    pluginData: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    stickers: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    sticker_fields: v.optional(v.string(), 'all'),
    customFieldItems: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: CardSchema,
})

export const putCardsIdHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
  query: v.partial(
    v.object({
      name: v.string(),
      desc: v.string(),
      closed: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      idMembers: TrelloIDSchema,
      idAttachmentCover: TrelloIDSchema,
      idList: TrelloIDSchema,
      idLabels: TrelloIDSchema,
      idBoard: TrelloIDSchema,
      pos: v.union([
        v.picklist(['top', 'bottom']),
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({
            type: 'number',
            minimum: -3.4028234663852886e38,
            maximum: 3.4028234663852886e38,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
      ]),
      due: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      start: v.nullable(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      dueComplete: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      subscribed: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      address: v.string(),
      locationName: v.string(),
      coordinates: v.string(),
      cover: v.partial(
        v.object({
          value: v.pipe(
            v.partial(
              v.object({
                color: v.pipe(
                  v.picklist([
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
                  ]),
                  v.description(
                    'One of: `pink, yellow, lime, blue, black, orange, red, purple, sky, green`',
                  ),
                  v.metadata({ examples: ['pink'] }),
                ),
                brightness: v.pipe(
                  v.picklist(['dark', 'light']),
                  v.description(
                    'Determines whether the text on the cover should be dark or light. Setting it to `light` will make the text on the card cover dark. And vice versa, setting it to dark will make the text on the card cover light',
                  ),
                ),
                url: v.pipe(
                  v.pipe(v.string(), v.url()),
                  v.description(
                    'Used if making an image the cover. Only Unsplash URLs (https://images.unsplash.com/) work.',
                  ),
                ),
              }),
            ),
            v.description(
              "An object containing information regarding the card's cover \n `brightness` can be sent alongside any of the other parameters, but all of the other parameters are mutually exclusive; you can not have the cover be a color and an `idAttachment` at the same time.",
            ),
          ),
        }),
      ),
    }),
  ),
  response: CardSchema,
})

export const deleteCardsIdHandler = defineHandler({ param: v.object({ id: TrelloIDSchema }) })

export const getCardsIdFieldHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema, field: CardFieldsSchema }),
  response: CardSchema,
})

export const getCardsIdActionsHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
  query: v.object({
    filter: v.optional(v.string(), 'commentCard, updateCard:idList'),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', maximum: 19 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.maxValue(19),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
  }),
  response: v.array(ActionSchema),
})

export const getCardsIdAttachmentsHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
  query: v.object({
    fields: v.optional(v.string(), 'all'),
    filter: v.optional(v.string(), 'false'),
  }),
  response: v.array(v.union([AttachmentSchema])),
})

export const postCardsIdAttachmentsHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
  query: v.object({
    name: v.optional(v.string()),
    file: v.optional(v.file()),
    mimeType: v.optional(v.string()),
    url: v.optional(v.string()),
    setCover: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: v.array(v.union([AttachmentSchema])),
})

export const getCardsIdAttachmentsIdAttachmentHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema, idAttachment: TrelloIDSchema }),
  query: v.object({
    fields: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(v.union([AttachmentFieldsSchema])),
      ),
      ['all'],
    ),
  }),
  response: v.array(v.union([AttachmentSchema])),
})

export const deleteCardsIdAttachmentsIdAttachmentHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema, idAttachment: TrelloIDSchema }),
})

export const getCardsIdBoardHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
  query: v.object({ fields: v.optional(v.string(), 'all') }),
})

export const getCardsIdCheckItemStatesHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
  query: v.object({ fields: v.optional(v.string(), 'all') }),
})

export const getCardsIdChecklistsHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
  query: v.object({
    checkItems: v.optional(v.picklist(['all', 'none']), 'all'),
    checkItem_fields: v.optional(
      v.picklist(['name', 'nameData', 'pos', 'state', 'type', 'due', 'dueReminder', 'idMember']),
    ),
    filter: v.optional(v.picklist(['all', 'none']), 'all'),
    fields: v.optional(v.picklist(['all', 'name', 'nameData', 'pos', 'state', 'type']), 'all'),
  }),
})

export const postCardsIdChecklistsHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
  query: v.partial(
    v.object({ name: v.string(), idChecklistSource: TrelloIDSchema, pos: v.string() }),
  ),
})

export const getCardsIdCheckItemIdCheckItemHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema, idCheckItem: TrelloIDSchema }),
  query: v.object({
    fields: v.optional(v.string(), 'name,nameData,pos,state,due,dueReminder,idMember'),
  }),
})

export const putCardsIdCheckItemIdCheckItemHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema, idCheckItem: TrelloIDSchema }),
  query: v.partial(
    v.object({
      name: v.string(),
      state: v.picklist(['complete', 'incomplete']),
      idChecklist: TrelloIDSchema,
      pos: v.union([
        v.picklist(['top', 'bottom']),
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
          v.metadata({ examples: [1293.5] }),
        ),
      ]),
      due: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
      dueReminder: v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
      ),
      idMember: TrelloIDSchema,
    }),
  ),
})

export const deleteCardsIdCheckItemIdCheckItemHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema, idCheckItem: TrelloIDSchema }),
})

export const getCardsIdListHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
  query: v.object({ fields: v.optional(v.string(), 'all') }),
})

export const getCardsIdMembersHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
  query: v.object({ fields: v.optional(v.string(), 'avatarHash,fullName,initials,username') }),
})

export const getCardsIdMembersVotedHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
  query: v.object({ fields: v.optional(v.string(), 'avatarHash,fullName,initials,username') }),
})

export const postCardsIdMembersVotedHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
  query: v.object({ value: TrelloIDSchema }),
})

export const getCardsIdPluginDataHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
})

export const getCardsIdStickersHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
  query: v.object({ fields: v.optional(v.string(), 'all') }),
})

export const postCardsIdStickersHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
  query: v.object({
    image: v.string(),
    top: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number', minimum: -60, maximum: 100 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
      v.minValue(-60),
      v.maxValue(100),
    ),
    left: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number', minimum: -60, maximum: 100 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
      v.minValue(-60),
      v.maxValue(100),
    ),
    zIndex: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    rotate: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', minimum: 0, maximum: 360 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
          v.minValue(0),
          v.maxValue(360),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
  }),
})

export const getCardsIdStickersIdStickerHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema, idSticker: TrelloIDSchema }),
  query: v.object({ fields: v.optional(v.string(), 'all') }),
})

export const putCardsIdStickersIdStickerHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema, idSticker: TrelloIDSchema }),
  query: v.object({
    top: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number', minimum: -60, maximum: 100 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
      v.minValue(-60),
      v.maxValue(100),
    ),
    left: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      v.metadata({ type: 'number', minimum: -60, maximum: 100 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.finite(),
      v.minValue(-3.4028234663852886e38),
      v.maxValue(3.4028234663852886e38),
      v.minValue(-60),
      v.maxValue(100),
    ),
    zIndex: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer' }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
    ),
    rotate: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', minimum: 0, maximum: 360 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
          v.minValue(0),
          v.maxValue(360),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
  }),
})

export const deleteCardsIdStickersIdStickerHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema, idSticker: TrelloIDSchema }),
})

export const putCardsIdActionsIdActionCommentsHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema, idAction: TrelloIDSchema }),
  query: v.object({ text: v.string() }),
})

export const deleteCardsIdActionsIdActionCommentsHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema, idAction: TrelloIDSchema }),
})

export const putCardsIdCardCustomFieldIdCustomFieldItemHandler = defineHandler({
  param: v.object({ idCard: TrelloIDSchema, idCustomField: TrelloIDSchema }),
  json: v.union([
    v.partial(
      v.object({
        value: v.pipe(
          v.partial(
            v.object({
              text: v.string(),
              checked: v.boolean(),
              date: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                  ),
                ),
                v.metadata({ examples: ['2018-03-13T16:00:00.000Z'] }),
              ),
              number: v.pipe(v.string(), v.metadata({ examples: ['2154'] })),
            }),
          ),
          v.description(
            "An object containing the key and value to set for the card's Custom Field value. The key used to set the value should match the type of Custom Field defined.",
          ),
        ),
      }),
    ),
    v.partial(
      v.object({
        idValue: v.pipe(
          TrelloIDSchema,
          v.description('The ID of the option for the list type Custom Field'),
        ),
      }),
    ),
  ]),
})

export const putCardsIdCardCustomFieldsHandler = defineHandler({
  json: v.partial(
    v.object({
      customFieldItems: v.pipe(
        v.array(
          v.partial(
            v.object({
              idCustomField: v.pipe(
                v.any(),
                v.description('The ID of the Custom Field'),
                v.metadata({ examples: ['5abbe4b7ddc1b351ef961414'] }),
              ),
              value: v.pipe(
                v.partial(
                  v.object({
                    text: v.string(),
                    checked: v.boolean(),
                    date: v.pipe(
                      v.pipe(
                        v.string(),
                        v.regex(
                          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                        ),
                      ),
                      v.metadata({ examples: ['2018-03-13T16:00:00.000Z'] }),
                    ),
                    number: v.pipe(v.string(), v.metadata({ examples: ['2154'] })),
                  }),
                ),
                v.description(
                  "An object containing the key and value to set for the card's Custom Field value. The key used to set the value should match the type of Custom Field defined. This is optional if Custom Field is list type.",
                ),
              ),
              idValue: v.pipe(
                v.any(),
                v.description(
                  'The ID of the option for the list type Custom Field. This is optional if Custom Field is not list type.',
                ),
                v.metadata({ examples: ['5abbe4b7ddc1b351ef961414'] }),
              ),
            }),
          ),
        ),
        v.description(
          'An array of objects containing the custom field ID, key and value, and ID of list type option.',
        ),
      ),
    }),
  ),
})

export const getCardsIdCustomFieldItemsHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
  response: v.array(CustomFieldItemsSchema),
})

export const postCardsIdActionsCommentsHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
  query: v.object({ text: v.string() }),
  response: ActionSchema,
})

export const postCardsIdIdLabelsHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
  query: v.partial(v.object({ value: TrelloIDSchema })),
})

export const postCardsIdIdMembersHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
  query: v.partial(v.object({ value: TrelloIDSchema })),
})

export const postCardsIdLabelsHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
  query: v.object({ color: v.string(), name: v.optional(v.string()) }),
})

export const postCardsIdMarkAssociatedNotificationsReadHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
})

export const deleteCardsIdIdLabelsIdLabelHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema, idLabel: TrelloIDSchema }),
})

export const deleteCardsIdIdMembersIdMemberHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema, idMember: TrelloIDSchema }),
})

export const deleteCardsIdMembersVotedIdMemberHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema, idMember: TrelloIDSchema }),
})

export const putCardsIdCardChecklistIdChecklistCheckItemIdCheckItemHandler = defineHandler({
  param: v.object({
    idCard: TrelloIDSchema,
    idCheckItem: TrelloIDSchema,
    idChecklist: TrelloIDSchema,
  }),
  query: v.partial(
    v.object({
      pos: v.union([
        v.picklist(['top', 'bottom']),
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
          v.metadata({ examples: [1293.5] }),
        ),
      ]),
    }),
  ),
  response: CheckItemSchema,
})

export const deleteCardsIdChecklistsIdChecklistHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema, idChecklist: TrelloIDSchema }),
})

export const postChecklistsHandler = defineHandler({
  query: v.object({
    idCard: TrelloIDSchema,
    name: v.optional(v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(16384))),
    pos: v.optional(
      v.union([
        v.picklist(['top', 'bottom']),
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
          v.metadata({ examples: [1293.5] }),
        ),
      ]),
    ),
    idChecklistSource: v.optional(TrelloIDSchema),
  }),
})

export const getChecklistsIdHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
  query: v.object({
    cards: v.optional(v.picklist(['all', 'closed', 'none', 'open', 'visible']), 'none'),
    checkItems: v.optional(v.picklist(['all', 'none']), 'all'),
    checkItem_fields: v.optional(
      v.picklist([
        'all',
        'name',
        'nameData',
        'pos',
        'state',
        'type',
        'due',
        'dueReminder',
        'idMember',
      ]),
    ),
    fields: v.optional(v.string(), 'all'),
  }),
})

export const putChecklistsIdHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
  query: v.partial(
    v.object({
      name: v.string(),
      pos: v.union([
        v.picklist(['top', 'bottom']),
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
          v.metadata({ examples: [1293.5] }),
        ),
      ]),
    }),
  ),
})

export const deleteChecklistsIdHandler = defineHandler({ param: v.object({ id: TrelloIDSchema }) })

export const getChecklistsIdFieldHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema, field: v.picklist(['name', 'pos']) }),
})

export const putChecklistsIdFieldHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema, field: v.picklist(['name', 'pos']) }),
  query: v.object({
    value: v.union([
      v.union([
        v.picklist(['top', 'bottom']),
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
          v.metadata({ examples: [1293.5] }),
        ),
      ]),
      TrelloIDSchema,
    ]),
  }),
})

export const getChecklistsIdBoardHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
  query: v.object({ fields: v.optional(v.picklist(['all', 'name']), 'all') }),
})

export const getChecklistsIdCardsHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
})

export const getChecklistsIdCheckItemsHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
  query: v.object({
    filter: v.optional(v.picklist(['all', 'none']), 'all'),
    fields: v.optional(
      v.picklist([
        'all',
        'name',
        'nameData',
        'pos',
        'state',
        'type',
        'due',
        'dueReminder',
        'idMember',
      ]),
    ),
  }),
})

export const postChecklistsIdCheckItemsHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
  query: v.object({
    name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(16384)),
    pos: v.optional(
      v.union([
        v.picklist(['top', 'bottom']),
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
          v.metadata({ examples: [1293.5] }),
        ),
      ]),
      'bottom',
    ),
    checked: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    due: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
    dueReminder: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === 'null' ? null : input)),
        v.nullable(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({ type: 'number' }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
          ),
        ),
      ),
    ),
    idMember: v.optional(TrelloIDSchema),
  }),
})

export const getChecklistsIdCheckItemsIdCheckItemHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema, idCheckItem: TrelloIDSchema }),
  query: v.partial(
    v.object({
      fields: v.picklist([
        'all',
        'name',
        'nameData',
        'pos',
        'state',
        'type',
        'due',
        'dueReminder',
        'idMember',
      ]),
    }),
  ),
})

export const deleteChecklistsIdCheckItemsIdCheckItemHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema, idCheckItem: TrelloIDSchema }),
})

export const postCustomFieldsHandler = defineHandler({
  json: v.object({
    idModel: v.pipe(
      TrelloIDSchema,
      v.description(
        'The ID of the model for which the Custom Field is being defined. This should always be the ID of a board.',
      ),
    ),
    modelType: v.pipe(
      v.literal('board'),
      v.description(
        'The type of model that the Custom Field is being defined on. This should always be `board`.',
      ),
    ),
    name: v.pipe(v.string(), v.description('The name of the Custom Field')),
    type: v.pipe(
      v.picklist(['checkbox', 'list', 'number', 'text', 'date']),
      v.description('The type of Custom Field to create.'),
    ),
    options: v.optional(v.pipe(v.string(), v.description('If the type is `checkbox` '))),
    pos: v.pipe(PosStringOrNumberSchema, v.description('')),
    display_cardFront: v.pipe(
      v.optional(v.boolean(), true),
      v.description('Whether this Custom Field should be shown on the front of Cards'),
    ),
  }),
  response: CustomFieldSchema,
})

export const getCustomFieldsIdHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
  response: CustomFieldSchema,
})

export const putCustomFieldsIdHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
  json: v.partial(
    v.object({
      name: v.pipe(v.string(), v.description('The name of the Custom Field')),
      pos: PosStringOrNumberSchema,
      'display/cardFront': v.pipe(
        v.boolean(),
        v.description('Whether to display this custom field on the front of cards'),
      ),
    }),
  ),
  response: CustomFieldSchema,
})

export const deleteCustomFieldsIdHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
})

export const getCustomFieldsIdOptionsHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
})

export const postCustomFieldsIdOptionsHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
})

export const getCustomFieldsIdOptionsIdCustomFieldOptionHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema, idCustomFieldOption: TrelloIDSchema }),
})

export const deleteCustomFieldsIdOptionsIdCustomFieldOptionHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema, idCustomFieldOption: TrelloIDSchema }),
})

export const getEmojiHandler = defineHandler({
  query: v.object({
    locale: v.optional(v.string()),
    spritesheets: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: EmojiSchema,
})

export const getEnterprisesIdHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
  query: v.object({
    fields: v.optional(v.string(), 'all'),
    members: v.optional(v.string(), 'none'),
    member_fields: v.optional(v.string(), 'avatarHash, fullName, initials, username'),
    member_filter: v.optional(v.string(), 'none'),
    member_sort: v.optional(v.string()),
    member_sortBy: v.optional(v.string(), 'none'),
    member_sortOrder: v.optional(v.string(), 'id'),
    member_startIndex: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '1',
      ),
      v.metadata({ default: 1 }),
    ),
    member_count: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    organizations: v.optional(v.string(), 'none'),
    organization_fields: v.optional(v.string(), 'none'),
    organization_paid_accounts: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    organization_memberships: v.optional(v.string(), 'none'),
  }),
  response: EnterpriseSchema,
})

export const getEnterprisesIdAuditlogHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
  response: v.array(EnterpriseAuditLogSchema),
})

export const getEnterprisesIdAdminsHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
  query: v.object({ fields: v.optional(v.string(), 'fullName, userName') }),
  response: EnterpriseAdminSchema,
})

export const getEnterprisesIdSignupUrlHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
  query: v.object({
    authenticate: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    confirmationAccepted: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    returnUrl: v.optional(v.nullable(v.pipe(v.string(), v.url())), null),
    tosAccepted: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: v.partial(v.object({ signupUrl: v.string() })),
})

export const getEnterprisesIdMembersQueryHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
  query: v.object({
    licensed: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    deactivated: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    collaborator: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    managed: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
    admin: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    activeSince: v.optional(v.string(), 'none'),
    inactiveSince: v.optional(v.string(), 'none'),
    search: v.optional(v.string(), 'none'),
    cursor: v.optional(v.string(), 'none'),
  }),
  response: v.array(MembershipSchema),
})

export const getEnterprisesIdMembersHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
  query: v.object({
    fields: v.optional(v.string(), 'avatarHash, fullName, initials, username'),
    filter: v.optional(v.nullable(v.string())),
    sort: v.optional(v.string()),
    sortBy: v.optional(v.string()),
    sortOrder: v.optional(v.nullable(v.picklist(['ascending', 'descending', 'asc', 'desc'])), null),
    startIndex: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 9999 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
        v.maxValue(9999),
      ),
    ),
    count: v.optional(v.string(), 'none'),
    organization_fields: v.optional(v.string(), 'displayName'),
    board_fields: v.optional(v.string(), 'name'),
  }),
  response: v.array(MemberSchema),
})

export const getEnterprisesIdMembersIdMemberHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema, idMember: TrelloIDSchema }),
  query: v.object({
    fields: v.optional(v.string(), 'avatarHash, fullName, initials, username'),
    organization_fields: v.optional(v.string(), 'displayName'),
    board_fields: v.optional(v.string(), 'name'),
  }),
  response: MemberSchema,
})

export const getEnterprisesIdTransferrableOrganizationIdOrganizationHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema, idOrganization: TrelloIDSchema }),
  response: TransferrableOrganizationSchema,
})

export const getEnterprisesIdTransferrableBulkIdOrganizationsHandler = defineHandler({
  param: v.object({
    id: TrelloIDSchema,
    idOrganizations: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(
        v.union([
          v.partial(
            v.object({
              id: TrelloIDSchema,
              name: v.string(),
              displayName: v.pipe(v.string(), v.metadata({ examples: ['Organization Name'] })),
              dateLastActivity: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.metadata({ examples: ['2018-10-17T19:10:14.808Z'] }),
              ),
              prefs: v.partial(
                v.object({
                  boardVisibilityRestrict: v.object({}),
                  boardDeleteRestrict: v.object({}),
                  attachmentRestrictions: v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.picklist(['computer', 'trello', 'google-drive', 'box', 'onedrive', 'link']),
                    ),
                  ),
                  permissionLevel: v.pipe(
                    v.picklist(['org', 'private', 'public', 'enterprise', 'domain']),
                    v.metadata({ examples: ['private'] }),
                  ),
                }),
              ),
              idEnterprise: TrelloIDSchema,
              offering: v.pipe(v.string(), v.metadata({ examples: ['trello.enterprise'] })),
              url: v.pipe(
                v.pipe(v.string(), v.url()),
                v.metadata({ examples: ['https://trello.com/w/<name>'] }),
              ),
              idBoards: v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(TrelloIDSchema),
              ),
              memberships: v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(TrelloIDSchema),
              ),
              premiumFeatures: v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
            }),
          ),
        ]),
      ),
    ),
  }),
  response: v.array(v.union([TransferrableOrganizationSchema])),
})

export const putEnterprisesIdEnterpriseJoinRequestBulkHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
  query: v.object({
    idOrganizations: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(
        v.union([
          v.partial(
            v.object({
              id: TrelloIDSchema,
              name: v.string(),
              displayName: v.pipe(v.string(), v.metadata({ examples: ['Organization Name'] })),
              dateLastActivity: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.metadata({ examples: ['2018-10-17T19:10:14.808Z'] }),
              ),
              prefs: v.partial(
                v.object({
                  boardVisibilityRestrict: v.object({}),
                  boardDeleteRestrict: v.object({}),
                  attachmentRestrictions: v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.picklist(['computer', 'trello', 'google-drive', 'box', 'onedrive', 'link']),
                    ),
                  ),
                  permissionLevel: v.pipe(
                    v.picklist(['org', 'private', 'public', 'enterprise', 'domain']),
                    v.metadata({ examples: ['private'] }),
                  ),
                }),
              ),
              idEnterprise: TrelloIDSchema,
              offering: v.pipe(v.string(), v.metadata({ examples: ['trello.enterprise'] })),
              url: v.pipe(
                v.pipe(v.string(), v.url()),
                v.metadata({ examples: ['https://trello.com/w/<name>'] }),
              ),
              idBoards: v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(TrelloIDSchema),
              ),
              memberships: v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(TrelloIDSchema),
              ),
              premiumFeatures: v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
            }),
          ),
        ]),
      ),
    ),
  }),
})

export const getEnterprisesIdClaimableOrganizationsHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
  query: v.partial(
    v.object({
      limit: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer' }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
      ),
      cursor: v.string(),
      name: v.string(),
      activeSince: v.string(),
      inactiveSince: v.string(),
    }),
  ),
  response: ClaimableOrganizationsSchema,
})

export const getEnterprisesIdPendingOrganizationsHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
  query: v.partial(v.object({ activeSince: v.string(), inactiveSince: v.string() })),
  response: v.array(PendingOrganizationsSchema),
})

export const postEnterprisesIdTokensHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({ expiration: v.optional(v.string(), 'none') }),
})

export const getEnterprisesIdOrganizationsHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
  query: v.object({
    fields: v.optional(OrganizationFieldsSchema, 'all'),
    filter: v.optional(v.string(), 'all'),
    startIndex: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 9999 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(9999),
      ),
    ),
    count: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
        v.maxValue(100),
      ),
    ),
  }),
  response: v.array(OrganizationSchema),
})

export const putEnterprisesIdOrganizationsHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
  query: v.object({ idOrganization: v.string() }),
  response: v.array(v.union([OrganizationSchema])),
})

export const putEnterprisesIdMembersIdMemberLicensedHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema, idMember: TrelloIDSchema }),
  query: v.object({
    value: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    ),
  }),
  response: MemberSchema,
})

export const putEnterprisesIdMembersIdMemberDeactivatedHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema, idMember: TrelloIDSchema }),
  query: v.object({
    value: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    ),
    fields: v.optional(MemberFieldsSchema, 'avatarHash, fullName, initials, username'),
    organization_fields: v.optional(OrganizationFieldsSchema, 'displayName'),
    board_fields: v.optional(BoardFieldsSchema, 'name'),
  }),
})

export const putEnterprisesIdAdminsIdMemberHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema, idMember: TrelloIDSchema }),
})

export const deleteEnterprisesIdAdminsIdMemberHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema, idMember: TrelloIDSchema }),
})

export const deleteEnterprisesIdOrganizationsIdOrgHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema, idOrg: TrelloIDSchema }),
})

export const getEnterprisesIdOrganizationsBulkIdOrganizationsHandler = defineHandler({
  param: v.object({
    id: TrelloIDSchema,
    idOrganizations: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(
        v.union([
          v.partial(
            v.object({
              id: TrelloIDSchema,
              name: v.string(),
              displayName: v.pipe(v.string(), v.metadata({ examples: ['Organization Name'] })),
              dateLastActivity: v.pipe(
                v.pipe(
                  v.string(),
                  v.regex(
                    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                  ),
                ),
                v.metadata({ examples: ['2018-10-17T19:10:14.808Z'] }),
              ),
              prefs: v.partial(
                v.object({
                  boardVisibilityRestrict: v.object({}),
                  boardDeleteRestrict: v.object({}),
                  attachmentRestrictions: v.pipe(
                    v.unknown(),
                    v.transform((input) =>
                      input === undefined || Array.isArray(input) ? input : [input],
                    ),
                    v.array(
                      v.picklist(['computer', 'trello', 'google-drive', 'box', 'onedrive', 'link']),
                    ),
                  ),
                  permissionLevel: v.pipe(
                    v.picklist(['org', 'private', 'public', 'enterprise', 'domain']),
                    v.metadata({ examples: ['private'] }),
                  ),
                }),
              ),
              idEnterprise: TrelloIDSchema,
              offering: v.pipe(v.string(), v.metadata({ examples: ['trello.enterprise'] })),
              url: v.pipe(
                v.pipe(v.string(), v.url()),
                v.metadata({ examples: ['https://trello.com/w/<name>'] }),
              ),
              idBoards: v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(TrelloIDSchema),
              ),
              memberships: v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(TrelloIDSchema),
              ),
              premiumFeatures: v.pipe(
                v.unknown(),
                v.transform((input) =>
                  input === undefined || Array.isArray(input) ? input : [input],
                ),
                v.array(v.string()),
              ),
            }),
          ),
        ]),
      ),
    ),
  }),
})

export const getLabelsIdHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
  query: v.object({ fields: v.optional(v.string(), 'all') }),
})

export const putLabelsIdHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
  query: v.partial(v.object({ name: v.string(), color: ColorSchema })),
})

export const deleteLabelsIdHandler = defineHandler({ param: v.object({ id: TrelloIDSchema }) })

export const putLabelsIdFieldHandler = defineHandler({
  param: v.object({ id: v.string(), field: v.picklist(['color', 'name']) }),
  query: v.object({ value: TrelloIDSchema }),
})

export const postLabelsHandler = defineHandler({
  query: v.object({ name: v.string(), color: ColorSchema, idBoard: v.string() }),
})

export const getListsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({ fields: v.optional(v.string(), 'name,closed,idBoard,pos') }),
})

export const putListsIdHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(
    v.object({
      name: v.string(),
      closed: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      idBoard: TrelloIDSchema,
      pos: v.union([
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({
            type: 'number',
            minimum: -3.4028234663852886e38,
            maximum: 3.4028234663852886e38,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
        v.picklist(['top', 'bottom']),
      ]),
      subscribed: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
})

export const postListsHandler = defineHandler({
  query: v.object({
    name: v.string(),
    idBoard: TrelloIDSchema,
    idListSource: v.optional(TrelloIDSchema),
    pos: v.optional(
      v.union([
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({
            type: 'number',
            minimum: -3.4028234663852886e38,
            maximum: 3.4028234663852886e38,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
        v.picklist(['top', 'bottom']),
      ]),
    ),
  }),
})

export const postListsIdArchiveAllCardsHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
})

export const postListsIdMoveAllCardsHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
  query: v.object({ idBoard: TrelloIDSchema, idList: TrelloIDSchema }),
})

export const putListsIdClosedHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
  query: v.partial(v.object({ value: TrelloIDSchema })),
})

export const putListsIdIdBoardHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
  query: v.object({ value: TrelloIDSchema }),
})

export const putListsIdFieldHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema, field: v.picklist(['name', 'pos', 'subscribed']) }),
  query: v.partial(
    v.object({
      value: v.union([
        v.pipe(v.string(), v.description('The new name for the List')),
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
          v.description('The new position for the List'),
        ),
        v.pipe(v.picklist(['top', 'bottom']), v.description('The new position for the List')),
        v.pipe(
          v.string(),
          v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
        ),
      ]),
    }),
  ),
})

export const getListsIdActionsHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.partial(v.object({ filter: v.string() })),
})

export const getListsIdBoardHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({ fields: v.optional(v.string(), 'all') }),
})

export const getListsIdCardsHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
  response: v.array(CardSchema),
})

export const getMembersIdHandler = defineHandler({
  param: v.object({ id: v.union([TrelloIDSchema, v.string()]) }),
  query: v.object({
    actions: v.optional(v.string()),
    boards: v.optional(v.string()),
    boardBackgrounds: v.optional(
      v.picklist(['all', 'custom', 'default', 'none', 'premium']),
      'none',
    ),
    boardsInvited: v.optional(
      v.picklist([
        'closed',
        'members',
        'open',
        'organization',
        'pinned',
        'public',
        'starred',
        'unpinned',
      ]),
    ),
    boardsInvited_fields: v.optional(BoardFieldsSchema, 'name,closed,idOrganization,pinned'),
    boardStars: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    cards: v.optional(v.string(), 'none'),
    customBoardBackgrounds: v.optional(v.picklist(['all', 'none']), 'none'),
    customEmoji: v.optional(v.picklist(['all', 'none']), 'none'),
    customStickers: v.optional(v.picklist(['all', 'none']), 'none'),
    fields: v.optional(MemberFieldsSchema, 'all'),
    notifications: v.optional(v.string()),
    organizations: v.optional(v.picklist(['all', 'members', 'none', 'public']), 'none'),
    organization_fields: v.optional(OrganizationFieldsSchema, 'all'),
    organization_paid_account: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    organizationsInvited: v.optional(v.picklist(['all', 'members', 'none', 'public']), 'none'),
    organizationsInvited_fields: v.optional(OrganizationFieldsSchema, 'all'),
    paid_account: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    savedSearches: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    tokens: v.optional(v.picklist(['all', 'none']), 'none'),
  }),
  response: v.union([MemberSchema]),
})

export const putMembersIdHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
  query: v.partial(
    v.object({
      fullName: v.string(),
      initials: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(4)),
      username: v.string(),
      bio: v.string(),
      avatarSource: v.picklist(['gravatar', 'none', 'upload']),
      'prefs/colorBlind': v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'prefs/locale': v.string(),
      'prefs/minutesBetweenSummaries': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
    }),
  ),
  response: v.union([MemberSchema]),
})

export const getMembersIdFieldHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema, field: MemberFieldsSchema }),
  response: v.union([MemberSchema]),
})

export const getMembersIdActionsHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
  query: v.partial(v.object({ filter: v.string() })),
  response: v.array(v.union([MemberSchema])),
})

export const getMembersIdBoardBackgroundsHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
  query: v.object({
    filter: v.optional(v.picklist(['all', 'custom', 'default', 'none', 'premium']), 'all'),
  }),
  response: v.array(v.union([BoardBackgroundSchema])),
})

export const postMembersIdBoardBackgroundsHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
  query: v.object({ file: v.file() }),
  response: v.array(v.union([BoardBackgroundSchema])),
})

export const getMembersIdBoardBackgroundsIdBackgroundHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema, idBackground: TrelloIDSchema }),
  query: v.object({
    fields: v.optional(v.picklist(['all', 'brightness', 'fullSizeUrl', 'scaled', 'tile']), 'all'),
  }),
  response: BoardBackgroundSchema,
})

export const putMembersIdBoardBackgroundsIdBackgroundHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema, idBackground: TrelloIDSchema }),
  query: v.partial(
    v.object({
      brightness: v.picklist(['dark', 'light', 'unknown']),
      tile: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: BoardBackgroundSchema,
})

export const deleteMembersIdBoardBackgroundsIdBackgroundHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema, idBackground: TrelloIDSchema }),
})

export const getMembersIdBoardStarsHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
})

export const postMembersIdBoardStarsHandler = defineHandler({
  param: v.object({ id: v.union([TrelloIDSchema, v.string()]) }),
  query: v.object({
    idBoard: TrelloIDSchema,
    pos: v.union([
      v.picklist(['top', 'bottom']),
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({
            type: 'number',
            minimum: -3.4028234663852886e38,
            maximum: 3.4028234663852886e38,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
        v.metadata({ examples: [1293.5] }),
      ),
    ]),
  }),
  response: v.array(BoardStarsSchema),
})

export const getMembersIdBoardStarsIdStarHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema, idStar: TrelloIDSchema }),
  response: BoardStarsSchema,
})

export const putMembersIdBoardStarsIdStarHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema, idStar: TrelloIDSchema }),
  query: v.partial(
    v.object({
      pos: v.union([
        v.picklist(['top', 'bottom']),
        v.pipe(
          v.pipe(
            v.string(),
            v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
            v.metadata({
              type: 'number',
              minimum: -3.4028234663852886e38,
              maximum: 3.4028234663852886e38,
            }),
            v.transform((input) => Number(input)),
            v.number(),
            v.finite(),
            v.minValue(-3.4028234663852886e38),
            v.maxValue(3.4028234663852886e38),
          ),
          v.metadata({ examples: [1293.5] }),
        ),
      ]),
    }),
  ),
})

export const deleteMembersIdBoardStarsIdStarHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema, idStar: TrelloIDSchema }),
})

export const getMembersIdBoardsHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
  query: v.object({
    filter: v.optional(
      v.picklist(['all', 'closed', 'members', 'open', 'organization', 'public', 'starred']),
      'all',
    ),
    fields: v.optional(BoardFieldsSchema, 'all'),
    lists: v.optional(v.picklist(['all', 'closed', 'none', 'open']), 'none'),
    organization: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    organization_fields: v.optional(OrganizationFieldsSchema, 'name,displayName'),
  }),
  response: v.array(BoardSchema),
})

export const getMembersIdBoardsInvitedHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
  query: v.object({ fields: v.optional(BoardFieldsSchema, 'all') }),
  response: v.array(BoardSchema),
})

export const getMembersIdCardsHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
  query: v.object({
    filter: v.optional(
      v.picklist(['all', 'closed', 'complete', 'incomplete', 'none', 'open', 'visible']),
      'visible',
    ),
  }),
  response: v.array(CardSchema),
})

export const getMembersIdCustomBoardBackgroundsHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
  response: v.array(BoardBackgroundSchema),
})

export const postMembersIdCustomBoardBackgroundsHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
  query: v.object({ file: v.file() }),
  response: BoardBackgroundSchema,
})

export const getMembersIdCustomBoardBackgroundsIdBackgroundHandler = defineHandler({
  param: v.object({ id: v.union([TrelloIDSchema, v.string()]), idBackground: TrelloIDSchema }),
  response: BoardBackgroundSchema,
})

export const putMembersIdCustomBoardBackgroundsIdBackgroundHandler = defineHandler({
  param: v.object({ id: v.union([TrelloIDSchema, v.string()]), idBackground: TrelloIDSchema }),
  query: v.partial(
    v.object({
      brightness: v.picklist(['dark', 'light', 'unknown']),
      tile: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: BoardBackgroundSchema,
})

export const deleteMembersIdCustomBoardBackgroundsIdBackgroundHandler = defineHandler({
  param: v.object({ id: v.union([TrelloIDSchema, v.string()]), idBackground: TrelloIDSchema }),
})

export const getMembersIdCustomEmojiHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
  response: v.array(CustomEmojiSchema),
})

export const postMembersIdCustomEmojiHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
  query: v.object({
    file: v.file(),
    name: v.pipe(v.string(), v.minCodePoints(2), v.maxCodePoints(64)),
  }),
  response: CustomEmojiSchema,
})

export const getMembersIdCustomEmojiIdEmojiHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema, idEmoji: TrelloIDSchema }),
  query: v.object({ fields: v.optional(v.picklist(['name', 'url', 'all']), 'all') }),
  response: CustomEmojiSchema,
})

export const getMembersIdCustomStickersHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
  response: v.array(CustomStickerSchema),
})

export const postMembersIdCustomStickersHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
  query: v.object({ file: v.file() }),
  response: CustomStickerSchema,
})

export const getMembersIdCustomStickersIdStickerHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema, idSticker: TrelloIDSchema }),
  query: v.object({ fields: v.optional(v.picklist(['scaled', 'url', 'all']), 'all') }),
  response: CustomStickerSchema,
})

export const deleteMembersIdCustomStickersIdStickerHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema, idSticker: TrelloIDSchema }),
})

export const getMembersIdNotificationsHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
  query: v.object({
    entities: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    display: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    filter: v.optional(v.string(), 'all'),
    read_filter: v.optional(v.string(), 'all'),
    fields: v.optional(v.string(), 'all'),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '50',
      ),
      v.metadata({ default: 50 }),
    ),
    page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    before: v.optional(v.string()),
    since: v.optional(v.string()),
    memberCreator: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    memberCreator_fields: v.optional(v.string(), 'avatarHash,fullName,initials,username'),
  }),
  response: v.array(NotificationSchema),
})

export const getMembersIdOrganizationsHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
  query: v.object({
    filter: v.optional(v.picklist(['all', 'members', 'none', 'public']), 'all'),
    fields: v.optional(OrganizationFieldsSchema, 'all'),
    paid_account: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: v.array(OrganizationSchema),
})

export const getMembersIdOrganizationsInvitedHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
  query: v.object({ fields: v.optional(OrganizationFieldsSchema, 'all') }),
  response: v.array(OrganizationSchema),
})

export const getMembersIdSavedSearchesHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
  response: v.array(SavedSearchSchema),
})

export const postMembersIdSavedSearchesHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
  query: v.object({
    name: v.string(),
    query: v.string(),
    pos: v.union([
      v.picklist(['top', 'bottom']),
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({
            type: 'number',
            minimum: -3.4028234663852886e38,
            maximum: 3.4028234663852886e38,
          }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.minValue(-3.4028234663852886e38),
          v.maxValue(3.4028234663852886e38),
        ),
        v.metadata({ examples: [1293.5] }),
      ),
    ]),
  }),
  response: SavedSearchSchema,
})

export const getMembersIdSavedSearchesIdSearchHandler = defineHandler({
  param: v.object({ id: v.string(), idSearch: v.string() }),
  response: SavedSearchSchema,
})

export const putMembersIdSavedSearchesIdSearchHandler = defineHandler({
  param: v.object({ id: v.string(), idSearch: v.string() }),
  query: v.partial(v.object({ name: v.string(), query: v.string(), pos: v.string() })),
  response: SavedSearchSchema,
})

export const deleteMembersIdSavedSearchesIdSearchHandler = defineHandler({
  param: v.object({ id: v.string(), idSearch: v.string() }),
})

export const getMembersIdTokensHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
  query: v.object({
    webhooks: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: v.array(TokenSchema),
})

export const postMembersIdAvatarHandler = defineHandler({
  param: v.object({ id: v.string() }),
  query: v.object({ file: v.file() }),
})

export const postMembersIdOneTimeMessagesDismissedHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
  query: v.object({ value: TrelloIDSchema }),
})

export const getMembersIdNotificationChannelSettingsHandler = defineHandler({
  param: v.object({ id: v.union([TrelloIDSchema, v.string()]) }),
  response: v.array(NotificationChannelSettingsSchema),
})

export const putMembersIdNotificationChannelSettingsHandler = defineHandler({
  param: v.object({ id: v.union([TrelloIDSchema, v.string()]) }),
  json: v.object({
    channel: ChannelSchema,
    blockedKeys: v.pipe(
      v.union([BlockedKeySchema, v.array(BlockedKeySchema)]),
      v.description('Blocked key or array of blocked keys.'),
    ),
  }),
  response: NotificationChannelSettingsSchema,
})

export const getMembersIdNotificationChannelSettingsChannelHandler = defineHandler({
  param: v.object({ id: v.union([TrelloIDSchema, v.string()]), channel: ChannelSchema }),
  response: NotificationChannelSettingsSchema,
})

export const putMembersIdNotificationChannelSettingsChannelHandler = defineHandler({
  param: v.object({ id: v.union([TrelloIDSchema, v.string()]), channel: ChannelSchema }),
  json: v.object({
    blockedKeys: v.pipe(
      v.union([BlockedKeySchema, v.array(BlockedKeySchema)]),
      v.description('Singular key or array of notification keys'),
    ),
  }),
  response: NotificationChannelSettingsSchema,
})

export const putMembersIdNotificationChannelSettingsChannelBlockedKeysHandler = defineHandler({
  param: v.object({
    id: v.union([TrelloIDSchema, v.string()]),
    channel: ChannelSchema,
    blockedKeys: BlockedKeySchema,
  }),
  response: NotificationChannelSettingsSchema,
})

export const getNotificationsIdHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
  query: v.object({
    board: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    board_fields: v.optional(BoardFieldsSchema, 'name'),
    card: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    card_fields: v.optional(CardFieldsSchema, 'name'),
    display: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    entities: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    fields: v.optional(NotificationFieldsSchema, 'all'),
    list: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    member: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    member_fields: v.optional(MemberFieldsSchema, 'avatarHash,fullName,initials,username'),
    memberCreator: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    memberCreator_fields: v.optional(MemberFieldsSchema, 'avatarHash,fullName,initials,username'),
    organization: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    organization_fields: v.optional(OrganizationFieldsSchema, 'displayName'),
  }),
  response: v.union([NotificationSchema]),
})

export const putNotificationsIdHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
  query: v.partial(
    v.object({
      unread: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: v.union([NotificationSchema]),
})

export const getNotificationsIdFieldHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema, field: NotificationFieldsSchema }),
  response: v.union([NotificationSchema]),
})

export const postNotificationsAllReadHandler = defineHandler({
  query: v.object({
    read: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
    ids: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(TrelloIDSchema),
      ),
    ),
  }),
  response: v.union([NotificationSchema]),
})

export const putNotificationsIdUnreadHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
  query: v.partial(v.object({ value: v.string() })),
  response: v.union([NotificationSchema]),
})

export const getNotificationsIdBoardHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
  query: v.object({ fields: v.optional(BoardFieldsSchema, 'all') }),
  response: v.union([BoardSchema]),
})

export const getNotificationsIdCardHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
  query: v.object({ fields: v.optional(CardFieldsSchema, 'all') }),
  response: v.union([CardSchema]),
})

export const getNotificationsIdListHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
  query: v.object({ fields: v.optional(ListFieldsSchema, 'all') }),
  response: v.union([TrelloListSchema]),
})

export const getNotificationsIdMemberHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
  query: v.object({ fields: v.optional(MemberFieldsSchema, 'all') }),
  response: v.union([MemberSchema]),
})

export const getNotificationsIdMemberCreatorHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
  query: v.object({ fields: v.optional(MemberFieldsSchema, 'all') }),
  response: v.union([MemberSchema]),
})

export const getNotificationsIdOrganizationHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
  query: v.object({ fields: v.optional(OrganizationFieldsSchema, 'all') }),
  response: v.union([OrganizationSchema]),
})

export const postOrganizationsHandler = defineHandler({
  query: v.object({
    displayName: v.string(),
    desc: v.optional(v.string()),
    name: v.optional(v.pipe(v.string(), v.minCodePoints(3))),
    website: v.optional(v.pipe(v.string(), v.url())),
  }),
  response: v.union([OrganizationSchema]),
})

export const getOrganizationsIdHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
  response: OrganizationSchema,
})

export const putOrganizationsIdHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
  query: v.partial(
    v.object({
      name: v.string(),
      displayName: v.string(),
      desc: v.string(),
      website: v.string(),
      'prefs/associatedDomain': v.string(),
      'prefs/externalMembersDisabled': v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'prefs/googleAppsVersion': v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      'prefs/boardVisibilityRestrict/org': v.string(),
      'prefs/boardVisibilityRestrict/private': v.string(),
      'prefs/boardVisibilityRestrict/public': v.string(),
      'prefs/orgInviteRestrict': v.string(),
      'prefs/permissionLevel': v.string(),
    }),
  ),
  response: OrganizationSchema,
})

export const deleteOrganizationsIdHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
})

export const getOrganizationsIdFieldHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema, field: OrganizationFieldsSchema }),
  response: OrganizationSchema,
})

export const getOrganizationsIdActionsHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
  response: v.array(ActionSchema),
})

export const getOrganizationsIdBoardsHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
  query: v.object({
    filter: v.optional(
      v.picklist(['all', 'open', 'closed', 'members', 'organization', 'public']),
      'all',
    ),
    fields: v.optional(BoardFieldsSchema, 'all'),
  }),
  response: v.array(v.union([BoardSchema])),
})

export const getOrganizationsIdExportsHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
  response: v.array(ExportSchema),
})

export const postOrganizationsIdExportsHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
  query: v.object({
    attachments: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'true',
    ),
  }),
  response: ExportSchema,
})

export const getOrganizationsIdMembersHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
  response: v.array(v.union([MemberSchema])),
})

export const putOrganizationsIdMembersHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
  query: v.object({
    email: v.pipe(v.string(), v.email()),
    fullName: v.pipe(v.string(), v.minCodePoints(1)),
    type: v.optional(v.picklist(['admin', 'normal']), 'normal'),
  }),
})

export const getOrganizationsIdMembershipsHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
  query: v.object({
    filter: v.optional(
      v.picklist(['all', 'active', 'admin', 'deactivated', 'me', 'normal']),
      'all',
    ),
    member: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: v.array(v.union([MembershipsSchema])),
})

export const getOrganizationsIdMembershipsIdMembershipHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema, idMembership: TrelloIDSchema }),
  query: v.object({
    member: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: v.union([MembershipsSchema]),
})

export const getOrganizationsIdPluginDataHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
  response: v.array(v.union([PluginDataSchema])),
})

export const getOrganizationsIdTagsHandler = defineHandler({
  param: v.object({ id: v.union([v.string(), TrelloIDSchema]) }),
  response: v.array(v.union([TagSchema])),
})

export const postOrganizationsIdTagsHandler = defineHandler({
  param: v.object({ id: v.union([v.string(), TrelloIDSchema]) }),
  response: v.union([TagSchema]),
})

export const putOrganizationsIdMembersIdMemberHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema, idMember: v.union([v.string(), TrelloIDSchema]) }),
  query: v.object({ type: v.picklist(['admin', 'normal']) }),
  response: v.union([MemberSchema]),
})

export const deleteOrganizationsIdMembersIdMemberHandler = defineHandler({
  param: v.object({
    id: v.union([TrelloIDSchema, v.pipe(v.string(), v.description('Name of the organization'))]),
    idMember: TrelloIDSchema,
  }),
})

export const putOrganizationsIdMembersIdMemberDeactivatedHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema, idMember: v.union([TrelloIDSchema, v.string()]) }),
  query: v.object({
    value: v.pipe(
      v.string(),
      v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
    ),
  }),
})

export const postOrganizationsIdLogoHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
  query: v.partial(v.object({ file: v.file() })),
  response: v.union([OrganizationSchema]),
})

export const deleteOrganizationsIdLogoHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
})

export const deleteOrganizationsIdMembersIdMemberAllHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema, idMember: TrelloIDSchema }),
})

export const deleteOrganizationsIdPrefsAssociatedDomainHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
})

export const deleteOrganizationsIdPrefsOrgInviteRestrictHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
})

export const deleteOrganizationsIdTagsIdTagHandler = defineHandler({
  param: v.object({ id: v.string(), idTag: v.string() }),
})

export const getOrganizationsIdNewBillableGuestsIdBoardHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema, idBoard: TrelloIDSchema }),
})

export const getPluginsIdIndexHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
  response: PluginSchema,
})

export const putPluginsIdIndexHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
  response: PluginSchema,
})

export const postPluginsIdPluginListingsHandler = defineHandler({
  param: v.object({ idPlugin: TrelloIDSchema }),
  json: v.partial(
    v.object({
      description: v.pipe(
        v.string(),
        v.description('The description to show for the given locale'),
      ),
      locale: v.pipe(
        v.string(),
        v.description('The locale that this listing should be displayed for.'),
      ),
      overview: v.pipe(v.string(), v.description('The overview to show for the given locale.')),
      name: v.pipe(v.string(), v.description('The name to use for the given locale.')),
    }),
  ),
  response: PluginListingSchema,
})

export const getPluginsIdComplianceMemberPrivacyHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
})

export const putPluginsIdPluginListingsIdListingHandler = defineHandler({
  param: v.object({ idPlugin: TrelloIDSchema, idListing: TrelloIDSchema }),
  json: v.partial(
    v.object({
      description: v.pipe(
        v.string(),
        v.description('The description to show for the given locale'),
      ),
      locale: v.pipe(
        v.string(),
        v.description('The locale that this listing should be displayed for.'),
      ),
      overview: v.pipe(v.string(), v.description('The overview to show for the given locale.')),
      name: v.pipe(v.string(), v.description('The name to use for the given locale.')),
    }),
  ),
  response: PluginListingSchema,
})

export const getSearchHandler = defineHandler({
  query: v.object({
    query: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(16834)),
    idBoards: v.optional(v.union([v.literal('mine'), TrelloIDSchema])),
    idOrganizations: v.optional(v.string()),
    idCards: v.optional(v.string()),
    modelTypes: v.optional(v.string(), 'all'),
    board_fields: v.optional(v.string(), 'name,idOrganization'),
    boards_limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.maxValue(1000),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    board_organization: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    card_fields: v.optional(v.string(), 'all'),
    cards_limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.maxValue(1000),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    cards_page: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
          v.metadata({ type: 'number', maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.finite(),
          v.maxValue(100),
        ),
        '0',
      ),
      v.metadata({ default: 0 }),
    ),
    card_board: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    card_list: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    card_members: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    card_stickers: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
    card_attachments: v.optional(v.string(), 'false'),
    organization_fields: v.optional(v.string(), 'name,displayName'),
    organizations_limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    member_fields: v.optional(v.string(), 'avatarHash,fullName,initials,username,confirmed'),
    members_limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    partial: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: v.array(v.union([MemberSchema, CardSchema, BoardSchema, OrganizationSchema])),
})

export const getSearchMembersIndexHandler = defineHandler({
  query: v.object({
    query: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(16394)),
    limit: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: -2147483648, maximum: 20 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.maxValue(20),
        ),
        '8',
      ),
      v.metadata({ default: 8 }),
    ),
    idBoard: v.optional(TrelloIDSchema),
    idOrganization: v.optional(TrelloIDSchema),
    onlyOrgMembers: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: v.array(MemberSchema),
})

export const getTokensTokenHandler = defineHandler({
  param: v.object({ token: v.string() }),
  query: v.object({
    fields: v.optional(TokenFieldsSchema, 'all'),
    webhooks: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
      'false',
    ),
  }),
  response: TokenSchema,
})

export const getTokensTokenMemberHandler = defineHandler({
  param: v.object({ token: v.string() }),
  query: v.object({ fields: v.optional(MemberFieldsSchema, 'all') }),
  response: MemberSchema,
})

export const getTokensTokenWebhooksHandler = defineHandler({
  param: v.object({ token: v.string() }),
  response: v.array(WebhookSchema),
})

export const postTokensTokenWebhooksHandler = defineHandler({
  param: v.object({ token: v.string() }),
  query: v.object({
    description: v.optional(v.string()),
    callbackURL: v.pipe(v.string(), v.url()),
    idModel: TrelloIDSchema,
  }),
  response: WebhookSchema,
})

export const getTokensTokenWebhooksIdWebhookHandler = defineHandler({
  param: v.object({ token: v.string(), idWebhook: TrelloIDSchema }),
  response: WebhookSchema,
})

export const putTokensTokenWebhooksIdWebhookHandler = defineHandler({
  param: v.object({ token: v.string(), idWebhook: TrelloIDSchema }),
  query: v.partial(
    v.object({
      description: v.string(),
      callbackURL: v.pipe(v.string(), v.url()),
      idModel: TrelloIDSchema,
    }),
  ),
})

export const deleteTokensTokenWebhooksIdWebhookHandler = defineHandler({
  param: v.object({ token: v.string(), idWebhook: TrelloIDSchema }),
})

export const deleteTokensTokenIndexHandler = defineHandler({
  param: v.object({ token: v.string() }),
})

export const postWebhooksIndexHandler = defineHandler({
  query: v.object({
    description: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(16384))),
    callbackURL: v.pipe(v.string(), v.url()),
    idModel: TrelloIDSchema,
    active: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    ),
  }),
  response: WebhookSchema,
})

export const getWebhooksIdHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
  response: WebhookSchema,
})

export const putWebhooksIdHandler = defineHandler({
  param: v.object({ id: TrelloIDSchema }),
  query: v.partial(
    v.object({
      description: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(16384)),
      callbackURL: v.pipe(v.string(), v.url()),
      idModel: TrelloIDSchema,
      active: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  response: WebhookSchema,
})

export const deleteWebhooksIdHandler = defineHandler({ param: v.object({ id: TrelloIDSchema }) })

export const getWebhooksIdFieldHandler = defineHandler({
  param: v.object({
    id: TrelloIDSchema,
    field: v.picklist([
      'active',
      'callbackURL',
      'description',
      'idModel',
      'consecutiveFailures',
      'firstConsecutiveFailDate',
    ]),
  }),
})
