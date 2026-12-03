import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const PosStringOrNumberSchema = Schema.Union([
  Schema.Literals(['top', 'bottom']),
  Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).annotate({ jsonSchemaExamples: [1293.5] }),
])

export type PosStringOrNumber = Schema.Schema.Type<typeof PosStringOrNumberSchema>

export const APIKeySchema = Schema.String.check(Schema.isPattern(/^[0-9a-fA-F]{32}$/)).annotate({
  jsonSchemaExamples: ['0471642aefef5fa1fa76530ce1ba4c85'],
})

export type APIKey = Schema.Schema.Type<typeof APIKeySchema>

export const APITokenSchema = Schema.String.annotate({
  jsonSchemaExamples: ['9eb76d9a9d02b8dd40c2f3e5df18556c831d4d1fadbe2c45f8310e6c93b5c548'],
})

export type APIToken = Schema.Schema.Type<typeof APITokenSchema>

export const ActionFieldsSchema = Schema.Literals([
  'id',
  'idMemberCreator',
  'data',
  'type',
  'date',
  'limits',
  'display',
  'memberCreator',
])

export type ActionFields = Schema.Schema.Type<typeof ActionFieldsSchema>

export const TrelloIDSchema = Schema.String.check(Schema.isPattern(/^[0-9a-fA-F]{24}$/)).annotate({
  jsonSchemaExamples: ['5abbe4b7ddc1b351ef961414'],
})

export type TrelloID = Schema.Schema.Type<typeof TrelloIDSchema>

export const ActionSchema = Schema.Struct({
  id: Schema.optionalKey(TrelloIDSchema),
  idMemberCreator: Schema.optionalKey(TrelloIDSchema),
  data: Schema.optionalKey(
    Schema.Struct({
      text: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Can never go wrong with bowie'] }),
      ),
      card: Schema.optionalKey(
        Schema.Struct({
          id: Schema.optionalKey(TrelloIDSchema),
          name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Bowie'] })),
          idShort: Schema.optionalKey(
            Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [7] }),
          ),
          shortLink: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['3CsPkqOF'] }),
          ),
        }),
      ),
      board: Schema.optionalKey(
        Schema.Struct({
          id: Schema.optionalKey(TrelloIDSchema),
          name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Mullets'] })),
          shortLink: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['3CsPkqOF'] }),
          ),
        }),
      ),
      list: Schema.optionalKey(
        Schema.Struct({
          id: Schema.optionalKey(TrelloIDSchema),
          name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Amazing'] })),
        }),
      ),
    }),
  ),
  type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['commentCard'] })),
  date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2020-03-09T19:41:51.396Z'] }),
  ),
  limits: Schema.optionalKey(
    Schema.Struct({
      reactions: Schema.optionalKey(
        Schema.Struct({
          perAction: Schema.optionalKey(
            Schema.Struct({
              status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
              disableAt: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1000] })),
              warnAt: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [900] })),
            }),
          ),
          uniquePerAction: Schema.optionalKey(
            Schema.Struct({
              status: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['ok'] })),
              disableAt: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [1000] })),
              warnAt: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [900] })),
            }),
          ),
        }),
      ),
    }),
  ),
  display: Schema.optionalKey(
    Schema.Struct({
      translationKey: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['action_comment_on_card'] }),
      ),
      entities: Schema.optionalKey(
        Schema.Struct({
          contextOn: Schema.optionalKey(
            Schema.Struct({
              type: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['translatable'] }),
              ),
              translationKey: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['action_on'] }),
              ),
              hideIfContext: Schema.optionalKey(Schema.Boolean),
              idContext: Schema.optionalKey(TrelloIDSchema),
            }),
          ),
          card: Schema.optionalKey(
            Schema.Struct({
              type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['card'] })),
              hideIfContext: Schema.optionalKey(Schema.Boolean),
              id: Schema.optionalKey(TrelloIDSchema),
              shortLink: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['3CsPkqOF'] }),
              ),
              text: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Bowie'] })),
            }),
          ),
          comment: Schema.optionalKey(
            Schema.Struct({
              type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['comment'] })),
              text: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Can never go wrong with bowie'] }),
              ),
            }),
          ),
          memberCreator: Schema.optionalKey(
            Schema.Struct({
              type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['member'] })),
              id: Schema.optionalKey(TrelloIDSchema),
              username: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['bobloblaw'] }),
              ),
              text: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Bob Loblaw (World)'] }),
              ),
            }),
          ),
        }),
      ),
    }),
  ),
  memberCreator: Schema.optionalKey(
    Schema.Struct({
      id: Schema.optionalKey(
        TrelloIDSchema.annotate({ jsonSchemaExamples: ['5b02e7f4e1facdc393169f9d'] }),
      ),
      activityBlocked: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
      avatarHash: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['db2adf80c2e6c26b76e1f10400eb4c45'] }),
      ),
      avatarUrl: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
          jsonSchemaExamples: [
            'https://trello-members.s3.amazonaws.com/5b02e7f4e1facdc393169f9d/db2adf80c2e6c26b76e1f10400eb4c45',
          ],
        }),
      ),
      fullName: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Bob Loblaw (Trello)'] }),
      ),
      idMemberReferrer: Schema.optionalKey(
        Schema.NullOr(TrelloIDSchema).annotate({ jsonSchemaExamples: [null] }),
      ),
      initials: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['BL'] })),
      username: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['bobloblaw'] })),
    }),
  ),
})

export type Action = Schema.Schema.Type<typeof ActionSchema>

export const AttachmentFieldsSchema = Schema.Literals([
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

export type AttachmentFields = Schema.Schema.Type<typeof AttachmentFieldsSchema>

export const ColorSchema = Schema.NullOr(
  Schema.Literals([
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

export type Color = Schema.Schema.Type<typeof ColorSchema>

export const AttachmentSchema = Schema.Struct({
  id: Schema.optionalKey(
    TrelloIDSchema.annotate({ jsonSchemaExamples: ['5bc79d4206526d2279c1e6ea'] }),
  ),
  bytes: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: [null] })),
  date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2018-10-17T19:10:14.808Z'] }),
  ),
  edgeColor: Schema.optionalKey(
    Schema.NullOr(ColorSchema).annotate({ jsonSchemaExamples: [null] }),
  ),
  idMember: Schema.optionalKey(
    TrelloIDSchema.annotate({ jsonSchemaExamples: ['5bc79d4206526d2279c1e6eb'] }),
  ),
  isUpload: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
  mimeType: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
  name: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['Deprecation Extension Notice'] }),
  ),
  previews: Schema.optionalKey(Schema.Array(Schema.String).annotate({ jsonSchemaExamples: [[]] })),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      jsonSchemaExamples: ['https://admin.typeform.com/form/RzExEM/share#/link'],
    }),
  ),
  pos: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ jsonSchemaExamples: [1638] }),
  ),
})

export type Attachment = Schema.Schema.Type<typeof AttachmentSchema>

export const BlockedKeySchema = Schema.Literals([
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
]).annotate({ jsonSchemaExamples: ['notification_comment_card'] })

export type BlockedKey = Schema.Schema.Type<typeof BlockedKeySchema>

export const BoardFieldsSchema = Schema.Literals([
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

export type BoardFields = Schema.Schema.Type<typeof BoardFieldsSchema>

export const CardAgingSchema = Schema.Literals(['pirate', 'regular'])

export type CardAging = Schema.Schema.Type<typeof CardAgingSchema>

export const ImageDescriptorSchema = Schema.Struct({
  width: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The width of the image.',
      jsonSchemaExamples: [100],
    }),
  ),
  height: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({
      description: 'The height of the image.',
      jsonSchemaExamples: [64],
    }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      description: 'The URL of the image.',
      jsonSchemaExamples: [
        'https://trello-backgrounds.s3.amazonaws.com/SharedBackground/100x64/abc/photo-123.jpg',
      ],
    }),
  ),
})

export type ImageDescriptor = Schema.Schema.Type<typeof ImageDescriptorSchema>

export const PrefsSchema = Schema.Struct({
  permissionLevel: Schema.optionalKey(Schema.Literals(['org', 'board'])),
  hideVotes: Schema.optionalKey(Schema.Boolean),
  voting: Schema.optionalKey(Schema.Literals(['disabled', 'enabled'])),
  comments: Schema.optionalKey(Schema.String),
  invitations: Schema.optionalKey(Schema.Literals(['admins', 'members'])),
  selfJoin: Schema.optionalKey(Schema.Boolean),
  cardCovers: Schema.optionalKey(Schema.Boolean),
  isTemplate: Schema.optionalKey(Schema.Boolean),
  cardAging: Schema.optionalKey(CardAgingSchema),
  calendarFeedEnabled: Schema.optionalKey(Schema.Boolean),
  background: Schema.optionalKey(TrelloIDSchema),
  backgroundImage: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
  ),
  backgroundImageScaled: Schema.optionalKey(Schema.Array(ImageDescriptorSchema)),
  backgroundTile: Schema.optionalKey(Schema.Boolean),
  backgroundBrightness: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['dark'] }),
  ),
  backgroundBottomColor: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['#1e2e00'] }),
  ),
  backgroundTopColor: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['#ffffff'] }),
  ),
  canBePublic: Schema.optionalKey(Schema.Boolean),
  canBeEnterprise: Schema.optionalKey(Schema.Boolean),
  canBeOrg: Schema.optionalKey(Schema.Boolean),
  canBePrivate: Schema.optionalKey(Schema.Boolean),
  canInvite: Schema.optionalKey(Schema.Boolean),
})

export type Prefs = Schema.Schema.Type<typeof PrefsSchema>

export const LimitsObjectSchema = Schema.Struct({
  status: Schema.optionalKey(Schema.Literals(['ok', 'warning'])),
  disableAt: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [36000] })),
  warnAt: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [32400] })),
})

export type LimitsObject = Schema.Schema.Type<typeof LimitsObjectSchema>

export const LimitsSchema = Schema.Struct({
  attachments: Schema.optionalKey(
    Schema.Struct({ perBoard: Schema.optionalKey(LimitsObjectSchema) }),
  ),
})

export type Limits = Schema.Schema.Type<typeof LimitsSchema>

export const BoardSchema = Schema.Struct({
  id: TrelloIDSchema,
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the board.',
      jsonSchemaExamples: ['Trello Platform Changes'],
    }),
  ),
  desc: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: ["Track changes to Trello's Platform on this board."],
    }),
  ),
  descData: Schema.optionalKey(Schema.String),
  closed: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
  idMemberCreator: Schema.optionalKey(TrelloIDSchema),
  idOrganization: Schema.optionalKey(TrelloIDSchema),
  pinned: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      jsonSchemaExamples: ['https://trello.com/b/dQHqCohZ/trello-platform-changelog'],
    }),
  ),
  shortUrl: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      jsonSchemaExamples: ['https://trello.com/b/dQHqCohZ'],
    }),
  ),
  prefs: Schema.optionalKey(PrefsSchema),
  labelNames: Schema.optionalKey(
    Schema.Struct({
      green: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Addition'] })),
      yellow: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Update'] })),
      orange: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Deprecation'] })),
      red: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Deletion'] })),
      purple: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Power-Ups'] })),
      blue: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['News'] })),
      sky: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Announcement'] })),
      lime: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Delight'] })),
      pink: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['REST API'] })),
      black: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Capabilties'] })),
    }),
  ),
  limits: Schema.optionalKey(LimitsSchema),
  starred: Schema.optionalKey(Schema.Boolean),
  memberships: Schema.optionalKey(Schema.String),
  shortLink: Schema.optionalKey(Schema.String),
  subscribed: Schema.optionalKey(Schema.Boolean),
  powerUps: Schema.optionalKey(Schema.String),
  dateLastActivity: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  dateLastView: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ),
  ),
  idTags: Schema.optionalKey(Schema.String),
  datePluginDisable: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
  ),
  creationMethod: Schema.optionalKey(Schema.NullOr(Schema.String)),
  ixUpdate: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  templateGallery: Schema.optionalKey(Schema.NullOr(Schema.String)),
  enterpriseOwned: Schema.optionalKey(Schema.Boolean),
})

export type Board = Schema.Schema.Type<typeof BoardSchema>

export const BoardBackgroundSchema = Schema.Struct({ id: Schema.optionalKey(TrelloIDSchema) })

export type BoardBackground = Schema.Schema.Type<typeof BoardBackgroundSchema>

export const BoardStarsSchema = Schema.Struct({
  id: Schema.optionalKey(
    TrelloIDSchema.annotate({ jsonSchemaExamples: ['585063850027165010be15a8'] }),
  ),
  idBoard: Schema.optionalKey(
    TrelloIDSchema.annotate({ jsonSchemaExamples: ['57f7df684f1ca8c2877162e0'] }),
  ),
  pos: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [32768] }),
  ),
})

export type BoardStars = Schema.Schema.Type<typeof BoardStarsSchema>

export const ChannelSchema = Schema.Literal('email').annotate({ jsonSchemaExamples: ['email'] })

export type Channel = Schema.Schema.Type<typeof ChannelSchema>

export const CheckItemSchema = Schema.Struct({
  idChecklist: Schema.optionalKey(
    TrelloIDSchema.annotate({ jsonSchemaExamples: ['5dc9b507756e182c76007621'] }),
  ),
  state: Schema.optionalKey(
    Schema.Literals(['complete', 'incomplete']).annotate({ jsonSchemaExamples: ['incomplete'] }),
  ),
  id: Schema.optionalKey(
    TrelloIDSchema.annotate({ jsonSchemaExamples: ['5dc9b509f02f4314edc4303a'] }),
  ),
  name: Schema.optionalKey(Schema.String),
  nameData: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: [null] }),
  ),
  pos: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [1673] })),
})

export type CheckItem = Schema.Schema.Type<typeof CheckItemSchema>

export const ChecklistSchema = Schema.Struct({ id: Schema.optionalKey(TrelloIDSchema) })

export type Checklist = Schema.Schema.Type<typeof ChecklistSchema>

export const LabelSchema = Schema.Struct({
  id: Schema.optionalKey(TrelloIDSchema.annotate({ description: 'The ID of the label.' })),
  idBoard: Schema.optionalKey(
    TrelloIDSchema.annotate({
      description: 'The ID of the board the label is on.',
      jsonSchemaExamples: ['5abbe4b7ddc1b351ef961414'],
    }),
  ),
  name: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 0, {
          expected: 'a string of at least 0 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 16384, {
          expected: 'a string of at most 16384 characters',
        }),
      ),
    ).annotate({
      description: 'The name displayed for the label.',
      jsonSchemaExamples: ['Overdue'],
    }),
  ),
  color: Schema.optionalKey(
    ColorSchema.annotate({
      description:
        'The color of the label. Null means no color and the label will not be shown on the front of Cards.',
    }),
  ),
})

export type Label = Schema.Schema.Type<typeof LabelSchema>

