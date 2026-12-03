import { resolver, validator } from 'hono-openapi'
import { Type, type Static, type StaticDecode, type StaticEncode, type TSchema } from 'typebox'
import { Compile } from 'typebox/compile'

const toStandardSchemaV1 = <T extends TSchema>(schema: T) => {
  const validator = Compile(schema)
  return Object.assign(validator, {
    '~standard': {
      version: 1 as const,
      vendor: 'typebox',
      validate: (value: unknown) =>
        validator.Check(value)
          ? { value: validator.Decode(value) }
          : {
              issues: validator.Errors(value).map((error) => ({
                message: error.message,
                path: error.instancePath
                  .split('/')
                  .slice(1)
                  .map((key) => key.replaceAll('~1', '/').replaceAll('~0', '~')),
              })),
            },
      types: undefined as
        | { readonly input: StaticEncode<T>; readonly output: StaticDecode<T> }
        | undefined,
    },
  })
}

export const PosStringOrNumberSchema = Type.Union(
  [Type.Union([Type.Literal('top'), Type.Literal('bottom')]), Type.Number({ examples: [1293.5] })],
  { ref: 'posStringOrNumber' },
)

export type PosStringOrNumber = Static<typeof PosStringOrNumberSchema>

export const APIKeySchema = Type.String({
  ref: 'APIKey',
  pattern: '^[0-9a-fA-F]{32}$',
  examples: ['0471642aefef5fa1fa76530ce1ba4c85'],
})

export type APIKey = Static<typeof APIKeySchema>

export const APITokenSchema = Type.String({
  ref: 'APIToken',
  examples: ['9eb76d9a9d02b8dd40c2f3e5df18556c831d4d1fadbe2c45f8310e6c93b5c548'],
})

export type APIToken = Static<typeof APITokenSchema>

export const ActionFieldsSchema = Type.Union(
  [
    Type.Literal('id'),
    Type.Literal('idMemberCreator'),
    Type.Literal('data'),
    Type.Literal('type'),
    Type.Literal('date'),
    Type.Literal('limits'),
    Type.Literal('display'),
    Type.Literal('memberCreator'),
  ],
  { ref: 'ActionFields' },
)

export type ActionFields = Static<typeof ActionFieldsSchema>

export const TrelloIDSchema = Type.String({
  ref: 'TrelloID',
  pattern: '^[0-9a-fA-F]{24}$',
  examples: ['5abbe4b7ddc1b351ef961414'],
})

export type TrelloID = Static<typeof TrelloIDSchema>

export const ActionSchema = Type.Object(
  {
    id: Type.Optional(TrelloIDSchema),
    idMemberCreator: Type.Optional(TrelloIDSchema),
    data: Type.Optional(
      Type.Object({
        text: Type.Optional(Type.String({ examples: ['Can never go wrong with bowie'] })),
        card: Type.Optional(
          Type.Object({
            id: Type.Optional(TrelloIDSchema),
            name: Type.Optional(Type.String({ examples: ['Bowie'] })),
            idShort: Type.Optional(Type.Integer({ examples: [7] })),
            shortLink: Type.Optional(Type.String({ examples: ['3CsPkqOF'] })),
          }),
        ),
        board: Type.Optional(
          Type.Object({
            id: Type.Optional(TrelloIDSchema),
            name: Type.Optional(Type.String({ examples: ['Mullets'] })),
            shortLink: Type.Optional(Type.String({ examples: ['3CsPkqOF'] })),
          }),
        ),
        list: Type.Optional(
          Type.Object({
            id: Type.Optional(TrelloIDSchema),
            name: Type.Optional(Type.String({ examples: ['Amazing'] })),
          }),
        ),
      }),
    ),
    type: Type.Optional(Type.String({ examples: ['commentCard'] })),
    date: Type.Optional(
      Type.String({ format: 'date-time', examples: ['2020-03-09T19:41:51.396Z'] }),
    ),
    limits: Type.Optional(
      Type.Object({
        reactions: Type.Optional(
          Type.Object({
            perAction: Type.Optional(
              Type.Object({
                status: Type.Optional(Type.String({ examples: ['ok'] })),
                disableAt: Type.Optional(Type.Number({ examples: [1000] })),
                warnAt: Type.Optional(Type.Number({ examples: [900] })),
              }),
            ),
            uniquePerAction: Type.Optional(
              Type.Object({
                status: Type.Optional(Type.String({ examples: ['ok'] })),
                disableAt: Type.Optional(Type.Number({ examples: [1000] })),
                warnAt: Type.Optional(Type.Number({ examples: [900] })),
              }),
            ),
          }),
        ),
      }),
    ),
    display: Type.Optional(
      Type.Object({
        translationKey: Type.Optional(Type.String({ examples: ['action_comment_on_card'] })),
        entities: Type.Optional(
          Type.Object({
            contextOn: Type.Optional(
              Type.Object({
                type: Type.Optional(Type.String({ examples: ['translatable'] })),
                translationKey: Type.Optional(Type.String({ examples: ['action_on'] })),
                hideIfContext: Type.Optional(Type.Boolean()),
                idContext: Type.Optional(TrelloIDSchema),
              }),
            ),
            card: Type.Optional(
              Type.Object({
                type: Type.Optional(Type.String({ examples: ['card'] })),
                hideIfContext: Type.Optional(Type.Boolean()),
                id: Type.Optional(TrelloIDSchema),
                shortLink: Type.Optional(Type.String({ examples: ['3CsPkqOF'] })),
                text: Type.Optional(Type.String({ examples: ['Bowie'] })),
              }),
            ),
            comment: Type.Optional(
              Type.Object({
                type: Type.Optional(Type.String({ examples: ['comment'] })),
                text: Type.Optional(Type.String({ examples: ['Can never go wrong with bowie'] })),
              }),
            ),
            memberCreator: Type.Optional(
              Type.Object({
                type: Type.Optional(Type.String({ examples: ['member'] })),
                id: Type.Optional(TrelloIDSchema),
                username: Type.Optional(Type.String({ examples: ['bobloblaw'] })),
                text: Type.Optional(Type.String({ examples: ['Bob Loblaw (World)'] })),
              }),
            ),
          }),
        ),
      }),
    ),
    memberCreator: Type.Optional(
      Type.Object({
        id: Type.Optional(TrelloIDSchema),
        activityBlocked: Type.Optional(Type.Boolean({ examples: [false] })),
        avatarHash: Type.Optional(Type.String({ examples: ['db2adf80c2e6c26b76e1f10400eb4c45'] })),
        avatarUrl: Type.Optional(
          Type.String({
            examples: [
              'https://trello-members.s3.amazonaws.com/5b02e7f4e1facdc393169f9d/db2adf80c2e6c26b76e1f10400eb4c45',
            ],
          }),
        ),
        fullName: Type.Optional(Type.String({ examples: ['Bob Loblaw (Trello)'] })),
        idMemberReferrer: Type.Optional(Type.Union([TrelloIDSchema, Type.Null()])),
        initials: Type.Optional(Type.String({ examples: ['BL'] })),
        username: Type.Optional(Type.String({ examples: ['bobloblaw'] })),
      }),
    ),
  },
  { ref: 'Action' },
)

export type Action = Static<typeof ActionSchema>

export const AttachmentFieldsSchema = Type.Union(
  [
    Type.Literal('id'),
    Type.Literal('bytes'),
    Type.Literal('date'),
    Type.Literal('edgeColor'),
    Type.Literal('idMember'),
    Type.Literal('isUpload'),
    Type.Literal('mimeType'),
    Type.Literal('name'),
    Type.Literal('previews'),
    Type.Literal('url'),
    Type.Literal('pos'),
  ],
  { ref: 'AttachmentFields' },
)

