import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const PosStringOrNumberSchema = z.xor([
  z.enum(['top', 'bottom']),
  z.float32().meta({ examples: [1293.5] }),
])

export type PosStringOrNumber = z.infer<typeof PosStringOrNumberSchema>

export const APIKeySchema = z
  .string()
  .regex(/^[0-9a-fA-F]{32}$/)
  .meta({ examples: ['0471642aefef5fa1fa76530ce1ba4c85'] })

export type APIKey = z.infer<typeof APIKeySchema>

export const APITokenSchema = z
  .string()
  .meta({ examples: ['9eb76d9a9d02b8dd40c2f3e5df18556c831d4d1fadbe2c45f8310e6c93b5c548'] })

export type APIToken = z.infer<typeof APITokenSchema>

export const ActionFieldsSchema = z.enum([
  'id',
  'idMemberCreator',
  'data',
  'type',
  'date',
  'limits',
  'display',
  'memberCreator',
])

export type ActionFields = z.infer<typeof ActionFieldsSchema>

export const TrelloIDSchema = z
  .string()
  .regex(/^[0-9a-fA-F]{24}$/)
  .meta({ examples: ['5abbe4b7ddc1b351ef961414'] })

export type TrelloID = z.infer<typeof TrelloIDSchema>

export const ActionSchema = z.object({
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

export type Action = z.infer<typeof ActionSchema>

export const AttachmentFieldsSchema = z.enum([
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

export type AttachmentFields = z.infer<typeof AttachmentFieldsSchema>

export const ColorSchema = z
  .enum(['yellow', 'purple', 'blue', 'red', 'green', 'orange', 'black', 'sky', 'pink', 'lime'])
  .nullable()

export type Color = z.infer<typeof ColorSchema>

export const AttachmentSchema = z.object({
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

export type BlockedKey = z.infer<typeof BlockedKeySchema>

export const BoardFieldsSchema = z.enum([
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

export type BoardFields = z.infer<typeof BoardFieldsSchema>

export const CardAgingSchema = z.enum(['pirate', 'regular'])

export type CardAging = z.infer<typeof CardAgingSchema>

export const ImageDescriptorSchema = z.object({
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

export type ImageDescriptor = z.infer<typeof ImageDescriptorSchema>

export const PrefsSchema = z.object({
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

export type Prefs = z.infer<typeof PrefsSchema>

export const LimitsObjectSchema = z.object({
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

export type LimitsObject = z.infer<typeof LimitsObjectSchema>

export const LimitsSchema = z.object({
  attachments: z.object({ perBoard: LimitsObjectSchema.exactOptional() }).exactOptional(),
})

export type Limits = z.infer<typeof LimitsSchema>

export const BoardSchema = z.object({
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

export type Board = z.infer<typeof BoardSchema>

export const BoardBackgroundSchema = z.object({ id: TrelloIDSchema.exactOptional() })

export type BoardBackground = z.infer<typeof BoardBackgroundSchema>

export const BoardStarsSchema = z.object({
  id: TrelloIDSchema.meta({ examples: ['585063850027165010be15a8'] }).exactOptional(),
  idBoard: TrelloIDSchema.meta({ examples: ['57f7df684f1ca8c2877162e0'] }).exactOptional(),
  pos: z
    .int()
    .meta({ examples: [32768] })
    .exactOptional(),
})

export type BoardStars = z.infer<typeof BoardStarsSchema>

export const ChannelSchema = z.literal('email').meta({ examples: ['email'] })

export type Channel = z.infer<typeof ChannelSchema>

export const CheckItemSchema = z.object({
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

export type CheckItem = z.infer<typeof CheckItemSchema>

export const ChecklistSchema = z.object({ id: TrelloIDSchema.exactOptional() })

export type Checklist = z.infer<typeof ChecklistSchema>

export const LabelSchema = z.object({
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

export type Label = z.infer<typeof LabelSchema>

export const CardSchema = z.object({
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

export type CardFields = z.infer<typeof CardFieldsSchema>

export const ClaimableOrganizationsSchema = z.object({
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

export type ClaimableOrganizations = z.infer<typeof ClaimableOrganizationsSchema>

export const CustomEmojiSchema = z.object({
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

export type CustomEmoji = z.infer<typeof CustomEmojiSchema>

export const CustomFieldSchema = z.object({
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

export type CustomField = z.infer<typeof CustomFieldSchema>

export const CustomFieldItemsSchema = z.object({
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

export type CustomFieldItems = z.infer<typeof CustomFieldItemsSchema>

export const CustomStickerSchema = z.object({
  id: TrelloIDSchema.exactOptional(),
  url: z.url().exactOptional(),
  scaled: z.array(z.object({ id: TrelloIDSchema.exactOptional() })).exactOptional(),
})

export type CustomSticker = z.infer<typeof CustomStickerSchema>

export const EmojiSchema = z.object({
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

export type Emoji = z.infer<typeof EmojiSchema>

export const OrganizationPrefsSchema = z.object({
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

export type OrganizationPrefs = z.infer<typeof OrganizationPrefsSchema>

export const EnterpriseSchema = z.object({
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

export type Enterprise = z.infer<typeof EnterpriseSchema>

export const EnterpriseAdminSchema = z.object({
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

export type EnterpriseAdmin = z.infer<typeof EnterpriseAdminSchema>

export const EnterpriseAuditLogSchema = z.object({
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
          idMember: TrelloIDSchema.meta({ examples: ['5bc79d4206526d2279c1e6ea'] }).exactOptional(),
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

export type EnterpriseAuditLog = z.infer<typeof EnterpriseAuditLogSchema>

export const ExportSchema = z.object({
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

export type Export = z.infer<typeof ExportSchema>

export const ViewFilterSchema = z.enum(['all', 'closed', 'none', 'open'])

export type ViewFilter = z.infer<typeof ViewFilterSchema>

export const ListFieldsSchema = z.literal('id')

export type ListFields = z.infer<typeof ListFieldsSchema>

export const TrelloListSchema = z.object({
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

export type TrelloList = z.infer<typeof TrelloListSchema>

export const MemberFieldsSchema = z.literal('id')

export type MemberFields = z.infer<typeof MemberFieldsSchema>

export const MembershipSchema = z.object({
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

export type Membership = z.infer<typeof MembershipSchema>

export const MemberPrefsSchema = z.object({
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

export type MemberPrefs = z.infer<typeof MemberPrefsSchema>

export const MemberSchema = z.object({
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

export type Member = z.infer<typeof MemberSchema>

export const MembershipsSchema = z
  .object({ id: TrelloIDSchema.exactOptional() })
  .meta({ description: '' })

export type Memberships = z.infer<typeof MembershipsSchema>

export const NotificationFieldsSchema = z.enum([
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

export type NotificationFields = z.infer<typeof NotificationFieldsSchema>

export const NotificationSchema = z.object({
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

export type Notification = z.infer<typeof NotificationSchema>

export const NotificationChannelSettingsSchema = z.object({
  id: z
    .string()
    .meta({ examples: ['5dc591ac425f2a223aba0a8e'] })
    .exactOptional(),
  idMember: TrelloIDSchema.meta({ examples: ['5589c3ea49b40cedc28cf70e'] }).exactOptional(),
  blockedKeys: z.array(BlockedKeySchema).exactOptional(),
  channel: ChannelSchema.exactOptional(),
})

export type NotificationChannelSettings = z.infer<typeof NotificationChannelSettingsSchema>

export const OrganizationFieldsSchema = z.enum(['id', 'name'])

export type OrganizationFields = z.infer<typeof OrganizationFieldsSchema>

export const OrganizationSchema = z.object({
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

export type Organization = z.infer<typeof OrganizationSchema>

export const PendingOrganizationsSchema = z.object({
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

export type PendingOrganizations = z.infer<typeof PendingOrganizationsSchema>

export const PluginSchema = z.object({ id: TrelloIDSchema.exactOptional() })

export type Plugin = z.infer<typeof PluginSchema>

export const PluginDataSchema = z.object({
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

export type PluginData = z.infer<typeof PluginDataSchema>

export const PluginListingSchema = z.object({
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

export type PluginListing = z.infer<typeof PluginListingSchema>

export const SavedSearchSchema = z.object({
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

export type SavedSearch = z.infer<typeof SavedSearchSchema>

export const TagSchema = z.object({
  id: TrelloIDSchema.meta({ examples: ['58dd6dcaf8b86744d3cb4cde'] }).exactOptional(),
  name: z
    .string()
    .meta({ examples: ['My Collection'] })
    .exactOptional(),
})

export type Tag = z.infer<typeof TagSchema>

export const TokenPermissionSchema = z.object({
  idModel: z.xor([TrelloIDSchema, z.literal('*')]).exactOptional(),
  modelType: z.enum(['board', 'member', 'organization', 'enterprise']).exactOptional(),
  read: z.boolean().exactOptional(),
  write: z.boolean().exactOptional(),
})

export type TokenPermission = z.infer<typeof TokenPermissionSchema>

export const TokenFieldsSchema = z.enum([
  'identifier',
  'idMember',
  'dateCreated',
  'dateExpires',
  'permissions',
])

export type TokenFields = z.infer<typeof TokenFieldsSchema>

export const TokenSchema = z.object({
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

export type Token = z.infer<typeof TokenSchema>

export const TransferrableOrganizationSchema = z.object({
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

export type TransferrableOrganization = z.infer<typeof TransferrableOrganizationSchema>

export const WebhookSchema = z.object({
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

export type Webhook = z.infer<typeof WebhookSchema>

export const ErrorSchema = z.object({ code: z.string(), message: z.string() })

export type Error = z.infer<typeof ErrorSchema>

export const CFValueSchema = z.object({ number: z.string().exactOptional() })

export type CFValue = z.infer<typeof CFValueSchema>

export const CustomFieldItemValueSchema = z.object({ value: z.object({}).exactOptional() })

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
  content: { 'application/json': { schema: ErrorSchema } },
}
export const UnauthorizedResponse = {
  description: 'Unauthorized',
  content: { 'application/json': { schema: ErrorSchema } },
}

export const getActionsIdHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
  query: z.object({
    display: z.stringbool().default(true).exactOptional(),
    entities: z.stringbool().default(false).exactOptional(),
    fields: z.string().default('all').exactOptional(),
    member: z.stringbool().default(true).exactOptional(),
    member_fields: z.string().default('avatarHash,fullName,initials,username').exactOptional(),
    memberCreator: z.stringbool().default(true).exactOptional(),
    memberCreator_fields: z
      .string()
      .default('avatarHash,fullName,initials,username')
      .exactOptional(),
  }),
})

export const putActionsIdHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
  query: z.object({ text: z.string() }),
})

export const deleteActionsIdHandler = defineHandler({ param: z.object({ id: TrelloIDSchema }) })

export const getActionsIdFieldHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema, field: ActionFieldsSchema }),
  response: ActionSchema,
})

export const getActionsIdBoardHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
  query: z.object({ fields: BoardFieldsSchema.exactOptional() }),
  response: BoardSchema,
})

export const getActionsIdCardHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
  query: z.object({ fields: CardFieldsSchema.default('all').exactOptional() }),
  response: CardSchema,
})

export const getActionsIdListHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
  query: z.object({ fields: ListFieldsSchema.default('all').exactOptional() }),
  response: TrelloListSchema,
})

export const getActionsIdMemberHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
  query: z.object({ fields: MemberFieldsSchema.default('all').exactOptional() }),
  response: MemberSchema,
})

export const getActionsIdMemberCreatorHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
  query: z.object({ fields: MemberFieldsSchema.default('all').exactOptional() }),
  response: MemberSchema,
})

export const getActionsIdOrganizationHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
  query: z.object({ fields: OrganizationFieldsSchema.default('all').exactOptional() }),
  response: OrganizationSchema,
})

export const putActionsIdTextHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
  query: z.object({ value: z.string() }),
})

export const getActionsIdActionReactionsHandler = defineHandler({
  param: z.object({ idAction: TrelloIDSchema }),
  query: z.object({
    member: z.stringbool().default(true).exactOptional(),
    emoji: z.stringbool().default(true).exactOptional(),
  }),
})

export const postActionsIdActionReactionsHandler = defineHandler({
  param: z.object({ idAction: TrelloIDSchema }),
  json: z.object({
    shortName: z
      .string()
      .meta({ description: 'The primary `shortName` of the emoji to add. See [/emoji](#emoji)' })
      .exactOptional(),
    skinVariation: z
      .string()
      .meta({ description: 'The `skinVariation` of the emoji to add. See [/emoji](#emoji)' })
      .exactOptional(),
    native: z
      .string()
      .meta({ description: 'The emoji to add as a native unicode emoji. See [/emoji](#emoji)' })
      .exactOptional(),
    unified: z
      .string()
      .meta({ description: 'The `unified` value of the emoji to add. See [/emoji](#emoji)' })
      .exactOptional(),
  }),
})

export const getActionsIdActionReactionsIdHandler = defineHandler({
  param: z.object({ idAction: TrelloIDSchema, id: TrelloIDSchema }),
  query: z.object({
    member: z.stringbool().default(true).exactOptional(),
    emoji: z.stringbool().default(true).exactOptional(),
  }),
})

export const deleteActionsIdActionReactionsIdHandler = defineHandler({
  param: z.object({ idAction: TrelloIDSchema, id: TrelloIDSchema }),
})

export const getActionsIdActionReactionsSummaryHandler = defineHandler({
  param: z.object({ idAction: TrelloIDSchema }),
})

export const getApplicationsKeyComplianceHandler = defineHandler({
  param: z.object({ key: z.string() }),
})

export const getBatchHandler = defineHandler({ query: z.object({ urls: z.string() }) })

export const getBoardsIdMembershipsHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
  query: z.object({
    filter: z.enum(['admins', 'all', 'none', 'normal']).default('all').exactOptional(),
    activity: z.stringbool().default(false).exactOptional(),
    orgMemberType: z.stringbool().default(false).exactOptional(),
    member: z.stringbool().default(false).exactOptional(),
    member_fields: MemberFieldsSchema.default('fullname,username').exactOptional(),
  }),
  response: MembershipsSchema,
})

export const getBoardsIdHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
  query: z.object({
    actions: z.string().default('all').exactOptional(),
    boardStars: z.string().default('none').exactOptional(),
    cards: z.string().default('none').exactOptional(),
    card_pluginData: z.stringbool().default(false).exactOptional(),
    checklists: z.string().default('none').exactOptional(),
    customFields: z.stringbool().default(false).exactOptional(),
    fields: z
      .string()
      .default('name,desc,descData,closed,idOrganization,pinned,url,shortUrl,prefs,labelNames')
      .exactOptional(),
    labels: z.string().exactOptional(),
    lists: z.string().default('open').exactOptional(),
    members: z.string().default('none').exactOptional(),
    memberships: z.string().default('none').exactOptional(),
    pluginData: z.stringbool().default(false).exactOptional(),
    organization: z.stringbool().default(false).exactOptional(),
    organization_pluginData: z.stringbool().default(false).exactOptional(),
    myPrefs: z.stringbool().default(false).exactOptional(),
    tags: z.stringbool().default(false).exactOptional(),
  }),
  response: BoardSchema,
})

export const putBoardsIdHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
  query: z.object({
    name: z.string().exactOptional(),
    desc: z.string().exactOptional(),
    closed: z.stringbool().exactOptional(),
    subscribed: TrelloIDSchema.exactOptional(),
    idOrganization: z.string().exactOptional(),
    'prefs/permissionLevel': z.string().exactOptional(),
    'prefs/selfJoin': z.stringbool().exactOptional(),
    'prefs/cardCovers': z.stringbool().exactOptional(),
    'prefs/hideVotes': z.stringbool().exactOptional(),
    'prefs/invitations': z.string().exactOptional(),
    'prefs/voting': z.string().exactOptional(),
    'prefs/comments': z.string().exactOptional(),
    'prefs/background': z.string().exactOptional(),
    'prefs/cardAging': z.string().exactOptional(),
    'prefs/calendarFeedEnabled': z.stringbool().exactOptional(),
  }),
})

export const deleteBoardsIdHandler = defineHandler({ param: z.object({ id: z.string() }) })

export const getBoardsIdFieldHandler = defineHandler({
  param: z.object({ id: z.string(), field: z.string() }),
})

export const getBoardsBoardIdActionsHandler = defineHandler({
  param: z.object({ boardId: z.string() }),
  query: z.object({
    fields: z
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
                  .preprocess(
                    (val) =>
                      typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val,
                    z.number().int(),
                  )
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
                      .preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.number(),
                      )
                      .meta({ examples: [1000] })
                      .exactOptional(),
                    warnAt: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.number(),
                      )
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
                      .preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.number(),
                      )
                      .meta({ examples: [1000] })
                      .exactOptional(),
                    warnAt: z
                      .preprocess(
                        (val) =>
                          typeof val === 'string' &&
                          /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                            ? Number(val)
                            : val,
                        z.number(),
                      )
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
                    hideIfContext: z.stringbool().exactOptional(),
                    idContext: TrelloIDSchema.exactOptional(),
                  })
                  .exactOptional(),
                card: z
                  .object({
                    type: z
                      .string()
                      .meta({ examples: ['card'] })
                      .exactOptional(),
                    hideIfContext: z.stringbool().exactOptional(),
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
              .stringbool()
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
      .exactOptional(),
    filter: z.string().exactOptional(),
    format: z.string().default('list').exactOptional(),
    idModels: z.string().exactOptional(),
    limit: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(50)
      .exactOptional(),
    member: z.stringbool().default(true).exactOptional(),
    member_fields: z
      .string()
      .default(
        'activityBlocked,avatarHash,avatarUrl,fullName,idMemberReferrer,initials,nonPublic,nonPublicAvailable,username',
      )
      .exactOptional(),
    memberCreator: z.stringbool().default(true).exactOptional(),
    memberCreator_fields: z
      .string()
      .default(
        'activityBlocked,avatarHash,avatarUrl,fullName,idMemberReferrer,initials,nonPublic,nonPublicAvailable,username',
      )
      .exactOptional(),
    page: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number(),
      )
      .default(0)
      .exactOptional(),
    reactions: z.stringbool().exactOptional(),
    before: z.string().exactOptional(),
    since: z.string().exactOptional(),
  }),
})

export const getBoardsBoardIdBoardStarsHandler = defineHandler({
  param: z.object({ boardId: z.string() }),
  query: z.object({ filter: z.string().default('mine').exactOptional() }),
  response: z.array(z.xor([BoardStarsSchema])),
})

export const getBoardsIdChecklistsHandler = defineHandler({ param: z.object({ id: z.string() }) })

export const getBoardsIdCardsHandler = defineHandler({ param: z.object({ id: z.string() }) })

export const getBoardsIdCardsFilterHandler = defineHandler({
  param: z.object({
    id: z.string(),
    filter: z.enum(['all', 'closed', 'complete', 'incomplete', 'none', 'open', 'visible']),
  }),
})

export const getBoardsIdCustomFieldsHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
  response: z.array(CustomFieldSchema),
})

export const getBoardsIdLabelsHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
  query: z.object({
    fields: LabelSchema.exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0).max(1000),
      )
      .default(50)
      .exactOptional(),
  }),
})

export const postBoardsIdLabelsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ name: z.string(), color: z.string() }),
})

export const getBoardsIdListsHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
  query: z.object({
    cards: ViewFilterSchema.exactOptional(),
    card_fields: z.string().default('all').exactOptional(),
    filter: ViewFilterSchema.exactOptional(),
    fields: z.string().default('all').exactOptional(),
  }),
  response: z.array(TrelloListSchema),
})

export const postBoardsIdListsHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
  query: z.object({ name: z.string(), pos: z.string().default('top').exactOptional() }),
  response: TrelloListSchema,
})

export const getBoardsIdListsFilterHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema, filter: ViewFilterSchema }),
})

export const getBoardsIdMembersHandler = defineHandler({ param: z.object({ id: TrelloIDSchema }) })

export const putBoardsIdMembersHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
  query: z.object({
    email: z.email(),
    type: z.enum(['admin', 'normal', 'observer']).default('normal').exactOptional(),
  }),
  json: z.object({
    fullName: z
      .string()
      .meta({
        description:
          'The full name of the user to as a member of the board. Must have a length of at least 1 and cannot begin nor end with a space.',
      })
      .exactOptional(),
  }),
})

export const putBoardsIdMembersIdMemberHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema, idMember: TrelloIDSchema }),
  query: z.object({
    type: z.enum(['admin', 'normal', 'observer']),
    allowBillableGuest: z.stringbool().default(false).exactOptional(),
  }),
})

export const deleteBoardsIdMembersIdMemberHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema, idMember: TrelloIDSchema }),
})

export const putBoardsIdMembershipsIdMembershipHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema, idMembership: TrelloIDSchema }),
  query: z.object({
    type: z.enum(['admin', 'normal', 'observer']),
    member_fields: z
      .enum([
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
      ])
      .exactOptional(),
  }),
})

export const putBoardsIdMyPrefsEmailPositionHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
  query: z.object({ value: z.enum(['bottom', 'top']) }),
})

export const putBoardsIdMyPrefsIdEmailListHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
  query: z.object({ value: TrelloIDSchema }),
})

export const putBoardsIdMyPrefsShowSidebarHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
  query: z.object({ value: z.stringbool() }),
})