export const CardSchema = Schema.Struct({
  id: Schema.optionalKey(TrelloIDSchema),
  address: Schema.optionalKey(Schema.NullOr(Schema.String)),
  badges: Schema.optionalKey(
    Schema.Struct({
      attachmentsByType: Schema.optionalKey(
        Schema.Struct({
          trello: Schema.optionalKey(
            Schema.Struct({
              board: Schema.optionalKey(Schema.Number),
              card: Schema.optionalKey(Schema.Number),
            }),
          ),
        }),
      ),
      location: Schema.optionalKey(Schema.Boolean),
      votes: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
      viewingMemberVoted: Schema.optionalKey(
        Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
      ),
      subscribed: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
      fogbugz: Schema.optionalKey(Schema.String),
      checkItems: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
      ),
      checkItemsChecked: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
      ),
      comments: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
      ),
      attachments: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [0] }),
      ),
      description: Schema.optionalKey(Schema.Boolean),
      due: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
      ),
      start: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
      ),
      dueComplete: Schema.optionalKey(Schema.Boolean),
    }),
  ),
  cardRole: Schema.optionalKey(
    Schema.NullOr(Schema.Literals(['separator', 'board', 'mirror', 'link'])).annotate({
      jsonSchemaExamples: ['mirror'],
    }),
  ),
  checkItemStates: Schema.optionalKey(Schema.Array(Schema.Union([Schema.String]))),
  closed: Schema.optionalKey(Schema.Boolean),
  coordinates: Schema.optionalKey(Schema.NullOr(Schema.String)),
  creationMethod: Schema.optionalKey(Schema.NullOr(Schema.String)),
  dateLastActivity: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2019-09-16T16:19:17.156Z'] }),
  ),
  desc: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: [
        "👋Hey there,\n\nTrello's Platform team uses this board to keep developers up-to-date.",
      ],
    }),
  ),
  descData: Schema.optionalKey(Schema.Struct({ emoji: Schema.optionalKey(Schema.Struct({})) })),
  due: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ),
  ),
  dueReminder: Schema.optionalKey(Schema.NullOr(Schema.String)),
  idBoard: Schema.optionalKey(
    TrelloIDSchema.annotate({ jsonSchemaExamples: ['5abbe4b7ddc1b351ef961414'] }),
  ),
  idChecklists: Schema.optionalKey(Schema.Array(Schema.Union([ChecklistSchema, TrelloIDSchema]))),
  idLabels: Schema.optionalKey(Schema.Array(Schema.Union([LabelSchema, TrelloIDSchema]))),
  idList: Schema.optionalKey(
    TrelloIDSchema.annotate({ jsonSchemaExamples: ['5abbe4b7ddc1b351ef961415'] }),
  ),
  idMembers: Schema.optionalKey(Schema.Array(Schema.Union([TrelloIDSchema]))),
  idMembersVoted: Schema.optionalKey(Schema.Array(Schema.Union([TrelloIDSchema]))),
  idShort: Schema.optionalKey(Schema.Number.check(Schema.isInt())),
  idAttachmentCover: Schema.optionalKey(
    Schema.NullOr(TrelloIDSchema).annotate({ jsonSchemaExamples: ['5abbe4b7ddc1b351ef961415'] }),
  ),
  labels: Schema.optionalKey(Schema.Array(Schema.Union([TrelloIDSchema]))),
  limits: Schema.optionalKey(LimitsSchema),
  locationName: Schema.optionalKey(Schema.NullOr(Schema.String)),
  manualCoverAttachment: Schema.optionalKey(
    Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
  ),
  mirrorSourceId: Schema.optionalKey(Schema.NullOr(TrelloIDSchema)),
  name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['👋 What? Why? How?'] })),
  pos: Schema.optionalKey(
    Schema.Number.check(
      Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
    ).annotate({ jsonSchemaExamples: [65535] }),
  ),
  shortLink: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['H0TZyzbK'] })),
  shortUrl: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      jsonSchemaExamples: ['https://trello.com/c/H0TZyzbK'],
    }),
  ),
  subscribed: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      jsonSchemaExamples: ['https://trello.com/c/H0TZyzbK/4-%F0%9F%91%8B-what-why-how'],
    }),
  ),
  cover: Schema.optionalKey(
    Schema.Struct({
      idAttachment: Schema.optionalKey(Schema.NullOr(TrelloIDSchema)),
      color: Schema.optionalKey(Schema.NullOr(ColorSchema)),
      idUploadedBackground: Schema.optionalKey(Schema.NullOr(Schema.Boolean)),
      size: Schema.optionalKey(Schema.Literal('normal')),
      brightness: Schema.optionalKey(Schema.Literals(['light', 'dark'])),
      isTemplate: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
    }),
  ),
})

export type Card = Schema.Schema.Type<typeof CardSchema>

export const CardFieldsSchema = Schema.Literals([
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
]).annotate({ description: 'The fields on a Card.' })

export type CardFields = Schema.Schema.Type<typeof CardFieldsSchema>

export const ClaimableOrganizationsSchema = Schema.Struct({
  organizations: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        name: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['organization_name'] }),
        ),
        displayName: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['Organization Name'] }),
        ),
        activeMembershipCount: Schema.optionalKey(
          Schema.Number.annotate({ jsonSchemaExamples: [5] }),
        ),
        idActiveAdmins: Schema.optionalKey(Schema.Array(TrelloIDSchema)),
        products: Schema.optionalKey(Schema.Array(Schema.Number)),
        id: Schema.optionalKey(
          TrelloIDSchema.annotate({ jsonSchemaExamples: ['617abd5995eae45169a11059'] }),
        ),
        logoUrl: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: [null] }),
        ),
        dateLastActive: Schema.optionalKey(
          Schema.NullOr(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
              ),
            ),
          ).annotate({
            description:
              'The date of the most recent activity on any of the boards in the workspace. If the workspace has no boards, or the boards have no activity, this value will be null.',
            jsonSchemaExamples: ['2019-08-22T18:15:53.546Z'],
          }),
        ),
      }),
    ),
  ),
  claimableCount: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [2] })),
})

export type ClaimableOrganizations = Schema.Schema.Type<typeof ClaimableOrganizationsSchema>

export const CustomEmojiSchema = Schema.Struct({
  id: Schema.optionalKey(
    TrelloIDSchema.annotate({ jsonSchemaExamples: ['5900ac11ed55d6d2c355c5d6'] }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      jsonSchemaExamples: [
        'https://trello-emoji.s3.amazonaws.com/5589c3ea49b40cedc28cf70e/b40d9925f4e75495104b5e560881d8e4/chorizo.png',
      ],
    }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['chorizo'] })),
})

export type CustomEmoji = Schema.Schema.Type<typeof CustomEmojiSchema>

export const CustomFieldSchema = Schema.Struct({
  id: Schema.optionalKey(
    TrelloIDSchema.annotate({ jsonSchemaExamples: ['5ab10be237846c43015f108e'] }),
  ),
  idModel: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['586e8f681d4fe9b06a928307'] }),
  ),
  modelType: Schema.optionalKey(
    Schema.Literals(['card', 'board', 'member']).annotate({ jsonSchemaExamples: ['board'] }),
  ),
  fieldGroup: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: ['f6177ba6839d6fff0f73922c1cea105e793fda8a1433d466104dacc0b7c56955'],
    }),
  ),
  display: Schema.optionalKey(
    Schema.Struct({
      cardFront: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
      name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Priority 🏔'] })),
      pos: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['98304,'] })),
      options: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            id: Schema.optionalKey(
              TrelloIDSchema.annotate({ jsonSchemaExamples: ['5ab10be237846c43015f1091'] }),
            ),
            idCustomField: Schema.optionalKey(
              TrelloIDSchema.annotate({ jsonSchemaExamples: ['5ab10be237846c43015f108e'] }),
            ),
            value: Schema.optionalKey(
              Schema.Struct({
                text: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['High'] })),
              }),
            ),
            color: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['red'] })),
            pos: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [16384] })),
          }),
        ),
      ),
    }),
  ),
  type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['list'] })),
})

export type CustomField = Schema.Schema.Type<typeof CustomFieldSchema>

export const CustomFieldItemsSchema = Schema.Struct({
  id: Schema.optionalKey(TrelloIDSchema),
  value: Schema.optionalKey(
    Schema.Struct({
      checked: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['true'] })),
    }),
  ),
  idCustomField: Schema.optionalKey(
    TrelloIDSchema.annotate({ jsonSchemaExamples: ['5b080fd8017bd1653b5480fa'] }),
  ),
  idModel: Schema.optionalKey(
    TrelloIDSchema.annotate({ jsonSchemaExamples: ['5b080ff194611b41aaaa9570'] }),
  ),
  modelType: Schema.optionalKey(
    Schema.Literals(['card', 'board', 'member']).annotate({ jsonSchemaExamples: ['card'] }),
  ),
})

export type CustomFieldItems = Schema.Schema.Type<typeof CustomFieldItemsSchema>

export const CustomStickerSchema = Schema.Struct({
  id: Schema.optionalKey(TrelloIDSchema),
  url: Schema.optionalKey(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  scaled: Schema.optionalKey(
    Schema.Array(Schema.Struct({ id: Schema.optionalKey(TrelloIDSchema) })),
  ),
})

export type CustomSticker = Schema.Schema.Type<typeof CustomStickerSchema>

export const EmojiSchema = Schema.Struct({
  trello: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        unified: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['1F600'] })),
        name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['GRINNING FACE'] })),
        native: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['😀'] })),
        shortName: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['grinning'] })),
        shortNames: Schema.optionalKey(
          Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['grinning"'] })),
        ),
        text: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [':)'] })),
        texts: Schema.optionalKey(
          Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: [null] }),
        ),
        category: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['Smileys & People'] }),
        ),
        sheetX: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [30] })),
        sheetY: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [24] })),
        tts: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['grinning face'] })),
        keywords: Schema.optionalKey(
          Schema.Array(Schema.String.annotate({ jsonSchemaExamples: ['face'] })),
        ),
      }),
    ),
  ),
})

export type Emoji = Schema.Schema.Type<typeof EmojiSchema>

export const OrganizationPrefsSchema = Schema.Struct({
  boardVisibilityRestrict: Schema.optionalKey(Schema.Struct({})),
  boardDeleteRestrict: Schema.optionalKey(Schema.Struct({})),
  attachmentRestrictions: Schema.optionalKey(
    Schema.Array(
      Schema.Literals(['computer', 'trello', 'google-drive', 'box', 'onedrive', 'link']),
    ),
  ),
  permissionLevel: Schema.optionalKey(
    Schema.Literals(['org', 'private', 'public', 'enterprise', 'domain']).annotate({
      jsonSchemaExamples: ['private'],
    }),
  ),
})

export type OrganizationPrefs = Schema.Schema.Type<typeof OrganizationPrefsSchema>

export const EnterpriseSchema = Schema.Struct({
  id: Schema.optionalKey(
    TrelloIDSchema.annotate({ jsonSchemaExamples: ['59c15d19566e197b23665901'] }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['bentley_test'] })),
  displayName: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ["Bentley's Test Enterprise!"] }),
  ),
  logoHash: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: [null] }),
  ),
  logoUrl: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: [null] }),
  ),
  prefs: Schema.optionalKey(
    Schema.Struct({
      ssoOnly: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
      signup: Schema.optionalKey(
        Schema.Struct({
          banner: Schema.optionalKey(Schema.String),
          bannerHtml: Schema.optionalKey(
            Schema.String.annotate({ jsonSchemaExamples: ['<p>Hello</p>\n'] }),
          ),
        }),
      ),
      mandatoryTransferDate: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ).annotate({ jsonSchemaExamples: [null] }),
      ),
      brandingColor: Schema.optionalKey(Schema.String),
      autoJoinOrganizations: Schema.optionalKey(
        Schema.Boolean.annotate({ jsonSchemaExamples: [false] }),
      ),
      notifications: Schema.optionalKey(Schema.Struct({})),
      maxMembers: Schema.optionalKey(
        Schema.NullOr(Schema.Number).annotate({ jsonSchemaExamples: [null] }),
      ),
    }),
  ),
  organizationPrefs: Schema.optionalKey(OrganizationPrefsSchema),
  ssoActivationFailed: Schema.optionalKey(Schema.Boolean),
  idAdmins: Schema.optionalKey(Schema.Array(TrelloIDSchema)),
  enterpriseDomains: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  ),
  isRealEnterprise: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
  pluginWhitelistingEnabled: Schema.optionalKey(Schema.Array(TrelloIDSchema)),
  idOrganizations: Schema.optionalKey(Schema.Array(TrelloIDSchema)),
  products: Schema.optionalKey(Schema.Array(Schema.Number)),
  licenses: Schema.optionalKey(
    Schema.Struct({
      maxMembers: Schema.optionalKey(
        Schema.NullOr(Schema.Number).annotate({ jsonSchemaExamples: [null] }),
      ),
      totalMembers: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [5] })),
      relatedEnterprises: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            name: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['enterprise_name'] }),
            ),
            displayName: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['My Test Enterprise!'] }),
            ),
            count: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [5] })),
          }),
        ),
      ),
    }),
  ),
  domains: Schema.optionalKey(
    Schema.Array(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  ),
  dateOrganizationPrefsLastUpdated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2019-08-22T18:15:53.546Z'] }),
  ),
  idp: Schema.optionalKey(
    Schema.Struct({
      requestSigned: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
      certificate: Schema.optionalKey(
        Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: [null] }),
      ),
      loginUrl: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
        ).annotate({ jsonSchemaExamples: [null] }),
      ),
    }),
  ),
})

export type Enterprise = Schema.Schema.Type<typeof EnterpriseSchema>

export const EnterpriseAdminSchema = Schema.Struct({
  id: Schema.optionalKey(
    TrelloIDSchema.annotate({ jsonSchemaExamples: ['5dced8665015383ed5ca248c'] }),
  ),
  fullName: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Bob Loblaw'] })),
  username: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['bobloblaw'] })),
})

export type EnterpriseAdmin = Schema.Schema.Type<typeof EnterpriseAdminSchema>

export const EnterpriseAuditLogSchema = Schema.Struct({
  idAction: Schema.optionalKey(
    TrelloIDSchema.annotate({ jsonSchemaExamples: ['5dced8665015383ed5ca248c'] }),
  ),
  type: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['addOrganizationToEnterprise'] }),
  ),
  date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2018-04-26T17:03:25.155Z'] }),
  ),
  memberCreator: Schema.optionalKey(
    Schema.Struct({
      id: Schema.optionalKey(
        TrelloIDSchema.annotate({ jsonSchemaExamples: ['5bc79d4206526d2279c1e6ea'] }),
      ),
      username: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['bobloblaw'] })),
      fullName: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Bob Loblaw (Trello)'] }),
      ),
    }),
  ),
  organization: Schema.optionalKey(
    Schema.Struct({
      enterpriseJoinRequest: Schema.optionalKey(
        Schema.NullOr(
          Schema.Struct({
            idEnterprise: Schema.optionalKey(
              TrelloIDSchema.annotate({ jsonSchemaExamples: ['617ac9070293e6612650e0ca'] }),
            ),
            idMember: Schema.optionalKey(
              TrelloIDSchema.annotate({ jsonSchemaExamples: ['5bc79d4206526d2279c1e6ea'] }),
            ),
            date: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                ),
              ).annotate({ jsonSchemaExamples: ['2018-04-26T17:03:25.155Z'] }),
            ),
          }),
        ),
      ),
      id: Schema.optionalKey(
        TrelloIDSchema.annotate({ jsonSchemaExamples: ['617ac9070293e6612650e0ca'] }),
      ),
      name: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['organization name'] }),
      ),
    }),
  ),
  member: Schema.optionalKey(
    Schema.Struct({
      id: Schema.optionalKey(
        TrelloIDSchema.annotate({ jsonSchemaExamples: ['5bc79d4206526d2279c1e6ea'] }),
      ),
      username: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['bentleycook'] })),
      fullName: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Bentley Cook'] }),
      ),
    }),
  ),
})

export type EnterpriseAuditLog = Schema.Schema.Type<typeof EnterpriseAuditLogSchema>

export const ExportSchema = Schema.Struct({
  id: Schema.optionalKey(
    TrelloIDSchema.annotate({ jsonSchemaExamples: ['5dced8665015383ed5ca248c'] }),
  ),
  status: Schema.optionalKey(
    Schema.Struct({
      attempts: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0] })),
      finished: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
      stage: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Export_queued'] })),
    }),
  ),
  startedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2019-11-15T16:55:02.000Z'] }),
  ),
  size: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: [null] })),
  exportUrl: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: [null] }),
  ),
})

export type Export = Schema.Schema.Type<typeof ExportSchema>

export const ViewFilterSchema = Schema.Literals(['all', 'closed', 'none', 'open'])

export type ViewFilter = Schema.Schema.Type<typeof ViewFilterSchema>