export type AttachmentFields = Static<typeof AttachmentFieldsSchema>

export const ColorSchema = Type.Union([
  Type.Union(
    [
      Type.Literal('yellow'),
      Type.Literal('purple'),
      Type.Literal('blue'),
      Type.Literal('red'),
      Type.Literal('green'),
      Type.Literal('orange'),
      Type.Literal('black'),
      Type.Literal('sky'),
      Type.Literal('pink'),
      Type.Literal('lime'),
    ],
    { ref: 'Color' },
  ),
  Type.Null(),
])

export type Color = Static<typeof ColorSchema>

export const AttachmentSchema = Type.Object(
  {
    id: Type.Optional(TrelloIDSchema),
    bytes: Type.Optional(Type.Union([Type.String({ examples: [null] }), Type.Null()])),
    date: Type.Optional(Type.String({ format: 'date', examples: ['2018-10-17T19:10:14.808Z'] })),
    edgeColor: Type.Optional(Type.Union([ColorSchema, Type.Null()])),
    idMember: Type.Optional(TrelloIDSchema),
    isUpload: Type.Optional(Type.Boolean({ examples: [false] })),
    mimeType: Type.Optional(Type.String({ examples: [''] })),
    name: Type.Optional(Type.String({ examples: ['Deprecation Extension Notice'] })),
    previews: Type.Optional(Type.Array(Type.String(), { examples: [[]] })),
    url: Type.Optional(
      Type.String({ examples: ['https://admin.typeform.com/form/RzExEM/share#/link'] }),
    ),
    pos: Type.Optional(Type.Number({ examples: [1638] })),
  },
  { ref: 'Attachment' },
)

export type Attachment = Static<typeof AttachmentSchema>

export const BlockedKeySchema = Type.Union(
  [
    Type.Literal('notification_comment_card'),
    Type.Literal('notification_added_a_due_date'),
    Type.Literal('notification_changed_due_date'),
    Type.Literal('notification_card_due_soon'),
    Type.Literal('notification_removed_from_card'),
    Type.Literal('notification_added_attachment_to_card'),
    Type.Literal('notification_created_card'),
    Type.Literal('notification_moved_card'),
    Type.Literal('notification_archived_card'),
    Type.Literal('notification_unarchived_card'),
  ],
  { ref: 'BlockedKey', examples: ['notification_comment_card'] },
)

export type BlockedKey = Static<typeof BlockedKeySchema>

export const BoardFieldsSchema = Type.Union(
  [
    Type.Literal('id'),
    Type.Literal('name'),
    Type.Literal('desc'),
    Type.Literal('descData'),
    Type.Literal('closed'),
    Type.Literal('idMemberCreator'),
    Type.Literal('idOrganization'),
    Type.Literal('pinned'),
    Type.Literal('url'),
    Type.Literal('shortUrl'),
    Type.Literal('prefs'),
    Type.Literal('labelNames'),
    Type.Literal('starred'),
    Type.Literal('limits'),
    Type.Literal('memberships'),
    Type.Literal('enterpriseOwned'),
  ],
  { ref: 'BoardFields' },
)

export type BoardFields = Static<typeof BoardFieldsSchema>

export const CardAgingSchema = Type.Union([Type.Literal('pirate'), Type.Literal('regular')], {
  ref: 'CardAging',
})

export type CardAging = Static<typeof CardAgingSchema>

export const ImageDescriptorSchema = Type.Object(
  {
    width: Type.Optional(Type.Integer({ description: 'The width of the image.', examples: [100] })),
    height: Type.Optional(
      Type.Integer({ description: 'The height of the image.', examples: [64] }),
    ),
    url: Type.Optional(
      Type.String({
        description: 'The URL of the image.',
        examples: [
          'https://trello-backgrounds.s3.amazonaws.com/SharedBackground/100x64/abc/photo-123.jpg',
        ],
      }),
    ),
  },
  { ref: 'ImageDescriptor' },
)

export type ImageDescriptor = Static<typeof ImageDescriptorSchema>

export const PrefsSchema = Type.Object(
  {
    permissionLevel: Type.Optional(Type.Union([Type.Literal('org'), Type.Literal('board')])),
    hideVotes: Type.Optional(Type.Boolean()),
    voting: Type.Optional(Type.Union([Type.Literal('disabled'), Type.Literal('enabled')])),
    comments: Type.Optional(Type.String()),
    invitations: Type.Optional(Type.Union([Type.Literal('admins'), Type.Literal('members')])),
    selfJoin: Type.Optional(Type.Boolean()),
    cardCovers: Type.Optional(Type.Boolean()),
    isTemplate: Type.Optional(Type.Boolean()),
    cardAging: Type.Optional(CardAgingSchema),
    calendarFeedEnabled: Type.Optional(Type.Boolean()),
    background: Type.Optional(TrelloIDSchema),
    backgroundImage: Type.Optional(Type.String({ format: 'uri' })),
    backgroundImageScaled: Type.Optional(Type.Array(ImageDescriptorSchema)),
    backgroundTile: Type.Optional(Type.Boolean()),
    backgroundBrightness: Type.Optional(Type.String({ examples: ['dark'] })),
    backgroundBottomColor: Type.Optional(Type.String({ examples: ['#1e2e00'] })),
    backgroundTopColor: Type.Optional(Type.String({ examples: ['#ffffff'] })),
    canBePublic: Type.Optional(Type.Boolean()),
    canBeEnterprise: Type.Optional(Type.Boolean()),
    canBeOrg: Type.Optional(Type.Boolean()),
    canBePrivate: Type.Optional(Type.Boolean()),
    canInvite: Type.Optional(Type.Boolean()),
  },
  { ref: 'Prefs' },
)

export type Prefs = Static<typeof PrefsSchema>

export const LimitsObjectSchema = Type.Object(
  {
    status: Type.Optional(Type.Union([Type.Literal('ok'), Type.Literal('warning')])),
    disableAt: Type.Optional(Type.Number({ examples: [36000] })),
    warnAt: Type.Optional(Type.Number({ examples: [32400] })),
  },
  { ref: 'LimitsObject' },
)

export type LimitsObject = Static<typeof LimitsObjectSchema>

export const LimitsSchema = Type.Object(
  { attachments: Type.Optional(Type.Object({ perBoard: Type.Optional(LimitsObjectSchema) })) },
  { ref: 'Limits' },
)

export type Limits = Static<typeof LimitsSchema>