export const putBoardsIdMyPrefsShowSidebarActivityHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
  query: z.object({ value: z.stringbool() }),
})

export const putBoardsIdMyPrefsShowSidebarBoardActionsHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
  query: z.object({ value: z.stringbool() }),
})

export const putBoardsIdMyPrefsShowSidebarMembersHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
  query: z.object({ value: z.stringbool() }),
})

export const postBoardsIndexHandler = defineHandler({
  query: z.object({
    name: z.string().min(1).max(16384),
    defaultLabels: z.stringbool().default(true).exactOptional(),
    defaultLists: z.stringbool().default(true).exactOptional(),
    desc: z.string().min(0).max(16384).exactOptional(),
    idOrganization: TrelloIDSchema.exactOptional(),
    idBoardSource: TrelloIDSchema.exactOptional(),
    keepFromSource: z.enum(['cards', 'none']).default('none').exactOptional(),
    powerUps: z.enum(['all', 'calendar', 'cardAging', 'recap', 'voting']).exactOptional(),
    prefs_permissionLevel: z.enum(['org', 'private', 'public']).default('private').exactOptional(),
    prefs_voting: z
      .enum(['disabled', 'members', 'observers', 'org', 'public'])
      .default('disabled')
      .exactOptional(),
    prefs_comments: z
      .enum(['disabled', 'members', 'observers', 'org', 'public'])
      .default('members')
      .exactOptional(),
    prefs_invitations: z.enum(['members', 'admins']).default('members').exactOptional(),
    prefs_selfJoin: z.stringbool().default(true).exactOptional(),
    prefs_cardCovers: z.stringbool().default(true).exactOptional(),
    prefs_background: z
      .enum(['blue', 'orange', 'green', 'red', 'purple', 'pink', 'lime', 'sky', 'grey'])
      .default('blue')
      .exactOptional(),
    prefs_cardAging: z.enum(['pirate', 'regular']).default('regular').exactOptional(),
  }),
})

export const postBoardsIdCalendarKeyGenerateHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
})

export const postBoardsIdEmailKeyGenerateHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
})

export const postBoardsIdIdTagsHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
  query: z.object({ value: TrelloIDSchema }),
})

export const postBoardsIdMarkAsViewedHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
})

export const getBoardsIdBoardPluginsHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
  response: z.array(PluginSchema),
})

export const postBoardsIdBoardPluginsHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
  query: z.object({ idPlugin: TrelloIDSchema.exactOptional() }),
})

export const deleteBoardsIdBoardPluginsIdPluginHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema, idPlugin: TrelloIDSchema }),
})

export const getBoardsIdPluginsHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
  query: z.object({ filter: z.enum(['enabled', 'available']).default('enabled').exactOptional() }),
  response: PluginSchema,
})

export const postBoardsIdExportsHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
  query: z.object({
    attachments: z.stringbool().default(false).exactOptional(),
    attachment_age: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number().min(0).max(3650),
      )
      .default(0)
      .exactOptional(),
  }),
  response: ExportSchema,
})

export const getBoardsIdExportsIdExportHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema, idExport: TrelloIDSchema }),
  response: ExportSchema,
})

export const deleteBoardsIdExportsIdExportHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema, idExport: TrelloIDSchema }),
})

export const getBoardsIdExportsIdExportDownloadHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema, idExport: TrelloIDSchema }),
})

export const getBoardsIdExportsMostRecentHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
  response: ExportSchema,
})

export const postCardsHandler = defineHandler({
  query: z.object({
    name: z.string().exactOptional(),
    desc: z.string().exactOptional(),
    pos: z
      .union([
        z.enum(['top', 'bottom']),
        z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32().min(0),
        ),
      ])
      .exactOptional(),
    due: z.iso.date().exactOptional(),
    start: z.iso.date().nullable().exactOptional(),
    dueComplete: z.stringbool().exactOptional(),
    idList: TrelloIDSchema,
    idMembers: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.union([TrelloIDSchema])),
      )
      .exactOptional(),
    idLabels: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.union([TrelloIDSchema])),
      )
      .exactOptional(),
    urlSource: z.url().exactOptional(),
    fileSource: z.file().exactOptional(),
    mimeType: z.string().exactOptional(),
    idCardSource: TrelloIDSchema.exactOptional(),
    keepFromSource: z
      .enum([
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
      ])
      .default('all')
      .exactOptional(),
    address: z.string().exactOptional(),
    locationName: z.string().exactOptional(),
    coordinates: z.string().exactOptional(),
    cardRole: z.enum(['separator', 'board', 'mirror', 'link']).nullable().exactOptional(),
  }),
  response: CardSchema,
})

export const getCardsIdHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
  query: z.object({
    fields: z.string().exactOptional(),
    actions: z.string().exactOptional(),
    attachments: z
      .union([z.literal('cover'), z.stringbool()])
      .default(false)
      .exactOptional(),
    attachment_fields: z.string().default('all').exactOptional(),
    members: z.stringbool().default(false).exactOptional(),
    member_fields: z.string().exactOptional(),
    membersVoted: z.stringbool().default(false).exactOptional(),
    memberVoted_fields: z.string().exactOptional(),
    checkItemStates: z.stringbool().default(false).exactOptional(),
    checklists: z.string().default('none').exactOptional(),
    checklist_fields: z.string().default('all').exactOptional(),
    board: z.stringbool().default(false).exactOptional(),
    board_fields: z.string().exactOptional(),
    list: z.stringbool().default(false).exactOptional(),
    pluginData: z.stringbool().default(false).exactOptional(),
    stickers: z.stringbool().default(false).exactOptional(),
    sticker_fields: z.string().default('all').exactOptional(),
    customFieldItems: z.stringbool().default(false).exactOptional(),
  }),
  response: CardSchema,
})

export const putCardsIdHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
  query: z.object({
    name: z.string().exactOptional(),
    desc: z.string().exactOptional(),
    closed: z.stringbool().exactOptional(),
    idMembers: TrelloIDSchema.exactOptional(),
    idAttachmentCover: TrelloIDSchema.exactOptional(),
    idList: TrelloIDSchema.exactOptional(),
    idLabels: TrelloIDSchema.exactOptional(),
    idBoard: TrelloIDSchema.exactOptional(),
    pos: z
      .union([
        z.enum(['top', 'bottom']),
        z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32(),
        ),
      ])
      .exactOptional(),
    due: z.iso.date().nullable().exactOptional(),
    start: z.iso.date().nullable().exactOptional(),
    dueComplete: z.stringbool().exactOptional(),
    subscribed: z.stringbool().exactOptional(),
    address: z.string().exactOptional(),
    locationName: z.string().exactOptional(),
    coordinates: z.string().exactOptional(),
    cover: z
      .object({
        value: z
          .object({
            color: z
              .enum([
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
              ])
              .meta({
                description:
                  'One of: `pink, yellow, lime, blue, black, orange, red, purple, sky, green`',
                examples: ['pink'],
              })
              .exactOptional(),
            brightness: z
              .enum(['dark', 'light'])
              .meta({
                description:
                  'Determines whether the text on the cover should be dark or light. Setting it to `light` will make the text on the card cover dark. And vice versa, setting it to dark will make the text on the card cover light',
              })
              .exactOptional(),
            url: z
              .url()
              .meta({
                description:
                  'Used if making an image the cover. Only Unsplash URLs (https://images.unsplash.com/) work.',
              })
              .exactOptional(),
          })
          .meta({
            description:
              "An object containing information regarding the card's cover \n `brightness` can be sent alongside any of the other parameters, but all of the other parameters are mutually exclusive; you can not have the cover be a color and an `idAttachment` at the same time.",
          })
          .exactOptional(),
      })
      .exactOptional(),
  }),
  response: CardSchema,
})

export const deleteCardsIdHandler = defineHandler({ param: z.object({ id: TrelloIDSchema }) })

export const getCardsIdFieldHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema, field: CardFieldsSchema }),
  response: CardSchema,
})

export const getCardsIdActionsHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
  query: z.object({
    filter: z.string().default('commentCard, updateCard:idList').exactOptional(),
    page: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number().max(19),
      )
      .default(0)
      .exactOptional(),
  }),
  response: z.array(ActionSchema),
})

export const getCardsIdAttachmentsHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
  query: z.object({
    fields: z.string().default('all').exactOptional(),
    filter: z.string().default('false').exactOptional(),
  }),
  response: z.array(z.xor([AttachmentSchema])),
})

export const postCardsIdAttachmentsHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
  query: z.object({
    name: z.string().exactOptional(),
    file: z.file().exactOptional(),
    mimeType: z.string().exactOptional(),
    url: z.string().exactOptional(),
    setCover: z.stringbool().default(false).exactOptional(),
  }),
  response: z.array(z.xor([AttachmentSchema])),
})

export const getCardsIdAttachmentsIdAttachmentHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema, idAttachment: TrelloIDSchema }),
  query: z.object({
    fields: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.union([AttachmentFieldsSchema])),
      )
      .default(['all'])
      .exactOptional(),
  }),
  response: z.array(z.xor([AttachmentSchema])),
})

export const deleteCardsIdAttachmentsIdAttachmentHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema, idAttachment: TrelloIDSchema }),
})

export const getCardsIdBoardHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
  query: z.object({ fields: z.string().default('all').exactOptional() }),
})

export const getCardsIdCheckItemStatesHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
  query: z.object({ fields: z.string().default('all').exactOptional() }),
})

