import { resolver } from 'hono-openapi'
import { Schema } from 'effect'

export const PosStringOrNumberSchema = Schema.Union([
  Schema.Literals(['top', 'bottom']),
  Schema.Number.check(
    Schema.isBetween({ minimum: -3.4028234663852886e38, maximum: 3.4028234663852886e38 }),
  ).annotate({ jsonSchemaExamples: [1293.5] }),
]).annotate({ identifier: 'posStringOrNumber' })

export type PosStringOrNumber = Schema.Schema.Type<typeof PosStringOrNumberSchema>

export const APIKeySchema = Schema.String.check(Schema.isPattern(/^[0-9a-fA-F]{32}$/))
  .annotate({ jsonSchemaExamples: ['0471642aefef5fa1fa76530ce1ba4c85'] })
  .annotate({ identifier: 'APIKey' })

export type APIKey = Schema.Schema.Type<typeof APIKeySchema>

export const APITokenSchema = Schema.String.annotate({
  jsonSchemaExamples: ['9eb76d9a9d02b8dd40c2f3e5df18556c831d4d1fadbe2c45f8310e6c93b5c548'],
}).annotate({ identifier: 'APIToken' })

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
]).annotate({ identifier: 'ActionFields' })

export type ActionFields = Schema.Schema.Type<typeof ActionFieldsSchema>

export const TrelloIDSchema = Schema.String.check(Schema.isPattern(/^[0-9a-fA-F]{24}$/))
  .annotate({ jsonSchemaExamples: ['5abbe4b7ddc1b351ef961414'] })
  .annotate({ identifier: 'TrelloID' })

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
}).annotate({ identifier: 'Action' })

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
]).annotate({ identifier: 'AttachmentFields' })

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
).annotate({ identifier: 'Color' })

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
}).annotate({ identifier: 'Attachment' })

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
])
  .annotate({ jsonSchemaExamples: ['notification_comment_card'] })
  .annotate({ identifier: 'BlockedKey' })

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
]).annotate({ identifier: 'BoardFields' })

export type BoardFields = Schema.Schema.Type<typeof BoardFieldsSchema>

export const CardAgingSchema = Schema.Literals(['pirate', 'regular']).annotate({
  identifier: 'CardAging',
})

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
}).annotate({ identifier: 'ImageDescriptor' })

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
}).annotate({ identifier: 'Prefs' })

export type Prefs = Schema.Schema.Type<typeof PrefsSchema>

export const LimitsObjectSchema = Schema.Struct({
  status: Schema.optionalKey(Schema.Literals(['ok', 'warning'])),
  disableAt: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [36000] })),
  warnAt: Schema.optionalKey(Schema.Number.annotate({ jsonSchemaExamples: [32400] })),
}).annotate({ identifier: 'LimitsObject' })

export type LimitsObject = Schema.Schema.Type<typeof LimitsObjectSchema>

export const LimitsSchema = Schema.Struct({
  attachments: Schema.optionalKey(
    Schema.Struct({ perBoard: Schema.optionalKey(LimitsObjectSchema) }),
  ),
}).annotate({ identifier: 'Limits' })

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
}).annotate({ identifier: 'Board' })

export type Board = Schema.Schema.Type<typeof BoardSchema>

export const BoardBackgroundSchema = Schema.Struct({
  id: Schema.optionalKey(TrelloIDSchema),
}).annotate({ identifier: 'BoardBackground' })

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
}).annotate({ identifier: 'BoardStars' })

export type BoardStars = Schema.Schema.Type<typeof BoardStarsSchema>

export const ChannelSchema = Schema.Literal('email')
  .annotate({ jsonSchemaExamples: ['email'] })
  .annotate({ identifier: 'Channel' })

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
}).annotate({ identifier: 'CheckItem' })

export type CheckItem = Schema.Schema.Type<typeof CheckItemSchema>

export const ChecklistSchema = Schema.Struct({ id: Schema.optionalKey(TrelloIDSchema) }).annotate({
  identifier: 'Checklist',
})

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
}).annotate({ identifier: 'Label' })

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
}).annotate({ identifier: 'Card' })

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
])
  .annotate({ description: 'The fields on a Card.' })
  .annotate({ identifier: 'CardFields' })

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
}).annotate({ identifier: 'ClaimableOrganizations' })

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
}).annotate({ identifier: 'CustomEmoji' })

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
}).annotate({ identifier: 'CustomField' })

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
}).annotate({ identifier: 'CustomFieldItems' })

export type CustomFieldItems = Schema.Schema.Type<typeof CustomFieldItemsSchema>

export const CustomStickerSchema = Schema.Struct({
  id: Schema.optionalKey(TrelloIDSchema),
  url: Schema.optionalKey(Schema.String.check(Schema.makeFilter((input) => URL.canParse(input)))),
  scaled: Schema.optionalKey(
    Schema.Array(Schema.Struct({ id: Schema.optionalKey(TrelloIDSchema) })),
  ),
}).annotate({ identifier: 'CustomSticker' })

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
}).annotate({ identifier: 'Emoji' })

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
}).annotate({ identifier: 'OrganizationPrefs' })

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
}).annotate({ identifier: 'Enterprise' })