export const BoardSchema = Type.Object(
  {
    id: TrelloIDSchema,
    name: Type.Optional(
      Type.String({ description: 'The name of the board.', examples: ['Trello Platform Changes'] }),
    ),
    desc: Type.Optional(
      Type.String({ examples: ["Track changes to Trello's Platform on this board."] }),
    ),
    descData: Type.Optional(Type.String()),
    closed: Type.Optional(Type.Boolean({ examples: [false] })),
    idMemberCreator: Type.Optional(TrelloIDSchema),
    idOrganization: Type.Optional(TrelloIDSchema),
    pinned: Type.Optional(Type.Boolean({ examples: [false] })),
    url: Type.Optional(
      Type.String({ examples: ['https://trello.com/b/dQHqCohZ/trello-platform-changelog'] }),
    ),
    shortUrl: Type.Optional(Type.String({ examples: ['https://trello.com/b/dQHqCohZ'] })),
    prefs: Type.Optional(PrefsSchema),
    labelNames: Type.Optional(
      Type.Object({
        green: Type.Optional(Type.String({ examples: ['Addition'] })),
        yellow: Type.Optional(Type.String({ examples: ['Update'] })),
        orange: Type.Optional(Type.String({ examples: ['Deprecation'] })),
        red: Type.Optional(Type.String({ examples: ['Deletion'] })),
        purple: Type.Optional(Type.String({ examples: ['Power-Ups'] })),
        blue: Type.Optional(Type.String({ examples: ['News'] })),
        sky: Type.Optional(Type.String({ examples: ['Announcement'] })),
        lime: Type.Optional(Type.String({ examples: ['Delight'] })),
        pink: Type.Optional(Type.String({ examples: ['REST API'] })),
        black: Type.Optional(Type.String({ examples: ['Capabilties'] })),
      }),
    ),
    limits: Type.Optional(LimitsSchema),
    starred: Type.Optional(Type.Boolean()),
    memberships: Type.Optional(Type.String()),
    shortLink: Type.Optional(Type.String()),
    subscribed: Type.Optional(Type.Boolean()),
    powerUps: Type.Optional(Type.String()),
    dateLastActivity: Type.Optional(Type.String({ format: 'date' })),
    dateLastView: Type.Optional(Type.String({ format: 'date' })),
    idTags: Type.Optional(Type.String()),
    datePluginDisable: Type.Optional(Type.Union([Type.String({ format: 'date' }), Type.Null()])),
    creationMethod: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    ixUpdate: Type.Optional(Type.Integer()),
    templateGallery: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    enterpriseOwned: Type.Optional(Type.Boolean()),
  },
  { ref: 'Board' },
)

export type Board = Static<typeof BoardSchema>

export const BoardBackgroundSchema = Type.Object(
  { id: Type.Optional(TrelloIDSchema) },
  { ref: 'BoardBackground' },
)

export type BoardBackground = Static<typeof BoardBackgroundSchema>

export const BoardStarsSchema = Type.Object(
  {
    id: Type.Optional(TrelloIDSchema),
    idBoard: Type.Optional(TrelloIDSchema),
    pos: Type.Optional(Type.Integer({ examples: [32768] })),
  },
  { ref: 'BoardStars' },
)

export type BoardStars = Static<typeof BoardStarsSchema>

export const ChannelSchema = Type.Literal('email', { ref: 'Channel', examples: ['email'] })

export type Channel = Static<typeof ChannelSchema>

export const CheckItemSchema = Type.Object(
  {
    idChecklist: Type.Optional(TrelloIDSchema),
    state: Type.Optional(
      Type.Union([Type.Literal('complete'), Type.Literal('incomplete')], {
        examples: ['incomplete'],
      }),
    ),
    id: Type.Optional(TrelloIDSchema),
    name: Type.Optional(Type.String()),
    nameData: Type.Optional(Type.Union([Type.String({ examples: [null] }), Type.Null()])),
    pos: Type.Optional(Type.String({ examples: [1673] })),
  },
  { ref: 'CheckItem' },
)

export type CheckItem = Static<typeof CheckItemSchema>

export const ChecklistSchema = Type.Object(
  { id: Type.Optional(TrelloIDSchema) },
  { ref: 'Checklist' },
)

export type Checklist = Static<typeof ChecklistSchema>

export const LabelSchema = Type.Object(
  {
    id: Type.Optional(TrelloIDSchema),
    idBoard: Type.Optional(TrelloIDSchema),
    name: Type.Optional(
      Type.Union([
        Type.String({
          minLength: 0,
          maxLength: 16384,
          description: 'The name displayed for the label.',
          examples: ['Overdue'],
        }),
        Type.Null(),
      ]),
    ),
    color: Type.Optional(ColorSchema),
  },
  { ref: 'Label' },
)

export type Label = Static<typeof LabelSchema>

export const CardSchema = Type.Object(
  {
    id: Type.Optional(TrelloIDSchema),
    address: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    badges: Type.Optional(
      Type.Object({
        attachmentsByType: Type.Optional(
          Type.Object({
            trello: Type.Optional(
              Type.Object({
                board: Type.Optional(Type.Number()),
                card: Type.Optional(Type.Number()),
              }),
            ),
          }),
        ),
        location: Type.Optional(Type.Boolean()),
        votes: Type.Optional(Type.Integer()),
        viewingMemberVoted: Type.Optional(Type.Boolean({ examples: [false] })),
        subscribed: Type.Optional(Type.Boolean({ examples: [false] })),
        fogbugz: Type.Optional(Type.String()),
        checkItems: Type.Optional(Type.Integer({ examples: [0] })),
        checkItemsChecked: Type.Optional(Type.Integer({ examples: [0] })),
        comments: Type.Optional(Type.Integer({ examples: [0] })),
        attachments: Type.Optional(Type.Integer({ examples: [0] })),
        description: Type.Optional(Type.Boolean()),
        due: Type.Optional(Type.Union([Type.String({ format: 'date' }), Type.Null()])),
        start: Type.Optional(Type.Union([Type.String({ format: 'date' }), Type.Null()])),
        dueComplete: Type.Optional(Type.Boolean()),
      }),
    ),
    cardRole: Type.Optional(
      Type.Union([
        Type.Union(
          [
            Type.Literal('separator'),
            Type.Literal('board'),
            Type.Literal('mirror'),
            Type.Literal('link'),
          ],
          { examples: ['mirror'] },
        ),
        Type.Null(),
      ]),
    ),
    checkItemStates: Type.Optional(Type.Array(Type.Union([Type.String()]))),
    closed: Type.Optional(Type.Boolean()),
    coordinates: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    creationMethod: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    dateLastActivity: Type.Optional(
      Type.String({ format: 'date-time', examples: ['2019-09-16T16:19:17.156Z'] }),
    ),
    desc: Type.Optional(
      Type.String({
        examples: [
          "👋Hey there,\n\nTrello's Platform team uses this board to keep developers up-to-date.",
        ],
      }),
    ),
    descData: Type.Optional(Type.Object({ emoji: Type.Optional(Type.Object({})) })),
    due: Type.Optional(Type.Union([Type.String({ format: 'date' }), Type.Null()])),
    dueReminder: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    idBoard: Type.Optional(TrelloIDSchema),
    idChecklists: Type.Optional(Type.Array(Type.Union([ChecklistSchema, TrelloIDSchema]))),
    idLabels: Type.Optional(Type.Array(Type.Union([LabelSchema, TrelloIDSchema]))),
    idList: Type.Optional(TrelloIDSchema),
    idMembers: Type.Optional(Type.Array(Type.Union([TrelloIDSchema]))),
    idMembersVoted: Type.Optional(Type.Array(Type.Union([TrelloIDSchema]))),
    idShort: Type.Optional(Type.Integer()),
    idAttachmentCover: Type.Optional(Type.Union([TrelloIDSchema, Type.Null()])),
    labels: Type.Optional(Type.Array(Type.Union([TrelloIDSchema]))),
    limits: Type.Optional(LimitsSchema),
    locationName: Type.Optional(Type.Union([Type.String(), Type.Null()])),
    manualCoverAttachment: Type.Optional(Type.Boolean({ examples: [false] })),
    mirrorSourceId: Type.Optional(Type.Union([TrelloIDSchema, Type.Null()])),
    name: Type.Optional(Type.String({ examples: ['👋 What? Why? How?'] })),
    pos: Type.Optional(Type.Number({ examples: [65535] })),
    shortLink: Type.Optional(Type.String({ examples: ['H0TZyzbK'] })),
    shortUrl: Type.Optional(Type.String({ examples: ['https://trello.com/c/H0TZyzbK'] })),
    subscribed: Type.Optional(Type.Boolean({ examples: [false] })),
    url: Type.Optional(
      Type.String({ examples: ['https://trello.com/c/H0TZyzbK/4-%F0%9F%91%8B-what-why-how'] }),
    ),
    cover: Type.Optional(
      Type.Object({
        idAttachment: Type.Optional(Type.Union([TrelloIDSchema, Type.Null()])),
        color: Type.Optional(Type.Union([ColorSchema, Type.Null()])),
        idUploadedBackground: Type.Optional(Type.Union([Type.Boolean(), Type.Null()])),
        size: Type.Optional(Type.Literal('normal')),
        brightness: Type.Optional(Type.Union([Type.Literal('light'), Type.Literal('dark')])),
        isTemplate: Type.Optional(Type.Boolean({ examples: [false] })),
      }),
    ),
  },
  { ref: 'Card' },
)