export const getCardsIdChecklistsHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
  query: z.object({
    checkItems: z.enum(['all', 'none']).default('all').exactOptional(),
    checkItem_fields: z
      .enum(['name', 'nameData', 'pos', 'state', 'type', 'due', 'dueReminder', 'idMember'])
      .exactOptional(),
    filter: z.enum(['all', 'none']).default('all').exactOptional(),
    fields: z
      .enum(['all', 'name', 'nameData', 'pos', 'state', 'type'])
      .default('all')
      .exactOptional(),
  }),
})

export const postCardsIdChecklistsHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
  query: z.object({
    name: z.string().exactOptional(),
    idChecklistSource: TrelloIDSchema.exactOptional(),
    pos: z.string().exactOptional(),
  }),
})

export const getCardsIdCheckItemIdCheckItemHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema, idCheckItem: TrelloIDSchema }),
  query: z.object({
    fields: z.string().default('name,nameData,pos,state,due,dueReminder,idMember').exactOptional(),
  }),
})

export const putCardsIdCheckItemIdCheckItemHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema, idCheckItem: TrelloIDSchema }),
  query: z.object({
    name: z.string().exactOptional(),
    state: z.enum(['complete', 'incomplete']).exactOptional(),
    idChecklist: TrelloIDSchema.exactOptional(),
    pos: z
      .union([
        z.enum(['top', 'bottom']),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .meta({ examples: [1293.5] }),
      ])
      .exactOptional(),
    due: z.iso.date().exactOptional(),
    dueReminder: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .nullable(),
      )
      .exactOptional(),
    idMember: TrelloIDSchema.exactOptional(),
  }),
})

export const deleteCardsIdCheckItemIdCheckItemHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema, idCheckItem: TrelloIDSchema }),
})

export const getCardsIdListHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
  query: z.object({ fields: z.string().default('all').exactOptional() }),
})

export const getCardsIdMembersHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
  query: z.object({
    fields: z.string().default('avatarHash,fullName,initials,username').exactOptional(),
  }),
})

export const getCardsIdMembersVotedHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
  query: z.object({
    fields: z.string().default('avatarHash,fullName,initials,username').exactOptional(),
  }),
})

export const postCardsIdMembersVotedHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
  query: z.object({ value: TrelloIDSchema }),
})

export const getCardsIdPluginDataHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
})

export const getCardsIdStickersHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
  query: z.object({ fields: z.string().default('all').exactOptional() }),
})

export const postCardsIdStickersHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
  query: z.object({
    image: z.string(),
    top: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.float32().min(-60).max(100),
    ),
    left: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.float32().min(-60).max(100),
    ),
    zIndex: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    rotate: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32().min(0).max(360),
      )
      .default(0)
      .exactOptional(),
  }),
})

export const getCardsIdStickersIdStickerHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema, idSticker: TrelloIDSchema }),
  query: z.object({ fields: z.string().default('all').exactOptional() }),
})

export const putCardsIdStickersIdStickerHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema, idSticker: TrelloIDSchema }),
  query: z.object({
    top: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.float32().min(-60).max(100),
    ),
    left: z.preprocess(
      (val) =>
        typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
          ? Number(val)
          : val,
      z.float32().min(-60).max(100),
    ),
    zIndex: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.number().int(),
    ),
    rotate: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.float32().min(0).max(360),
      )
      .default(0)
      .exactOptional(),
  }),
})

export const deleteCardsIdStickersIdStickerHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema, idSticker: TrelloIDSchema }),
})

export const putCardsIdActionsIdActionCommentsHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema, idAction: TrelloIDSchema }),
  query: z.object({ text: z.string() }),
})

export const deleteCardsIdActionsIdActionCommentsHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema, idAction: TrelloIDSchema }),
})

export const putCardsIdCardCustomFieldIdCustomFieldItemHandler = defineHandler({
  param: z.object({ idCard: TrelloIDSchema, idCustomField: TrelloIDSchema }),
  json: z.xor([
    z.object({
      value: z
        .object({
          text: z.string().exactOptional(),
          checked: z.boolean().exactOptional(),
          date: z.iso
            .datetime({ offset: true })
            .meta({ examples: ['2018-03-13T16:00:00.000Z'] })
            .exactOptional(),
          number: z
            .string()
            .meta({ examples: ['2154'] })
            .exactOptional(),
        })
        .meta({
          description:
            "An object containing the key and value to set for the card's Custom Field value. The key used to set the value should match the type of Custom Field defined.",
        })
        .exactOptional(),
    }),
    z.object({
      idValue: TrelloIDSchema.meta({
        description: 'The ID of the option for the list type Custom Field',
      }).exactOptional(),
    }),
  ]),
})

export const putCardsIdCardCustomFieldsHandler = defineHandler({
  json: z.object({
    customFieldItems: z
      .array(
        z.object({
          idCustomField: z
            .any()
            .meta({
              description: 'The ID of the Custom Field',
              examples: ['5abbe4b7ddc1b351ef961414'],
            })
            .exactOptional(),
          value: z
            .object({
              text: z.string().exactOptional(),
              checked: z.boolean().exactOptional(),
              date: z.iso
                .datetime({ offset: true })
                .meta({ examples: ['2018-03-13T16:00:00.000Z'] })
                .exactOptional(),
              number: z
                .string()
                .meta({ examples: ['2154'] })
                .exactOptional(),
            })
            .meta({
              description:
                "An object containing the key and value to set for the card's Custom Field value. The key used to set the value should match the type of Custom Field defined. This is optional if Custom Field is list type.",
            })
            .exactOptional(),
          idValue: z
            .any()
            .meta({
              description:
                'The ID of the option for the list type Custom Field. This is optional if Custom Field is not list type.',
              examples: ['5abbe4b7ddc1b351ef961414'],
            })
            .exactOptional(),
        }),
      )
      .meta({
        description:
          'An array of objects containing the custom field ID, key and value, and ID of list type option.',
      })
      .exactOptional(),
  }),
})

export const getCardsIdCustomFieldItemsHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
  response: z.array(CustomFieldItemsSchema),
})

export const postCardsIdActionsCommentsHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
  query: z.object({ text: z.string() }),
  response: ActionSchema,
})

export const postCardsIdIdLabelsHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
  query: z.object({ value: TrelloIDSchema.exactOptional() }),
})

export const postCardsIdIdMembersHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
  query: z.object({ value: TrelloIDSchema.exactOptional() }),
})

export const postCardsIdLabelsHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
  query: z.object({ color: z.string(), name: z.string().exactOptional() }),
})

export const postCardsIdMarkAssociatedNotificationsReadHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
})

export const deleteCardsIdIdLabelsIdLabelHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema, idLabel: TrelloIDSchema }),
})

export const deleteCardsIdIdMembersIdMemberHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema, idMember: TrelloIDSchema }),
})

export const deleteCardsIdMembersVotedIdMemberHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema, idMember: TrelloIDSchema }),
})

export const putCardsIdCardChecklistIdChecklistCheckItemIdCheckItemHandler = defineHandler({
  param: z.object({
    idCard: TrelloIDSchema,
    idCheckItem: TrelloIDSchema,
    idChecklist: TrelloIDSchema,
  }),
  query: z.object({
    pos: z
      .union([
        z.enum(['top', 'bottom']),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .meta({ examples: [1293.5] }),
      ])
      .exactOptional(),
  }),
  response: CheckItemSchema,
})

export const deleteCardsIdChecklistsIdChecklistHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema, idChecklist: TrelloIDSchema }),
})

export const postChecklistsHandler = defineHandler({
  query: z.object({
    idCard: TrelloIDSchema,
    name: z.string().min(1).max(16384).exactOptional(),
    pos: z
      .union([
        z.enum(['top', 'bottom']),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .meta({ examples: [1293.5] }),
      ])
      .exactOptional(),
    idChecklistSource: TrelloIDSchema.exactOptional(),
  }),
})

export const getChecklistsIdHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
  query: z.object({
    cards: z.enum(['all', 'closed', 'none', 'open', 'visible']).default('none').exactOptional(),
    checkItems: z.enum(['all', 'none']).default('all').exactOptional(),
    checkItem_fields: z
      .enum(['all', 'name', 'nameData', 'pos', 'state', 'type', 'due', 'dueReminder', 'idMember'])
      .exactOptional(),
    fields: z.string().default('all').exactOptional(),
  }),
})

export const putChecklistsIdHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
  query: z.object({
    name: z.string().exactOptional(),
    pos: z
      .union([
        z.enum(['top', 'bottom']),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .meta({ examples: [1293.5] }),
      ])
      .exactOptional(),
  }),
})

export const deleteChecklistsIdHandler = defineHandler({ param: z.object({ id: TrelloIDSchema }) })

export const getChecklistsIdFieldHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema, field: z.enum(['name', 'pos']) }),
})

export const putChecklistsIdFieldHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema, field: z.enum(['name', 'pos']) }),
  query: z.object({
    value: z.union([
      z.union([
        z.enum(['top', 'bottom']),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .meta({ examples: [1293.5] }),
      ]),
      TrelloIDSchema,
    ]),
  }),
})

export const getChecklistsIdBoardHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
  query: z.object({ fields: z.enum(['all', 'name']).default('all').exactOptional() }),
})

export const getChecklistsIdCardsHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
})

export const getChecklistsIdCheckItemsHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
  query: z.object({
    filter: z.enum(['all', 'none']).default('all').exactOptional(),
    fields: z
      .enum(['all', 'name', 'nameData', 'pos', 'state', 'type', 'due', 'dueReminder', 'idMember'])
      .exactOptional(),
  }),
})

export const postChecklistsIdCheckItemsHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
  query: z.object({
    name: z.string().min(1).max(16384),
    pos: z
      .union([
        z.enum(['top', 'bottom']),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .meta({ examples: [1293.5] }),
      ])
      .default('bottom')
      .exactOptional(),
    checked: z.stringbool().default(false).exactOptional(),
    due: z.iso.date().exactOptional(),
    dueReminder: z
      .preprocess(
        (val) => (val === 'null' ? null : val),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.number(),
          )
          .nullable(),
      )
      .exactOptional(),
    idMember: TrelloIDSchema.exactOptional(),
  }),
})

export const getChecklistsIdCheckItemsIdCheckItemHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema, idCheckItem: TrelloIDSchema }),
  query: z.object({
    fields: z
      .enum(['all', 'name', 'nameData', 'pos', 'state', 'type', 'due', 'dueReminder', 'idMember'])
      .exactOptional(),
  }),
})