export const ListFieldsSchema = Schema.Literal('id')

export type ListFields = Schema.Schema.Type<typeof ListFieldsSchema>

export const TrelloListSchema = Schema.Struct({
  id: Schema.optionalKey(TrelloIDSchema),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the list',
      jsonSchemaExamples: ['Things to buy today'],
    }),
  ),
  closed: Schema.optionalKey(Schema.Boolean),
  pos: Schema.optionalKey(Schema.Number),
  softLimit: Schema.optionalKey(Schema.String),
  idBoard: Schema.optionalKey(Schema.String),
  subscribed: Schema.optionalKey(Schema.Boolean),
  limits: Schema.optionalKey(LimitsSchema),
})

export type TrelloList = Schema.Schema.Type<typeof TrelloListSchema>

export const MemberFieldsSchema = Schema.Literal('id')

export type MemberFields = Schema.Schema.Type<typeof MemberFieldsSchema>

export const MembershipSchema = Schema.Struct({
  managed: Schema.optionalKey(Schema.Boolean),
  licensed: Schema.optionalKey(Schema.Boolean),
  admin: Schema.optionalKey(Schema.Boolean),
  deactivated: Schema.optionalKey(Schema.Boolean),
  collaborator: Schema.optionalKey(Schema.Boolean),
  member: Schema.optionalKey(
    Schema.Struct({
      id: Schema.optionalKey(Schema.String),
      fullname: Schema.optionalKey(Schema.String),
      username: Schema.optionalKey(Schema.String),
      dateLastImpression: Schema.optionalKey(Schema.String),
      email: Schema.optionalKey(Schema.String),
      initials: Schema.optionalKey(Schema.String),
      avatarURL: Schema.optionalKey(Schema.String),
      memberType: Schema.optionalKey(Schema.String),
      confirmed: Schema.optionalKey(Schema.Boolean),
    }).annotate({
      jsonSchemaExamples: [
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
})

export type Membership = Schema.Schema.Type<typeof MembershipSchema>

export const MemberPrefsSchema = Schema.Struct({
  timezoneInfo: Schema.optionalKey(
    Schema.Struct({
      offsetCurrent: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [360] }),
      ),
      timezoneCurrent: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['CST'] })),
      offsetNext: Schema.optionalKey(
        Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [300] }),
      ),
      dateNext: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2020-03-08T08:00:00.000Z'] }),
      ),
      timezoneNext: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['CDT'] })),
    }),
  ),
  privacy: Schema.optionalKey(
    Schema.Struct({
      fullName: Schema.optionalKey(
        Schema.Literals(['public', 'private', 'collaborator']).annotate({
          jsonSchemaExamples: ['public'],
        }),
      ),
      avatar: Schema.optionalKey(
        Schema.Literals(['public', 'private', 'collaborator']).annotate({
          jsonSchemaExamples: ['public'],
        }),
      ),
    }),
  ),
  sendSummaries: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
  minutesBetweenSummaries: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [60] }),
  ),
  minutesBeforeDeadlineToNotify: Schema.optionalKey(
    Schema.Number.check(Schema.isInt()).annotate({ jsonSchemaExamples: [1440] }),
  ),
  colorBlind: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
  locale: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['en-AU'] })),
  timezone: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['America/Chicago'] })),
  twoFactor: Schema.optionalKey(
    Schema.Struct({
      enabled: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
      needsNewBackups: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
    }),
  ),
})

export type MemberPrefs = Schema.Schema.Type<typeof MemberPrefsSchema>

export const MemberSchema = Schema.Struct({
  id: Schema.optionalKey(TrelloIDSchema),
  activityBlocked: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
  avatarHash: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['fc8faaaee46666a4eb8b626c08933e16'] }),
  ),
  avatarUrl: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      jsonSchemaExamples: [
        'https://trello-avatars.s3.amazonaws.com/fc8faaaee46666a4eb8b626c08933e16',
      ],
    }),
  ),
  bio: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ["👋 I'm a developer advocate at Trello!"] }),
  ),
  bioData: Schema.optionalKey(Schema.Struct({ emoji: Schema.optionalKey(Schema.Struct({})) })),
  confirmed: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
  fullName: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Bentley Cook'] })),
  idEnterprise: Schema.optionalKey(TrelloIDSchema),
  idEnterprisesDeactivated: Schema.optionalKey(Schema.Array(Schema.String)),
  idMemberReferrer: Schema.optionalKey(
    Schema.NullOr(TrelloIDSchema).annotate({ jsonSchemaExamples: [null] }),
  ),
  idPremOrgsAdmin: Schema.optionalKey(Schema.Array(TrelloIDSchema)),
  initials: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['BC'] })),
  memberType: Schema.optionalKey(
    Schema.Literals(['normal', 'ghost']).annotate({ jsonSchemaExamples: ['normal'] }),
  ),
  nonPublic: Schema.optionalKey(
    Schema.Struct({
      fullName: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Bentley Cook'] }),
      ),
      initials: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['BC'] })),
      avatarUrl: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
          description: 'A URL that references the non-public avatar for the member',
          jsonSchemaExamples: [
            'https://trello-members.s3.amazonaws.com/5b02e7f4e1facdc393169f9d/db2adf80c2e6c26b76e1f10400eb4c45',
          ],
        }),
      ),
      avatarHash: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['db2adf80c2e6c26b76e1f10400eb4c45'] }),
      ),
    }).annotate({
      description:
        'Profile data with restricted visibility. These fields are visible only to members of the\nsame organization. The values here (full name, for example) may differ from the values\nat the top level of the response.\n',
    }),
  ),
  nonPublicAvailable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the response contains non-public profile data for the member',
      jsonSchemaExamples: [false],
    }),
  ),
  products: Schema.optionalKey(Schema.Array(Schema.Number.check(Schema.isInt()))),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      jsonSchemaExamples: ['https://trello.com/bentleycook'],
    }),
  ),
  username: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['bentleycook'] })),
  status: Schema.optionalKey(
    Schema.Literal('disconnected').annotate({ jsonSchemaExamples: ['disconnected'] }),
  ),
  aaEmail: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/)),
    ).annotate({ jsonSchemaExamples: [null] }),
  ),
  aaEnrolledDate: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: [null] }),
  ),
  aaId: Schema.optionalKey(Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: [null] })),
  avatarSource: Schema.optionalKey(
    Schema.Literals(['gravatar', 'upload']).annotate({ jsonSchemaExamples: ['gravatar'] }),
  ),
  email: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['bcook@atlassian.com'] }),
  ),
  gravatarHash: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['0a1e804f6e35a65ae5e1f7ef4c92471c'] }),
  ),
  idBoards: Schema.optionalKey(Schema.Array(TrelloIDSchema)),
  idOrganizations: Schema.optionalKey(Schema.Array(TrelloIDSchema)),
  idEnterprisesAdmin: Schema.optionalKey(Schema.Array(TrelloIDSchema)),
  limits: Schema.optionalKey(LimitsObjectSchema),
  loginTypes: Schema.optionalKey(
    Schema.Array(
      Schema.Literals(['password', 'saml']).annotate({ jsonSchemaExamples: ['password'] }),
    ),
  ),
  marketingOptIn: Schema.optionalKey(
    Schema.Struct({
      optedIn: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
      date: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2018-04-26T17:03:25.155Z'] }),
      ),
    }),
  ),
  messagesDismissed: Schema.optionalKey(
    Schema.Struct({
      name: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['ad-security-features'] }),
      ),
      count: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [4] })),
      lastDismissed: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ).annotate({ jsonSchemaExamples: ['2019-03-11T20:19:46.809Z'] }),
      ),
      _id: Schema.optionalKey(
        TrelloIDSchema.annotate({ jsonSchemaExamples: ['5995d44573d197eada632a32'] }),
      ),
    }),
  ),
  oneTimeMessagesDismissed: Schema.optionalKey(Schema.Array(Schema.String)),
  prefs: Schema.optionalKey(MemberPrefsSchema),
  trophies: Schema.optionalKey(Schema.Array(Schema.String)),
  uploadedAvatarHash: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['dac3ad49ff117829dd63a79bb2ea3426'] }),
  ),
  uploadedAvatarUrl: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      jsonSchemaExamples: [
        'https://trello-avatars.s3.amazonaws.com/dac3ad49ff117829dd63a79bb2ea3426',
      ],
    }),
  ),
  premiumFeatures: Schema.optionalKey(Schema.Array(Schema.String)),
  isAaMastered: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [false] })),
  ixUpdate: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: ['48427'] })),
  idBoardsPinned: Schema.optionalKey(Schema.NullOr(Schema.Array(TrelloIDSchema))),
})

export type Member = Schema.Schema.Type<typeof MemberSchema>

export const MembershipsSchema = Schema.Struct({ id: Schema.optionalKey(TrelloIDSchema) }).annotate(
  { description: '' },
)

export type Memberships = Schema.Schema.Type<typeof MembershipsSchema>

export const NotificationFieldsSchema = Schema.Literals([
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

export type NotificationFields = Schema.Schema.Type<typeof NotificationFieldsSchema>

export const NotificationSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['5dc591ac425f2a223aba0a8e'] }),
  ),
  unread: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
  type: Schema.optionalKey(
    Schema.Literal('cardDueSoon').annotate({ jsonSchemaExamples: ['cardDueSoon'] }),
  ),
  date: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['2019-11-08T16:02:52.763Z'] }),
  ),
  dateRead: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
  data: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [null] })),
  card: Schema.optionalKey(CardSchema),
  board: Schema.optionalKey(BoardSchema),
  idMemberCreator: Schema.optionalKey(
    Schema.NullOr(TrelloIDSchema).annotate({ jsonSchemaExamples: [null] }),
  ),
  idAction: Schema.optionalKey(
    Schema.NullOr(TrelloIDSchema).annotate({ jsonSchemaExamples: [null] }),
  ),
  reactions: Schema.optionalKey(
    Schema.Array(Schema.Unknown).annotate({ jsonSchemaExamples: [[]] }),
  ),
})

export type Notification = Schema.Schema.Type<typeof NotificationSchema>

export const NotificationChannelSettingsSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['5dc591ac425f2a223aba0a8e'] }),
  ),
  idMember: Schema.optionalKey(
    TrelloIDSchema.annotate({ jsonSchemaExamples: ['5589c3ea49b40cedc28cf70e'] }),
  ),
  blockedKeys: Schema.optionalKey(Schema.Array(BlockedKeySchema)),
  channel: Schema.optionalKey(ChannelSchema),
})

export type NotificationChannelSettings = Schema.Schema.Type<
  typeof NotificationChannelSettingsSchema
>

export const OrganizationFieldsSchema = Schema.Literals(['id', 'name'])

export type OrganizationFields = Schema.Schema.Type<typeof OrganizationFieldsSchema>

export const OrganizationSchema = Schema.Struct({
  id: Schema.optionalKey(TrelloIDSchema),
  name: Schema.optionalKey(Schema.String),
  displayName: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['Organization Name'] }),
  ),
  dateLastActivity: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2018-10-17T19:10:14.808Z'] }),
  ),
  prefs: Schema.optionalKey(OrganizationPrefsSchema),
  idEnterprise: Schema.optionalKey(TrelloIDSchema),
  offering: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['trello.enterprise'] }),
  ),
  url: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      jsonSchemaExamples: ['https://trello.com/w/<name>'],
    }),
  ),
  idBoards: Schema.optionalKey(Schema.Array(TrelloIDSchema)),
  memberships: Schema.optionalKey(Schema.Array(TrelloIDSchema)),
  premiumFeatures: Schema.optionalKey(Schema.Array(Schema.String)),
})

export type Organization = Schema.Schema.Type<typeof OrganizationSchema>

export const PendingOrganizationsSchema = Schema.Struct({
  id: Schema.optionalKey(
    TrelloIDSchema.annotate({ jsonSchemaExamples: ['617ac9070293e6612650e0ca'] }),
  ),
  idMember: Schema.optionalKey(
    TrelloIDSchema.annotate({ jsonSchemaExamples: ['5589c3ea49b40cedc28cf70e'] }),
  ),
  memberRequestor: Schema.optionalKey(
    Schema.Struct({
      id: Schema.optionalKey(
        TrelloIDSchema.annotate({ jsonSchemaExamples: ['59cd149051aa57a706962996'] }),
      ),
      fullName: Schema.optionalKey(
        Schema.String.annotate({ jsonSchemaExamples: ['Bob Loblaw (Trello)'] }),
      ),
    }),
  ),
  date: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2018-10-17T19:10:14.808Z'] }),
  ),
  displayName: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['Organization Name'] }),
  ),
  membershipCount: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [2] })),
  logoUrl: Schema.optionalKey(
    Schema.NullOr(Schema.String).annotate({ jsonSchemaExamples: [null] }),
  ),
  transferability: Schema.optionalKey(
    Schema.Struct({
      transferrable: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
      newBillableMembers: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            id: Schema.optionalKey(
              TrelloIDSchema.annotate({ jsonSchemaExamples: ['5ab10be237846c43015f1091'] }),
            ),
            fullName: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Bob Loblaw'] }),
            ),
            username: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['bobloblaw'] }),
            ),
            initials: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['BL'] })),
            avatarHash: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['fc8faaaee46666a4eb8b626c08933e16'] }),
            ),
          }),
        ),
      ),
      restrictedMembers: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            id: Schema.optionalKey(
              TrelloIDSchema.annotate({ jsonSchemaExamples: ['5ab10be237846c43015f1091'] }),
            ),
            fullName: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['Bob Loblaw'] }),
            ),
            username: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['bobloblaw'] }),
            ),
            initials: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['BL'] })),
            avatarHash: Schema.optionalKey(
              Schema.String.annotate({ jsonSchemaExamples: ['fc8faaaee46666a4eb8b626c08933e16'] }),
            ),
          }),
        ),
      ),
    }),
  ),
})

export type PendingOrganizations = Schema.Schema.Type<typeof PendingOrganizationsSchema>

export const PluginSchema = Schema.Struct({ id: Schema.optionalKey(TrelloIDSchema) })

export type Plugin = Schema.Schema.Type<typeof PluginSchema>

export const PluginDataSchema = Schema.Struct({
  id: Schema.optionalKey(
    TrelloIDSchema.annotate({ jsonSchemaExamples: ['5c487f39294cab6ac1d6b305'] }),
  ),
  idPlugin: Schema.optionalKey(
    TrelloIDSchema.annotate({ jsonSchemaExamples: ['55a5d915446f517774210003'] }),
  ),
  scope: Schema.optionalKey(
    Schema.Literals(['member', 'board', 'organization', 'card']).annotate({
      jsonSchemaExamples: ['organization'],
    }),
  ),
  idModel: Schema.optionalKey(
    TrelloIDSchema.annotate({ jsonSchemaExamples: ['586e8d7b1af892b26d5b76b1'] }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: [
        '{"token":"S=s458:U=bda7cda:E=16fd2e21f55:C=1687b30f2c0:P=185:A=it-team-0604:V=2:H=3b0f3bac9c2a2af766202ebb9530a4a5"}',
      ],
    }),
  ),
  access: Schema.optionalKey(
    Schema.Literals(['private', 'shared']).annotate({ jsonSchemaExamples: ['private'] }),
  ),
})

export type PluginData = Schema.Schema.Type<typeof PluginDataSchema>

export const PluginListingSchema = Schema.Struct({
  id: Schema.optionalKey(
    TrelloIDSchema.annotate({ jsonSchemaExamples: ['5a7cd2f8f99c517f58da1579'] }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['Attachment Section Example'] }),
  ),
  locale: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['en-US'] })),
  description: Schema.optionalKey(
    Schema.String.annotate({
      jsonSchemaExamples: ['The [Glitch](https://glitch.com) Power-Up allows you to...'],
    }),
  ),
  overview: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: [''] })),
})