export type Card = Static<typeof CardSchema>

export const CardFieldsSchema = Type.Union(
  [
    Type.Literal('id'),
    Type.Literal('address'),
    Type.Literal('badges'),
    Type.Literal('checkItemStates'),
    Type.Literal('closed'),
    Type.Literal('coordinates'),
    Type.Literal('creationMethod'),
    Type.Literal('dueComplete'),
    Type.Literal('dateLastActivity'),
    Type.Literal('desc'),
    Type.Literal('descData'),
    Type.Literal('due'),
    Type.Literal('dueReminder'),
    Type.Literal('idBoard'),
    Type.Literal('idChecklists'),
    Type.Literal('idLabels'),
    Type.Literal('idList'),
    Type.Literal('idMembers'),
    Type.Literal('idMembersVoted'),
    Type.Literal('idShort'),
    Type.Literal('idAttachmentCover'),
    Type.Literal('labels'),
    Type.Literal('limits'),
    Type.Literal('locationName'),
    Type.Literal('manualCoverAttachment'),
    Type.Literal('name'),
    Type.Literal('pos'),
    Type.Literal('shortLink'),
    Type.Literal('shortUrl'),
    Type.Literal('subscribed'),
    Type.Literal('url'),
    Type.Literal('cover'),
    Type.Literal('isTemplate'),
  ],
  { ref: 'CardFields', description: 'The fields on a Card.' },
)

export type CardFields = Static<typeof CardFieldsSchema>

export const ClaimableOrganizationsSchema = Type.Object(
  {
    organizations: Type.Optional(
      Type.Array(
        Type.Object({
          name: Type.Optional(Type.String({ examples: ['organization_name'] })),
          displayName: Type.Optional(Type.String({ examples: ['Organization Name'] })),
          activeMembershipCount: Type.Optional(Type.Number({ examples: [5] })),
          idActiveAdmins: Type.Optional(Type.Array(TrelloIDSchema)),
          products: Type.Optional(Type.Array(Type.Number())),
          id: Type.Optional(TrelloIDSchema),
          logoUrl: Type.Optional(Type.Union([Type.String({ examples: [null] }), Type.Null()])),
          dateLastActive: Type.Optional(
            Type.Union([
              Type.String({
                format: 'date',
                description:
                  'The date of the most recent activity on any of the boards in the workspace. If the workspace has no boards, or the boards have no activity, this value will be null.',
                examples: ['2019-08-22T18:15:53.546Z'],
              }),
              Type.Null(),
            ]),
          ),
        }),
      ),
    ),
    claimableCount: Type.Optional(Type.Number({ examples: [2] })),
  },
  { ref: 'ClaimableOrganizations' },
)

export type ClaimableOrganizations = Static<typeof ClaimableOrganizationsSchema>

export const CustomEmojiSchema = Type.Object(
  {
    id: Type.Optional(TrelloIDSchema),
    url: Type.Optional(
      Type.String({
        examples: [
          'https://trello-emoji.s3.amazonaws.com/5589c3ea49b40cedc28cf70e/b40d9925f4e75495104b5e560881d8e4/chorizo.png',
        ],
      }),
    ),
    name: Type.Optional(Type.String({ examples: ['chorizo'] })),
  },
  { ref: 'CustomEmoji' },
)

export type CustomEmoji = Static<typeof CustomEmojiSchema>

export const CustomFieldSchema = Type.Object(
  {
    id: Type.Optional(TrelloIDSchema),
    idModel: Type.Optional(Type.String({ examples: ['586e8f681d4fe9b06a928307'] })),
    modelType: Type.Optional(
      Type.Union([Type.Literal('card'), Type.Literal('board'), Type.Literal('member')], {
        examples: ['board'],
      }),
    ),
    fieldGroup: Type.Optional(
      Type.String({
        examples: ['f6177ba6839d6fff0f73922c1cea105e793fda8a1433d466104dacc0b7c56955'],
      }),
    ),
    display: Type.Optional(
      Type.Object({
        cardFront: Type.Optional(Type.Boolean({ examples: [true] })),
        name: Type.Optional(Type.String({ examples: ['Priority 🏔'] })),
        pos: Type.Optional(Type.String({ examples: ['98304,'] })),
        options: Type.Optional(
          Type.Array(
            Type.Object({
              id: Type.Optional(TrelloIDSchema),
              idCustomField: Type.Optional(TrelloIDSchema),
              value: Type.Optional(
                Type.Object({ text: Type.Optional(Type.String({ examples: ['High'] })) }),
              ),
              color: Type.Optional(Type.String({ examples: ['red'] })),
              pos: Type.Optional(Type.Number({ examples: [16384] })),
            }),
          ),
        ),
      }),
    ),
    type: Type.Optional(Type.String({ examples: ['list'] })),
  },
  { ref: 'CustomField' },
)

export type CustomField = Static<typeof CustomFieldSchema>

export const CustomFieldItemsSchema = Type.Object(
  {
    id: Type.Optional(TrelloIDSchema),
    value: Type.Optional(
      Type.Object({ checked: Type.Optional(Type.String({ examples: ['true'] })) }),
    ),
    idCustomField: Type.Optional(TrelloIDSchema),
    idModel: Type.Optional(TrelloIDSchema),
    modelType: Type.Optional(
      Type.Union([Type.Literal('card'), Type.Literal('board'), Type.Literal('member')], {
        examples: ['card'],
      }),
    ),
  },
  { ref: 'CustomFieldItems' },
)

export type CustomFieldItems = Static<typeof CustomFieldItemsSchema>

export const CustomStickerSchema = Type.Object(
  {
    id: Type.Optional(TrelloIDSchema),
    url: Type.Optional(Type.String()),
    scaled: Type.Optional(Type.Array(Type.Object({ id: Type.Optional(TrelloIDSchema) }))),
  },
  { ref: 'CustomSticker' },
)

export type CustomSticker = Static<typeof CustomStickerSchema>

export const EmojiSchema = Type.Object(
  {
    trello: Type.Optional(
      Type.Array(
        Type.Object({
          unified: Type.Optional(Type.String({ examples: ['1F600'] })),
          name: Type.Optional(Type.String({ examples: ['GRINNING FACE'] })),
          native: Type.Optional(Type.String({ examples: ['😀'] })),
          shortName: Type.Optional(Type.String({ examples: ['grinning'] })),
          shortNames: Type.Optional(Type.Array(Type.String({ examples: ['grinning"'] }))),
          text: Type.Optional(Type.String({ examples: [':)'] })),
          texts: Type.Optional(Type.Union([Type.String({ examples: [null] }), Type.Null()])),
          category: Type.Optional(Type.String({ examples: ['Smileys & People'] })),
          sheetX: Type.Optional(Type.Number({ examples: [30] })),
          sheetY: Type.Optional(Type.Number({ examples: [24] })),
          tts: Type.Optional(Type.String({ examples: ['grinning face'] })),
          keywords: Type.Optional(Type.Array(Type.String({ examples: ['face'] }))),
        }),
      ),
    ),
  },
  { ref: 'Emoji' },
)