export const deleteChecklistsIdCheckItemsIdCheckItemHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema, idCheckItem: TrelloIDSchema }),
})

export const postCustomFieldsHandler = defineHandler({
  json: z.object({
    idModel: TrelloIDSchema.meta({
      description:
        'The ID of the model for which the Custom Field is being defined. This should always be the ID of a board.',
    }),
    modelType: z
      .literal('board')
      .meta({
        description:
          'The type of model that the Custom Field is being defined on. This should always be `board`.',
      }),
    name: z.string().meta({ description: 'The name of the Custom Field' }),
    type: z
      .enum(['checkbox', 'list', 'number', 'text', 'date'])
      .meta({ description: 'The type of Custom Field to create.' }),
    options: z.string().meta({ description: 'If the type is `checkbox` ' }).exactOptional(),
    pos: PosStringOrNumberSchema.meta({ description: '' }),
    display_cardFront: z
      .boolean()
      .default(true)
      .meta({ description: 'Whether this Custom Field should be shown on the front of Cards' })
      .exactOptional(),
  }),
  response: CustomFieldSchema,
})

export const getCustomFieldsIdHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
  response: CustomFieldSchema,
})

export const putCustomFieldsIdHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
  json: z.object({
    name: z.string().meta({ description: 'The name of the Custom Field' }).exactOptional(),
    pos: PosStringOrNumberSchema.exactOptional(),
    'display/cardFront': z
      .boolean()
      .meta({ description: 'Whether to display this custom field on the front of cards' })
      .exactOptional(),
  }),
  response: CustomFieldSchema,
})

export const deleteCustomFieldsIdHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
})

export const getCustomFieldsIdOptionsHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
})

export const postCustomFieldsIdOptionsHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
})

export const getCustomFieldsIdOptionsIdCustomFieldOptionHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema, idCustomFieldOption: TrelloIDSchema }),
})

export const deleteCustomFieldsIdOptionsIdCustomFieldOptionHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema, idCustomFieldOption: TrelloIDSchema }),
})

export const getEmojiHandler = defineHandler({
  query: z.object({
    locale: z.string().exactOptional(),
    spritesheets: z.stringbool().default(false).exactOptional(),
  }),
  response: EmojiSchema,
})

export const getEnterprisesIdHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
  query: z.object({
    fields: z.string().default('all').exactOptional(),
    members: z.string().default('none').exactOptional(),
    member_fields: z.string().default('avatarHash, fullName, initials, username').exactOptional(),
    member_filter: z.string().default('none').exactOptional(),
    member_sort: z.string().exactOptional(),
    member_sortBy: z.string().default('none').exactOptional(),
    member_sortOrder: z.string().default('id').exactOptional(),
    member_startIndex: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(1)
      .exactOptional(),
    member_count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(10)
      .exactOptional(),
    organizations: z.string().default('none').exactOptional(),
    organization_fields: z.string().default('none').exactOptional(),
    organization_paid_accounts: z.stringbool().default(false).exactOptional(),
    organization_memberships: z.string().default('none').exactOptional(),
  }),
  response: EnterpriseSchema,
})

export const getEnterprisesIdAuditlogHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
  response: z.array(EnterpriseAuditLogSchema),
})

export const getEnterprisesIdAdminsHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
  query: z.object({ fields: z.string().default('fullName, userName').exactOptional() }),
  response: EnterpriseAdminSchema,
})

export const getEnterprisesIdSignupUrlHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
  query: z.object({
    authenticate: z.stringbool().default(false).exactOptional(),
    confirmationAccepted: z.stringbool().default(false).exactOptional(),
    returnUrl: z.url().nullable().default(null).exactOptional(),
    tosAccepted: z.stringbool().default(false).exactOptional(),
  }),
  response: z.object({ signupUrl: z.string().exactOptional() }),
})

export const getEnterprisesIdMembersQueryHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
  query: z.object({
    licensed: z.stringbool().default(false).exactOptional(),
    deactivated: z.stringbool().default(false).exactOptional(),
    collaborator: z.stringbool().default(false).exactOptional(),
    managed: z.stringbool().exactOptional(),
    admin: z.stringbool().default(false).exactOptional(),
    activeSince: z.string().default('none').exactOptional(),
    inactiveSince: z.string().default('none').exactOptional(),
    search: z.string().default('none').exactOptional(),
    cursor: z.string().default('none').exactOptional(),
  }),
  response: z.array(MembershipSchema),
})

export const getEnterprisesIdMembersHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
  query: z.object({
    fields: z.string().default('avatarHash, fullName, initials, username').exactOptional(),
    filter: z.string().nullable().exactOptional(),
    sort: z.string().exactOptional(),
    sortBy: z.string().exactOptional(),
    sortOrder: z
      .enum(['ascending', 'descending', 'asc', 'desc'])
      .nullable()
      .default(null)
      .exactOptional(),
    startIndex: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0).max(9999),
      )
      .exactOptional(),
    count: z.string().default('none').exactOptional(),
    organization_fields: z.string().default('displayName').exactOptional(),
    board_fields: z.string().default('name').exactOptional(),
  }),
  response: z.array(MemberSchema),
})

export const getEnterprisesIdMembersIdMemberHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema, idMember: TrelloIDSchema }),
  query: z.object({
    fields: z.string().default('avatarHash, fullName, initials, username').exactOptional(),
    organization_fields: z.string().default('displayName').exactOptional(),
    board_fields: z.string().default('name').exactOptional(),
  }),
  response: MemberSchema,
})

export const getEnterprisesIdTransferrableOrganizationIdOrganizationHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema, idOrganization: TrelloIDSchema }),
  response: TransferrableOrganizationSchema,
})

export const getEnterprisesIdTransferrableBulkIdOrganizationsHandler = defineHandler({
  param: z.object({
    id: TrelloIDSchema,
    idOrganizations: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(
        z.union([
          z.object({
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
            prefs: z
              .object({
                boardVisibilityRestrict: z.object({}).exactOptional(),
                boardDeleteRestrict: z.object({}).exactOptional(),
                attachmentRestrictions: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.enum(['computer', 'trello', 'google-drive', 'box', 'onedrive', 'link']),
                    ),
                  )
                  .exactOptional(),
                permissionLevel: z
                  .enum(['org', 'private', 'public', 'enterprise', 'domain'])
                  .meta({ examples: ['private'] })
                  .exactOptional(),
              })
              .exactOptional(),
            idEnterprise: TrelloIDSchema.exactOptional(),
            offering: z
              .string()
              .meta({ examples: ['trello.enterprise'] })
              .exactOptional(),
            url: z
              .url()
              .meta({ examples: ['https://trello.com/w/<name>'] })
              .exactOptional(),
            idBoards: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(TrelloIDSchema),
              )
              .exactOptional(),
            memberships: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(TrelloIDSchema),
              )
              .exactOptional(),
            premiumFeatures: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .exactOptional(),
          }),
        ]),
      ),
    ),
  }),
  response: z.array(z.union([TransferrableOrganizationSchema])),
})

export const putEnterprisesIdEnterpriseJoinRequestBulkHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
  query: z.object({
    idOrganizations: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(
        z.union([
          z.object({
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
            prefs: z
              .object({
                boardVisibilityRestrict: z.object({}).exactOptional(),
                boardDeleteRestrict: z.object({}).exactOptional(),
                attachmentRestrictions: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.enum(['computer', 'trello', 'google-drive', 'box', 'onedrive', 'link']),
                    ),
                  )
                  .exactOptional(),
                permissionLevel: z
                  .enum(['org', 'private', 'public', 'enterprise', 'domain'])
                  .meta({ examples: ['private'] })
                  .exactOptional(),
              })
              .exactOptional(),
            idEnterprise: TrelloIDSchema.exactOptional(),
            offering: z
              .string()
              .meta({ examples: ['trello.enterprise'] })
              .exactOptional(),
            url: z
              .url()
              .meta({ examples: ['https://trello.com/w/<name>'] })
              .exactOptional(),
            idBoards: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(TrelloIDSchema),
              )
              .exactOptional(),
            memberships: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(TrelloIDSchema),
              )
              .exactOptional(),
            premiumFeatures: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .exactOptional(),
          }),
        ]),
      ),
    ),
  }),
})

export const getEnterprisesIdClaimableOrganizationsHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
  query: z.object({
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int(),
      )
      .exactOptional(),
    cursor: z.string().exactOptional(),
    name: z.string().exactOptional(),
    activeSince: z.string().exactOptional(),
    inactiveSince: z.string().exactOptional(),
  }),
  response: ClaimableOrganizationsSchema,
})

export const getEnterprisesIdPendingOrganizationsHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
  query: z.object({
    activeSince: z.string().exactOptional(),
    inactiveSince: z.string().exactOptional(),
  }),
  response: z.array(PendingOrganizationsSchema),
})

export const postEnterprisesIdTokensHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ expiration: z.string().default('none').exactOptional() }),
})

export const getEnterprisesIdOrganizationsHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
  query: z.object({
    fields: OrganizationFieldsSchema.default('all').exactOptional(),
    filter: z.string().default('all').exactOptional(),
    startIndex: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(9999),
      )
      .exactOptional(),
    count: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0).max(100),
      )
      .exactOptional(),
  }),
  response: z.array(OrganizationSchema),
})

export const putEnterprisesIdOrganizationsHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
  query: z.object({ idOrganization: z.string() }),
  response: z.array(z.union([OrganizationSchema])),
})

export const putEnterprisesIdMembersIdMemberLicensedHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema, idMember: TrelloIDSchema }),
  query: z.object({ value: z.stringbool() }),
  response: MemberSchema,
})

export const putEnterprisesIdMembersIdMemberDeactivatedHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema, idMember: TrelloIDSchema }),
  query: z.object({
    value: z.stringbool(),
    fields: MemberFieldsSchema.default('avatarHash, fullName, initials, username').exactOptional(),
    organization_fields: OrganizationFieldsSchema.default('displayName').exactOptional(),
    board_fields: BoardFieldsSchema.default('name').exactOptional(),
  }),
})

export const putEnterprisesIdAdminsIdMemberHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema, idMember: TrelloIDSchema }),
})