export type Enterprise = Schema.Schema.Type<typeof EnterpriseSchema>

export const EnterpriseAdminSchema = Schema.Struct({
  id: Schema.optionalKey(
    TrelloIDSchema.annotate({ jsonSchemaExamples: ['5dced8665015383ed5ca248c'] }),
  ),
  fullName: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['Bob Loblaw'] })),
  username: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['bobloblaw'] })),
}).annotate({ identifier: 'EnterpriseAdmin' })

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
}).annotate({ identifier: 'EnterpriseAuditLog' })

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
}).annotate({ identifier: 'Export' })

export type Export = Schema.Schema.Type<typeof ExportSchema>

export const ViewFilterSchema = Schema.Literals(['all', 'closed', 'none', 'open']).annotate({
  identifier: 'ViewFilter',
})

export type ViewFilter = Schema.Schema.Type<typeof ViewFilterSchema>

export const ListFieldsSchema = Schema.Literal('id').annotate({ identifier: 'ListFields' })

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
}).annotate({ identifier: 'TrelloList' })

export type TrelloList = Schema.Schema.Type<typeof TrelloListSchema>

export const MemberFieldsSchema = Schema.Literal('id').annotate({ identifier: 'MemberFields' })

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
}).annotate({ identifier: 'Membership' })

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
}).annotate({ identifier: 'MemberPrefs' })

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
}).annotate({ identifier: 'Member' })

export type Member = Schema.Schema.Type<typeof MemberSchema>

export const MembershipsSchema = Schema.Struct({ id: Schema.optionalKey(TrelloIDSchema) })
  .annotate({ description: '' })
  .annotate({ identifier: 'Memberships' })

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
]).annotate({ identifier: 'NotificationFields' })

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
}).annotate({ identifier: 'Notification' })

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
}).annotate({ identifier: 'NotificationChannelSettings' })

export type NotificationChannelSettings = Schema.Schema.Type<
  typeof NotificationChannelSettingsSchema
>

export const OrganizationFieldsSchema = Schema.Literals(['id', 'name']).annotate({
  identifier: 'OrganizationFields',
})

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
}).annotate({ identifier: 'Organization' })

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
}).annotate({ identifier: 'PendingOrganizations' })

export type PendingOrganizations = Schema.Schema.Type<typeof PendingOrganizationsSchema>

export const PluginSchema = Schema.Struct({ id: Schema.optionalKey(TrelloIDSchema) }).annotate({
  identifier: 'Plugin',
})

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
}).annotate({ identifier: 'PluginData' })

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
}).annotate({ identifier: 'PluginListing' })

export type PluginListing = Schema.Schema.Type<typeof PluginListingSchema>

export const SavedSearchSchema = Schema.Struct({
  id: Schema.optionalKey(
    TrelloIDSchema.annotate({ jsonSchemaExamples: ['5589b47349b40cedc28ceae2'] }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['My Cards'] })),
  query: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['@me'] })),
  pos: Schema.optionalKey(PosStringOrNumberSchema.annotate({ jsonSchemaExamples: [1638] })),
}).annotate({ identifier: 'SavedSearch' })

export type SavedSearch = Schema.Schema.Type<typeof SavedSearchSchema>

export const TagSchema = Schema.Struct({
  id: Schema.optionalKey(
    TrelloIDSchema.annotate({ jsonSchemaExamples: ['58dd6dcaf8b86744d3cb4cde'] }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ jsonSchemaExamples: ['My Collection'] })),
}).annotate({ identifier: 'Tag' })

export type Tag = Schema.Schema.Type<typeof TagSchema>

export const TokenPermissionSchema = Schema.Struct({
  idModel: Schema.optionalKey(Schema.Union([TrelloIDSchema, Schema.Literal('*')])),
  modelType: Schema.optionalKey(Schema.Literals(['board', 'member', 'organization', 'enterprise'])),
  read: Schema.optionalKey(Schema.Boolean),
  write: Schema.optionalKey(Schema.Boolean),
}).annotate({ identifier: 'TokenPermission' })

export type TokenPermission = Schema.Schema.Type<typeof TokenPermissionSchema>

export const TokenFieldsSchema = Schema.Literals([
  'identifier',
  'idMember',
  'dateCreated',
  'dateExpires',
  'permissions',
]).annotate({ identifier: 'TokenFields' })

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
}).annotate({ identifier: 'Token' })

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
}).annotate({ identifier: 'TransferrableOrganization' })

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
}).annotate({ identifier: 'Webhook' })

export type Webhook = Schema.Schema.Type<typeof WebhookSchema>

export const ErrorSchema = Schema.Struct({ code: Schema.String, message: Schema.String }).annotate({
  identifier: 'Error',
})

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const CFValueSchema = Schema.Struct({ number: Schema.optionalKey(Schema.String) }).annotate({
  identifier: 'CFValue',
})

export type CFValue = Schema.Schema.Type<typeof CFValueSchema>

export const CustomFieldItemValueSchema = Schema.Struct({
  value: Schema.optionalKey(Schema.Struct({})),
}).annotate({ identifier: 'customFieldItemValue' })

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
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) } },
}
export const UnauthorizedResponse = {
  description: 'Unauthorized',
  content: { 'application/json': { schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)) } },
}