export type Emoji = Static<typeof EmojiSchema>

export const OrganizationPrefsSchema = Type.Object(
  {
    boardVisibilityRestrict: Type.Optional(Type.Object({})),
    boardDeleteRestrict: Type.Optional(Type.Object({})),
    attachmentRestrictions: Type.Optional(
      Type.Array(
        Type.Union([
          Type.Literal('computer'),
          Type.Literal('trello'),
          Type.Literal('google-drive'),
          Type.Literal('box'),
          Type.Literal('onedrive'),
          Type.Literal('link'),
        ]),
      ),
    ),
    permissionLevel: Type.Optional(
      Type.Union(
        [
          Type.Literal('org'),
          Type.Literal('private'),
          Type.Literal('public'),
          Type.Literal('enterprise'),
          Type.Literal('domain'),
        ],
        { examples: ['private'] },
      ),
    ),
  },
  { ref: 'OrganizationPrefs' },
)

export type OrganizationPrefs = Static<typeof OrganizationPrefsSchema>

export const EnterpriseSchema = Type.Object(
  {
    id: Type.Optional(TrelloIDSchema),
    name: Type.Optional(Type.String({ examples: ['bentley_test'] })),
    displayName: Type.Optional(Type.String({ examples: ["Bentley's Test Enterprise!"] })),
    logoHash: Type.Optional(Type.Union([Type.String({ examples: [null] }), Type.Null()])),
    logoUrl: Type.Optional(Type.Union([Type.String({ examples: [null] }), Type.Null()])),
    prefs: Type.Optional(
      Type.Object({
        ssoOnly: Type.Optional(Type.Boolean({ examples: [false] })),
        signup: Type.Optional(
          Type.Object({
            banner: Type.Optional(Type.String()),
            bannerHtml: Type.Optional(Type.String({ examples: ['<p>Hello</p>\n'] })),
          }),
        ),
        mandatoryTransferDate: Type.Optional(
          Type.Union([Type.String({ format: 'date', examples: [null] }), Type.Null()]),
        ),
        brandingColor: Type.Optional(Type.String()),
        autoJoinOrganizations: Type.Optional(Type.Boolean({ examples: [false] })),
        notifications: Type.Optional(Type.Object({})),
        maxMembers: Type.Optional(Type.Union([Type.Number({ examples: [null] }), Type.Null()])),
      }),
    ),
    organizationPrefs: Type.Optional(OrganizationPrefsSchema),
    ssoActivationFailed: Type.Optional(Type.Boolean()),
    idAdmins: Type.Optional(Type.Array(TrelloIDSchema)),
    enterpriseDomains: Type.Optional(Type.Array(Type.String())),
    isRealEnterprise: Type.Optional(Type.Boolean({ examples: [true] })),
    pluginWhitelistingEnabled: Type.Optional(Type.Array(TrelloIDSchema)),
    idOrganizations: Type.Optional(Type.Array(TrelloIDSchema)),
    products: Type.Optional(Type.Array(Type.Number())),
    licenses: Type.Optional(
      Type.Object({
        maxMembers: Type.Optional(Type.Union([Type.Number({ examples: [null] }), Type.Null()])),
        totalMembers: Type.Optional(Type.Number({ examples: [5] })),
        relatedEnterprises: Type.Optional(
          Type.Array(
            Type.Object({
              name: Type.Optional(Type.String({ examples: ['enterprise_name'] })),
              displayName: Type.Optional(Type.String({ examples: ['My Test Enterprise!'] })),
              count: Type.Optional(Type.Number({ examples: [5] })),
            }),
          ),
        ),
      }),
    ),
    domains: Type.Optional(Type.Array(Type.String())),
    dateOrganizationPrefsLastUpdated: Type.Optional(
      Type.String({ format: 'date', examples: ['2019-08-22T18:15:53.546Z'] }),
    ),
    idp: Type.Optional(
      Type.Object({
        requestSigned: Type.Optional(Type.Boolean({ examples: [false] })),
        certificate: Type.Optional(Type.Union([Type.String({ examples: [null] }), Type.Null()])),
        loginUrl: Type.Optional(Type.Union([Type.String({ examples: [null] }), Type.Null()])),
      }),
    ),
  },
  { ref: 'Enterprise' },
)

export type Enterprise = Static<typeof EnterpriseSchema>

export const EnterpriseAdminSchema = Type.Object(
  {
    id: Type.Optional(TrelloIDSchema),
    fullName: Type.Optional(Type.String({ examples: ['Bob Loblaw'] })),
    username: Type.Optional(Type.String({ examples: ['bobloblaw'] })),
  },
  { ref: 'EnterpriseAdmin' },
)

export type EnterpriseAdmin = Static<typeof EnterpriseAdminSchema>

export const EnterpriseAuditLogSchema = Type.Object(
  {
    idAction: Type.Optional(TrelloIDSchema),
    type: Type.Optional(Type.String({ examples: ['addOrganizationToEnterprise'] })),
    date: Type.Optional(Type.String({ format: 'date', examples: ['2018-04-26T17:03:25.155Z'] })),
    memberCreator: Type.Optional(
      Type.Object({
        id: Type.Optional(TrelloIDSchema),
        username: Type.Optional(Type.String({ examples: ['bobloblaw'] })),
        fullName: Type.Optional(Type.String({ examples: ['Bob Loblaw (Trello)'] })),
      }),
    ),
    organization: Type.Optional(
      Type.Object({
        enterpriseJoinRequest: Type.Optional(
          Type.Union([
            Type.Object({
              idEnterprise: Type.Optional(TrelloIDSchema),
              idMember: Type.Optional(TrelloIDSchema),
              date: Type.Optional(
                Type.String({ format: 'date', examples: ['2018-04-26T17:03:25.155Z'] }),
              ),
            }),
            Type.Null(),
          ]),
        ),
        id: Type.Optional(TrelloIDSchema),
        name: Type.Optional(Type.String({ examples: ['organization name'] })),
      }),
    ),
    member: Type.Optional(
      Type.Object({
        id: Type.Optional(TrelloIDSchema),
        username: Type.Optional(Type.String({ examples: ['bentleycook'] })),
        fullName: Type.Optional(Type.String({ examples: ['Bentley Cook'] })),
      }),
    ),
  },
  { ref: 'EnterpriseAuditLog' },
)

export type EnterpriseAuditLog = Static<typeof EnterpriseAuditLogSchema>

export const ExportSchema = Type.Object(
  {
    id: Type.Optional(TrelloIDSchema),
    status: Type.Optional(
      Type.Object({
        attempts: Type.Optional(Type.Number({ examples: [0] })),
        finished: Type.Optional(Type.Boolean({ examples: [false] })),
        stage: Type.Optional(Type.String({ examples: ['Export_queued'] })),
      }),
    ),
    startedAt: Type.Optional(
      Type.String({ format: 'date-time', examples: ['2019-11-15T16:55:02.000Z'] }),
    ),
    size: Type.Optional(Type.Union([Type.String({ examples: [null] }), Type.Null()])),
    exportUrl: Type.Optional(Type.Union([Type.String({ examples: [null] }), Type.Null()])),
  },
  { ref: 'Export' },
)