export const deleteEnterprisesIdAdminsIdMemberHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema, idMember: TrelloIDSchema }),
})

export const deleteEnterprisesIdOrganizationsIdOrgHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema, idOrg: TrelloIDSchema }),
})

export const getEnterprisesIdOrganizationsBulkIdOrganizationsHandler = defineHandler({
  param: z.object({
    id: TrelloIDSchema,
    idOrganizations: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(
        z.union([
          z.object({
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
            prefs: z
              .object({
                boardVisibilityRestrict: z.object({}).exactOptional(),
                boardDeleteRestrict: z.object({}).exactOptional(),
                attachmentRestrictions: z
                  .preprocess(
                    (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                    z.array(
                      z.enum(['computer', 'trello', 'google-drive', 'box', 'onedrive', 'link']),
                    ),
                  )
                  .exactOptional(),
                permissionLevel: z
                  .enum(['org', 'private', 'public', 'enterprise', 'domain'])
                  .meta({ examples: ['private'] })
                  .exactOptional(),
              })
              .exactOptional(),
            idEnterprise: TrelloIDSchema.exactOptional(),
            offering: z
              .string()
              .meta({ examples: ['trello.enterprise'] })
              .exactOptional(),
            url: z
              .url()
              .meta({ examples: ['https://trello.com/w/<name>'] })
              .exactOptional(),
            idBoards: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(TrelloIDSchema),
              )
              .exactOptional(),
            memberships: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(TrelloIDSchema),
              )
              .exactOptional(),
            premiumFeatures: z
              .preprocess(
                (val) => (val === undefined || Array.isArray(val) ? val : [val]),
                z.array(z.string()),
              )
              .exactOptional(),
          }),
        ]),
      ),
    ),
  }),
})

export const getLabelsIdHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
  query: z.object({ fields: z.string().default('all').exactOptional() }),
})

export const putLabelsIdHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
  query: z.object({ name: z.string().exactOptional(), color: ColorSchema.exactOptional() }),
})

export const deleteLabelsIdHandler = defineHandler({ param: z.object({ id: TrelloIDSchema }) })

export const putLabelsIdFieldHandler = defineHandler({
  param: z.object({ id: z.string(), field: z.enum(['color', 'name']) }),
  query: z.object({ value: TrelloIDSchema }),
})

export const postLabelsHandler = defineHandler({
  query: z.object({ name: z.string(), color: ColorSchema, idBoard: z.string() }),
})

export const getListsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ fields: z.string().default('name,closed,idBoard,pos').exactOptional() }),
})

export const putListsIdHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({
    name: z.string().exactOptional(),
    closed: z.stringbool().exactOptional(),
    idBoard: TrelloIDSchema.exactOptional(),
    pos: z
      .union([
        z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32(),
        ),
        z.enum(['top', 'bottom']),
      ])
      .exactOptional(),
    subscribed: z.stringbool().exactOptional(),
  }),
})

export const postListsHandler = defineHandler({
  query: z.object({
    name: z.string(),
    idBoard: TrelloIDSchema,
    idListSource: TrelloIDSchema.exactOptional(),
    pos: z
      .union([
        z.preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32(),
        ),
        z.enum(['top', 'bottom']),
      ])
      .exactOptional(),
  }),
})

export const postListsIdArchiveAllCardsHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
})

export const postListsIdMoveAllCardsHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
  query: z.object({ idBoard: TrelloIDSchema, idList: TrelloIDSchema }),
})

export const putListsIdClosedHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
  query: z.object({ value: TrelloIDSchema.exactOptional() }),
})

export const putListsIdIdBoardHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
  query: z.object({ value: TrelloIDSchema }),
})

export const putListsIdFieldHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema, field: z.enum(['name', 'pos', 'subscribed']) }),
  query: z.object({
    value: z
      .union([
        z.string().meta({ description: 'The new name for the List' }),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .meta({ description: 'The new position for the List' }),
        z.enum(['top', 'bottom']).meta({ description: 'The new position for the List' }),
        z.stringbool(),
      ])
      .exactOptional(),
  }),
})

export const getListsIdActionsHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ filter: z.string().exactOptional() }),
})

export const getListsIdBoardHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ fields: z.string().default('all').exactOptional() }),
})

export const getListsIdCardsHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
  response: z.array(CardSchema),
})

export const getMembersIdHandler = defineHandler({
  param: z.object({ id: z.union([TrelloIDSchema, z.string()]) }),
  query: z.object({
    actions: z.string().exactOptional(),
    boards: z.string().exactOptional(),
    boardBackgrounds: z
      .enum(['all', 'custom', 'default', 'none', 'premium'])
      .default('none')
      .exactOptional(),
    boardsInvited: z
      .enum([
        'closed',
        'members',
        'open',
        'organization',
        'pinned',
        'public',
        'starred',
        'unpinned',
      ])
      .exactOptional(),
    boardsInvited_fields: BoardFieldsSchema.default(
      'name,closed,idOrganization,pinned',
    ).exactOptional(),
    boardStars: z.stringbool().default(false).exactOptional(),
    cards: z.string().default('none').exactOptional(),
    customBoardBackgrounds: z.enum(['all', 'none']).default('none').exactOptional(),
    customEmoji: z.enum(['all', 'none']).default('none').exactOptional(),
    customStickers: z.enum(['all', 'none']).default('none').exactOptional(),
    fields: MemberFieldsSchema.default('all').exactOptional(),
    notifications: z.string().exactOptional(),
    organizations: z.enum(['all', 'members', 'none', 'public']).default('none').exactOptional(),
    organization_fields: OrganizationFieldsSchema.default('all').exactOptional(),
    organization_paid_account: z.stringbool().default(false).exactOptional(),
    organizationsInvited: z
      .enum(['all', 'members', 'none', 'public'])
      .default('none')
      .exactOptional(),
    organizationsInvited_fields: OrganizationFieldsSchema.default('all').exactOptional(),
    paid_account: z.stringbool().default(false).exactOptional(),
    savedSearches: z.stringbool().default(false).exactOptional(),
    tokens: z.enum(['all', 'none']).default('none').exactOptional(),
  }),
  response: z.xor([MemberSchema]),
})

export const putMembersIdHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
  query: z.object({
    fullName: z.string().exactOptional(),
    initials: z.string().min(1).max(4).exactOptional(),
    username: z.string().exactOptional(),
    bio: z.string().exactOptional(),
    avatarSource: z.enum(['gravatar', 'none', 'upload']).exactOptional(),
    'prefs/colorBlind': z.stringbool().exactOptional(),
    'prefs/locale': z.string().exactOptional(),
    'prefs/minutesBetweenSummaries': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
  }),
  response: z.xor([MemberSchema]),
})

export const getMembersIdFieldHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema, field: MemberFieldsSchema }),
  response: z.xor([MemberSchema]),
})

export const getMembersIdActionsHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
  query: z.object({ filter: z.string().exactOptional() }),
  response: z.array(z.xor([MemberSchema])),
})

export const getMembersIdBoardBackgroundsHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
  query: z.object({
    filter: z.enum(['all', 'custom', 'default', 'none', 'premium']).default('all').exactOptional(),
  }),
  response: z.array(z.xor([BoardBackgroundSchema])),
})

export const postMembersIdBoardBackgroundsHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
  query: z.object({ file: z.file() }),
  response: z.array(z.xor([BoardBackgroundSchema])),
})

export const getMembersIdBoardBackgroundsIdBackgroundHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema, idBackground: TrelloIDSchema }),
  query: z.object({
    fields: z
      .enum(['all', 'brightness', 'fullSizeUrl', 'scaled', 'tile'])
      .default('all')
      .exactOptional(),
  }),
  response: BoardBackgroundSchema,
})

export const putMembersIdBoardBackgroundsIdBackgroundHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema, idBackground: TrelloIDSchema }),
  query: z.object({
    brightness: z.enum(['dark', 'light', 'unknown']).exactOptional(),
    tile: z.stringbool().exactOptional(),
  }),
  response: BoardBackgroundSchema,
})

export const deleteMembersIdBoardBackgroundsIdBackgroundHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema, idBackground: TrelloIDSchema }),
})

export const getMembersIdBoardStarsHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
})

export const postMembersIdBoardStarsHandler = defineHandler({
  param: z.object({ id: z.union([TrelloIDSchema, z.string()]) }),
  query: z.object({
    idBoard: TrelloIDSchema,
    pos: z.union([
      z.enum(['top', 'bottom']),
      z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32(),
        )
        .meta({ examples: [1293.5] }),
    ]),
  }),
  response: z.array(BoardStarsSchema),
})

export const getMembersIdBoardStarsIdStarHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema, idStar: TrelloIDSchema }),
  response: BoardStarsSchema,
})

export const putMembersIdBoardStarsIdStarHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema, idStar: TrelloIDSchema }),
  query: z.object({
    pos: z
      .union([
        z.enum(['top', 'bottom']),
        z
          .preprocess(
            (val) =>
              typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
                ? Number(val)
                : val,
            z.float32(),
          )
          .meta({ examples: [1293.5] }),
      ])
      .exactOptional(),
  }),
})

export const deleteMembersIdBoardStarsIdStarHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema, idStar: TrelloIDSchema }),
})

export const getMembersIdBoardsHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
  query: z.object({
    filter: z
      .enum(['all', 'closed', 'members', 'open', 'organization', 'public', 'starred'])
      .default('all')
      .exactOptional(),
    fields: BoardFieldsSchema.default('all').exactOptional(),
    lists: z.enum(['all', 'closed', 'none', 'open']).default('none').exactOptional(),
    organization: z.stringbool().default(false).exactOptional(),
    organization_fields: OrganizationFieldsSchema.default('name,displayName').exactOptional(),
  }),
  response: z.array(BoardSchema),
})

export const getMembersIdBoardsInvitedHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
  query: z.object({ fields: BoardFieldsSchema.default('all').exactOptional() }),
  response: z.array(BoardSchema),
})

export const getMembersIdCardsHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
  query: z.object({
    filter: z
      .enum(['all', 'closed', 'complete', 'incomplete', 'none', 'open', 'visible'])
      .default('visible')
      .exactOptional(),
  }),
  response: z.array(CardSchema),
})

export const getMembersIdCustomBoardBackgroundsHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
  response: z.array(BoardBackgroundSchema),
})

export const postMembersIdCustomBoardBackgroundsHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
  query: z.object({ file: z.file() }),
  response: BoardBackgroundSchema,
})

export const getMembersIdCustomBoardBackgroundsIdBackgroundHandler = defineHandler({
  param: z.object({ id: z.union([TrelloIDSchema, z.string()]), idBackground: TrelloIDSchema }),
  response: BoardBackgroundSchema,
})

export const putMembersIdCustomBoardBackgroundsIdBackgroundHandler = defineHandler({
  param: z.object({ id: z.union([TrelloIDSchema, z.string()]), idBackground: TrelloIDSchema }),
  query: z.object({
    brightness: z.enum(['dark', 'light', 'unknown']).exactOptional(),
    tile: z.stringbool().exactOptional(),
  }),
  response: BoardBackgroundSchema,
})

export const deleteMembersIdCustomBoardBackgroundsIdBackgroundHandler = defineHandler({
  param: z.object({ id: z.union([TrelloIDSchema, z.string()]), idBackground: TrelloIDSchema }),
})

export const getMembersIdCustomEmojiHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
  response: z.array(CustomEmojiSchema),
})

export const postMembersIdCustomEmojiHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
  query: z.object({ file: z.file(), name: z.string().min(2).max(64) }),
  response: CustomEmojiSchema,
})

export const getMembersIdCustomEmojiIdEmojiHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema, idEmoji: TrelloIDSchema }),
  query: z.object({ fields: z.enum(['name', 'url', 'all']).default('all').exactOptional() }),
  response: CustomEmojiSchema,
})

export const getMembersIdCustomStickersHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
  response: z.array(CustomStickerSchema),
})

export const postMembersIdCustomStickersHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
  query: z.object({ file: z.file() }),
  response: CustomStickerSchema,
})

export const getMembersIdCustomStickersIdStickerHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema, idSticker: TrelloIDSchema }),
  query: z.object({ fields: z.enum(['scaled', 'url', 'all']).default('all').exactOptional() }),
  response: CustomStickerSchema,
})

export const deleteMembersIdCustomStickersIdStickerHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema, idSticker: TrelloIDSchema }),
})

export const getMembersIdNotificationsHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
  query: z.object({
    entities: z.stringbool().default(false).exactOptional(),
    display: z.stringbool().default(false).exactOptional(),
    filter: z.string().default('all').exactOptional(),
    read_filter: z.string().default('all').exactOptional(),
    fields: z.string().default('all').exactOptional(),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(50)
      .exactOptional(),
    page: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(0)
      .exactOptional(),
    before: z.string().exactOptional(),
    since: z.string().exactOptional(),
    memberCreator: z.stringbool().default(true).exactOptional(),
    memberCreator_fields: z
      .string()
      .default('avatarHash,fullName,initials,username')
      .exactOptional(),
  }),
  response: z.array(NotificationSchema),
})

export const getMembersIdOrganizationsHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
  query: z.object({
    filter: z.enum(['all', 'members', 'none', 'public']).default('all').exactOptional(),
    fields: OrganizationFieldsSchema.default('all').exactOptional(),
    paid_account: z.stringbool().default(false).exactOptional(),
  }),
  response: z.array(OrganizationSchema),
})

export const getMembersIdOrganizationsInvitedHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
  query: z.object({ fields: OrganizationFieldsSchema.default('all').exactOptional() }),
  response: z.array(OrganizationSchema),
})

export const getMembersIdSavedSearchesHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
  response: z.array(SavedSearchSchema),
})

export const postMembersIdSavedSearchesHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
  query: z.object({
    name: z.string(),
    query: z.string(),
    pos: z.union([
      z.enum(['top', 'bottom']),
      z
        .preprocess(
          (val) =>
            typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
              ? Number(val)
              : val,
          z.float32(),
        )
        .meta({ examples: [1293.5] }),
    ]),
  }),
  response: SavedSearchSchema,
})

export const getMembersIdSavedSearchesIdSearchHandler = defineHandler({
  param: z.object({ id: z.string(), idSearch: z.string() }),
  response: SavedSearchSchema,
})

export const putMembersIdSavedSearchesIdSearchHandler = defineHandler({
  param: z.object({ id: z.string(), idSearch: z.string() }),
  query: z.object({
    name: z.string().exactOptional(),
    query: z.string().exactOptional(),
    pos: z.string().exactOptional(),
  }),
  response: SavedSearchSchema,
})

export const deleteMembersIdSavedSearchesIdSearchHandler = defineHandler({
  param: z.object({ id: z.string(), idSearch: z.string() }),
})

export const getMembersIdTokensHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
  query: z.object({ webhooks: z.stringbool().default(false).exactOptional() }),
  response: z.array(TokenSchema),
})

export const postMembersIdAvatarHandler = defineHandler({
  param: z.object({ id: z.string() }),
  query: z.object({ file: z.file() }),
})

export const postMembersIdOneTimeMessagesDismissedHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
  query: z.object({ value: TrelloIDSchema }),
})

export const getMembersIdNotificationChannelSettingsHandler = defineHandler({
  param: z.object({ id: z.union([TrelloIDSchema, z.string()]) }),
  response: z.array(NotificationChannelSettingsSchema),
})

export const putMembersIdNotificationChannelSettingsHandler = defineHandler({
  param: z.object({ id: z.union([TrelloIDSchema, z.string()]) }),
  json: z.object({
    channel: ChannelSchema,
    blockedKeys: z
      .xor([BlockedKeySchema, z.array(BlockedKeySchema)])
      .meta({ description: 'Blocked key or array of blocked keys.' }),
  }),
  response: NotificationChannelSettingsSchema,
})

export const getMembersIdNotificationChannelSettingsChannelHandler = defineHandler({
  param: z.object({ id: z.union([TrelloIDSchema, z.string()]), channel: ChannelSchema }),
  response: NotificationChannelSettingsSchema,
})

export const putMembersIdNotificationChannelSettingsChannelHandler = defineHandler({
  param: z.object({ id: z.union([TrelloIDSchema, z.string()]), channel: ChannelSchema }),
  json: z.object({
    blockedKeys: z
      .xor([BlockedKeySchema, z.array(BlockedKeySchema)])
      .meta({ description: 'Singular key or array of notification keys' }),
  }),
  response: NotificationChannelSettingsSchema,
})

export const putMembersIdNotificationChannelSettingsChannelBlockedKeysHandler = defineHandler({
  param: z.object({
    id: z.union([TrelloIDSchema, z.string()]),
    channel: ChannelSchema,
    blockedKeys: BlockedKeySchema,
  }),
  response: NotificationChannelSettingsSchema,
})

export const getNotificationsIdHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
  query: z.object({
    board: z.stringbool().default(false).exactOptional(),
    board_fields: BoardFieldsSchema.default('name').exactOptional(),
    card: z.stringbool().default(false).exactOptional(),
    card_fields: CardFieldsSchema.default('name').exactOptional(),
    display: z.stringbool().default(false).exactOptional(),
    entities: z.stringbool().default(false).exactOptional(),
    fields: NotificationFieldsSchema.default('all').exactOptional(),
    list: z.stringbool().default(false).exactOptional(),
    member: z.stringbool().default(true).exactOptional(),
    member_fields: MemberFieldsSchema.default(
      'avatarHash,fullName,initials,username',
    ).exactOptional(),
    memberCreator: z.stringbool().default(true).exactOptional(),
    memberCreator_fields: MemberFieldsSchema.default(
      'avatarHash,fullName,initials,username',
    ).exactOptional(),
    organization: z.stringbool().default(false).exactOptional(),
    organization_fields: OrganizationFieldsSchema.default('displayName').exactOptional(),
  }),
  response: z.xor([NotificationSchema]),
})

export const putNotificationsIdHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
  query: z.object({ unread: z.stringbool().exactOptional() }),
  response: z.xor([NotificationSchema]),
})

export const getNotificationsIdFieldHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema, field: NotificationFieldsSchema }),
  response: z.xor([NotificationSchema]),
})

export const postNotificationsAllReadHandler = defineHandler({
  query: z.object({
    read: z.stringbool().default(true).exactOptional(),
    ids: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(TrelloIDSchema),
      )
      .exactOptional(),
  }),
  response: z.xor([NotificationSchema]),
})

export const putNotificationsIdUnreadHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
  query: z.object({ value: z.string().exactOptional() }),
  response: z.xor([NotificationSchema]),
})

export const getNotificationsIdBoardHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
  query: z.object({ fields: BoardFieldsSchema.default('all').exactOptional() }),
  response: z.xor([BoardSchema]),
})

export const getNotificationsIdCardHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
  query: z.object({ fields: CardFieldsSchema.default('all').exactOptional() }),
  response: z.xor([CardSchema]),
})

export const getNotificationsIdListHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
  query: z.object({ fields: ListFieldsSchema.default('all').exactOptional() }),
  response: z.xor([TrelloListSchema]),
})

export const getNotificationsIdMemberHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
  query: z.object({ fields: MemberFieldsSchema.default('all').exactOptional() }),
  response: z.xor([MemberSchema]),
})

export const getNotificationsIdMemberCreatorHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
  query: z.object({ fields: MemberFieldsSchema.default('all').exactOptional() }),
  response: z.xor([MemberSchema]),
})

export const getNotificationsIdOrganizationHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
  query: z.object({ fields: OrganizationFieldsSchema.default('all').exactOptional() }),
  response: z.xor([OrganizationSchema]),
})

export const postOrganizationsHandler = defineHandler({
  query: z.object({
    displayName: z.string(),
    desc: z.string().exactOptional(),
    name: z.string().min(3).exactOptional(),
    website: z.url().exactOptional(),
  }),
  response: z.xor([OrganizationSchema]),
})

export const getOrganizationsIdHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
  response: OrganizationSchema,
})

export const putOrganizationsIdHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
  query: z.object({
    name: z.string().exactOptional(),
    displayName: z.string().exactOptional(),
    desc: z.string().exactOptional(),
    website: z.string().exactOptional(),
    'prefs/associatedDomain': z.string().exactOptional(),
    'prefs/externalMembersDisabled': z.stringbool().exactOptional(),
    'prefs/googleAppsVersion': z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .exactOptional(),
    'prefs/boardVisibilityRestrict/org': z.string().exactOptional(),
    'prefs/boardVisibilityRestrict/private': z.string().exactOptional(),
    'prefs/boardVisibilityRestrict/public': z.string().exactOptional(),
    'prefs/orgInviteRestrict': z.string().exactOptional(),
    'prefs/permissionLevel': z.string().exactOptional(),
  }),
  response: OrganizationSchema,
})

