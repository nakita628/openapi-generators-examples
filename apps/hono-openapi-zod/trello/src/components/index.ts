import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const PosStringOrNumberSchema = z
  .xor([z.enum(['top', 'bottom']), z.float32().meta({ examples: [1293.5] })])
  .meta({ ref: 'posStringOrNumber' })

export type PosStringOrNumber = z.infer<typeof PosStringOrNumberSchema>

export const APIKeySchema = z
  .string()
  .regex(/^[0-9a-fA-F]{32}$/)
  .meta({ examples: ['0471642aefef5fa1fa76530ce1ba4c85'] })
  .meta({ ref: 'APIKey' })

export type APIKey = z.infer<typeof APIKeySchema>

export const APITokenSchema = z
  .string()
  .meta({ examples: ['9eb76d9a9d02b8dd40c2f3e5df18556c831d4d1fadbe2c45f8310e6c93b5c548'] })
  .meta({ ref: 'APIToken' })

export type APIToken = z.infer<typeof APITokenSchema>

export const ActionFieldsSchema = z
  .enum(['id', 'idMemberCreator', 'data', 'type', 'date', 'limits', 'display', 'memberCreator'])
  .meta({ ref: 'ActionFields' })

export type ActionFields = z.infer<typeof ActionFieldsSchema>

export const TrelloIDSchema = z
  .string()
  .regex(/^[0-9a-fA-F]{24}$/)
  .meta({ examples: ['5abbe4b7ddc1b351ef961414'] })
  .meta({ ref: 'TrelloID' })

export type TrelloID = z.infer<typeof TrelloIDSchema>