export type PluginListing = Schema.Schema.Type<typeof PluginListingSchema>

export const SavedSearchSchema = Schema.Struct({
  id: Schema.optionalKey(
    TrelloIDSchema.annotate({ jsonSchemaExamples: ['5589b47349b40cedc28ceae2'] }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['My Cards'] })),
  query: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['@me'] })),
  pos: Schema.optionalKey(PosStringOrNumberSchema.annotate({ jsonSchemaExamples: [1638] })),
})

export type SavedSearch = Schema.Schema.Type<typeof SavedSearchSchema>

export const TagSchema = Schema.Struct({
  id: Schema.optionalKey(
    TrelloIDSchema.annotate({ jsonSchemaExamples: ['58dd6dcaf8b86744d3cb4cde'] }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['My Collection'] })),
})

export type Tag = Schema.Schema.Type<typeof TagSchema>

export const TokenPermissionSchema = Schema.Struct({
  idModel: Schema.optionalKey(Schema.Union([TrelloIDSchema, Schema.Literal('*')])),
  modelType: Schema.optionalKey(Schema.Literals(['board', 'member', 'organization', 'enterprise'])),
  read: Schema.optionalKey(Schema.Boolean),
  write: Schema.optionalKey(Schema.Boolean),
})

export type TokenPermission = Schema.Schema.Type<typeof TokenPermissionSchema>

export const TokenFieldsSchema = Schema.Literals([
  'identifier',
  'idMember',
  'dateCreated',
  'dateExpires',
  'permissions',
])

export type TokenFields = Schema.Schema.Type<typeof TokenFieldsSchema>

export const TokenSchema = Schema.Struct({
  id: Schema.optionalKey(
    TrelloIDSchema.annotate({ jsonSchemaExamples: ['5da728c55235b443c5b97181'] }),
  ),
  identifier: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['App Name'] })),
  idMember: Schema.optionalKey(
    TrelloIDSchema.annotate({ jsonSchemaExamples: ['5589c3ea49b40cedc28cf70e'] }),
  ),
  dateCreated: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ jsonSchemaExamples: ['2019-10-16T14:27:17.304Z'] }),
  ),
  dateExpires: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ).annotate({ jsonSchemaExamples: [null] }),
  ),
  permissions: Schema.optionalKey(Schema.Array(TokenPermissionSchema)),
})

export type Token = Schema.Schema.Type<typeof TokenSchema>

export const TransferrableOrganizationSchema = Schema.Struct({
  transferrable: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
  newBillableMembers: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        id: Schema.optionalKey(
          TrelloIDSchema.annotate({ jsonSchemaExamples: ['5ab10be237846c43015f1091'] }),
        ),
        fullName: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['Bob Loblaw'] }),
        ),
        username: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['bobloblaw'] })),
        initials: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['BL'] })),
        avatarHash: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['fc8faaaee46666a4eb8b626c08933e16'] }),
        ),
      }),
    ),
  ),
  restrictedMembers: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        id: Schema.optionalKey(
          TrelloIDSchema.annotate({ jsonSchemaExamples: ['5ab10be237846c43015f1091'] }),
        ),
        fullName: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['Bob Loblaw'] }),
        ),
        username: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['bobloblaw'] })),
        initials: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['BL'] })),
        avatarHash: Schema.optionalKey(
          Schema.String.annotate({ jsonSchemaExamples: ['fc8faaaee46666a4eb8b626c08933e16'] }),
        ),
      }),
    ),
  ),
})

export type TransferrableOrganization = Schema.Schema.Type<typeof TransferrableOrganizationSchema>

export const WebhookSchema = Schema.Struct({
  id: Schema.optionalKey(
    TrelloIDSchema.annotate({ jsonSchemaExamples: ['58dd6dcaf8b86744d3cb4cde'] }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ jsonSchemaExamples: ['Board Webhook'] }),
  ),
  idModel: Schema.optionalKey(
    TrelloIDSchema.annotate({ jsonSchemaExamples: ['59cd149051aa57a706962996'] }),
  ),
  callbackURL: Schema.optionalKey(
    Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
      jsonSchemaExamples: ['https://mywebhookurl.com/?type=board'],
    }),
  ),
  active: Schema.optionalKey(Schema.Boolean.annotate({ jsonSchemaExamples: [true] })),
  consecutiveFailures: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [0] })),
  firstConsecutiveFailDate: Schema.optionalKey(
    Schema.NullOr(
      Schema.String.check(
        Schema.isPattern(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
        ),
      ),
    ).annotate({ jsonSchemaExamples: [null] }),
  ),
})

export type Webhook = Schema.Schema.Type<typeof WebhookSchema>

export const ErrorSchema = Schema.Struct({ code: Schema.String, message: Schema.String })

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const CFValueSchema = Schema.Struct({ number: Schema.optionalKey(Schema.String) })

export type CFValue = Schema.Schema.Type<typeof CFValueSchema>

export const CustomFieldItemValueSchema = Schema.Struct({
  value: Schema.optionalKey(Schema.Struct({})),
})

export type CustomFieldItemValue = Schema.Schema.Type<typeof CustomFieldItemValueSchema>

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
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      display: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      entities: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      member: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      member_fields: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('avatarHash,fullName,initials,username')),
      ),
      memberCreator: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      memberCreator_fields: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('avatarHash,fullName,initials,username')),
      ),
    }),
  ),
})

export const putActionsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ text: Schema.String })),
})

export const deleteActionsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
})

export const getActionsIdFieldHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: TrelloIDSchema, field: ActionFieldsSchema }),
  ),
  response: Schema.toStandardSchemaV1(ActionSchema),
})

export const getActionsIdBoardHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ fields: Schema.optionalKey(BoardFieldsSchema) }),
  ),
  response: Schema.toStandardSchemaV1(BoardSchema),
})

export const getActionsIdCardHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: CardFieldsSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(CardSchema),
})

export const getActionsIdListHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: ListFieldsSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(TrelloListSchema),
})

export const getActionsIdMemberHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: MemberFieldsSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(MemberSchema),
})

export const getActionsIdMemberCreatorHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: MemberFieldsSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(MemberSchema),
})

export const getActionsIdOrganizationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: OrganizationFieldsSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(OrganizationSchema),
})

export const putActionsIdTextHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ value: Schema.String })),
})

export const getActionsIdActionReactionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idAction: TrelloIDSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      member: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      emoji: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
})

export const postActionsIdActionReactionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idAction: TrelloIDSchema })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      shortName: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The primary `shortName` of the emoji to add. See [/emoji](#emoji)',
        }),
      ),
      skinVariation: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The `skinVariation` of the emoji to add. See [/emoji](#emoji)',
        }),
      ),
      native: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The emoji to add as a native unicode emoji. See [/emoji](#emoji)',
        }),
      ),
      unified: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The `unified` value of the emoji to add. See [/emoji](#emoji)',
        }),
      ),
    }),
  ),
})

export const getActionsIdActionReactionsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idAction: TrelloIDSchema, id: TrelloIDSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      member: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      emoji: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
})

export const deleteActionsIdActionReactionsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idAction: TrelloIDSchema, id: TrelloIDSchema })),
})

export const getActionsIdActionReactionsSummaryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idAction: TrelloIDSchema })),
})

export const getApplicationsKeyComplianceHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ key: Schema.String })),
})

export const getBatchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(Schema.Struct({ urls: Schema.String })),
})

export const getBoardsIdMembershipsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      filter: Schema.Literals(['admins', 'all', 'none', 'normal']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('all')),
      ),
      activity: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      orgMemberType: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      member: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      member_fields: MemberFieldsSchema.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('fullname,username')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(MembershipsSchema),
})

export const getBoardsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      actions: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      boardStars: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('none'))),
      cards: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('none'))),
      card_pluginData: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      checklists: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('none'))),
      customFields: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      fields: Schema.String.pipe(
        Schema.withDecodingDefaultType(
          Effect.succeed(
            'name,desc,descData,closed,idOrganization,pinned,url,shortUrl,prefs,labelNames',
          ),
        ),
      ),
      labels: Schema.optionalKey(Schema.String),
      lists: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('open'))),
      members: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('none'))),
      memberships: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('none'))),
      pluginData: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      organization: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      organization_pluginData: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      myPrefs: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      tags: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(BoardSchema),
})

export const putBoardsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String),
      desc: Schema.optionalKey(Schema.String),
      closed: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      subscribed: Schema.optionalKey(TrelloIDSchema),
      idOrganization: Schema.optionalKey(Schema.String),
      'prefs/permissionLevel': Schema.optionalKey(Schema.String),
      'prefs/selfJoin': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      'prefs/cardCovers': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      'prefs/hideVotes': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      'prefs/invitations': Schema.optionalKey(Schema.String),
      'prefs/voting': Schema.optionalKey(Schema.String),
      'prefs/comments': Schema.optionalKey(Schema.String),
      'prefs/background': Schema.optionalKey(Schema.String),
      'prefs/cardAging': Schema.optionalKey(Schema.String),
      'prefs/calendarFeedEnabled': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
})

export const deleteBoardsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const getBoardsIdFieldHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, field: Schema.String })),
})

export const getBoardsBoardIdActionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ boardId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.optionalKey(
        Schema.Struct({
          id: Schema.optionalKey(TrelloIDSchema),
          idMemberCreator: Schema.optionalKey(TrelloIDSchema),
          data: Schema.optionalKey(
            Schema.Struct({
              text: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Can never go wrong with bowie'] }),
              ),
              card: Schema.optionalKey(
                Schema.Struct({
                  id: Schema.optionalKey(TrelloIDSchema),
                  name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Bowie'] }),
                  ),
                  idShort: Schema.optionalKey(
                    Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
                      .pipe(
                        Schema.decodeTo(
                          Schema.Finite,
                          SchemaTransformation.transform({
                            decode: (input) => Number(input),
                            encode: (output) => String(output),
                          }),
                        ),
                      )
                      .check(Schema.isInt())
                      .annotate({ jsonSchemaExamples: [7] }),
                  ),
                  shortLink: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['3CsPkqOF'] }),
                  ),
                }),
              ),
              board: Schema.optionalKey(
                Schema.Struct({
                  id: Schema.optionalKey(TrelloIDSchema),
                  name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Mullets'] }),
                  ),
                  shortLink: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['3CsPkqOF'] }),
                  ),
                }),
              ),
              list: Schema.optionalKey(
                Schema.Struct({
                  id: Schema.optionalKey(TrelloIDSchema),
                  name: Schema.optionalKey(
                    Schema.String.annotate({ jsonSchemaExamples: ['Amazing'] }),
                  ),
                }),
              ),
            }),
          ),
          type: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['commentCard'] })),
          date: Schema.optionalKey(
            Schema.String.check(
              Schema.isPattern(
                /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
              ),
            ).annotate({ jsonSchemaExamples: ['2020-03-09T19:41:51.396Z'] }),
          ),
          limits: Schema.optionalKey(
            Schema.Struct({
              reactions: Schema.optionalKey(
                Schema.Struct({
                  perAction: Schema.optionalKey(
                    Schema.Struct({
                      status: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: ['ok'] }),
                      ),
                      disableAt: Schema.optionalKey(
                        Schema.String.check(
                          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        )
                          .pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          )
                          .annotate({ jsonSchemaExamples: [1000] }),
                      ),
                      warnAt: Schema.optionalKey(
                        Schema.String.check(
                          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        )
                          .pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          )
                          .annotate({ jsonSchemaExamples: [900] }),
                      ),
                    }),
                  ),
                  uniquePerAction: Schema.optionalKey(
                    Schema.Struct({
                      status: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: ['ok'] }),
                      ),
                      disableAt: Schema.optionalKey(
                        Schema.String.check(
                          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        )
                          .pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          )
                          .annotate({ jsonSchemaExamples: [1000] }),
                      ),
                      warnAt: Schema.optionalKey(
                        Schema.String.check(
                          Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
                        )
                          .pipe(
                            Schema.decodeTo(
                              Schema.Finite,
                              SchemaTransformation.transform({
                                decode: (input) => Number(input),
                                encode: (output) => String(output),
                              }),
                            ),
                          )
                          .annotate({ jsonSchemaExamples: [900] }),
                      ),
                    }),
                  ),
                }),
              ),
            }),
          ),
          display: Schema.optionalKey(
            Schema.Struct({
              translationKey: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['action_comment_on_card'] }),
              ),
              entities: Schema.optionalKey(
                Schema.Struct({
                  contextOn: Schema.optionalKey(
                    Schema.Struct({
                      type: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: ['translatable'] }),
                      ),
                      translationKey: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: ['action_on'] }),
                      ),
                      hideIfContext: Schema.optionalKey(
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                          ),
                        ).pipe(
                          Schema.decodeTo(
                            Schema.Boolean,
                            SchemaTransformation.transform({
                              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                              encode: (output) => (output ? 'true' : 'false'),
                            }),
                          ),
                        ),
                      ),
                      idContext: Schema.optionalKey(TrelloIDSchema),
                    }),
                  ),
                  card: Schema.optionalKey(
                    Schema.Struct({
                      type: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: ['card'] }),
                      ),
                      hideIfContext: Schema.optionalKey(
                        Schema.String.check(
                          Schema.isPattern(
                            /^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i,
                          ),
                        ).pipe(
                          Schema.decodeTo(
                            Schema.Boolean,
                            SchemaTransformation.transform({
                              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                              encode: (output) => (output ? 'true' : 'false'),
                            }),
                          ),
                        ),
                      ),
                      id: Schema.optionalKey(TrelloIDSchema),
                      shortLink: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: ['3CsPkqOF'] }),
                      ),
                      text: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: ['Bowie'] }),
                      ),
                    }),
                  ),
                  comment: Schema.optionalKey(
                    Schema.Struct({
                      type: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: ['comment'] }),
                      ),
                      text: Schema.optionalKey(
                        Schema.String.annotate({
                          jsonSchemaExamples: ['Can never go wrong with bowie'],
                        }),
                      ),
                    }),
                  ),
                  memberCreator: Schema.optionalKey(
                    Schema.Struct({
                      type: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: ['member'] }),
                      ),
                      id: Schema.optionalKey(TrelloIDSchema),
                      username: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: ['bobloblaw'] }),
                      ),
                      text: Schema.optionalKey(
                        Schema.String.annotate({ jsonSchemaExamples: ['Bob Loblaw (World)'] }),
                      ),
                    }),
                  ),
                }),
              ),
            }),
          ),
          memberCreator: Schema.optionalKey(
            Schema.Struct({
              id: Schema.optionalKey(
                TrelloIDSchema.annotate({ jsonSchemaExamples: ['5b02e7f4e1facdc393169f9d'] }),
              ),
              activityBlocked: Schema.optionalKey(
                Schema.String.check(
                  Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
                )
                  .pipe(
                    Schema.decodeTo(
                      Schema.Boolean,
                      SchemaTransformation.transform({
                        decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                        encode: (output) => (output ? 'true' : 'false'),
                      }),
                    ),
                  )
                  .annotate({ jsonSchemaExamples: [false] }),
              ),
              avatarHash: Schema.optionalKey(
                Schema.String.annotate({
                  jsonSchemaExamples: ['db2adf80c2e6c26b76e1f10400eb4c45'],
                }),
              ),
              avatarUrl: Schema.optionalKey(
                Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
                  jsonSchemaExamples: [
                    'https://trello-members.s3.amazonaws.com/5b02e7f4e1facdc393169f9d/db2adf80c2e6c26b76e1f10400eb4c45',
                  ],
                }),
              ),
              fullName: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['Bob Loblaw (Trello)'] }),
              ),
              idMemberReferrer: Schema.optionalKey(
                Schema.NullOr(TrelloIDSchema).annotate({ jsonSchemaExamples: [null] }),
              ),
              initials: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['BL'] })),
              username: Schema.optionalKey(
                Schema.String.annotate({ jsonSchemaExamples: ['bobloblaw'] }),
              ),
            }),
          ),
        }),
      ),
      filter: Schema.optionalKey(Schema.String),
      format: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('list'))),
      idModels: Schema.optionalKey(Schema.String),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
      member: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      member_fields: Schema.String.pipe(
        Schema.withDecodingDefaultType(
          Effect.succeed(
            'activityBlocked,avatarHash,avatarUrl,fullName,idMemberReferrer,initials,nonPublic,nonPublicAvailable,username',
          ),
        ),
      ),
      memberCreator: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      memberCreator_fields: Schema.String.pipe(
        Schema.withDecodingDefaultType(
          Effect.succeed(
            'activityBlocked,avatarHash,avatarUrl,fullName,idMemberReferrer,initials,nonPublic,nonPublicAvailable,username',
          ),
        ),
      ),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      reactions: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      before: Schema.optionalKey(Schema.String),
      since: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getBoardsBoardIdBoardStarsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ boardId: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      filter: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('mine'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Union([BoardStarsSchema]))),
})