export const deleteOrganizationsIdHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
})

export const getOrganizationsIdFieldHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema, field: OrganizationFieldsSchema }),
  response: OrganizationSchema,
})

export const getOrganizationsIdActionsHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
  response: z.array(ActionSchema),
})

export const getOrganizationsIdBoardsHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
  query: z.object({
    filter: z
      .enum(['all', 'open', 'closed', 'members', 'organization', 'public'])
      .default('all')
      .exactOptional(),
    fields: BoardFieldsSchema.default('all').exactOptional(),
  }),
  response: z.array(z.xor([BoardSchema])),
})

export const getOrganizationsIdExportsHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
  response: z.array(ExportSchema),
})

export const postOrganizationsIdExportsHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
  query: z.object({ attachments: z.stringbool().default(true).exactOptional() }),
  response: ExportSchema,
})

export const getOrganizationsIdMembersHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
  response: z.array(z.xor([MemberSchema])),
})

export const putOrganizationsIdMembersHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
  query: z.object({
    email: z.email(),
    fullName: z.string().min(1),
    type: z.enum(['admin', 'normal']).default('normal').exactOptional(),
  }),
})

export const getOrganizationsIdMembershipsHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
  query: z.object({
    filter: z
      .enum(['all', 'active', 'admin', 'deactivated', 'me', 'normal'])
      .default('all')
      .exactOptional(),
    member: z.stringbool().default(false).exactOptional(),
  }),
  response: z.array(z.xor([MembershipsSchema])),
})

export const getOrganizationsIdMembershipsIdMembershipHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema, idMembership: TrelloIDSchema }),
  query: z.object({ member: z.stringbool().default(false).exactOptional() }),
  response: z.xor([MembershipsSchema]),
})

export const getOrganizationsIdPluginDataHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
  response: z.array(z.xor([PluginDataSchema])),
})

export const getOrganizationsIdTagsHandler = defineHandler({
  param: z.object({ id: z.union([z.string(), TrelloIDSchema]) }),
  response: z.array(z.xor([TagSchema])),
})

export const postOrganizationsIdTagsHandler = defineHandler({
  param: z.object({ id: z.union([z.string(), TrelloIDSchema]) }),
  response: z.xor([TagSchema]),
})

export const putOrganizationsIdMembersIdMemberHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema, idMember: z.union([z.string(), TrelloIDSchema]) }),
  query: z.object({ type: z.enum(['admin', 'normal']) }),
  response: z.xor([MemberSchema]),
})

export const deleteOrganizationsIdMembersIdMemberHandler = defineHandler({
  param: z.object({
    id: z.union([TrelloIDSchema, z.string().meta({ description: 'Name of the organization' })]),
    idMember: TrelloIDSchema,
  }),
})

export const putOrganizationsIdMembersIdMemberDeactivatedHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema, idMember: z.union([TrelloIDSchema, z.string()]) }),
  query: z.object({ value: z.stringbool() }),
})

export const postOrganizationsIdLogoHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
  query: z.object({ file: z.file().exactOptional() }),
  response: z.xor([OrganizationSchema]),
})

export const deleteOrganizationsIdLogoHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
})

export const deleteOrganizationsIdMembersIdMemberAllHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema, idMember: TrelloIDSchema }),
})

export const deleteOrganizationsIdPrefsAssociatedDomainHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
})

export const deleteOrganizationsIdPrefsOrgInviteRestrictHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
})

export const deleteOrganizationsIdTagsIdTagHandler = defineHandler({
  param: z.object({ id: z.string(), idTag: z.string() }),
})

export const getOrganizationsIdNewBillableGuestsIdBoardHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema, idBoard: TrelloIDSchema }),
})

export const getPluginsIdIndexHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
  response: PluginSchema,
})

export const putPluginsIdIndexHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
  response: PluginSchema,
})

export const postPluginsIdPluginListingsHandler = defineHandler({
  param: z.object({ idPlugin: TrelloIDSchema }),
  json: z.object({
    description: z
      .string()
      .meta({ description: 'The description to show for the given locale' })
      .exactOptional(),
    locale: z
      .string()
      .meta({ description: 'The locale that this listing should be displayed for.' })
      .exactOptional(),
    overview: z
      .string()
      .meta({ description: 'The overview to show for the given locale.' })
      .exactOptional(),
    name: z.string().meta({ description: 'The name to use for the given locale.' }).exactOptional(),
  }),
  response: PluginListingSchema,
})

export const getPluginsIdComplianceMemberPrivacyHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
})

export const putPluginsIdPluginListingsIdListingHandler = defineHandler({
  param: z.object({ idPlugin: TrelloIDSchema, idListing: TrelloIDSchema }),
  json: z.object({
    description: z
      .string()
      .meta({ description: 'The description to show for the given locale' })
      .exactOptional(),
    locale: z
      .string()
      .meta({ description: 'The locale that this listing should be displayed for.' })
      .exactOptional(),
    overview: z
      .string()
      .meta({ description: 'The overview to show for the given locale.' })
      .exactOptional(),
    name: z.string().meta({ description: 'The name to use for the given locale.' }).exactOptional(),
  }),
  response: PluginListingSchema,
})

export const getSearchHandler = defineHandler({
  query: z.object({
    query: z.string().min(1).max(16834),
    idBoards: z.union([z.literal('mine'), TrelloIDSchema]).exactOptional(),
    idOrganizations: z.string().exactOptional(),
    idCards: z.string().exactOptional(),
    modelTypes: z.string().default('all').exactOptional(),
    board_fields: z.string().default('name,idOrganization').exactOptional(),
    boards_limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(1000),
      )
      .default(10)
      .exactOptional(),
    board_organization: z.stringbool().default(false).exactOptional(),
    card_fields: z.string().default('all').exactOptional(),
    cards_limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.number().int().max(1000),
      )
      .default(10)
      .exactOptional(),
    cards_page: z
      .preprocess(
        (val) =>
          typeof val === 'string' && /^-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val)
            ? Number(val)
            : val,
        z.number().max(100),
      )
      .default(0)
      .exactOptional(),
    card_board: z.stringbool().default(false).exactOptional(),
    card_list: z.stringbool().default(false).exactOptional(),
    card_members: z.stringbool().default(false).exactOptional(),
    card_stickers: z.stringbool().default(false).exactOptional(),
    card_attachments: z.string().default('false').exactOptional(),
    organization_fields: z.string().default('name,displayName').exactOptional(),
    organizations_limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(10)
      .exactOptional(),
    member_fields: z
      .string()
      .default('avatarHash,fullName,initials,username,confirmed')
      .exactOptional(),
    members_limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .default(10)
      .exactOptional(),
    partial: z.stringbool().default(false).exactOptional(),
  }),
  response: z.array(z.xor([MemberSchema, CardSchema, BoardSchema, OrganizationSchema])),
})

export const getSearchMembersIndexHandler = defineHandler({
  query: z.object({
    query: z.string().min(1).max(16394),
    limit: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().max(20),
      )
      .default(8)
      .exactOptional(),
    idBoard: TrelloIDSchema.exactOptional(),
    idOrganization: TrelloIDSchema.exactOptional(),
    onlyOrgMembers: z.stringbool().default(false).exactOptional(),
  }),
  response: z.array(MemberSchema),
})

export const getTokensTokenHandler = defineHandler({
  param: z.object({ token: z.string() }),
  query: z.object({
    fields: TokenFieldsSchema.default('all').exactOptional(),
    webhooks: z.stringbool().default(false).exactOptional(),
  }),
  response: TokenSchema,
})

export const getTokensTokenMemberHandler = defineHandler({
  param: z.object({ token: z.string() }),
  query: z.object({ fields: MemberFieldsSchema.default('all').exactOptional() }),
  response: MemberSchema,
})

export const getTokensTokenWebhooksHandler = defineHandler({
  param: z.object({ token: z.string() }),
  response: z.array(WebhookSchema),
})

export const postTokensTokenWebhooksHandler = defineHandler({
  param: z.object({ token: z.string() }),
  query: z.object({
    description: z.string().exactOptional(),
    callbackURL: z.url(),
    idModel: TrelloIDSchema,
  }),
  response: WebhookSchema,
})

export const getTokensTokenWebhooksIdWebhookHandler = defineHandler({
  param: z.object({ token: z.string(), idWebhook: TrelloIDSchema }),
  response: WebhookSchema,
})

export const putTokensTokenWebhooksIdWebhookHandler = defineHandler({
  param: z.object({ token: z.string(), idWebhook: TrelloIDSchema }),
  query: z.object({
    description: z.string().exactOptional(),
    callbackURL: z.url().exactOptional(),
    idModel: TrelloIDSchema.exactOptional(),
  }),
})

export const deleteTokensTokenWebhooksIdWebhookHandler = defineHandler({
  param: z.object({ token: z.string(), idWebhook: TrelloIDSchema }),
})

export const deleteTokensTokenIndexHandler = defineHandler({
  param: z.object({ token: z.string() }),
})

export const postWebhooksIndexHandler = defineHandler({
  query: z.object({
    description: z.string().min(0).max(16384).exactOptional(),
    callbackURL: z.url(),
    idModel: TrelloIDSchema,
    active: z.stringbool().exactOptional(),
  }),
  response: WebhookSchema,
})

export const getWebhooksIdHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
  response: WebhookSchema,
})

export const putWebhooksIdHandler = defineHandler({
  param: z.object({ id: TrelloIDSchema }),
  query: z.object({
    description: z.string().min(0).max(16384).exactOptional(),
    callbackURL: z.url().exactOptional(),
    idModel: TrelloIDSchema.exactOptional(),
    active: z.stringbool().exactOptional(),
  }),
  response: WebhookSchema,
})

export const deleteWebhooksIdHandler = defineHandler({ param: z.object({ id: TrelloIDSchema }) })

export const getWebhooksIdFieldHandler = defineHandler({
  param: z.object({
    id: TrelloIDSchema,
    field: z.enum([
      'active',
      'callbackURL',
      'description',
      'idModel',
      'consecutiveFailures',
      'firstConsecutiveFailDate',
    ]),
  }),
})