export type Export = Static<typeof ExportSchema>

export const ViewFilterSchema = Type.Union(
  [Type.Literal('all'), Type.Literal('closed'), Type.Literal('none'), Type.Literal('open')],
  { ref: 'ViewFilter' },
)

export type ViewFilter = Static<typeof ViewFilterSchema>

export const ListFieldsSchema = Type.Literal('id', { ref: 'ListFields' })

export type ListFields = Static<typeof ListFieldsSchema>

export const TrelloListSchema = Type.Object(
  {
    id: Type.Optional(TrelloIDSchema),
    name: Type.Optional(
      Type.String({ description: 'The name of the list', examples: ['Things to buy today'] }),
    ),
    closed: Type.Optional(Type.Boolean()),
    pos: Type.Optional(Type.Number()),
    softLimit: Type.Optional(Type.String()),
    idBoard: Type.Optional(Type.String()),
    subscribed: Type.Optional(Type.Boolean()),
    limits: Type.Optional(LimitsSchema),
  },
  { ref: 'TrelloList' },
)

export type TrelloList = Static<typeof TrelloListSchema>

export const MemberFieldsSchema = Type.Literal('id', { ref: 'MemberFields' })

export type MemberFields = Static<typeof MemberFieldsSchema>

export const MembershipSchema = Type.Object(
  {
    managed: Type.Optional(Type.Boolean()),
    licensed: Type.Optional(Type.Boolean()),
    admin: Type.Optional(Type.Boolean()),
    deactivated: Type.Optional(Type.Boolean()),
    collaborator: Type.Optional(Type.Boolean()),
    member: Type.Optional(
      Type.Object(
        {
          id: Type.Optional(Type.String()),
          fullname: Type.Optional(Type.String()),
          username: Type.Optional(Type.String()),
          dateLastImpression: Type.Optional(Type.String()),
          email: Type.Optional(Type.String()),
          initials: Type.Optional(Type.String()),
          avatarURL: Type.Optional(Type.String()),
          memberType: Type.Optional(Type.String()),
          confirmed: Type.Optional(Type.Boolean()),
        },
        {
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
        },
      ),
    ),
  },
  { ref: 'Membership' },
)

export type Membership = Static<typeof MembershipSchema>

export const MemberPrefsSchema = Type.Object(
  {
    timezoneInfo: Type.Optional(
      Type.Object({
        offsetCurrent: Type.Optional(Type.Integer({ examples: [360] })),
        timezoneCurrent: Type.Optional(Type.String({ examples: ['CST'] })),
        offsetNext: Type.Optional(Type.Integer({ examples: [300] })),
        dateNext: Type.Optional(
          Type.String({ format: 'date', examples: ['2020-03-08T08:00:00.000Z'] }),
        ),
        timezoneNext: Type.Optional(Type.String({ examples: ['CDT'] })),
      }),
    ),
    privacy: Type.Optional(
      Type.Object({
        fullName: Type.Optional(
          Type.Union(
            [Type.Literal('public'), Type.Literal('private'), Type.Literal('collaborator')],
            { examples: ['public'] },
          ),
        ),
        avatar: Type.Optional(
          Type.Union(
            [Type.Literal('public'), Type.Literal('private'), Type.Literal('collaborator')],
            { examples: ['public'] },
          ),
        ),
      }),
    ),
    sendSummaries: Type.Optional(Type.Boolean({ examples: [true] })),
    minutesBetweenSummaries: Type.Optional(Type.Integer({ examples: [60] })),
    minutesBeforeDeadlineToNotify: Type.Optional(Type.Integer({ examples: [1440] })),
    colorBlind: Type.Optional(Type.Boolean({ examples: [true] })),
    locale: Type.Optional(Type.String({ examples: ['en-AU'] })),
    timezone: Type.Optional(Type.String({ examples: ['America/Chicago'] })),
    twoFactor: Type.Optional(
      Type.Object({
        enabled: Type.Optional(Type.Boolean({ examples: [true] })),
        needsNewBackups: Type.Optional(Type.Boolean({ examples: [false] })),
      }),
    ),
  },
  { ref: 'MemberPrefs' },
)

export type MemberPrefs = Static<typeof MemberPrefsSchema>

export const MemberSchema = Type.Object(
  {
    id: Type.Optional(TrelloIDSchema),
    activityBlocked: Type.Optional(Type.Boolean({ examples: [false] })),
    avatarHash: Type.Optional(Type.String({ examples: ['fc8faaaee46666a4eb8b626c08933e16'] })),
    avatarUrl: Type.Optional(
      Type.String({
        examples: ['https://trello-avatars.s3.amazonaws.com/fc8faaaee46666a4eb8b626c08933e16'],
      }),
    ),
    bio: Type.Optional(Type.String({ examples: ["👋 I'm a developer advocate at Trello!"] })),
    bioData: Type.Optional(Type.Object({ emoji: Type.Optional(Type.Object({})) })),
    confirmed: Type.Optional(Type.Boolean({ examples: [true] })),
    fullName: Type.Optional(Type.String({ examples: ['Bentley Cook'] })),
    idEnterprise: Type.Optional(TrelloIDSchema),
    idEnterprisesDeactivated: Type.Optional(Type.Array(Type.String())),
    idMemberReferrer: Type.Optional(Type.Union([TrelloIDSchema, Type.Null()])),
    idPremOrgsAdmin: Type.Optional(Type.Array(TrelloIDSchema)),
    initials: Type.Optional(Type.String({ examples: ['BC'] })),
    memberType: Type.Optional(
      Type.Union([Type.Literal('normal'), Type.Literal('ghost')], { examples: ['normal'] }),
    ),
    nonPublic: Type.Optional(
      Type.Object(
        {
          fullName: Type.Optional(Type.String({ examples: ['Bentley Cook'] })),
          initials: Type.Optional(Type.String({ examples: ['BC'] })),
          avatarUrl: Type.Optional(
            Type.String({
              description: 'A URL that references the non-public avatar for the member',
              examples: [
                'https://trello-members.s3.amazonaws.com/5b02e7f4e1facdc393169f9d/db2adf80c2e6c26b76e1f10400eb4c45',
              ],
            }),
          ),
          avatarHash: Type.Optional(
            Type.String({ examples: ['db2adf80c2e6c26b76e1f10400eb4c45'] }),
          ),
        },
        {
          description:
            'Profile data with restricted visibility. These fields are visible only to members of the\nsame organization. The values here (full name, for example) may differ from the values\nat the top level of the response.\n',
        },
      ),
    ),
    nonPublicAvailable: Type.Optional(
      Type.Boolean({
        description: 'Whether the response contains non-public profile data for the member',
        examples: [false],
      }),
    ),
    products: Type.Optional(Type.Array(Type.Integer())),
    url: Type.Optional(Type.String({ examples: ['https://trello.com/bentleycook'] })),
    username: Type.Optional(Type.String({ examples: ['bentleycook'] })),
    status: Type.Optional(Type.Literal('disconnected', { examples: ['disconnected'] })),
    aaEmail: Type.Optional(
      Type.Union([Type.String({ format: 'email', examples: [null] }), Type.Null()]),
    ),
    aaEnrolledDate: Type.Optional(Type.Union([Type.String({ examples: [null] }), Type.Null()])),
    aaId: Type.Optional(Type.Union([Type.String({ examples: [null] }), Type.Null()])),
    avatarSource: Type.Optional(
      Type.Union([Type.Literal('gravatar'), Type.Literal('upload')], { examples: ['gravatar'] }),
    ),
    email: Type.Optional(Type.String({ examples: ['bcook@atlassian.com'] })),
    gravatarHash: Type.Optional(Type.String({ examples: ['0a1e804f6e35a65ae5e1f7ef4c92471c'] })),
    idBoards: Type.Optional(Type.Array(TrelloIDSchema)),
    idOrganizations: Type.Optional(Type.Array(TrelloIDSchema)),
    idEnterprisesAdmin: Type.Optional(Type.Array(TrelloIDSchema)),
    limits: Type.Optional(LimitsObjectSchema),
    loginTypes: Type.Optional(
      Type.Array(
        Type.Union([Type.Literal('password'), Type.Literal('saml')], { examples: ['password'] }),
      ),
    ),
    marketingOptIn: Type.Optional(
      Type.Object({
        optedIn: Type.Optional(Type.Boolean({ examples: [false] })),
        date: Type.Optional(
          Type.String({ format: 'date', examples: ['2018-04-26T17:03:25.155Z'] }),
        ),
      }),
    ),
    messagesDismissed: Type.Optional(
      Type.Object({
        name: Type.Optional(Type.String({ examples: ['ad-security-features'] })),
        count: Type.Optional(Type.String({ examples: [4] })),
        lastDismissed: Type.Optional(
          Type.String({ format: 'date', examples: ['2019-03-11T20:19:46.809Z'] }),
        ),
        _id: Type.Optional(TrelloIDSchema),
      }),
    ),
    oneTimeMessagesDismissed: Type.Optional(Type.Array(Type.String())),
    prefs: Type.Optional(MemberPrefsSchema),
    trophies: Type.Optional(Type.Array(Type.String())),
    uploadedAvatarHash: Type.Optional(
      Type.String({ examples: ['dac3ad49ff117829dd63a79bb2ea3426'] }),
    ),
    uploadedAvatarUrl: Type.Optional(
      Type.String({
        examples: ['https://trello-avatars.s3.amazonaws.com/dac3ad49ff117829dd63a79bb2ea3426'],
      }),
    ),
    premiumFeatures: Type.Optional(Type.Array(Type.String())),
    isAaMastered: Type.Optional(Type.Boolean({ examples: [false] })),
    ixUpdate: Type.Optional(Type.Number({ examples: ['48427'] })),
    idBoardsPinned: Type.Optional(Type.Union([Type.Array(TrelloIDSchema), Type.Null()])),
  },
  { ref: 'Member' },
)