export const getBoardsIdChecklistsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const getBoardsIdCardsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
})

export const getBoardsIdCardsFilterHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.String,
      filter: Schema.Literals([
        'all',
        'closed',
        'complete',
        'incomplete',
        'none',
        'open',
        'visible',
      ]),
    }),
  ),
})

export const getBoardsIdCustomFieldsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
  response: Schema.toStandardSchemaV1(Schema.Array(CustomFieldSchema)),
})

export const getBoardsIdLabelsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.optionalKey(LabelSchema),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
    }),
  ),
})

export const postBoardsIdLabelsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ name: Schema.String, color: Schema.String })),
})

export const getBoardsIdListsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cards: Schema.optionalKey(ViewFilterSchema),
      card_fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      filter: Schema.optionalKey(ViewFilterSchema),
      fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(TrelloListSchema)),
})

export const postBoardsIdListsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String,
      pos: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('top'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(TrelloListSchema),
})

export const getBoardsIdListsFilterHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema, filter: ViewFilterSchema })),
})

export const getBoardsIdMembersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
})

export const putBoardsIdMembersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      email: Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      ),
      type: Schema.Literals(['admin', 'normal', 'observer']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('normal')),
      ),
    }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      fullName: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'The full name of the user to as a member of the board. Must have a length of at least 1 and cannot begin nor end with a space.',
        }),
      ),
    }),
  ),
})

export const putBoardsIdMembersIdMemberHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema, idMember: TrelloIDSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      type: Schema.Literals(['admin', 'normal', 'observer']),
      allowBillableGuest: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
})

export const deleteBoardsIdMembersIdMemberHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema, idMember: TrelloIDSchema })),
})

export const putBoardsIdMembershipsIdMembershipHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: TrelloIDSchema, idMembership: TrelloIDSchema }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      type: Schema.Literals(['admin', 'normal', 'observer']),
      member_fields: Schema.optionalKey(
        Schema.Literals([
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
  ),
})

export const putBoardsIdMyPrefsEmailPositionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ value: Schema.Literals(['bottom', 'top']) })),
})

export const putBoardsIdMyPrefsIdEmailListHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ value: TrelloIDSchema })),
})

export const putBoardsIdMyPrefsShowSidebarHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      value: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      ).pipe(
        Schema.decodeTo(
          Schema.Boolean,
          SchemaTransformation.transform({
            decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
            encode: (output) => (output ? 'true' : 'false'),
          }),
        ),
      ),
    }),
  ),
})

export const putBoardsIdMyPrefsShowSidebarActivityHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      value: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      ).pipe(
        Schema.decodeTo(
          Schema.Boolean,
          SchemaTransformation.transform({
            decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
            encode: (output) => (output ? 'true' : 'false'),
          }),
        ),
      ),
    }),
  ),
})

export const putBoardsIdMyPrefsShowSidebarBoardActionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      value: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      ).pipe(
        Schema.decodeTo(
          Schema.Boolean,
          SchemaTransformation.transform({
            decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
            encode: (output) => (output ? 'true' : 'false'),
          }),
        ),
      ),
    }),
  ),
})

export const putBoardsIdMyPrefsShowSidebarMembersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      value: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      ).pipe(
        Schema.decodeTo(
          Schema.Boolean,
          SchemaTransformation.transform({
            decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
            encode: (output) => (output ? 'true' : 'false'),
          }),
        ),
      ),
    }),
  ),
})

export const postBoardsIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 16384, {
          expected: 'a string of at most 16384 characters',
        }),
      ),
      defaultLabels: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      defaultLists: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      desc: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 0, {
            expected: 'a string of at least 0 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 16384, {
            expected: 'a string of at most 16384 characters',
          }),
        ),
      ),
      idOrganization: Schema.optionalKey(TrelloIDSchema),
      idBoardSource: Schema.optionalKey(TrelloIDSchema),
      keepFromSource: Schema.Literals(['cards', 'none']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('none')),
      ),
      powerUps: Schema.optionalKey(
        Schema.Literals(['all', 'calendar', 'cardAging', 'recap', 'voting']),
      ),
      prefs_permissionLevel: Schema.Literals(['org', 'private', 'public']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('private')),
      ),
      prefs_voting: Schema.Literals(['disabled', 'members', 'observers', 'org', 'public']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('disabled')),
      ),
      prefs_comments: Schema.Literals(['disabled', 'members', 'observers', 'org', 'public']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('members')),
      ),
      prefs_invitations: Schema.Literals(['members', 'admins']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('members')),
      ),
      prefs_selfJoin: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      prefs_cardCovers: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      prefs_background: Schema.Literals([
        'blue',
        'orange',
        'green',
        'red',
        'purple',
        'pink',
        'lime',
        'sky',
        'grey',
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('blue'))),
      prefs_cardAging: Schema.Literals(['pirate', 'regular']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('regular')),
      ),
    }),
  ),
})

export const postBoardsIdCalendarKeyGenerateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
})

export const postBoardsIdEmailKeyGenerateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
})

export const postBoardsIdIdTagsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ value: TrelloIDSchema })),
})

export const postBoardsIdMarkAsViewedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
})

export const getBoardsIdBoardPluginsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
  response: Schema.toStandardSchemaV1(Schema.Array(PluginSchema)),
})

export const postBoardsIdBoardPluginsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ idPlugin: Schema.optionalKey(TrelloIDSchema) })),
})

export const deleteBoardsIdBoardPluginsIdPluginHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema, idPlugin: TrelloIDSchema })),
})

export const getBoardsIdPluginsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      filter: Schema.Literals(['enabled', 'available']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('enabled')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PluginSchema),
})

export const postBoardsIdExportsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      attachments: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      attachment_age: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isGreaterThanOrEqualTo(0), Schema.isLessThanOrEqualTo(3650))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
    }),
  ),
  response: Schema.toStandardSchemaV1(ExportSchema),
})

export const getBoardsIdExportsIdExportHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema, idExport: TrelloIDSchema })),
  response: Schema.toStandardSchemaV1(ExportSchema),
})

export const deleteBoardsIdExportsIdExportHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema, idExport: TrelloIDSchema })),
})

export const getBoardsIdExportsIdExportDownloadHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema, idExport: TrelloIDSchema })),
})

export const getBoardsIdExportsMostRecentHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
  response: Schema.toStandardSchemaV1(ExportSchema),
})

export const postCardsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String),
      desc: Schema.optionalKey(Schema.String),
      pos: Schema.optionalKey(
        Schema.Union([
          Schema.Literals(['top', 'bottom']),
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
              Schema.isGreaterThanOrEqualTo(0),
            ),
        ]),
      ),
      due: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      start: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
      ),
      dueComplete: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      idList: TrelloIDSchema,
      idMembers: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Union([TrelloIDSchema]))),
        ),
      ),
      idLabels: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(Schema.Union([TrelloIDSchema]))),
        ),
      ),
      urlSource: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ),
      fileSource: Schema.optionalKey(Schema.instanceOf(File)),
      mimeType: Schema.optionalKey(Schema.String),
      idCardSource: Schema.optionalKey(TrelloIDSchema),
      keepFromSource: Schema.Literals([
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
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      address: Schema.optionalKey(Schema.String),
      locationName: Schema.optionalKey(Schema.String),
      coordinates: Schema.optionalKey(Schema.String),
      cardRole: Schema.optionalKey(
        Schema.NullOr(Schema.Literals(['separator', 'board', 'mirror', 'link'])),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CardSchema),
})

export const getCardsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.optionalKey(Schema.String),
      actions: Schema.optionalKey(Schema.String),
      attachments: Schema.Union([
        Schema.Literal('cover'),
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      attachment_fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      members: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      member_fields: Schema.optionalKey(Schema.String),
      membersVoted: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      memberVoted_fields: Schema.optionalKey(Schema.String),
      checkItemStates: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      checklists: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('none'))),
      checklist_fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      board: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      board_fields: Schema.optionalKey(Schema.String),
      list: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      pluginData: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      stickers: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      sticker_fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      customFieldItems: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(CardSchema),
})

export const putCardsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String),
      desc: Schema.optionalKey(Schema.String),
      closed: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      idMembers: Schema.optionalKey(TrelloIDSchema),
      idAttachmentCover: Schema.optionalKey(TrelloIDSchema),
      idList: Schema.optionalKey(TrelloIDSchema),
      idLabels: Schema.optionalKey(TrelloIDSchema),
      idBoard: Schema.optionalKey(TrelloIDSchema),
      pos: Schema.optionalKey(
        Schema.Union([
          Schema.Literals(['top', 'bottom']),
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
        ]),
      ),
      due: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
      ),
      start: Schema.optionalKey(
        Schema.NullOr(
          Schema.String.check(
            Schema.isPattern(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
            ),
          ),
        ),
      ),
      dueComplete: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      subscribed: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      address: Schema.optionalKey(Schema.String),
      locationName: Schema.optionalKey(Schema.String),
      coordinates: Schema.optionalKey(Schema.String),
      cover: Schema.optionalKey(
        Schema.Struct({
          value: Schema.optionalKey(
            Schema.Struct({
              color: Schema.optionalKey(
                Schema.Literals([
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
                ]).annotate({
                  description:
                    'One of: `pink, yellow, lime, blue, black, orange, red, purple, sky, green`',
                  jsonSchemaExamples: ['pink'],
                }),
              ),
              brightness: Schema.optionalKey(
                Schema.Literals(['dark', 'light']).annotate({
                  description:
                    'Determines whether the text on the cover should be dark or light. Setting it to `light` will make the text on the card cover dark. And vice versa, setting it to dark will make the text on the card cover light',
                }),
              ),
              url: Schema.optionalKey(
                Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
                  description:
                    'Used if making an image the cover. Only Unsplash URLs (https://images.unsplash.com/) work.',
                }),
              ),
            }).annotate({
              description:
                "An object containing information regarding the card's cover \n `brightness` can be sent alongside any of the other parameters, but all of the other parameters are mutually exclusive; you can not have the cover be a color and an `idAttachment` at the same time.",
            }),
          ),
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CardSchema),
})

export const deleteCardsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
})

export const getCardsIdFieldHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema, field: CardFieldsSchema })),
  response: Schema.toStandardSchemaV1(CardSchema),
})

export const getCardsIdActionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      filter: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('commentCard, updateCard:idList')),
      ),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isLessThanOrEqualTo(19))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(ActionSchema)),
})

export const getCardsIdAttachmentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      filter: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('false'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Union([AttachmentSchema]))),
})

export const postCardsIdAttachmentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String),
      file: Schema.optionalKey(Schema.instanceOf(File)),
      mimeType: Schema.optionalKey(Schema.String),
      url: Schema.optionalKey(Schema.String),
      setCover: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Union([AttachmentSchema]))),
})

export const getCardsIdAttachmentsIdAttachmentHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: TrelloIDSchema, idAttachment: TrelloIDSchema }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(Schema.Array(Schema.Union([AttachmentFieldsSchema]))),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(['all']))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Union([AttachmentSchema]))),
})

export const deleteCardsIdAttachmentsIdAttachmentHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: TrelloIDSchema, idAttachment: TrelloIDSchema }),
  ),
})

export const getCardsIdBoardHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
    }),
  ),
})

export const getCardsIdCheckItemStatesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
    }),
  ),
})

export const getCardsIdChecklistsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      checkItems: Schema.Literals(['all', 'none']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('all')),
      ),
      checkItem_fields: Schema.optionalKey(
        Schema.Literals([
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
      filter: Schema.Literals(['all', 'none']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('all')),
      ),
      fields: Schema.Literals(['all', 'name', 'nameData', 'pos', 'state', 'type']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('all')),
      ),
    }),
  ),
})

export const postCardsIdChecklistsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String),
      idChecklistSource: Schema.optionalKey(TrelloIDSchema),
      pos: Schema.optionalKey(Schema.String),
    }),
  ),
})

export const getCardsIdCheckItemIdCheckItemHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: TrelloIDSchema, idCheckItem: TrelloIDSchema }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.String.pipe(
        Schema.withDecodingDefaultType(
          Effect.succeed('name,nameData,pos,state,due,dueReminder,idMember'),
        ),
      ),
    }),
  ),
})

export const putCardsIdCheckItemIdCheckItemHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: TrelloIDSchema, idCheckItem: TrelloIDSchema }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String),
      state: Schema.optionalKey(Schema.Literals(['complete', 'incomplete'])),
      idChecklist: Schema.optionalKey(TrelloIDSchema),
      pos: Schema.optionalKey(
        Schema.Union([
          Schema.Literals(['top', 'bottom']),
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            )
            .annotate({ jsonSchemaExamples: [1293.5] }),
        ]),
      ),
      due: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      dueReminder: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              ).pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              ),
            ),
          ),
        ),
      ),
      idMember: Schema.optionalKey(TrelloIDSchema),
    }),
  ),
})

export const deleteCardsIdCheckItemIdCheckItemHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: TrelloIDSchema, idCheckItem: TrelloIDSchema }),
  ),
})

export const getCardsIdListHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
    }),
  ),
})

export const getCardsIdMembersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('avatarHash,fullName,initials,username')),
      ),
    }),
  ),
})

export const getCardsIdMembersVotedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('avatarHash,fullName,initials,username')),
      ),
    }),
  ),
})

export const postCardsIdMembersVotedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ value: TrelloIDSchema })),
})

export const getCardsIdPluginDataHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
})

export const getCardsIdStickersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
    }),
  ),
})

export const postCardsIdStickersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      image: Schema.String,
      top: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          Schema.isGreaterThanOrEqualTo(-60),
          Schema.isLessThanOrEqualTo(100),
        ),
      left: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          Schema.isGreaterThanOrEqualTo(-60),
          Schema.isLessThanOrEqualTo(100),
        ),
      zIndex: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      rotate: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(360),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
    }),
  ),
})

export const getCardsIdStickersIdStickerHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: TrelloIDSchema, idSticker: TrelloIDSchema }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
    }),
  ),
})

export const putCardsIdStickersIdStickerHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: TrelloIDSchema, idSticker: TrelloIDSchema }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      top: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          Schema.isGreaterThanOrEqualTo(-60),
          Schema.isLessThanOrEqualTo(100),
        ),
      left: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          Schema.isGreaterThanOrEqualTo(-60),
          Schema.isLessThanOrEqualTo(100),
        ),
      zIndex: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt()),
      rotate: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(
          Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          Schema.isGreaterThanOrEqualTo(0),
          Schema.isLessThanOrEqualTo(360),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
    }),
  ),
})

export const deleteCardsIdStickersIdStickerHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: TrelloIDSchema, idSticker: TrelloIDSchema }),
  ),
})

export const putCardsIdActionsIdActionCommentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema, idAction: TrelloIDSchema })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ text: Schema.String })),
})

export const deleteCardsIdActionsIdActionCommentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema, idAction: TrelloIDSchema })),
})