export const ActionSchema = z
  .object({
    id: TrelloIDSchema.exactOptional(),
    idMemberCreator: TrelloIDSchema.exactOptional(),
    data: z
      .object({
        text: z
          .string()
          .meta({ examples: ['Can never go wrong with bowie'] })
          .exactOptional(),
        card: z
          .object({
            id: TrelloIDSchema.exactOptional(),
            name: z
              .string()
              .meta({ examples: ['Bowie'] })
              .exactOptional(),
            idShort: z
              .int()
              .meta({ examples: [7] })
              .exactOptional(),
            shortLink: z
              .string()
              .meta({ examples: ['3CsPkqOF'] })
              .exactOptional(),
          })
          .exactOptional(),
        board: z
          .object({
            id: TrelloIDSchema.exactOptional(),
            name: z
              .string()
              .meta({ examples: ['Mullets'] })
              .exactOptional(),
            shortLink: z
              .string()
              .meta({ examples: ['3CsPkqOF'] })
              .exactOptional(),
          })
          .exactOptional(),
        list: z
          .object({
            id: TrelloIDSchema.exactOptional(),
            name: z
              .string()
              .meta({ examples: ['Amazing'] })
              .exactOptional(),
          })
          .exactOptional(),
      })
      .exactOptional(),
    type: z
      .string()
      .meta({ examples: ['commentCard'] })
      .exactOptional(),
    date: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2020-03-09T19:41:51.396Z'] })
      .exactOptional(),
    limits: z
      .object({
        reactions: z
          .object({
            perAction: z
              .object({
                status: z
                  .string()
                  .meta({ examples: ['ok'] })
                  .exactOptional(),
                disableAt: z
                  .number()
                  .meta({ examples: [1000] })
                  .exactOptional(),
                warnAt: z
                  .number()
                  .meta({ examples: [900] })
                  .exactOptional(),
              })
              .exactOptional(),
            uniquePerAction: z
              .object({
                status: z
                  .string()
                  .meta({ examples: ['ok'] })
                  .exactOptional(),
                disableAt: z
                  .number()
                  .meta({ examples: [1000] })
                  .exactOptional(),
                warnAt: z
                  .number()
                  .meta({ examples: [900] })
                  .exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
      })
      .exactOptional(),
    display: z
      .object({
        translationKey: z
          .string()
          .meta({ examples: ['action_comment_on_card'] })
          .exactOptional(),
        entities: z
          .object({
            contextOn: z
              .object({
                type: z
                  .string()
                  .meta({ examples: ['translatable'] })
                  .exactOptional(),
                translationKey: z
                  .string()
                  .meta({ examples: ['action_on'] })
                  .exactOptional(),
                hideIfContext: z.boolean().exactOptional(),
                idContext: TrelloIDSchema.exactOptional(),
              })
              .exactOptional(),
            card: z
              .object({
                type: z
                  .string()
                  .meta({ examples: ['card'] })
                  .exactOptional(),
                hideIfContext: z.boolean().exactOptional(),
                id: TrelloIDSchema.exactOptional(),
                shortLink: z
                  .string()
                  .meta({ examples: ['3CsPkqOF'] })
                  .exactOptional(),
                text: z
                  .string()
                  .meta({ examples: ['Bowie'] })
                  .exactOptional(),
              })
              .exactOptional(),
            comment: z
              .object({
                type: z
                  .string()
                  .meta({ examples: ['comment'] })
                  .exactOptional(),
                text: z
                  .string()
                  .meta({ examples: ['Can never go wrong with bowie'] })
                  .exactOptional(),
              })
              .exactOptional(),
            memberCreator: z
              .object({
                type: z
                  .string()
                  .meta({ examples: ['member'] })
                  .exactOptional(),
                id: TrelloIDSchema.exactOptional(),
                username: z
                  .string()
                  .meta({ examples: ['bobloblaw'] })
                  .exactOptional(),
                text: z
                  .string()
                  .meta({ examples: ['Bob Loblaw (World)'] })
                  .exactOptional(),
              })
              .exactOptional(),
          })
          .exactOptional(),
      })
      .exactOptional(),
    memberCreator: z
      .object({
        id: TrelloIDSchema.meta({ examples: ['5b02e7f4e1facdc393169f9d'] }).exactOptional(),
        activityBlocked: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
        avatarHash: z
          .string()
          .meta({ examples: ['db2adf80c2e6c26b76e1f10400eb4c45'] })
          .exactOptional(),
        avatarUrl: z
          .url()
          .meta({
            examples: [
              'https://trello-members.s3.amazonaws.com/5b02e7f4e1facdc393169f9d/db2adf80c2e6c26b76e1f10400eb4c45',
            ],
          })
          .exactOptional(),
        fullName: z
          .string()
          .meta({ examples: ['Bob Loblaw (Trello)'] })
          .exactOptional(),
        idMemberReferrer: TrelloIDSchema.nullable()
          .meta({ examples: [null] })
          .exactOptional(),
        initials: z
          .string()
          .meta({ examples: ['BL'] })
          .exactOptional(),
        username: z
          .string()
          .meta({ examples: ['bobloblaw'] })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'Action' })

export type Action = z.infer<typeof ActionSchema>

export const AttachmentFieldsSchema = z
  .enum([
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
  .meta({ ref: 'AttachmentFields' })

export type AttachmentFields = z.infer<typeof AttachmentFieldsSchema>

export const ColorSchema = z
  .enum(['yellow', 'purple', 'blue', 'red', 'green', 'orange', 'black', 'sky', 'pink', 'lime'])
  .nullable()
  .meta({ ref: 'Color' })

export type Color = z.infer<typeof ColorSchema>

export const AttachmentSchema = z
  .object({
    id: TrelloIDSchema.meta({ examples: ['5bc79d4206526d2279c1e6ea'] }).exactOptional(),
    bytes: z
      .string()
      .nullable()
      .meta({ examples: [null] })
      .exactOptional(),
    date: z.iso
      .date()
      .meta({ examples: ['2018-10-17T19:10:14.808Z'] })
      .exactOptional(),
    edgeColor: ColorSchema.nullable()
      .meta({ examples: [null] })
      .exactOptional(),
    idMember: TrelloIDSchema.meta({ examples: ['5bc79d4206526d2279c1e6eb'] }).exactOptional(),
    isUpload: z
      .boolean()
      .meta({ examples: [false] })
      .exactOptional(),
    mimeType: z
      .string()
      .meta({ examples: [''] })
      .exactOptional(),
    name: z
      .string()
      .meta({ examples: ['Deprecation Extension Notice'] })
      .exactOptional(),
    previews: z
      .array(z.string())
      .meta({ examples: [[]] })
      .exactOptional(),
    url: z
      .url()
      .meta({ examples: ['https://admin.typeform.com/form/RzExEM/share#/link'] })
      .exactOptional(),
    pos: z
      .float32()
      .meta({ examples: [1638] })
      .exactOptional(),
  })
  .meta({ ref: 'Attachment' })

export type Attachment = z.infer<typeof AttachmentSchema>

export const BlockedKeySchema = z
  .enum([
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
  .meta({ examples: ['notification_comment_card'] })
  .meta({ ref: 'BlockedKey' })

export type BlockedKey = z.infer<typeof BlockedKeySchema>

export const BoardFieldsSchema = z
  .enum([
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
  .meta({ ref: 'BoardFields' })

export type BoardFields = z.infer<typeof BoardFieldsSchema>

export const CardAgingSchema = z.enum(['pirate', 'regular']).meta({ ref: 'CardAging' })

export type CardAging = z.infer<typeof CardAgingSchema>

export const ImageDescriptorSchema = z
  .object({
    width: z
      .int()
      .meta({ description: 'The width of the image.', examples: [100] })
      .exactOptional(),
    height: z
      .int()
      .meta({ description: 'The height of the image.', examples: [64] })
      .exactOptional(),
    url: z
      .url()
      .meta({
        description: 'The URL of the image.',
        examples: [
          'https://trello-backgrounds.s3.amazonaws.com/SharedBackground/100x64/abc/photo-123.jpg',
        ],
      })
      .exactOptional(),
  })
  .meta({ ref: 'ImageDescriptor' })

export type ImageDescriptor = z.infer<typeof ImageDescriptorSchema>

export const PrefsSchema = z
  .object({
    permissionLevel: z.enum(['org', 'board']).exactOptional(),
    hideVotes: z.boolean().exactOptional(),
    voting: z.enum(['disabled', 'enabled']).exactOptional(),
    comments: z.string().exactOptional(),
    invitations: z.enum(['admins', 'members']).exactOptional(),
    selfJoin: z.boolean().exactOptional(),
    cardCovers: z.boolean().exactOptional(),
    isTemplate: z.boolean().exactOptional(),
    cardAging: CardAgingSchema.exactOptional(),
    calendarFeedEnabled: z.boolean().exactOptional(),
    background: TrelloIDSchema.exactOptional(),
    backgroundImage: z.url().exactOptional(),
    backgroundImageScaled: z.array(ImageDescriptorSchema).exactOptional(),
    backgroundTile: z.boolean().exactOptional(),
    backgroundBrightness: z
      .string()
      .meta({ examples: ['dark'] })
      .exactOptional(),
    backgroundBottomColor: z
      .string()
      .meta({ examples: ['#1e2e00'] })
      .exactOptional(),
    backgroundTopColor: z
      .string()
      .meta({ examples: ['#ffffff'] })
      .exactOptional(),
    canBePublic: z.boolean().exactOptional(),
    canBeEnterprise: z.boolean().exactOptional(),
    canBeOrg: z.boolean().exactOptional(),
    canBePrivate: z.boolean().exactOptional(),
    canInvite: z.boolean().exactOptional(),
  })
  .meta({ ref: 'Prefs' })

export type Prefs = z.infer<typeof PrefsSchema>

export const LimitsObjectSchema = z
  .object({
    status: z.enum(['ok', 'warning']).exactOptional(),
    disableAt: z
      .number()
      .meta({ examples: [36000] })
      .exactOptional(),
    warnAt: z
      .number()
      .meta({ examples: [32400] })
      .exactOptional(),
  })
  .meta({ ref: 'LimitsObject' })

export type LimitsObject = z.infer<typeof LimitsObjectSchema>

export const LimitsSchema = z
  .object({
    attachments: z.object({ perBoard: LimitsObjectSchema.exactOptional() }).exactOptional(),
  })
  .meta({ ref: 'Limits' })

export type Limits = z.infer<typeof LimitsSchema>

export const BoardSchema = z
  .object({
    id: TrelloIDSchema,
    name: z
      .string()
      .meta({ description: 'The name of the board.', examples: ['Trello Platform Changes'] })
      .exactOptional(),
    desc: z
      .string()
      .meta({ examples: ["Track changes to Trello's Platform on this board."] })
      .exactOptional(),
    descData: z.string().exactOptional(),
    closed: z
      .boolean()
      .meta({ examples: [false] })
      .exactOptional(),
    idMemberCreator: TrelloIDSchema.exactOptional(),
    idOrganization: TrelloIDSchema.exactOptional(),
    pinned: z
      .boolean()
      .meta({ examples: [false] })
      .exactOptional(),
    url: z
      .url()
      .meta({ examples: ['https://trello.com/b/dQHqCohZ/trello-platform-changelog'] })
      .exactOptional(),
    shortUrl: z
      .url()
      .meta({ examples: ['https://trello.com/b/dQHqCohZ'] })
      .exactOptional(),
    prefs: PrefsSchema.exactOptional(),
    labelNames: z
      .object({
        green: z
          .string()
          .meta({ examples: ['Addition'] })
          .exactOptional(),
        yellow: z
          .string()
          .meta({ examples: ['Update'] })
          .exactOptional(),
        orange: z
          .string()
          .meta({ examples: ['Deprecation'] })
          .exactOptional(),
        red: z
          .string()
          .meta({ examples: ['Deletion'] })
          .exactOptional(),
        purple: z
          .string()
          .meta({ examples: ['Power-Ups'] })
          .exactOptional(),
        blue: z
          .string()
          .meta({ examples: ['News'] })
          .exactOptional(),
        sky: z
          .string()
          .meta({ examples: ['Announcement'] })
          .exactOptional(),
        lime: z
          .string()
          .meta({ examples: ['Delight'] })
          .exactOptional(),
        pink: z
          .string()
          .meta({ examples: ['REST API'] })
          .exactOptional(),
        black: z
          .string()
          .meta({ examples: ['Capabilties'] })
          .exactOptional(),
      })
      .exactOptional(),
    limits: LimitsSchema.exactOptional(),
    starred: z.boolean().exactOptional(),
    memberships: z.string().exactOptional(),
    shortLink: z.string().exactOptional(),
    subscribed: z.boolean().exactOptional(),
    powerUps: z.string().exactOptional(),
    dateLastActivity: z.iso.date().exactOptional(),
    dateLastView: z.iso.date().exactOptional(),
    idTags: z.string().exactOptional(),
    datePluginDisable: z.iso.date().nullable().exactOptional(),
    creationMethod: z.string().nullable().exactOptional(),
    ixUpdate: z.int().exactOptional(),
    templateGallery: z.string().nullable().exactOptional(),
    enterpriseOwned: z.boolean().exactOptional(),
  })
  .meta({ ref: 'Board' })

export type Board = z.infer<typeof BoardSchema>

export const BoardBackgroundSchema = z
  .object({ id: TrelloIDSchema.exactOptional() })
  .meta({ ref: 'BoardBackground' })

export type BoardBackground = z.infer<typeof BoardBackgroundSchema>

export const BoardStarsSchema = z
  .object({
    id: TrelloIDSchema.meta({ examples: ['585063850027165010be15a8'] }).exactOptional(),
    idBoard: TrelloIDSchema.meta({ examples: ['57f7df684f1ca8c2877162e0'] }).exactOptional(),
    pos: z
      .int()
      .meta({ examples: [32768] })
      .exactOptional(),
  })
  .meta({ ref: 'BoardStars' })

export type BoardStars = z.infer<typeof BoardStarsSchema>

export const ChannelSchema = z
  .literal('email')
  .meta({ examples: ['email'] })
  .meta({ ref: 'Channel' })

export type Channel = z.infer<typeof ChannelSchema>

export const CheckItemSchema = z
  .object({
    idChecklist: TrelloIDSchema.meta({ examples: ['5dc9b507756e182c76007621'] }).exactOptional(),
    state: z
      .enum(['complete', 'incomplete'])
      .meta({ examples: ['incomplete'] })
      .exactOptional(),
    id: TrelloIDSchema.meta({ examples: ['5dc9b509f02f4314edc4303a'] }).exactOptional(),
    name: z.string().exactOptional(),
    nameData: z
      .string()
      .nullable()
      .meta({ examples: [null] })
      .exactOptional(),
    pos: z
      .string()
      .meta({ examples: [1673] })
      .exactOptional(),
  })
  .meta({ ref: 'CheckItem' })

export type CheckItem = z.infer<typeof CheckItemSchema>

export const ChecklistSchema = z
  .object({ id: TrelloIDSchema.exactOptional() })
  .meta({ ref: 'Checklist' })

export type Checklist = z.infer<typeof ChecklistSchema>

export const LabelSchema = z
  .object({
    id: TrelloIDSchema.meta({ description: 'The ID of the label.' }).exactOptional(),
    idBoard: TrelloIDSchema.meta({
      description: 'The ID of the board the label is on.',
      examples: ['5abbe4b7ddc1b351ef961414'],
    }).exactOptional(),
    name: z
      .string()
      .min(0)
      .max(16384)
      .nullable()
      .meta({ description: 'The name displayed for the label.', examples: ['Overdue'] })
      .exactOptional(),
    color: ColorSchema.meta({
      description:
        'The color of the label. Null means no color and the label will not be shown on the front of Cards.',
    }).exactOptional(),
  })
  .meta({ ref: 'Label' })

export type Label = z.infer<typeof LabelSchema>

export const CardSchema = z
  .object({
    id: TrelloIDSchema.exactOptional(),
    address: z.string().nullable().exactOptional(),
    badges: z
      .object({
        attachmentsByType: z
          .object({
            trello: z
              .object({ board: z.number().exactOptional(), card: z.number().exactOptional() })
              .exactOptional(),
          })
          .exactOptional(),
        location: z.boolean().exactOptional(),
        votes: z.int().exactOptional(),
        viewingMemberVoted: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
        subscribed: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
        fogbugz: z.string().exactOptional(),
        checkItems: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        checkItemsChecked: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        comments: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        attachments: z
          .int()
          .meta({ examples: [0] })
          .exactOptional(),
        description: z.boolean().exactOptional(),
        due: z.iso.date().nullable().exactOptional(),
        start: z.iso.date().nullable().exactOptional(),
        dueComplete: z.boolean().exactOptional(),
      })
      .exactOptional(),
    cardRole: z
      .enum(['separator', 'board', 'mirror', 'link'])
      .nullable()
      .meta({ examples: ['mirror'] })
      .exactOptional(),
    checkItemStates: z.array(z.xor([z.string()])).exactOptional(),
    closed: z.boolean().exactOptional(),
    coordinates: z.string().nullable().exactOptional(),
    creationMethod: z.string().nullable().exactOptional(),
    dateLastActivity: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2019-09-16T16:19:17.156Z'] })
      .exactOptional(),
    desc: z
      .string()
      .meta({
        examples: [
          "👋Hey there,\n\nTrello's Platform team uses this board to keep developers up-to-date.",
        ],
      })
      .exactOptional(),
    descData: z.object({ emoji: z.object({}).exactOptional() }).exactOptional(),
    due: z.iso.date().nullable().exactOptional(),
    dueReminder: z.string().nullable().exactOptional(),
    idBoard: TrelloIDSchema.meta({ examples: ['5abbe4b7ddc1b351ef961414'] }).exactOptional(),
    idChecklists: z.array(z.xor([ChecklistSchema, TrelloIDSchema])).exactOptional(),
    idLabels: z.array(z.xor([LabelSchema, TrelloIDSchema])).exactOptional(),
    idList: TrelloIDSchema.meta({ examples: ['5abbe4b7ddc1b351ef961415'] }).exactOptional(),
    idMembers: z.array(z.xor([TrelloIDSchema])).exactOptional(),
    idMembersVoted: z.array(z.xor([TrelloIDSchema])).exactOptional(),
    idShort: z.int().exactOptional(),
    idAttachmentCover: TrelloIDSchema.nullable()
      .meta({ examples: ['5abbe4b7ddc1b351ef961415'] })
      .exactOptional(),
    labels: z.array(z.xor([TrelloIDSchema])).exactOptional(),
    limits: LimitsSchema.exactOptional(),
    locationName: z.string().nullable().exactOptional(),
    manualCoverAttachment: z
      .boolean()
      .meta({ examples: [false] })
      .exactOptional(),
    mirrorSourceId: TrelloIDSchema.nullable().exactOptional(),
    name: z
      .string()
      .meta({ examples: ['👋 What? Why? How?'] })
      .exactOptional(),
    pos: z
      .float32()
      .meta({ examples: [65535] })
      .exactOptional(),
    shortLink: z
      .string()
      .meta({ examples: ['H0TZyzbK'] })
      .exactOptional(),
    shortUrl: z
      .url()
      .meta({ examples: ['https://trello.com/c/H0TZyzbK'] })
      .exactOptional(),
    subscribed: z
      .boolean()
      .meta({ examples: [false] })
      .exactOptional(),
    url: z
      .url()
      .meta({ examples: ['https://trello.com/c/H0TZyzbK/4-%F0%9F%91%8B-what-why-how'] })
      .exactOptional(),
    cover: z
      .object({
        idAttachment: TrelloIDSchema.nullable().exactOptional(),
        color: ColorSchema.nullable().exactOptional(),
        idUploadedBackground: z.boolean().nullable().exactOptional(),
        size: z.literal('normal').exactOptional(),
        brightness: z.enum(['light', 'dark']).exactOptional(),
        isTemplate: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'Card' })

export type Card = z.infer<typeof CardSchema>

export const CardFieldsSchema = z
  .enum([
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
  .meta({ description: 'The fields on a Card.' })
  .meta({ ref: 'CardFields' })

export type CardFields = z.infer<typeof CardFieldsSchema>

export const ClaimableOrganizationsSchema = z
  .object({
    organizations: z
      .array(
        z.object({
          name: z
            .string()
            .meta({ examples: ['organization_name'] })
            .exactOptional(),
          displayName: z
            .string()
            .meta({ examples: ['Organization Name'] })
            .exactOptional(),
          activeMembershipCount: z
            .number()
            .meta({ examples: [5] })
            .exactOptional(),
          idActiveAdmins: z.array(TrelloIDSchema).exactOptional(),
          products: z.array(z.number()).exactOptional(),
          id: TrelloIDSchema.meta({ examples: ['617abd5995eae45169a11059'] }).exactOptional(),
          logoUrl: z
            .string()
            .nullable()
            .meta({ examples: [null] })
            .exactOptional(),
          dateLastActive: z.iso
            .date()
            .nullable()
            .meta({
              description:
                'The date of the most recent activity on any of the boards in the workspace. If the workspace has no boards, or the boards have no activity, this value will be null.',
              examples: ['2019-08-22T18:15:53.546Z'],
            })
            .exactOptional(),
        }),
      )
      .exactOptional(),
    claimableCount: z
      .number()
      .meta({ examples: [2] })
      .exactOptional(),
  })
  .meta({ ref: 'ClaimableOrganizations' })

export type ClaimableOrganizations = z.infer<typeof ClaimableOrganizationsSchema>

export const CustomEmojiSchema = z
  .object({
    id: TrelloIDSchema.meta({ examples: ['5900ac11ed55d6d2c355c5d6'] }).exactOptional(),
    url: z
      .url()
      .meta({
        examples: [
          'https://trello-emoji.s3.amazonaws.com/5589c3ea49b40cedc28cf70e/b40d9925f4e75495104b5e560881d8e4/chorizo.png',
        ],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ examples: ['chorizo'] })
      .exactOptional(),
  })
  .meta({ ref: 'CustomEmoji' })

export type CustomEmoji = z.infer<typeof CustomEmojiSchema>

export const CustomFieldSchema = z
  .object({
    id: TrelloIDSchema.meta({ examples: ['5ab10be237846c43015f108e'] }).exactOptional(),
    idModel: z
      .string()
      .meta({ examples: ['586e8f681d4fe9b06a928307'] })
      .exactOptional(),
    modelType: z
      .enum(['card', 'board', 'member'])
      .meta({ examples: ['board'] })
      .exactOptional(),
    fieldGroup: z
      .string()
      .meta({ examples: ['f6177ba6839d6fff0f73922c1cea105e793fda8a1433d466104dacc0b7c56955'] })
      .exactOptional(),
    display: z
      .object({
        cardFront: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
        name: z
          .string()
          .meta({ examples: ['Priority 🏔'] })
          .exactOptional(),
        pos: z
          .string()
          .meta({ examples: ['98304,'] })
          .exactOptional(),
        options: z
          .array(
            z.object({
              id: TrelloIDSchema.meta({ examples: ['5ab10be237846c43015f1091'] }).exactOptional(),
              idCustomField: TrelloIDSchema.meta({
                examples: ['5ab10be237846c43015f108e'],
              }).exactOptional(),
              value: z
                .object({
                  text: z
                    .string()
                    .meta({ examples: ['High'] })
                    .exactOptional(),
                })
                .exactOptional(),
              color: z
                .string()
                .meta({ examples: ['red'] })
                .exactOptional(),
              pos: z
                .number()
                .meta({ examples: [16384] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      })
      .exactOptional(),
    type: z
      .string()
      .meta({ examples: ['list'] })
      .exactOptional(),
  })
  .meta({ ref: 'CustomField' })

export type CustomField = z.infer<typeof CustomFieldSchema>

export const CustomFieldItemsSchema = z
  .object({
    id: TrelloIDSchema.exactOptional(),
    value: z
      .object({
        checked: z
          .string()
          .meta({ examples: ['true'] })
          .exactOptional(),
      })
      .exactOptional(),
    idCustomField: TrelloIDSchema.meta({ examples: ['5b080fd8017bd1653b5480fa'] }).exactOptional(),
    idModel: TrelloIDSchema.meta({ examples: ['5b080ff194611b41aaaa9570'] }).exactOptional(),
    modelType: z
      .enum(['card', 'board', 'member'])
      .meta({ examples: ['card'] })
      .exactOptional(),
  })
  .meta({ ref: 'CustomFieldItems' })

export type CustomFieldItems = z.infer<typeof CustomFieldItemsSchema>

export const CustomStickerSchema = z
  .object({
    id: TrelloIDSchema.exactOptional(),
    url: z.url().exactOptional(),
    scaled: z.array(z.object({ id: TrelloIDSchema.exactOptional() })).exactOptional(),
  })
  .meta({ ref: 'CustomSticker' })

export type CustomSticker = z.infer<typeof CustomStickerSchema>

export const EmojiSchema = z
  .object({
    trello: z
      .array(
        z.object({
          unified: z
            .string()
            .meta({ examples: ['1F600'] })
            .exactOptional(),
          name: z
            .string()
            .meta({ examples: ['GRINNING FACE'] })
            .exactOptional(),
          native: z
            .string()
            .meta({ examples: ['😀'] })
            .exactOptional(),
          shortName: z
            .string()
            .meta({ examples: ['grinning'] })
            .exactOptional(),
          shortNames: z.array(z.string().meta({ examples: ['grinning"'] })).exactOptional(),
          text: z
            .string()
            .meta({ examples: [':)'] })
            .exactOptional(),
          texts: z
            .string()
            .nullable()
            .meta({ examples: [null] })
            .exactOptional(),
          category: z
            .string()
            .meta({ examples: ['Smileys & People'] })
            .exactOptional(),
          sheetX: z
            .number()
            .meta({ examples: [30] })
            .exactOptional(),
          sheetY: z
            .number()
            .meta({ examples: [24] })
            .exactOptional(),
          tts: z
            .string()
            .meta({ examples: ['grinning face'] })
            .exactOptional(),
          keywords: z.array(z.string().meta({ examples: ['face'] })).exactOptional(),
        }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'Emoji' })

export type Emoji = z.infer<typeof EmojiSchema>

export const OrganizationPrefsSchema = z
  .object({
    boardVisibilityRestrict: z.object({}).exactOptional(),
    boardDeleteRestrict: z.object({}).exactOptional(),
    attachmentRestrictions: z
      .array(z.enum(['computer', 'trello', 'google-drive', 'box', 'onedrive', 'link']))
      .exactOptional(),
    permissionLevel: z
      .enum(['org', 'private', 'public', 'enterprise', 'domain'])
      .meta({ examples: ['private'] })
      .exactOptional(),
  })
  .meta({ ref: 'OrganizationPrefs' })

export type OrganizationPrefs = z.infer<typeof OrganizationPrefsSchema>

export const EnterpriseSchema = z
  .object({
    id: TrelloIDSchema.meta({ examples: ['59c15d19566e197b23665901'] }).exactOptional(),
    name: z
      .string()
      .meta({ examples: ['bentley_test'] })
      .exactOptional(),
    displayName: z
      .string()
      .meta({ examples: ["Bentley's Test Enterprise!"] })
      .exactOptional(),
    logoHash: z
      .string()
      .nullable()
      .meta({ examples: [null] })
      .exactOptional(),
    logoUrl: z
      .string()
      .nullable()
      .meta({ examples: [null] })
      .exactOptional(),
    prefs: z
      .object({
        ssoOnly: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
        signup: z
          .object({
            banner: z.string().exactOptional(),
            bannerHtml: z
              .string()
              .meta({ examples: ['<p>Hello</p>\n'] })
              .exactOptional(),
          })
          .exactOptional(),
        mandatoryTransferDate: z.iso
          .date()
          .nullable()
          .meta({ examples: [null] })
          .exactOptional(),
        brandingColor: z.string().exactOptional(),
        autoJoinOrganizations: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
        notifications: z.object({}).exactOptional(),
        maxMembers: z
          .number()
          .nullable()
          .meta({ examples: [null] })
          .exactOptional(),
      })
      .exactOptional(),
    organizationPrefs: OrganizationPrefsSchema.exactOptional(),
    ssoActivationFailed: z.boolean().exactOptional(),
    idAdmins: z.array(TrelloIDSchema).exactOptional(),
    enterpriseDomains: z.array(z.url()).exactOptional(),
    isRealEnterprise: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
    pluginWhitelistingEnabled: z.array(TrelloIDSchema).exactOptional(),
    idOrganizations: z.array(TrelloIDSchema).exactOptional(),
    products: z.array(z.number()).exactOptional(),
    licenses: z
      .object({
        maxMembers: z
          .number()
          .nullable()
          .meta({ examples: [null] })
          .exactOptional(),
        totalMembers: z
          .number()
          .meta({ examples: [5] })
          .exactOptional(),
        relatedEnterprises: z
          .array(
            z.object({
              name: z
                .string()
                .meta({ examples: ['enterprise_name'] })
                .exactOptional(),
              displayName: z
                .string()
                .meta({ examples: ['My Test Enterprise!'] })
                .exactOptional(),
              count: z
                .number()
                .meta({ examples: [5] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      })
      .exactOptional(),
    domains: z.array(z.url()).exactOptional(),
    dateOrganizationPrefsLastUpdated: z.iso
      .date()
      .meta({ examples: ['2019-08-22T18:15:53.546Z'] })
      .exactOptional(),
    idp: z
      .object({
        requestSigned: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
        certificate: z
          .string()
          .nullable()
          .meta({ examples: [null] })
          .exactOptional(),
        loginUrl: z
          .url()
          .nullable()
          .meta({ examples: [null] })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'Enterprise' })

export type Enterprise = z.infer<typeof EnterpriseSchema>

export const EnterpriseAdminSchema = z
  .object({
    id: TrelloIDSchema.meta({ examples: ['5dced8665015383ed5ca248c'] }).exactOptional(),
    fullName: z
      .string()
      .meta({ examples: ['Bob Loblaw'] })
      .exactOptional(),
    username: z
      .string()
      .meta({ examples: ['bobloblaw'] })
      .exactOptional(),
  })
  .meta({ ref: 'EnterpriseAdmin' })

export type EnterpriseAdmin = z.infer<typeof EnterpriseAdminSchema>

export const EnterpriseAuditLogSchema = z
  .object({
    idAction: TrelloIDSchema.meta({ examples: ['5dced8665015383ed5ca248c'] }).exactOptional(),
    type: z
      .string()
      .meta({ examples: ['addOrganizationToEnterprise'] })
      .exactOptional(),
    date: z.iso
      .date()
      .meta({ examples: ['2018-04-26T17:03:25.155Z'] })
      .exactOptional(),
    memberCreator: z
      .object({
        id: TrelloIDSchema.meta({ examples: ['5bc79d4206526d2279c1e6ea'] }).exactOptional(),
        username: z
          .string()
          .meta({ examples: ['bobloblaw'] })
          .exactOptional(),
        fullName: z
          .string()
          .meta({ examples: ['Bob Loblaw (Trello)'] })
          .exactOptional(),
      })
      .exactOptional(),
    organization: z
      .object({
        enterpriseJoinRequest: z
          .object({
            idEnterprise: TrelloIDSchema.meta({
              examples: ['617ac9070293e6612650e0ca'],
            }).exactOptional(),
            idMember: TrelloIDSchema.meta({
              examples: ['5bc79d4206526d2279c1e6ea'],
            }).exactOptional(),
            date: z.iso
              .date()
              .meta({ examples: ['2018-04-26T17:03:25.155Z'] })
              .exactOptional(),
          })
          .nullable()
          .exactOptional(),
        id: TrelloIDSchema.meta({ examples: ['617ac9070293e6612650e0ca'] }).exactOptional(),
        name: z
          .string()
          .meta({ examples: ['organization name'] })
          .exactOptional(),
      })
      .exactOptional(),
    member: z
      .object({
        id: TrelloIDSchema.meta({ examples: ['5bc79d4206526d2279c1e6ea'] }).exactOptional(),
        username: z
          .string()
          .meta({ examples: ['bentleycook'] })
          .exactOptional(),
        fullName: z
          .string()
          .meta({ examples: ['Bentley Cook'] })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'EnterpriseAuditLog' })

export type EnterpriseAuditLog = z.infer<typeof EnterpriseAuditLogSchema>

export const ExportSchema = z
  .object({
    id: TrelloIDSchema.meta({ examples: ['5dced8665015383ed5ca248c'] }).exactOptional(),
    status: z
      .object({
        attempts: z
          .number()
          .meta({ examples: [0] })
          .exactOptional(),
        finished: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
        stage: z
          .string()
          .meta({ examples: ['Export_queued'] })
          .exactOptional(),
      })
      .exactOptional(),
    startedAt: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2019-11-15T16:55:02.000Z'] })
      .exactOptional(),
    size: z
      .string()
      .nullable()
      .meta({ examples: [null] })
      .exactOptional(),
    exportUrl: z
      .string()
      .nullable()
      .meta({ examples: [null] })
      .exactOptional(),
  })
  .meta({ ref: 'Export' })

export type Export = z.infer<typeof ExportSchema>

export const ViewFilterSchema = z
  .enum(['all', 'closed', 'none', 'open'])
  .meta({ ref: 'ViewFilter' })

export type ViewFilter = z.infer<typeof ViewFilterSchema>

export const ListFieldsSchema = z.literal('id').meta({ ref: 'ListFields' })

export type ListFields = z.infer<typeof ListFieldsSchema>

export const TrelloListSchema = z
  .object({
    id: TrelloIDSchema.exactOptional(),
    name: z
      .string()
      .meta({ description: 'The name of the list', examples: ['Things to buy today'] })
      .exactOptional(),
    closed: z.boolean().exactOptional(),
    pos: z.number().exactOptional(),
    softLimit: z.string().exactOptional(),
    idBoard: z.string().exactOptional(),
    subscribed: z.boolean().exactOptional(),
    limits: LimitsSchema.exactOptional(),
  })
  .meta({ ref: 'TrelloList' })

export type TrelloList = z.infer<typeof TrelloListSchema>

export const MemberFieldsSchema = z.literal('id').meta({ ref: 'MemberFields' })

export type MemberFields = z.infer<typeof MemberFieldsSchema>

export const MembershipSchema = z
  .object({
    managed: z.boolean().exactOptional(),
    licensed: z.boolean().exactOptional(),
    admin: z.boolean().exactOptional(),
    deactivated: z.boolean().exactOptional(),
    collaborator: z.boolean().exactOptional(),
    member: z
      .object({
        id: z.string().exactOptional(),
        fullname: z.string().exactOptional(),
        username: z.string().exactOptional(),
        dateLastImpression: z.string().exactOptional(),
        email: z.string().exactOptional(),
        initials: z.string().exactOptional(),
        avatarURL: z.string().exactOptional(),
        memberType: z.string().exactOptional(),
        confirmed: z.boolean().exactOptional(),
      })
      .meta({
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
      })
      .exactOptional(),
  })
  .meta({ ref: 'Membership' })

export type Membership = z.infer<typeof MembershipSchema>

export const MemberPrefsSchema = z
  .object({
    timezoneInfo: z
      .object({
        offsetCurrent: z
          .int()
          .meta({ examples: [360] })
          .exactOptional(),
        timezoneCurrent: z
          .string()
          .meta({ examples: ['CST'] })
          .exactOptional(),
        offsetNext: z
          .int()
          .meta({ examples: [300] })
          .exactOptional(),
        dateNext: z.iso
          .date()
          .meta({ examples: ['2020-03-08T08:00:00.000Z'] })
          .exactOptional(),
        timezoneNext: z
          .string()
          .meta({ examples: ['CDT'] })
          .exactOptional(),
      })
      .exactOptional(),
    privacy: z
      .object({
        fullName: z
          .enum(['public', 'private', 'collaborator'])
          .meta({ examples: ['public'] })
          .exactOptional(),
        avatar: z
          .enum(['public', 'private', 'collaborator'])
          .meta({ examples: ['public'] })
          .exactOptional(),
      })
      .exactOptional(),
    sendSummaries: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
    minutesBetweenSummaries: z
      .int()
      .meta({ examples: [60] })
      .exactOptional(),
    minutesBeforeDeadlineToNotify: z
      .int()
      .meta({ examples: [1440] })
      .exactOptional(),
    colorBlind: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
    locale: z
      .string()
      .meta({ examples: ['en-AU'] })
      .exactOptional(),
    timezone: z
      .string()
      .meta({ examples: ['America/Chicago'] })
      .exactOptional(),
    twoFactor: z
      .object({
        enabled: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
        needsNewBackups: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'MemberPrefs' })

export type MemberPrefs = z.infer<typeof MemberPrefsSchema>

export const MemberSchema = z
  .object({
    id: TrelloIDSchema.exactOptional(),
    activityBlocked: z
      .boolean()
      .meta({ examples: [false] })
      .exactOptional(),
    avatarHash: z
      .string()
      .meta({ examples: ['fc8faaaee46666a4eb8b626c08933e16'] })
      .exactOptional(),
    avatarUrl: z
      .url()
      .meta({
        examples: ['https://trello-avatars.s3.amazonaws.com/fc8faaaee46666a4eb8b626c08933e16'],
      })
      .exactOptional(),
    bio: z
      .string()
      .meta({ examples: ["👋 I'm a developer advocate at Trello!"] })
      .exactOptional(),
    bioData: z.object({ emoji: z.object({}).exactOptional() }).exactOptional(),
    confirmed: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
    fullName: z
      .string()
      .meta({ examples: ['Bentley Cook'] })
      .exactOptional(),
    idEnterprise: TrelloIDSchema.exactOptional(),
    idEnterprisesDeactivated: z.array(z.string()).exactOptional(),
    idMemberReferrer: TrelloIDSchema.nullable()
      .meta({ examples: [null] })
      .exactOptional(),
    idPremOrgsAdmin: z.array(TrelloIDSchema).exactOptional(),
    initials: z
      .string()
      .meta({ examples: ['BC'] })
      .exactOptional(),
    memberType: z
      .enum(['normal', 'ghost'])
      .meta({ examples: ['normal'] })
      .exactOptional(),
    nonPublic: z
      .object({
        fullName: z
          .string()
          .meta({ examples: ['Bentley Cook'] })
          .exactOptional(),
        initials: z
          .string()
          .meta({ examples: ['BC'] })
          .exactOptional(),
        avatarUrl: z
          .url()
          .meta({
            description: 'A URL that references the non-public avatar for the member',
            examples: [
              'https://trello-members.s3.amazonaws.com/5b02e7f4e1facdc393169f9d/db2adf80c2e6c26b76e1f10400eb4c45',
            ],
          })
          .exactOptional(),
        avatarHash: z
          .string()
          .meta({ examples: ['db2adf80c2e6c26b76e1f10400eb4c45'] })
          .exactOptional(),
      })
      .meta({
        description:
          'Profile data with restricted visibility. These fields are visible only to members of the\nsame organization. The values here (full name, for example) may differ from the values\nat the top level of the response.\n',
      })
      .exactOptional(),
    nonPublicAvailable: z
      .boolean()
      .meta({
        description: 'Whether the response contains non-public profile data for the member',
        examples: [false],
      })
      .exactOptional(),
    products: z.array(z.int()).exactOptional(),
    url: z
      .url()
      .meta({ examples: ['https://trello.com/bentleycook'] })
      .exactOptional(),
    username: z
      .string()
      .meta({ examples: ['bentleycook'] })
      .exactOptional(),
    status: z
      .literal('disconnected')
      .meta({ examples: ['disconnected'] })
      .exactOptional(),
    aaEmail: z
      .email()
      .nullable()
      .meta({ examples: [null] })
      .exactOptional(),
    aaEnrolledDate: z
      .string()
      .nullable()
      .meta({ examples: [null] })
      .exactOptional(),
    aaId: z
      .string()
      .nullable()
      .meta({ examples: [null] })
      .exactOptional(),
    avatarSource: z
      .enum(['gravatar', 'upload'])
      .meta({ examples: ['gravatar'] })
      .exactOptional(),
    email: z
      .string()
      .meta({ examples: ['bcook@atlassian.com'] })
      .exactOptional(),
    gravatarHash: z
      .string()
      .meta({ examples: ['0a1e804f6e35a65ae5e1f7ef4c92471c'] })
      .exactOptional(),
    idBoards: z.array(TrelloIDSchema).exactOptional(),
    idOrganizations: z.array(TrelloIDSchema).exactOptional(),
    idEnterprisesAdmin: z.array(TrelloIDSchema).exactOptional(),
    limits: LimitsObjectSchema.exactOptional(),
    loginTypes: z
      .array(z.enum(['password', 'saml']).meta({ examples: ['password'] }))
      .exactOptional(),
    marketingOptIn: z
      .object({
        optedIn: z
          .boolean()
          .meta({ examples: [false] })
          .exactOptional(),
        date: z.iso
          .date()
          .meta({ examples: ['2018-04-26T17:03:25.155Z'] })
          .exactOptional(),
      })
      .exactOptional(),
    messagesDismissed: z
      .object({
        name: z
          .string()
          .meta({ examples: ['ad-security-features'] })
          .exactOptional(),
        count: z
          .string()
          .meta({ examples: [4] })
          .exactOptional(),
        lastDismissed: z.iso
          .date()
          .meta({ examples: ['2019-03-11T20:19:46.809Z'] })
          .exactOptional(),
        _id: TrelloIDSchema.meta({ examples: ['5995d44573d197eada632a32'] }).exactOptional(),
      })
      .exactOptional(),
    oneTimeMessagesDismissed: z.array(z.string()).exactOptional(),
    prefs: MemberPrefsSchema.exactOptional(),
    trophies: z.array(z.string()).exactOptional(),
    uploadedAvatarHash: z
      .string()
      .meta({ examples: ['dac3ad49ff117829dd63a79bb2ea3426'] })
      .exactOptional(),
    uploadedAvatarUrl: z
      .url()
      .meta({
        examples: ['https://trello-avatars.s3.amazonaws.com/dac3ad49ff117829dd63a79bb2ea3426'],
      })
      .exactOptional(),
    premiumFeatures: z.array(z.string()).exactOptional(),
    isAaMastered: z
      .boolean()
      .meta({ examples: [false] })
      .exactOptional(),
    ixUpdate: z
      .number()
      .meta({ examples: ['48427'] })
      .exactOptional(),
    idBoardsPinned: z.array(TrelloIDSchema).nullable().exactOptional(),
  })
  .meta({ ref: 'Member' })

export type Member = z.infer<typeof MemberSchema>

export const MembershipsSchema = z
  .object({ id: TrelloIDSchema.exactOptional() })
  .meta({ description: '' })
  .meta({ ref: 'Memberships' })

export type Memberships = z.infer<typeof MembershipsSchema>

export const NotificationFieldsSchema = z
  .enum([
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
  .meta({ ref: 'NotificationFields' })

export type NotificationFields = z.infer<typeof NotificationFieldsSchema>

export const NotificationSchema = z
  .object({
    id: z
      .string()
      .meta({ examples: ['5dc591ac425f2a223aba0a8e'] })
      .exactOptional(),
    unread: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
    type: z
      .literal('cardDueSoon')
      .meta({ examples: ['cardDueSoon'] })
      .exactOptional(),
    date: z
      .string()
      .meta({ examples: ['2019-11-08T16:02:52.763Z'] })
      .exactOptional(),
    dateRead: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
    data: z
      .string()
      .meta({ examples: [null] })
      .exactOptional(),
    card: CardSchema.exactOptional(),
    board: BoardSchema.exactOptional(),
    idMemberCreator: TrelloIDSchema.nullable()
      .meta({ examples: [null] })
      .exactOptional(),
    idAction: TrelloIDSchema.nullable()
      .meta({ examples: [null] })
      .exactOptional(),
    reactions: z
      .array(z.any())
      .meta({ examples: [[]] })
      .exactOptional(),
  })
  .meta({ ref: 'Notification' })

export type Notification = z.infer<typeof NotificationSchema>

export const NotificationChannelSettingsSchema = z
  .object({
    id: z
      .string()
      .meta({ examples: ['5dc591ac425f2a223aba0a8e'] })
      .exactOptional(),
    idMember: TrelloIDSchema.meta({ examples: ['5589c3ea49b40cedc28cf70e'] }).exactOptional(),
    blockedKeys: z.array(BlockedKeySchema).exactOptional(),
    channel: ChannelSchema.exactOptional(),
  })
  .meta({ ref: 'NotificationChannelSettings' })

export type NotificationChannelSettings = z.infer<typeof NotificationChannelSettingsSchema>

export const OrganizationFieldsSchema = z.enum(['id', 'name']).meta({ ref: 'OrganizationFields' })

export type OrganizationFields = z.infer<typeof OrganizationFieldsSchema>

export const OrganizationSchema = z
  .object({
    id: TrelloIDSchema.exactOptional(),
    name: z.string().exactOptional(),
    displayName: z
      .string()
      .meta({ examples: ['Organization Name'] })
      .exactOptional(),
    dateLastActivity: z.iso
      .date()
      .meta({ examples: ['2018-10-17T19:10:14.808Z'] })
      .exactOptional(),
    prefs: OrganizationPrefsSchema.exactOptional(),
    idEnterprise: TrelloIDSchema.exactOptional(),
    offering: z
      .string()
      .meta({ examples: ['trello.enterprise'] })
      .exactOptional(),
    url: z
      .url()
      .meta({ examples: ['https://trello.com/w/<name>'] })
      .exactOptional(),
    idBoards: z.array(TrelloIDSchema).exactOptional(),
    memberships: z.array(TrelloIDSchema).exactOptional(),
    premiumFeatures: z.array(z.string()).exactOptional(),
  })
  .meta({ ref: 'Organization' })

export type Organization = z.infer<typeof OrganizationSchema>

export const PendingOrganizationsSchema = z
  .object({
    id: TrelloIDSchema.meta({ examples: ['617ac9070293e6612650e0ca'] }).exactOptional(),
    idMember: TrelloIDSchema.meta({ examples: ['5589c3ea49b40cedc28cf70e'] }).exactOptional(),
    memberRequestor: z
      .object({
        id: TrelloIDSchema.meta({ examples: ['59cd149051aa57a706962996'] }).exactOptional(),
        fullName: z
          .string()
          .meta({ examples: ['Bob Loblaw (Trello)'] })
          .exactOptional(),
      })
      .exactOptional(),
    date: z.iso
      .date()
      .meta({ examples: ['2018-10-17T19:10:14.808Z'] })
      .exactOptional(),
    displayName: z
      .string()
      .meta({ examples: ['Organization Name'] })
      .exactOptional(),
    membershipCount: z
      .number()
      .meta({ examples: [2] })
      .exactOptional(),
    logoUrl: z
      .string()
      .nullable()
      .meta({ examples: [null] })
      .exactOptional(),
    transferability: z
      .object({
        transferrable: z
          .boolean()
          .meta({ examples: [true] })
          .exactOptional(),
        newBillableMembers: z
          .array(
            z.object({
              id: TrelloIDSchema.meta({ examples: ['5ab10be237846c43015f1091'] }).exactOptional(),
              fullName: z
                .string()
                .meta({ examples: ['Bob Loblaw'] })
                .exactOptional(),
              username: z
                .string()
                .meta({ examples: ['bobloblaw'] })
                .exactOptional(),
              initials: z
                .string()
                .meta({ examples: ['BL'] })
                .exactOptional(),
              avatarHash: z
                .string()
                .meta({ examples: ['fc8faaaee46666a4eb8b626c08933e16'] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
        restrictedMembers: z
          .array(
            z.object({
              id: TrelloIDSchema.meta({ examples: ['5ab10be237846c43015f1091'] }).exactOptional(),
              fullName: z
                .string()
                .meta({ examples: ['Bob Loblaw'] })
                .exactOptional(),
              username: z
                .string()
                .meta({ examples: ['bobloblaw'] })
                .exactOptional(),
              initials: z
                .string()
                .meta({ examples: ['BL'] })
                .exactOptional(),
              avatarHash: z
                .string()
                .meta({ examples: ['fc8faaaee46666a4eb8b626c08933e16'] })
                .exactOptional(),
            }),
          )
          .exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'PendingOrganizations' })

export type PendingOrganizations = z.infer<typeof PendingOrganizationsSchema>

export const PluginSchema = z.object({ id: TrelloIDSchema.exactOptional() }).meta({ ref: 'Plugin' })

export type Plugin = z.infer<typeof PluginSchema>

export const PluginDataSchema = z
  .object({
    id: TrelloIDSchema.meta({ examples: ['5c487f39294cab6ac1d6b305'] }).exactOptional(),
    idPlugin: TrelloIDSchema.meta({ examples: ['55a5d915446f517774210003'] }).exactOptional(),
    scope: z
      .enum(['member', 'board', 'organization', 'card'])
      .meta({ examples: ['organization'] })
      .exactOptional(),
    idModel: TrelloIDSchema.meta({ examples: ['586e8d7b1af892b26d5b76b1'] }).exactOptional(),
    value: z
      .string()
      .meta({
        examples: [
          '{"token":"S=s458:U=bda7cda:E=16fd2e21f55:C=1687b30f2c0:P=185:A=it-team-0604:V=2:H=3b0f3bac9c2a2af766202ebb9530a4a5"}',
        ],
      })
      .exactOptional(),
    access: z
      .enum(['private', 'shared'])
      .meta({ examples: ['private'] })
      .exactOptional(),
  })
  .meta({ ref: 'PluginData' })

export type PluginData = z.infer<typeof PluginDataSchema>

export const PluginListingSchema = z
  .object({
    id: TrelloIDSchema.meta({ examples: ['5a7cd2f8f99c517f58da1579'] }).exactOptional(),
    name: z
      .string()
      .meta({ examples: ['Attachment Section Example'] })
      .exactOptional(),
    locale: z
      .string()
      .meta({ examples: ['en-US'] })
      .exactOptional(),
    description: z
      .string()
      .meta({ examples: ['The [Glitch](https://glitch.com) Power-Up allows you to...'] })
      .exactOptional(),
    overview: z
      .string()
      .meta({ examples: [''] })
      .exactOptional(),
  })
  .meta({ ref: 'PluginListing' })

export type PluginListing = z.infer<typeof PluginListingSchema>

export const SavedSearchSchema = z
  .object({
    id: TrelloIDSchema.meta({ examples: ['5589b47349b40cedc28ceae2'] }).exactOptional(),
    name: z
      .string()
      .meta({ examples: ['My Cards'] })
      .exactOptional(),
    query: z
      .string()
      .meta({ examples: ['@me'] })
      .exactOptional(),
    pos: PosStringOrNumberSchema.meta({ examples: [1638] }).exactOptional(),
  })
  .meta({ ref: 'SavedSearch' })

export type SavedSearch = z.infer<typeof SavedSearchSchema>

export const TagSchema = z
  .object({
    id: TrelloIDSchema.meta({ examples: ['58dd6dcaf8b86744d3cb4cde'] }).exactOptional(),
    name: z
      .string()
      .meta({ examples: ['My Collection'] })
      .exactOptional(),
  })
  .meta({ ref: 'Tag' })

export type Tag = z.infer<typeof TagSchema>

export const TokenPermissionSchema = z
  .object({
    idModel: z.xor([TrelloIDSchema, z.literal('*')]).exactOptional(),
    modelType: z.enum(['board', 'member', 'organization', 'enterprise']).exactOptional(),
    read: z.boolean().exactOptional(),
    write: z.boolean().exactOptional(),
  })
  .meta({ ref: 'TokenPermission' })

export type TokenPermission = z.infer<typeof TokenPermissionSchema>

export const TokenFieldsSchema = z
  .enum(['identifier', 'idMember', 'dateCreated', 'dateExpires', 'permissions'])
  .meta({ ref: 'TokenFields' })

export type TokenFields = z.infer<typeof TokenFieldsSchema>

export const TokenSchema = z
  .object({
    id: TrelloIDSchema.meta({ examples: ['5da728c55235b443c5b97181'] }).exactOptional(),
    identifier: z
      .string()
      .meta({ examples: ['App Name'] })
      .exactOptional(),
    idMember: TrelloIDSchema.meta({ examples: ['5589c3ea49b40cedc28cf70e'] }).exactOptional(),
    dateCreated: z.iso
      .datetime({ offset: true })
      .meta({ examples: ['2019-10-16T14:27:17.304Z'] })
      .exactOptional(),
    dateExpires: z.iso
      .datetime({ offset: true })
      .nullable()
      .meta({ examples: [null] })
      .exactOptional(),
    permissions: z.array(TokenPermissionSchema).exactOptional(),
  })
  .meta({ ref: 'Token' })

export type Token = z.infer<typeof TokenSchema>

export const TransferrableOrganizationSchema = z
  .object({
    transferrable: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
    newBillableMembers: z
      .array(
        z.object({
          id: TrelloIDSchema.meta({ examples: ['5ab10be237846c43015f1091'] }).exactOptional(),
          fullName: z
            .string()
            .meta({ examples: ['Bob Loblaw'] })
            .exactOptional(),
          username: z
            .string()
            .meta({ examples: ['bobloblaw'] })
            .exactOptional(),
          initials: z
            .string()
            .meta({ examples: ['BL'] })
            .exactOptional(),
          avatarHash: z
            .string()
            .meta({ examples: ['fc8faaaee46666a4eb8b626c08933e16'] })
            .exactOptional(),
        }),
      )
      .exactOptional(),
    restrictedMembers: z
      .array(
        z.object({
          id: TrelloIDSchema.meta({ examples: ['5ab10be237846c43015f1091'] }).exactOptional(),
          fullName: z
            .string()
            .meta({ examples: ['Bob Loblaw'] })
            .exactOptional(),
          username: z
            .string()
            .meta({ examples: ['bobloblaw'] })
            .exactOptional(),
          initials: z
            .string()
            .meta({ examples: ['BL'] })
            .exactOptional(),
          avatarHash: z
            .string()
            .meta({ examples: ['fc8faaaee46666a4eb8b626c08933e16'] })
            .exactOptional(),
        }),
      )
      .exactOptional(),
  })
  .meta({ ref: 'TransferrableOrganization' })

export type TransferrableOrganization = z.infer<typeof TransferrableOrganizationSchema>

export const WebhookSchema = z
  .object({
    id: TrelloIDSchema.meta({ examples: ['58dd6dcaf8b86744d3cb4cde'] }).exactOptional(),
    description: z
      .string()
      .meta({ examples: ['Board Webhook'] })
      .exactOptional(),
    idModel: TrelloIDSchema.meta({ examples: ['59cd149051aa57a706962996'] }).exactOptional(),
    callbackURL: z
      .url()
      .meta({ examples: ['https://mywebhookurl.com/?type=board'] })
      .exactOptional(),
    active: z
      .boolean()
      .meta({ examples: [true] })
      .exactOptional(),
    consecutiveFailures: z
      .number()
      .meta({ examples: [0] })
      .exactOptional(),
    firstConsecutiveFailDate: z.iso
      .date()
      .nullable()
      .meta({ examples: [null] })
      .exactOptional(),
  })
  .meta({ ref: 'Webhook' })

export type Webhook = z.infer<typeof WebhookSchema>

export const ErrorSchema = z
  .object({ code: z.string(), message: z.string() })
  .meta({ ref: 'Error' })

export type Error = z.infer<typeof ErrorSchema>

export const CFValueSchema = z
  .object({ number: z.string().exactOptional() })
  .meta({ ref: 'CFValue' })

export type CFValue = z.infer<typeof CFValueSchema>

export const CustomFieldItemValueSchema = z
  .object({ value: z.object({}).exactOptional() })
  .meta({ ref: 'customFieldItemValue' })

export type CustomFieldItemValue = z.infer<typeof CustomFieldItemValueSchema>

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