export type Member = Static<typeof MemberSchema>

export const MembershipsSchema = Type.Object(
  { id: Type.Optional(TrelloIDSchema) },
  { ref: 'Memberships', description: '' },
)

export type Memberships = Static<typeof MembershipsSchema>

export const NotificationFieldsSchema = Type.Union(
  [
    Type.Literal('id'),
    Type.Literal('unread'),
    Type.Literal('type'),
    Type.Literal('date'),
    Type.Literal('dateRead'),
    Type.Literal('data'),
    Type.Literal('card'),
    Type.Literal('board'),
    Type.Literal('idMemberCreator'),
    Type.Literal('idAction'),
    Type.Literal('reactions'),
  ],
  { ref: 'NotificationFields' },
)

export type NotificationFields = Static<typeof NotificationFieldsSchema>

export const NotificationSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ examples: ['5dc591ac425f2a223aba0a8e'] })),
    unread: Type.Optional(Type.Boolean({ examples: [true] })),
    type: Type.Optional(Type.Literal('cardDueSoon', { examples: ['cardDueSoon'] })),
    date: Type.Optional(Type.String({ examples: ['2019-11-08T16:02:52.763Z'] })),
    dateRead: Type.Optional(Type.String({ examples: [null] })),
    data: Type.Optional(Type.String({ examples: [null] })),
    card: Type.Optional(CardSchema),
    board: Type.Optional(BoardSchema),
    idMemberCreator: Type.Optional(Type.Union([TrelloIDSchema, Type.Null()])),
    idAction: Type.Optional(Type.Union([TrelloIDSchema, Type.Null()])),
    reactions: Type.Optional(Type.Array(Type.Any(), { examples: [[]] })),
  },
  { ref: 'Notification' },
)

export type Notification = Static<typeof NotificationSchema>

export const NotificationChannelSettingsSchema = Type.Object(
  {
    id: Type.Optional(Type.String({ examples: ['5dc591ac425f2a223aba0a8e'] })),
    idMember: Type.Optional(TrelloIDSchema),
    blockedKeys: Type.Optional(Type.Array(BlockedKeySchema)),
    channel: Type.Optional(ChannelSchema),
  },
  { ref: 'NotificationChannelSettings' },
)

export type NotificationChannelSettings = Static<typeof NotificationChannelSettingsSchema>

export const OrganizationFieldsSchema = Type.Union([Type.Literal('id'), Type.Literal('name')], {
  ref: 'OrganizationFields',
})

export type OrganizationFields = Static<typeof OrganizationFieldsSchema>

export const OrganizationSchema = Type.Object(
  {
    id: Type.Optional(TrelloIDSchema),
    name: Type.Optional(Type.String()),
    displayName: Type.Optional(Type.String({ examples: ['Organization Name'] })),
    dateLastActivity: Type.Optional(
      Type.String({ format: 'date', examples: ['2018-10-17T19:10:14.808Z'] }),
    ),
    prefs: Type.Optional(OrganizationPrefsSchema),
    idEnterprise: Type.Optional(TrelloIDSchema),
    offering: Type.Optional(Type.String({ examples: ['trello.enterprise'] })),
    url: Type.Optional(Type.String({ examples: ['https://trello.com/w/<name>'] })),
    idBoards: Type.Optional(Type.Array(TrelloIDSchema)),
    memberships: Type.Optional(Type.Array(TrelloIDSchema)),
    premiumFeatures: Type.Optional(Type.Array(Type.String())),
  },
  { ref: 'Organization' },
)

export type Organization = Static<typeof OrganizationSchema>

export const PendingOrganizationsSchema = Type.Object(
  {
    id: Type.Optional(TrelloIDSchema),
    idMember: Type.Optional(TrelloIDSchema),
    memberRequestor: Type.Optional(
      Type.Object({
        id: Type.Optional(TrelloIDSchema),
        fullName: Type.Optional(Type.String({ examples: ['Bob Loblaw (Trello)'] })),
      }),
    ),
    date: Type.Optional(Type.String({ format: 'date', examples: ['2018-10-17T19:10:14.808Z'] })),
    displayName: Type.Optional(Type.String({ examples: ['Organization Name'] })),
    membershipCount: Type.Optional(Type.Number({ examples: [2] })),
    logoUrl: Type.Optional(Type.Union([Type.String({ examples: [null] }), Type.Null()])),
    transferability: Type.Optional(
      Type.Object({
        transferrable: Type.Optional(Type.Boolean({ examples: [true] })),
        newBillableMembers: Type.Optional(
          Type.Array(
            Type.Object({
              id: Type.Optional(TrelloIDSchema),
              fullName: Type.Optional(Type.String({ examples: ['Bob Loblaw'] })),
              username: Type.Optional(Type.String({ examples: ['bobloblaw'] })),
              initials: Type.Optional(Type.String({ examples: ['BL'] })),
              avatarHash: Type.Optional(
                Type.String({ examples: ['fc8faaaee46666a4eb8b626c08933e16'] }),
              ),
            }),
          ),
        ),
        restrictedMembers: Type.Optional(
          Type.Array(
            Type.Object({
              id: Type.Optional(TrelloIDSchema),
              fullName: Type.Optional(Type.String({ examples: ['Bob Loblaw'] })),
              username: Type.Optional(Type.String({ examples: ['bobloblaw'] })),
              initials: Type.Optional(Type.String({ examples: ['BL'] })),
              avatarHash: Type.Optional(
                Type.String({ examples: ['fc8faaaee46666a4eb8b626c08933e16'] }),
              ),
            }),
          ),
        ),
      }),
    ),
  },
  { ref: 'PendingOrganizations' },
)