export const putCardsIdCardCustomFieldIdCustomFieldItemHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ idCard: TrelloIDSchema, idCustomField: TrelloIDSchema }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Union([
      Schema.Struct({
        value: Schema.optionalKey(
          Schema.Struct({
            text: Schema.optionalKey(Schema.String),
            checked: Schema.optionalKey(Schema.Boolean),
            date: Schema.optionalKey(
              Schema.String.check(
                Schema.isPattern(
                  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                ),
              ).annotate({ jsonSchemaExamples: ['2018-03-13T16:00:00.000Z'] }),
            ),
            number: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['2154'] })),
          }).annotate({
            description:
              "An object containing the key and value to set for the card's Custom Field value. The key used to set the value should match the type of Custom Field defined.",
          }),
        ),
      }),
      Schema.Struct({
        idValue: Schema.optionalKey(
          TrelloIDSchema.annotate({
            description: 'The ID of the option for the list type Custom Field',
          }),
        ),
      }),
    ]),
  ),
})

export const putCardsIdCardCustomFieldsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      customFieldItems: Schema.optionalKey(
        Schema.Array(
          Schema.Struct({
            idCustomField: Schema.optionalKey(
              Schema.Unknown.annotate({
                description: 'The ID of the Custom Field',
                jsonSchemaExamples: ['5abbe4b7ddc1b351ef961414'],
              }),
            ),
            value: Schema.optionalKey(
              Schema.Struct({
                text: Schema.optionalKey(Schema.String),
                checked: Schema.optionalKey(Schema.Boolean),
                date: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
                    ),
                  ).annotate({ jsonSchemaExamples: ['2018-03-13T16:00:00.000Z'] }),
                ),
                number: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['2154'] }),
                ),
              }).annotate({
                description:
                  "An object containing the key and value to set for the card's Custom Field value. The key used to set the value should match the type of Custom Field defined. This is optional if Custom Field is list type.",
              }),
            ),
            idValue: Schema.optionalKey(
              Schema.Unknown.annotate({
                description:
                  'The ID of the option for the list type Custom Field. This is optional if Custom Field is not list type.',
                jsonSchemaExamples: ['5abbe4b7ddc1b351ef961414'],
              }),
            ),
          }),
        ).annotate({
          description:
            'An array of objects containing the custom field ID, key and value, and ID of list type option.',
        }),
      ),
    }),
  ),
})

export const getCardsIdCustomFieldItemsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
  response: Schema.toStandardSchemaV1(Schema.Array(CustomFieldItemsSchema)),
})

export const postCardsIdActionsCommentsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ text: Schema.String })),
  response: Schema.toStandardSchemaV1(ActionSchema),
})

export const postCardsIdIdLabelsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ value: Schema.optionalKey(TrelloIDSchema) })),
})

export const postCardsIdIdMembersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ value: Schema.optionalKey(TrelloIDSchema) })),
})

export const postCardsIdLabelsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ color: Schema.String, name: Schema.optionalKey(Schema.String) }),
  ),
})

export const postCardsIdMarkAssociatedNotificationsReadHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
})

export const deleteCardsIdIdLabelsIdLabelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema, idLabel: TrelloIDSchema })),
})

export const deleteCardsIdIdMembersIdMemberHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema, idMember: TrelloIDSchema })),
})

export const deleteCardsIdMembersVotedIdMemberHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema, idMember: TrelloIDSchema })),
})

export const putCardsIdCardChecklistIdChecklistCheckItemIdCheckItemHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      idCard: TrelloIDSchema,
      idCheckItem: TrelloIDSchema,
      idChecklist: TrelloIDSchema,
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pos: Schema.optionalKey(
        Schema.Union([
          Schema.Literals(['top', 'bottom']),
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            )
            .annotate({ jsonSchemaExamples: [1293.5] }),
        ]),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CheckItemSchema),
})

export const deleteCardsIdChecklistsIdChecklistHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: TrelloIDSchema, idChecklist: TrelloIDSchema }),
  ),
})

export const postChecklistsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      idCard: TrelloIDSchema,
      name: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 16384, {
            expected: 'a string of at most 16384 characters',
          }),
        ),
      ),
      pos: Schema.optionalKey(
        Schema.Union([
          Schema.Literals(['top', 'bottom']),
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            )
            .annotate({ jsonSchemaExamples: [1293.5] }),
        ]),
      ),
      idChecklistSource: Schema.optionalKey(TrelloIDSchema),
    }),
  ),
})

export const getChecklistsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      cards: Schema.Literals(['all', 'closed', 'none', 'open', 'visible']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('none')),
      ),
      checkItems: Schema.Literals(['all', 'none']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('all')),
      ),
      checkItem_fields: Schema.optionalKey(
        Schema.Literals([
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
      fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
    }),
  ),
})

export const putChecklistsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String),
      pos: Schema.optionalKey(
        Schema.Union([
          Schema.Literals(['top', 'bottom']),
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            )
            .annotate({ jsonSchemaExamples: [1293.5] }),
        ]),
      ),
    }),
  ),
})

export const deleteChecklistsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
})

export const getChecklistsIdFieldHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: TrelloIDSchema, field: Schema.Literals(['name', 'pos']) }),
  ),
})

export const putChecklistsIdFieldHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: TrelloIDSchema, field: Schema.Literals(['name', 'pos']) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      value: Schema.Union([
        Schema.Union([
          Schema.Literals(['top', 'bottom']),
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            )
            .annotate({ jsonSchemaExamples: [1293.5] }),
        ]),
        TrelloIDSchema,
      ]),
    }),
  ),
})

export const getChecklistsIdBoardHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.Literals(['all', 'name']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('all')),
      ),
    }),
  ),
})

export const getChecklistsIdCardsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
})

export const getChecklistsIdCheckItemsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      filter: Schema.Literals(['all', 'none']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('all')),
      ),
      fields: Schema.optionalKey(
        Schema.Literals([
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
  ),
})

export const postChecklistsIdCheckItemsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 16384, {
          expected: 'a string of at most 16384 characters',
        }),
      ),
      pos: Schema.Union([
        Schema.Literals(['top', 'bottom']),
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          )
          .annotate({ jsonSchemaExamples: [1293.5] }),
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('bottom'))),
      checked: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      due: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
          ),
        ),
      ),
      dueReminder: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === 'null' ? null : input),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(
            Schema.NullOr(
              Schema.String.check(
                Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
              ).pipe(
                Schema.decodeTo(
                  Schema.Finite,
                  SchemaTransformation.transform({
                    decode: (input) => Number(input),
                    encode: (output) => String(output),
                  }),
                ),
              ),
            ),
          ),
        ),
      ),
      idMember: Schema.optionalKey(TrelloIDSchema),
    }),
  ),
})

export const getChecklistsIdCheckItemsIdCheckItemHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: TrelloIDSchema, idCheckItem: TrelloIDSchema }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.optionalKey(
        Schema.Literals([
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
  ),
})

export const deleteChecklistsIdCheckItemsIdCheckItemHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: TrelloIDSchema, idCheckItem: TrelloIDSchema }),
  ),
})

export const postCustomFieldsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      idModel: TrelloIDSchema.annotate({
        description:
          'The ID of the model for which the Custom Field is being defined. This should always be the ID of a board.',
      }),
      modelType: Schema.Literal('board').annotate({
        description:
          'The type of model that the Custom Field is being defined on. This should always be `board`.',
      }),
      name: Schema.String.annotate({ description: 'The name of the Custom Field' }),
      type: Schema.Literals(['checkbox', 'list', 'number', 'text', 'date']).annotate({
        description: 'The type of Custom Field to create.',
      }),
      options: Schema.optionalKey(
        Schema.String.annotate({ description: 'If the type is `checkbox` ' }),
      ),
      pos: PosStringOrNumberSchema.annotate({ description: '' }),
      display_cardFront: Schema.Boolean.pipe(
        Schema.withDecodingDefault(Effect.succeed(true)),
      ).annotate({
        description: 'Whether this Custom Field should be shown on the front of Cards',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(CustomFieldSchema),
})

export const getCustomFieldsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
  response: Schema.toStandardSchemaV1(CustomFieldSchema),
})

export const putCustomFieldsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(
        Schema.String.annotate({ description: 'The name of the Custom Field' }),
      ),
      pos: Schema.optionalKey(PosStringOrNumberSchema),
      'display/cardFront': Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether to display this custom field on the front of cards',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CustomFieldSchema),
})

export const deleteCustomFieldsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
})

export const getCustomFieldsIdOptionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
})

export const postCustomFieldsIdOptionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
})

export const getCustomFieldsIdOptionsIdCustomFieldOptionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: TrelloIDSchema, idCustomFieldOption: TrelloIDSchema }),
  ),
})

export const deleteCustomFieldsIdOptionsIdCustomFieldOptionHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: TrelloIDSchema, idCustomFieldOption: TrelloIDSchema }),
  ),
})

export const getEmojiHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      locale: Schema.optionalKey(Schema.String),
      spritesheets: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(EmojiSchema),
})

export const getEnterprisesIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      members: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('none'))),
      member_fields: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('avatarHash, fullName, initials, username')),
      ),
      member_filter: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('none'))),
      member_sort: Schema.optionalKey(Schema.String),
      member_sortBy: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('none'))),
      member_sortOrder: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('id'))),
      member_startIndex: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(1))),
      member_count: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      organizations: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('none'))),
      organization_fields: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('none')),
      ),
      organization_paid_accounts: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      organization_memberships: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('none')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(EnterpriseSchema),
})

export const getEnterprisesIdAuditlogHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
  response: Schema.toStandardSchemaV1(Schema.Array(EnterpriseAuditLogSchema)),
})

export const getEnterprisesIdAdminsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('fullName, userName')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(EnterpriseAdminSchema),
})

export const getEnterprisesIdSignupUrlHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      authenticate: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      confirmationAccepted: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      returnUrl: Schema.NullOr(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ).pipe(Schema.withDecodingDefaultType(Effect.succeed(null))),
      tosAccepted: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Struct({ signupUrl: Schema.optionalKey(Schema.String) }),
  ),
})

export const getEnterprisesIdMembersQueryHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      licensed: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      deactivated: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      collaborator: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      managed: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      admin: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      activeSince: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('none'))),
      inactiveSince: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('none'))),
      search: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('none'))),
      cursor: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('none'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(MembershipSchema)),
})

export const getEnterprisesIdMembersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('avatarHash, fullName, initials, username')),
      ),
      filter: Schema.optionalKey(Schema.NullOr(Schema.String)),
      sort: Schema.optionalKey(Schema.String),
      sortBy: Schema.optionalKey(Schema.String),
      sortOrder: Schema.NullOr(Schema.Literals(['ascending', 'descending', 'asc', 'desc'])).pipe(
        Schema.withDecodingDefaultType(Effect.succeed(null)),
      ),
      startIndex: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(9999),
          ),
      ),
      count: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('none'))),
      organization_fields: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('displayName')),
      ),
      board_fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('name'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(MemberSchema)),
})

export const getEnterprisesIdMembersIdMemberHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema, idMember: TrelloIDSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('avatarHash, fullName, initials, username')),
      ),
      organization_fields: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('displayName')),
      ),
      board_fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('name'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(MemberSchema),
})

export const getEnterprisesIdTransferrableOrganizationIdOrganizationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: TrelloIDSchema, idOrganization: TrelloIDSchema }),
  ),
  response: Schema.toStandardSchemaV1(TransferrableOrganizationSchema),
})

export const getEnterprisesIdTransferrableBulkIdOrganizationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: TrelloIDSchema,
      idOrganizations: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
            Schema.Union([
              Schema.Struct({
                id: Schema.optionalKey(TrelloIDSchema),
                name: Schema.optionalKey(Schema.String),
                displayName: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['Organization Name'] }),
                ),
                dateLastActivity: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                    ),
                  ).annotate({ jsonSchemaExamples: ['2018-10-17T19:10:14.808Z'] }),
                ),
                prefs: Schema.optionalKey(
                  Schema.Struct({
                    boardVisibilityRestrict: Schema.optionalKey(Schema.Struct({})),
                    boardDeleteRestrict: Schema.optionalKey(Schema.Struct({})),
                    attachmentRestrictions: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.Literals([
                              'computer',
                              'trello',
                              'google-drive',
                              'box',
                              'onedrive',
                              'link',
                            ]),
                          ),
                        ),
                      ),
                    ),
                    permissionLevel: Schema.optionalKey(
                      Schema.Literals([
                        'org',
                        'private',
                        'public',
                        'enterprise',
                        'domain',
                      ]).annotate({ jsonSchemaExamples: ['private'] }),
                    ),
                  }),
                ),
                idEnterprise: Schema.optionalKey(TrelloIDSchema),
                offering: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['trello.enterprise'] }),
                ),
                url: Schema.optionalKey(
                  Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
                    jsonSchemaExamples: ['https://trello.com/w/<name>'],
                  }),
                ),
                idBoards: Schema.optionalKey(
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(Schema.Array(TrelloIDSchema)),
                  ),
                ),
                memberships: Schema.optionalKey(
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(Schema.Array(TrelloIDSchema)),
                  ),
                ),
                premiumFeatures: Schema.optionalKey(
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(Schema.Array(Schema.String)),
                  ),
                ),
              }),
            ]),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(Schema.Union([TransferrableOrganizationSchema])),
  ),
})

export const putEnterprisesIdEnterpriseJoinRequestBulkHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      idOrganizations: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
            Schema.Union([
              Schema.Struct({
                id: Schema.optionalKey(TrelloIDSchema),
                name: Schema.optionalKey(Schema.String),
                displayName: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['Organization Name'] }),
                ),
                dateLastActivity: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                    ),
                  ).annotate({ jsonSchemaExamples: ['2018-10-17T19:10:14.808Z'] }),
                ),
                prefs: Schema.optionalKey(
                  Schema.Struct({
                    boardVisibilityRestrict: Schema.optionalKey(Schema.Struct({})),
                    boardDeleteRestrict: Schema.optionalKey(Schema.Struct({})),
                    attachmentRestrictions: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.Literals([
                              'computer',
                              'trello',
                              'google-drive',
                              'box',
                              'onedrive',
                              'link',
                            ]),
                          ),
                        ),
                      ),
                    ),
                    permissionLevel: Schema.optionalKey(
                      Schema.Literals([
                        'org',
                        'private',
                        'public',
                        'enterprise',
                        'domain',
                      ]).annotate({ jsonSchemaExamples: ['private'] }),
                    ),
                  }),
                ),
                idEnterprise: Schema.optionalKey(TrelloIDSchema),
                offering: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['trello.enterprise'] }),
                ),
                url: Schema.optionalKey(
                  Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
                    jsonSchemaExamples: ['https://trello.com/w/<name>'],
                  }),
                ),
                idBoards: Schema.optionalKey(
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(Schema.Array(TrelloIDSchema)),
                  ),
                ),
                memberships: Schema.optionalKey(
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(Schema.Array(TrelloIDSchema)),
                  ),
                ),
                premiumFeatures: Schema.optionalKey(
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(Schema.Array(Schema.String)),
                  ),
                ),
              }),
            ]),
          ),
        ),
      ),
    }),
  ),
})

export const getEnterprisesIdClaimableOrganizationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      limit: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt()),
      ),
      cursor: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(Schema.String),
      activeSince: Schema.optionalKey(Schema.String),
      inactiveSince: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(ClaimableOrganizationsSchema),
})

export const getEnterprisesIdPendingOrganizationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      activeSince: Schema.optionalKey(Schema.String),
      inactiveSince: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(PendingOrganizationsSchema)),
})

export const postEnterprisesIdTokensHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      expiration: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('none'))),
    }),
  ),
})

export const getEnterprisesIdOrganizationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: OrganizationFieldsSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      filter: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      startIndex: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(1),
            Schema.isLessThanOrEqualTo(9999),
          ),
      ),
      count: Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isInt32(),
            Schema.isGreaterThanOrEqualTo(0),
            Schema.isLessThanOrEqualTo(100),
          ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(OrganizationSchema)),
})

export const putEnterprisesIdOrganizationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ idOrganization: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Union([OrganizationSchema]))),
})

export const putEnterprisesIdMembersIdMemberLicensedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema, idMember: TrelloIDSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      value: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      ).pipe(
        Schema.decodeTo(
          Schema.Boolean,
          SchemaTransformation.transform({
            decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
            encode: (output) => (output ? 'true' : 'false'),
          }),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(MemberSchema),
})

export const putEnterprisesIdMembersIdMemberDeactivatedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema, idMember: TrelloIDSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      value: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      ).pipe(
        Schema.decodeTo(
          Schema.Boolean,
          SchemaTransformation.transform({
            decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
            encode: (output) => (output ? 'true' : 'false'),
          }),
        ),
      ),
      fields: MemberFieldsSchema.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('avatarHash, fullName, initials, username')),
      ),
      organization_fields: OrganizationFieldsSchema.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('displayName')),
      ),
      board_fields: BoardFieldsSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('name'))),
    }),
  ),
})

export const putEnterprisesIdAdminsIdMemberHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema, idMember: TrelloIDSchema })),
})

export const deleteEnterprisesIdAdminsIdMemberHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema, idMember: TrelloIDSchema })),
})

export const deleteEnterprisesIdOrganizationsIdOrgHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema, idOrg: TrelloIDSchema })),
})

export const getEnterprisesIdOrganizationsBulkIdOrganizationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: TrelloIDSchema,
      idOrganizations: Schema.Unknown.pipe(
        Schema.decodeTo(
          Schema.Unknown,
          SchemaTransformation.transform<unknown, unknown>({
            decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
            encode: (output) => output,
          }),
        ),
        Schema.decodeTo(
          Schema.Array(
            Schema.Union([
              Schema.Struct({
                id: Schema.optionalKey(TrelloIDSchema),
                name: Schema.optionalKey(Schema.String),
                displayName: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['Organization Name'] }),
                ),
                dateLastActivity: Schema.optionalKey(
                  Schema.String.check(
                    Schema.isPattern(
                      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))$/,
                    ),
                  ).annotate({ jsonSchemaExamples: ['2018-10-17T19:10:14.808Z'] }),
                ),
                prefs: Schema.optionalKey(
                  Schema.Struct({
                    boardVisibilityRestrict: Schema.optionalKey(Schema.Struct({})),
                    boardDeleteRestrict: Schema.optionalKey(Schema.Struct({})),
                    attachmentRestrictions: Schema.optionalKey(
                      Schema.Unknown.pipe(
                        Schema.decodeTo(
                          Schema.Unknown,
                          SchemaTransformation.transform<unknown, unknown>({
                            decode: (input) =>
                              input === undefined || Array.isArray(input) ? input : [input],
                            encode: (output) => output,
                          }),
                        ),
                        Schema.decodeTo(
                          Schema.Array(
                            Schema.Literals([
                              'computer',
                              'trello',
                              'google-drive',
                              'box',
                              'onedrive',
                              'link',
                            ]),
                          ),
                        ),
                      ),
                    ),
                    permissionLevel: Schema.optionalKey(
                      Schema.Literals([
                        'org',
                        'private',
                        'public',
                        'enterprise',
                        'domain',
                      ]).annotate({ jsonSchemaExamples: ['private'] }),
                    ),
                  }),
                ),
                idEnterprise: Schema.optionalKey(TrelloIDSchema),
                offering: Schema.optionalKey(
                  Schema.String.annotate({ jsonSchemaExamples: ['trello.enterprise'] }),
                ),
                url: Schema.optionalKey(
                  Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))).annotate({
                    jsonSchemaExamples: ['https://trello.com/w/<name>'],
                  }),
                ),
                idBoards: Schema.optionalKey(
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(Schema.Array(TrelloIDSchema)),
                  ),
                ),
                memberships: Schema.optionalKey(
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(Schema.Array(TrelloIDSchema)),
                  ),
                ),
                premiumFeatures: Schema.optionalKey(
                  Schema.Unknown.pipe(
                    Schema.decodeTo(
                      Schema.Unknown,
                      SchemaTransformation.transform<unknown, unknown>({
                        decode: (input) =>
                          input === undefined || Array.isArray(input) ? input : [input],
                        encode: (output) => output,
                      }),
                    ),
                    Schema.decodeTo(Schema.Array(Schema.String)),
                  ),
                ),
              }),
            ]),
          ),
        ),
      ),
    }),
  ),
})

export const getLabelsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
    }),
  ),
})

export const putLabelsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String),
      color: Schema.optionalKey(ColorSchema),
    }),
  ),
})

export const deleteLabelsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
})

export const putLabelsIdFieldHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.String, field: Schema.Literals(['color', 'name']) }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ value: TrelloIDSchema })),
})

export const postLabelsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ name: Schema.String, color: ColorSchema, idBoard: Schema.String }),
  ),
})

export const getListsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('name,closed,idBoard,pos')),
      ),
    }),
  ),
})

export const putListsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String),
      closed: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      idBoard: Schema.optionalKey(TrelloIDSchema),
      pos: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          Schema.Literals(['top', 'bottom']),
        ]),
      ),
      subscribed: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
})

export const postListsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String,
      idBoard: TrelloIDSchema,
      idListSource: Schema.optionalKey(TrelloIDSchema),
      pos: Schema.optionalKey(
        Schema.Union([
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            ),
          Schema.Literals(['top', 'bottom']),
        ]),
      ),
    }),
  ),
})

export const postListsIdArchiveAllCardsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
})

export const postListsIdMoveAllCardsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ idBoard: TrelloIDSchema, idList: TrelloIDSchema }),
  ),
})

export const putListsIdClosedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ value: Schema.optionalKey(TrelloIDSchema) })),
})

export const putListsIdIdBoardHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ value: TrelloIDSchema })),
})

export const putListsIdFieldHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: TrelloIDSchema, field: Schema.Literals(['name', 'pos', 'subscribed']) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      value: Schema.optionalKey(
        Schema.Union([
          Schema.String.annotate({ description: 'The new name for the List' }),
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            )
            .annotate({ description: 'The new position for the List' }),
          Schema.Literals(['top', 'bottom']).annotate({
            description: 'The new position for the List',
          }),
          Schema.String.check(
            Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
          ).pipe(
            Schema.decodeTo(
              Schema.Boolean,
              SchemaTransformation.transform({
                decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
                encode: (output) => (output ? 'true' : 'false'),
              }),
            ),
          ),
        ]),
      ),
    }),
  ),
})

export const getListsIdActionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ filter: Schema.optionalKey(Schema.String) })),
})

export const getListsIdBoardHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
    }),
  ),
})

export const getListsIdCardsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
  response: Schema.toStandardSchemaV1(Schema.Array(CardSchema)),
})

export const getMembersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.Union([TrelloIDSchema, Schema.String]) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      actions: Schema.optionalKey(Schema.String),
      boards: Schema.optionalKey(Schema.String),
      boardBackgrounds: Schema.Literals(['all', 'custom', 'default', 'none', 'premium']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('none')),
      ),
      boardsInvited: Schema.optionalKey(
        Schema.Literals([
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
      boardsInvited_fields: BoardFieldsSchema.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('name,closed,idOrganization,pinned')),
      ),
      boardStars: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      cards: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('none'))),
      customBoardBackgrounds: Schema.Literals(['all', 'none']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('none')),
      ),
      customEmoji: Schema.Literals(['all', 'none']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('none')),
      ),
      customStickers: Schema.Literals(['all', 'none']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('none')),
      ),
      fields: MemberFieldsSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      notifications: Schema.optionalKey(Schema.String),
      organizations: Schema.Literals(['all', 'members', 'none', 'public']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('none')),
      ),
      organization_fields: OrganizationFieldsSchema.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('all')),
      ),
      organization_paid_account: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      organizationsInvited: Schema.Literals(['all', 'members', 'none', 'public']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('none')),
      ),
      organizationsInvited_fields: OrganizationFieldsSchema.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('all')),
      ),
      paid_account: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      savedSearches: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      tokens: Schema.Literals(['all', 'none']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('none')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Union([MemberSchema])),
})

export const putMembersIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fullName: Schema.optionalKey(Schema.String),
      initials: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 1, {
            expected: 'a string of at least 1 character',
          }),
          Schema.makeFilter((input) => [...input].length <= 4, {
            expected: 'a string of at most 4 characters',
          }),
        ),
      ),
      username: Schema.optionalKey(Schema.String),
      bio: Schema.optionalKey(Schema.String),
      avatarSource: Schema.optionalKey(Schema.Literals(['gravatar', 'none', 'upload'])),
      'prefs/colorBlind': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      'prefs/locale': Schema.optionalKey(Schema.String),
      'prefs/minutesBetweenSummaries': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Union([MemberSchema])),
})

export const getMembersIdFieldHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: TrelloIDSchema, field: MemberFieldsSchema }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Union([MemberSchema])),
})

export const getMembersIdActionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ filter: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Union([MemberSchema]))),
})

export const getMembersIdBoardBackgroundsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      filter: Schema.Literals(['all', 'custom', 'default', 'none', 'premium']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('all')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Union([BoardBackgroundSchema]))),
})

export const postMembersIdBoardBackgroundsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ file: Schema.instanceOf(File) })),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Union([BoardBackgroundSchema]))),
})

export const getMembersIdBoardBackgroundsIdBackgroundHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: TrelloIDSchema, idBackground: TrelloIDSchema }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.Literals(['all', 'brightness', 'fullSizeUrl', 'scaled', 'tile']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('all')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BoardBackgroundSchema),
})

export const putMembersIdBoardBackgroundsIdBackgroundHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: TrelloIDSchema, idBackground: TrelloIDSchema }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      brightness: Schema.optionalKey(Schema.Literals(['dark', 'light', 'unknown'])),
      tile: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BoardBackgroundSchema),
})

export const deleteMembersIdBoardBackgroundsIdBackgroundHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: TrelloIDSchema, idBackground: TrelloIDSchema }),
  ),
})

export const getMembersIdBoardStarsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
})

export const postMembersIdBoardStarsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.Union([TrelloIDSchema, Schema.String]) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      idBoard: TrelloIDSchema,
      pos: Schema.Union([
        Schema.Literals(['top', 'bottom']),
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          )
          .annotate({ jsonSchemaExamples: [1293.5] }),
      ]),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(BoardStarsSchema)),
})

export const getMembersIdBoardStarsIdStarHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema, idStar: TrelloIDSchema })),
  response: Schema.toStandardSchemaV1(BoardStarsSchema),
})

export const putMembersIdBoardStarsIdStarHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema, idStar: TrelloIDSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      pos: Schema.optionalKey(
        Schema.Union([
          Schema.Literals(['top', 'bottom']),
          Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
            .pipe(
              Schema.decodeTo(
                Schema.Finite,
                SchemaTransformation.transform({
                  decode: (input) => Number(input),
                  encode: (output) => String(output),
                }),
              ),
            )
            .check(
              Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
            )
            .annotate({ jsonSchemaExamples: [1293.5] }),
        ]),
      ),
    }),
  ),
})

export const deleteMembersIdBoardStarsIdStarHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema, idStar: TrelloIDSchema })),
})

export const getMembersIdBoardsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      filter: Schema.Literals([
        'all',
        'closed',
        'members',
        'open',
        'organization',
        'public',
        'starred',
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      fields: BoardFieldsSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      lists: Schema.Literals(['all', 'closed', 'none', 'open']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('none')),
      ),
      organization: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      organization_fields: OrganizationFieldsSchema.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('name,displayName')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(BoardSchema)),
})

export const getMembersIdBoardsInvitedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: BoardFieldsSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(BoardSchema)),
})

export const getMembersIdCardsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      filter: Schema.Literals([
        'all',
        'closed',
        'complete',
        'incomplete',
        'none',
        'open',
        'visible',
      ]).pipe(Schema.withDecodingDefaultType(Effect.succeed('visible'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(CardSchema)),
})

export const getMembersIdCustomBoardBackgroundsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
  response: Schema.toStandardSchemaV1(Schema.Array(BoardBackgroundSchema)),
})

export const postMembersIdCustomBoardBackgroundsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ file: Schema.instanceOf(File) })),
  response: Schema.toStandardSchemaV1(BoardBackgroundSchema),
})

export const getMembersIdCustomBoardBackgroundsIdBackgroundHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.Union([TrelloIDSchema, Schema.String]),
      idBackground: TrelloIDSchema,
    }),
  ),
  response: Schema.toStandardSchemaV1(BoardBackgroundSchema),
})

export const putMembersIdCustomBoardBackgroundsIdBackgroundHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.Union([TrelloIDSchema, Schema.String]),
      idBackground: TrelloIDSchema,
    }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      brightness: Schema.optionalKey(Schema.Literals(['dark', 'light', 'unknown'])),
      tile: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(BoardBackgroundSchema),
})

export const deleteMembersIdCustomBoardBackgroundsIdBackgroundHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.Union([TrelloIDSchema, Schema.String]),
      idBackground: TrelloIDSchema,
    }),
  ),
})

export const getMembersIdCustomEmojiHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
  response: Schema.toStandardSchemaV1(Schema.Array(CustomEmojiSchema)),
})

export const postMembersIdCustomEmojiHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      file: Schema.instanceOf(File),
      name: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 2, {
          expected: 'a string of at least 2 characters',
        }),
        Schema.makeFilter((input) => [...input].length <= 64, {
          expected: 'a string of at most 64 characters',
        }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CustomEmojiSchema),
})

export const getMembersIdCustomEmojiIdEmojiHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema, idEmoji: TrelloIDSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.Literals(['name', 'url', 'all']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('all')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CustomEmojiSchema),
})

export const getMembersIdCustomStickersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
  response: Schema.toStandardSchemaV1(Schema.Array(CustomStickerSchema)),
})

export const postMembersIdCustomStickersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ file: Schema.instanceOf(File) })),
  response: Schema.toStandardSchemaV1(CustomStickerSchema),
})

export const getMembersIdCustomStickersIdStickerHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: TrelloIDSchema, idSticker: TrelloIDSchema }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: Schema.Literals(['scaled', 'url', 'all']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('all')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(CustomStickerSchema),
})

export const deleteMembersIdCustomStickersIdStickerHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: TrelloIDSchema, idSticker: TrelloIDSchema }),
  ),
})

export const getMembersIdNotificationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      entities: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      display: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      filter: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      read_filter: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(50))),
      page: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      before: Schema.optionalKey(Schema.String),
      since: Schema.optionalKey(Schema.String),
      memberCreator: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      memberCreator_fields: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('avatarHash,fullName,initials,username')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(NotificationSchema)),
})

export const getMembersIdOrganizationsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      filter: Schema.Literals(['all', 'members', 'none', 'public']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('all')),
      ),
      fields: OrganizationFieldsSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      paid_account: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(OrganizationSchema)),
})

export const getMembersIdOrganizationsInvitedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: OrganizationFieldsSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(OrganizationSchema)),
})

export const getMembersIdSavedSearchesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
  response: Schema.toStandardSchemaV1(Schema.Array(SavedSearchSchema)),
})

export const postMembersIdSavedSearchesHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.String,
      query: Schema.String,
      pos: Schema.Union([
        Schema.Literals(['top', 'bottom']),
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(
            Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
          )
          .annotate({ jsonSchemaExamples: [1293.5] }),
      ]),
    }),
  ),
  response: Schema.toStandardSchemaV1(SavedSearchSchema),
})

export const getMembersIdSavedSearchesIdSearchHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, idSearch: Schema.String })),
  response: Schema.toStandardSchemaV1(SavedSearchSchema),
})

export const putMembersIdSavedSearchesIdSearchHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, idSearch: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String),
      query: Schema.optionalKey(Schema.String),
      pos: Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(SavedSearchSchema),
})

export const deleteMembersIdSavedSearchesIdSearchHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, idSearch: Schema.String })),
})

export const getMembersIdTokensHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      webhooks: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(TokenSchema)),
})

export const postMembersIdAvatarHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ file: Schema.instanceOf(File) })),
})

export const postMembersIdOneTimeMessagesDismissedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ value: TrelloIDSchema })),
})

export const getMembersIdNotificationChannelSettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.Union([TrelloIDSchema, Schema.String]) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(NotificationChannelSettingsSchema)),
})

export const putMembersIdNotificationChannelSettingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.Union([TrelloIDSchema, Schema.String]) }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      channel: ChannelSchema,
      blockedKeys: Schema.Union([BlockedKeySchema, Schema.Array(BlockedKeySchema)]).annotate({
        description: 'Blocked key or array of blocked keys.',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(NotificationChannelSettingsSchema),
})

export const getMembersIdNotificationChannelSettingsChannelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.Union([TrelloIDSchema, Schema.String]), channel: ChannelSchema }),
  ),
  response: Schema.toStandardSchemaV1(NotificationChannelSettingsSchema),
})

export const putMembersIdNotificationChannelSettingsChannelHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.Union([TrelloIDSchema, Schema.String]), channel: ChannelSchema }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      blockedKeys: Schema.Union([BlockedKeySchema, Schema.Array(BlockedKeySchema)]).annotate({
        description: 'Singular key or array of notification keys',
      }),
    }),
  ),
  response: Schema.toStandardSchemaV1(NotificationChannelSettingsSchema),
})

export const putMembersIdNotificationChannelSettingsChannelBlockedKeysHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.Union([TrelloIDSchema, Schema.String]),
      channel: ChannelSchema,
      blockedKeys: BlockedKeySchema,
    }),
  ),
  response: Schema.toStandardSchemaV1(NotificationChannelSettingsSchema),
})

export const getNotificationsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      board: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      board_fields: BoardFieldsSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('name'))),
      card: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      card_fields: CardFieldsSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('name'))),
      display: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      entities: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      fields: NotificationFieldsSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      list: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      member: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      member_fields: MemberFieldsSchema.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('avatarHash,fullName,initials,username')),
      ),
      memberCreator: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      memberCreator_fields: MemberFieldsSchema.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('avatarHash,fullName,initials,username')),
      ),
      organization: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      organization_fields: OrganizationFieldsSchema.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('displayName')),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Union([NotificationSchema])),
})

export const putNotificationsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      unread: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Union([NotificationSchema])),
})

export const getNotificationsIdFieldHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: TrelloIDSchema, field: NotificationFieldsSchema }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Union([NotificationSchema])),
})

export const postNotificationsAllReadHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      read: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
      ids: Schema.optionalKey(
        Schema.Unknown.pipe(
          Schema.decodeTo(
            Schema.Unknown,
            SchemaTransformation.transform<unknown, unknown>({
              decode: (input) => (input === undefined || Array.isArray(input) ? input : [input]),
              encode: (output) => output,
            }),
          ),
          Schema.decodeTo(Schema.Array(TrelloIDSchema)),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Union([NotificationSchema])),
})

export const putNotificationsIdUnreadHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
  query: Schema.toStandardSchemaV1(Schema.Struct({ value: Schema.optionalKey(Schema.String) })),
  response: Schema.toStandardSchemaV1(Schema.Union([NotificationSchema])),
})

export const getNotificationsIdBoardHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: BoardFieldsSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Union([BoardSchema])),
})

export const getNotificationsIdCardHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: CardFieldsSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Union([CardSchema])),
})

export const getNotificationsIdListHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: ListFieldsSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Union([TrelloListSchema])),
})

export const getNotificationsIdMemberHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: MemberFieldsSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Union([MemberSchema])),
})

export const getNotificationsIdMemberCreatorHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: MemberFieldsSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Union([MemberSchema])),
})

export const getNotificationsIdOrganizationHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: OrganizationFieldsSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Union([OrganizationSchema])),
})

export const postOrganizationsHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      displayName: Schema.String,
      desc: Schema.optionalKey(Schema.String),
      name: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 3, {
            expected: 'a string of at least 3 characters',
          }),
        ),
      ),
      website: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Union([OrganizationSchema])),
})

export const getOrganizationsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
  response: Schema.toStandardSchemaV1(OrganizationSchema),
})

export const putOrganizationsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      name: Schema.optionalKey(Schema.String),
      displayName: Schema.optionalKey(Schema.String),
      desc: Schema.optionalKey(Schema.String),
      website: Schema.optionalKey(Schema.String),
      'prefs/associatedDomain': Schema.optionalKey(Schema.String),
      'prefs/externalMembersDisabled': Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
      'prefs/googleAppsVersion': Schema.optionalKey(
        Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
          .pipe(
            Schema.decodeTo(
              Schema.Finite,
              SchemaTransformation.transform({
                decode: (input) => Number(input),
                encode: (output) => String(output),
              }),
            ),
          )
          .check(Schema.isInt32()),
      ),
      'prefs/boardVisibilityRestrict/org': Schema.optionalKey(Schema.String),
      'prefs/boardVisibilityRestrict/private': Schema.optionalKey(Schema.String),
      'prefs/boardVisibilityRestrict/public': Schema.optionalKey(Schema.String),
      'prefs/orgInviteRestrict': Schema.optionalKey(Schema.String),
      'prefs/permissionLevel': Schema.optionalKey(Schema.String),
    }),
  ),
  response: Schema.toStandardSchemaV1(OrganizationSchema),
})

export const deleteOrganizationsIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
})

export const getOrganizationsIdFieldHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: TrelloIDSchema, field: OrganizationFieldsSchema }),
  ),
  response: Schema.toStandardSchemaV1(OrganizationSchema),
})

export const getOrganizationsIdActionsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
  response: Schema.toStandardSchemaV1(Schema.Array(ActionSchema)),
})

export const getOrganizationsIdBoardsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      filter: Schema.Literals(['all', 'open', 'closed', 'members', 'organization', 'public']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('all')),
      ),
      fields: BoardFieldsSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Union([BoardSchema]))),
})

export const getOrganizationsIdExportsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
  response: Schema.toStandardSchemaV1(Schema.Array(ExportSchema)),
})

export const postOrganizationsIdExportsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      attachments: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(true))),
    }),
  ),
  response: Schema.toStandardSchemaV1(ExportSchema),
})

export const getOrganizationsIdMembersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Union([MemberSchema]))),
})

export const putOrganizationsIdMembersHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      email: Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      ),
      fullName: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
      ),
      type: Schema.Literals(['admin', 'normal']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('normal')),
      ),
    }),
  ),
})

export const getOrganizationsIdMembershipsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      filter: Schema.Literals(['all', 'active', 'admin', 'deactivated', 'me', 'normal']).pipe(
        Schema.withDecodingDefaultType(Effect.succeed('all')),
      ),
      member: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Union([MembershipsSchema]))),
})

export const getOrganizationsIdMembershipsIdMembershipHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: TrelloIDSchema, idMembership: TrelloIDSchema }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      member: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Union([MembershipsSchema])),
})

export const getOrganizationsIdPluginDataHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Union([PluginDataSchema]))),
})

export const getOrganizationsIdTagsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.Union([Schema.String, TrelloIDSchema]) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(Schema.Union([TagSchema]))),
})

export const postOrganizationsIdTagsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: Schema.Union([Schema.String, TrelloIDSchema]) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Union([TagSchema])),
})

export const putOrganizationsIdMembersIdMemberHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: TrelloIDSchema, idMember: Schema.Union([Schema.String, TrelloIDSchema]) }),
  ),
  query: Schema.toStandardSchemaV1(Schema.Struct({ type: Schema.Literals(['admin', 'normal']) })),
  response: Schema.toStandardSchemaV1(Schema.Union([MemberSchema])),
})

export const deleteOrganizationsIdMembersIdMemberHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: Schema.Union([
        TrelloIDSchema,
        Schema.String.annotate({ description: 'Name of the organization' }),
      ]),
      idMember: TrelloIDSchema,
    }),
  ),
})

export const putOrganizationsIdMembersIdMemberDeactivatedHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ id: TrelloIDSchema, idMember: Schema.Union([TrelloIDSchema, Schema.String]) }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      value: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      ).pipe(
        Schema.decodeTo(
          Schema.Boolean,
          SchemaTransformation.transform({
            decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
            encode: (output) => (output ? 'true' : 'false'),
          }),
        ),
      ),
    }),
  ),
})

export const postOrganizationsIdLogoHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({ file: Schema.optionalKey(Schema.instanceOf(File)) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Union([OrganizationSchema])),
})

export const deleteOrganizationsIdLogoHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
})

export const deleteOrganizationsIdMembersIdMemberAllHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema, idMember: TrelloIDSchema })),
})

export const deleteOrganizationsIdPrefsAssociatedDomainHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
})

export const deleteOrganizationsIdPrefsOrgInviteRestrictHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
})

export const deleteOrganizationsIdTagsIdTagHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: Schema.String, idTag: Schema.String })),
})

export const getOrganizationsIdNewBillableGuestsIdBoardHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema, idBoard: TrelloIDSchema })),
})

export const getPluginsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
  response: Schema.toStandardSchemaV1(PluginSchema),
})

export const putPluginsIdIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
  response: Schema.toStandardSchemaV1(PluginSchema),
})

export const postPluginsIdPluginListingsHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ idPlugin: TrelloIDSchema })),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      description: Schema.optionalKey(
        Schema.String.annotate({ description: 'The description to show for the given locale' }),
      ),
      locale: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The locale that this listing should be displayed for.',
        }),
      ),
      overview: Schema.optionalKey(
        Schema.String.annotate({ description: 'The overview to show for the given locale.' }),
      ),
      name: Schema.optionalKey(
        Schema.String.annotate({ description: 'The name to use for the given locale.' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PluginListingSchema),
})

export const getPluginsIdComplianceMemberPrivacyHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
})

export const putPluginsIdPluginListingsIdListingHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ idPlugin: TrelloIDSchema, idListing: TrelloIDSchema }),
  ),
  json: Schema.toStandardSchemaV1(
    Schema.Struct({
      description: Schema.optionalKey(
        Schema.String.annotate({ description: 'The description to show for the given locale' }),
      ),
      locale: Schema.optionalKey(
        Schema.String.annotate({
          description: 'The locale that this listing should be displayed for.',
        }),
      ),
      overview: Schema.optionalKey(
        Schema.String.annotate({ description: 'The overview to show for the given locale.' }),
      ),
      name: Schema.optionalKey(
        Schema.String.annotate({ description: 'The name to use for the given locale.' }),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(PluginListingSchema),
})

export const getSearchHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      query: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 16834, {
          expected: 'a string of at most 16834 characters',
        }),
      ),
      idBoards: Schema.optionalKey(Schema.Union([Schema.Literal('mine'), TrelloIDSchema])),
      idOrganizations: Schema.optionalKey(Schema.String),
      idCards: Schema.optionalKey(Schema.String),
      modelTypes: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      board_fields: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('name,idOrganization')),
      ),
      boards_limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      board_organization: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      card_fields: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      cards_limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt(), Schema.isLessThanOrEqualTo(1000))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      cards_page: Schema.String.check(
        Schema.isPattern(/^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isLessThanOrEqualTo(100))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(0))),
      card_board: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      card_list: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      card_members: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      card_stickers: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
      card_attachments: Schema.String.pipe(Schema.withDecodingDefaultType(Effect.succeed('false'))),
      organization_fields: Schema.String.pipe(
        Schema.withDecodingDefaultType(Effect.succeed('name,displayName')),
      ),
      organizations_limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      member_fields: Schema.String.pipe(
        Schema.withDecodingDefaultType(
          Effect.succeed('avatarHash,fullName,initials,username,confirmed'),
        ),
      ),
      members_limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(10))),
      partial: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(
    Schema.Array(Schema.Union([MemberSchema, CardSchema, BoardSchema, OrganizationSchema])),
  ),
})

export const getSearchMembersIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      query: Schema.String.check(
        Schema.makeFilter((input) => [...input].length >= 1, {
          expected: 'a string of at least 1 character',
        }),
        Schema.makeFilter((input) => [...input].length <= 16394, {
          expected: 'a string of at most 16394 characters',
        }),
      ),
      limit: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32(), Schema.isLessThanOrEqualTo(20))
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(8))),
      idBoard: Schema.optionalKey(TrelloIDSchema),
      idOrganization: Schema.optionalKey(TrelloIDSchema),
      onlyOrgMembers: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(Schema.Array(MemberSchema)),
})

export const getTokensTokenHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: TokenFieldsSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
      webhooks: Schema.String.check(
        Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
      )
        .pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        )
        .pipe(Schema.withDecodingDefaultType(Effect.succeed(false))),
    }),
  ),
  response: Schema.toStandardSchemaV1(TokenSchema),
})

export const getTokensTokenMemberHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      fields: MemberFieldsSchema.pipe(Schema.withDecodingDefaultType(Effect.succeed('all'))),
    }),
  ),
  response: Schema.toStandardSchemaV1(MemberSchema),
})

export const getTokensTokenWebhooksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  response: Schema.toStandardSchemaV1(Schema.Array(WebhookSchema)),
})

export const postTokensTokenWebhooksHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      description: Schema.optionalKey(Schema.String),
      callbackURL: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      idModel: TrelloIDSchema,
    }),
  ),
  response: Schema.toStandardSchemaV1(WebhookSchema),
})

export const getTokensTokenWebhooksIdWebhookHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ token: Schema.String, idWebhook: TrelloIDSchema }),
  ),
  response: Schema.toStandardSchemaV1(WebhookSchema),
})

export const putTokensTokenWebhooksIdWebhookHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ token: Schema.String, idWebhook: TrelloIDSchema }),
  ),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      description: Schema.optionalKey(Schema.String),
      callbackURL: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ),
      idModel: Schema.optionalKey(TrelloIDSchema),
    }),
  ),
})

export const deleteTokensTokenWebhooksIdWebhookHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ token: Schema.String, idWebhook: TrelloIDSchema }),
  ),
})

export const deleteTokensTokenIndexHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ token: Schema.String })),
})

export const postWebhooksIndexHandler = defineHandler({
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      description: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 0, {
            expected: 'a string of at least 0 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 16384, {
            expected: 'a string of at most 16384 characters',
          }),
        ),
      ),
      callbackURL: Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      idModel: TrelloIDSchema,
      active: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(WebhookSchema),
})

export const getWebhooksIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
  response: Schema.toStandardSchemaV1(WebhookSchema),
})

export const putWebhooksIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
  query: Schema.toStandardSchemaV1(
    Schema.Struct({
      description: Schema.optionalKey(
        Schema.String.check(
          Schema.makeFilter((input) => [...input].length >= 0, {
            expected: 'a string of at least 0 characters',
          }),
          Schema.makeFilter((input) => [...input].length <= 16384, {
            expected: 'a string of at most 16384 characters',
          }),
        ),
      ),
      callbackURL: Schema.optionalKey(
        Schema.String.check(Schema.makeFilter((input) => URL.canParse(input))),
      ),
      idModel: Schema.optionalKey(TrelloIDSchema),
      active: Schema.optionalKey(
        Schema.String.check(
          Schema.isPattern(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        ).pipe(
          Schema.decodeTo(
            Schema.Boolean,
            SchemaTransformation.transform({
              decode: (input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input),
              encode: (output) => (output ? 'true' : 'false'),
            }),
          ),
        ),
      ),
    }),
  ),
  response: Schema.toStandardSchemaV1(WebhookSchema),
})

export const deleteWebhooksIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(Schema.Struct({ id: TrelloIDSchema })),
})

export const getWebhooksIdFieldHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      id: TrelloIDSchema,
      field: Schema.Literals([
        'active',
        'callbackURL',
        'description',
        'idModel',
        'consecutiveFailures',
        'firstConsecutiveFailDate',
      ]),
    }),
  ),
})