export type PendingOrganizations = Static<typeof PendingOrganizationsSchema>

export const PluginSchema = Type.Object({ id: Type.Optional(TrelloIDSchema) }, { ref: 'Plugin' })

export type Plugin = Static<typeof PluginSchema>

export const PluginDataSchema = Type.Object(
  {
    id: Type.Optional(TrelloIDSchema),
    idPlugin: Type.Optional(TrelloIDSchema),
    scope: Type.Optional(
      Type.Union(
        [
          Type.Literal('member'),
          Type.Literal('board'),
          Type.Literal('organization'),
          Type.Literal('card'),
        ],
        { examples: ['organization'] },
      ),
    ),
    idModel: Type.Optional(TrelloIDSchema),
    value: Type.Optional(
      Type.String({
        examples: [
          '{"token":"S=s458:U=bda7cda:E=16fd2e21f55:C=1687b30f2c0:P=185:A=it-team-0604:V=2:H=3b0f3bac9c2a2af766202ebb9530a4a5"}',
        ],
      }),
    ),
    access: Type.Optional(
      Type.Union([Type.Literal('private'), Type.Literal('shared')], { examples: ['private'] }),
    ),
  },
  { ref: 'PluginData' },
)

export type PluginData = Static<typeof PluginDataSchema>

export const PluginListingSchema = Type.Object(
  {
    id: Type.Optional(TrelloIDSchema),
    name: Type.Optional(Type.String({ examples: ['Attachment Section Example'] })),
    locale: Type.Optional(Type.String({ examples: ['en-US'] })),
    description: Type.Optional(
      Type.String({ examples: ['The [Glitch](https://glitch.com) Power-Up allows you to...'] }),
    ),
    overview: Type.Optional(Type.String({ examples: [''] })),
  },
  { ref: 'PluginListing' },
)

export type PluginListing = Static<typeof PluginListingSchema>

export const SavedSearchSchema = Type.Object(
  {
    id: Type.Optional(TrelloIDSchema),
    name: Type.Optional(Type.String({ examples: ['My Cards'] })),
    query: Type.Optional(Type.String({ examples: ['@me'] })),
    pos: Type.Optional(PosStringOrNumberSchema),
  },
  { ref: 'SavedSearch' },
)

export type SavedSearch = Static<typeof SavedSearchSchema>

export const TagSchema = Type.Object(
  {
    id: Type.Optional(TrelloIDSchema),
    name: Type.Optional(Type.String({ examples: ['My Collection'] })),
  },
  { ref: 'Tag' },
)

export type Tag = Static<typeof TagSchema>

export const TokenPermissionSchema = Type.Object(
  {
    idModel: Type.Optional(Type.Union([TrelloIDSchema, Type.Literal('*')])),
    modelType: Type.Optional(
      Type.Union([
        Type.Literal('board'),
        Type.Literal('member'),
        Type.Literal('organization'),
        Type.Literal('enterprise'),
      ]),
    ),
    read: Type.Optional(Type.Boolean()),
    write: Type.Optional(Type.Boolean()),
  },
  { ref: 'TokenPermission' },
)

export type TokenPermission = Static<typeof TokenPermissionSchema>

export const TokenFieldsSchema = Type.Union(
  [
    Type.Literal('identifier'),
    Type.Literal('idMember'),
    Type.Literal('dateCreated'),
    Type.Literal('dateExpires'),
    Type.Literal('permissions'),
  ],
  { ref: 'TokenFields' },
)

export type TokenFields = Static<typeof TokenFieldsSchema>

export const TokenSchema = Type.Object(
  {
    id: Type.Optional(TrelloIDSchema),
    identifier: Type.Optional(Type.String({ examples: ['App Name'] })),
    idMember: Type.Optional(TrelloIDSchema),
    dateCreated: Type.Optional(
      Type.String({ format: 'date-time', examples: ['2019-10-16T14:27:17.304Z'] }),
    ),
    dateExpires: Type.Optional(
      Type.Union([Type.String({ format: 'date-time', examples: [null] }), Type.Null()]),
    ),
    permissions: Type.Optional(Type.Array(TokenPermissionSchema)),
  },
  { ref: 'Token' },
)

export type Token = Static<typeof TokenSchema>

export const TransferrableOrganizationSchema = Type.Object(
  {
    transferrable: Type.Optional(Type.Boolean({ examples: [true] })),
    newBillableMembers: Type.Optional(
      Type.Array(
        Type.Object({
          id: Type.Optional(TrelloIDSchema),
          fullName: Type.Optional(Type.String({ examples: ['Bob Loblaw'] })),
          username: Type.Optional(Type.String({ examples: ['bobloblaw'] })),
          initials: Type.Optional(Type.String({ examples: ['BL'] })),
          avatarHash: Type.Optional(
            Type.String({ examples: ['fc8faaaee46666a4eb8b626c08933e16'] }),
          ),
        }),
      ),
    ),
    restrictedMembers: Type.Optional(
      Type.Array(
        Type.Object({
          id: Type.Optional(TrelloIDSchema),
          fullName: Type.Optional(Type.String({ examples: ['Bob Loblaw'] })),
          username: Type.Optional(Type.String({ examples: ['bobloblaw'] })),
          initials: Type.Optional(Type.String({ examples: ['BL'] })),
          avatarHash: Type.Optional(
            Type.String({ examples: ['fc8faaaee46666a4eb8b626c08933e16'] }),
          ),
        }),
      ),
    ),
  },
  { ref: 'TransferrableOrganization' },
)

export type TransferrableOrganization = Static<typeof TransferrableOrganizationSchema>

export const WebhookSchema = Type.Object(
  {
    id: Type.Optional(TrelloIDSchema),
    description: Type.Optional(Type.String({ examples: ['Board Webhook'] })),
    idModel: Type.Optional(TrelloIDSchema),
    callbackURL: Type.Optional(Type.String({ examples: ['https://mywebhookurl.com/?type=board'] })),
    active: Type.Optional(Type.Boolean({ examples: [true] })),
    consecutiveFailures: Type.Optional(Type.Number({ examples: [0] })),
    firstConsecutiveFailDate: Type.Optional(
      Type.Union([Type.String({ format: 'date', examples: [null] }), Type.Null()]),
    ),
  },
  { ref: 'Webhook' },
)

export type Webhook = Static<typeof WebhookSchema>

export const ErrorSchema = Type.Object(
  { code: Type.String(), message: Type.String() },
  { ref: 'Error' },
)

export type Error = Static<typeof ErrorSchema>

export const CFValueSchema = Type.Object(
  { number: Type.Optional(Type.String()) },
  { ref: 'CFValue' },
)

export type CFValue = Static<typeof CFValueSchema>

export const CustomFieldItemValueSchema = Type.Object(
  { value: Type.Optional(Type.Object({})) },
  { ref: 'customFieldItemValue' },
)

export type CustomFieldItemValue = Static<typeof CustomFieldItemValueSchema>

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
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
}
export const UnauthorizedResponse = {
  description: 'Unauthorized',
  content: { 'application/json': { schema: resolver(toStandardSchemaV1(ErrorSchema)) } },
}
