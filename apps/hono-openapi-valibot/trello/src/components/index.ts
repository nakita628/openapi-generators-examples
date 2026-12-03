import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const PosStringOrNumberSchema = v.pipe(
  v.union([
    v.picklist(['top', 'bottom']),
    v.pipe(
      v.pipe(v.number(), v.minValue(-3.4028234663852886e38), v.maxValue(3.4028234663852886e38)),
      v.metadata({ examples: [1293.5] }),
    ),
  ]),
  v.metadata({ ref: 'posStringOrNumber' }),
)

export type PosStringOrNumber = v.InferOutput<typeof PosStringOrNumberSchema>

export const APIKeySchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^[0-9a-fA-F]{32}$/)),
    v.metadata({ examples: ['0471642aefef5fa1fa76530ce1ba4c85'] }),
  ),
  v.metadata({ ref: 'APIKey' }),
)

export type APIKey = v.InferOutput<typeof APIKeySchema>

export const APITokenSchema = v.pipe(
  v.pipe(
    v.string(),
    v.metadata({ examples: ['9eb76d9a9d02b8dd40c2f3e5df18556c831d4d1fadbe2c45f8310e6c93b5c548'] }),
  ),
  v.metadata({ ref: 'APIToken' }),
)

export type APIToken = v.InferOutput<typeof APITokenSchema>

export const ActionFieldsSchema = v.pipe(
  v.picklist([
    'id',
    'idMemberCreator',
    'data',
    'type',
    'date',
    'limits',
    'display',
    'memberCreator',
  ]),
  v.metadata({ ref: 'ActionFields' }),
)

export type ActionFields = v.InferOutput<typeof ActionFieldsSchema>

export const TrelloIDSchema = v.pipe(
  v.pipe(
    v.pipe(v.string(), v.regex(/^[0-9a-fA-F]{24}$/)),
    v.metadata({ examples: ['5abbe4b7ddc1b351ef961414'] }),
  ),
  v.metadata({ ref: 'TrelloID' }),
)

export type TrelloID = v.InferOutput<typeof TrelloIDSchema>

export const ActionSchema = v.pipe(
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
  ),
  v.metadata({ ref: 'Action' }),
)

export type Action = v.InferOutput<typeof ActionSchema>

export const AttachmentFieldsSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'AttachmentFields' }),
)

export type AttachmentFields = v.InferOutput<typeof AttachmentFieldsSchema>

export const ColorSchema = v.pipe(
  v.nullable(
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
  ),
  v.metadata({ ref: 'Color' }),
)

export type Color = v.InferOutput<typeof ColorSchema>

export const AttachmentSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Attachment' }),
)

export type Attachment = v.InferOutput<typeof AttachmentSchema>

export const BlockedKeySchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'BlockedKey' }),
)

export type BlockedKey = v.InferOutput<typeof BlockedKeySchema>

export const BoardFieldsSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'BoardFields' }),
)

export type BoardFields = v.InferOutput<typeof BoardFieldsSchema>

export const CardAgingSchema = v.pipe(
  v.picklist(['pirate', 'regular']),
  v.metadata({ ref: 'CardAging' }),
)

export type CardAging = v.InferOutput<typeof CardAgingSchema>

export const ImageDescriptorSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ImageDescriptor' }),
)

export type ImageDescriptor = v.InferOutput<typeof ImageDescriptorSchema>

export const PrefsSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Prefs' }),
)

export type Prefs = v.InferOutput<typeof PrefsSchema>

export const LimitsObjectSchema = v.pipe(
  v.partial(
    v.object({
      status: v.picklist(['ok', 'warning']),
      disableAt: v.pipe(v.number(), v.metadata({ examples: [36000] })),
      warnAt: v.pipe(v.number(), v.metadata({ examples: [32400] })),
    }),
  ),
  v.metadata({ ref: 'LimitsObject' }),
)

export type LimitsObject = v.InferOutput<typeof LimitsObjectSchema>

export const LimitsSchema = v.pipe(
  v.partial(v.object({ attachments: v.partial(v.object({ perBoard: LimitsObjectSchema })) })),
  v.metadata({ ref: 'Limits' }),
)

export type Limits = v.InferOutput<typeof LimitsSchema>

export const BoardSchema = v.pipe(
  v.object({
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
  }),
  v.metadata({ ref: 'Board' }),
)

export type Board = v.InferOutput<typeof BoardSchema>

export const BoardBackgroundSchema = v.pipe(
  v.partial(v.object({ id: TrelloIDSchema })),
  v.metadata({ ref: 'BoardBackground' }),
)

export type BoardBackground = v.InferOutput<typeof BoardBackgroundSchema>

export const BoardStarsSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(TrelloIDSchema, v.metadata({ examples: ['585063850027165010be15a8'] })),
      idBoard: v.pipe(TrelloIDSchema, v.metadata({ examples: ['57f7df684f1ca8c2877162e0'] })),
      pos: v.pipe(v.pipe(v.number(), v.integer()), v.metadata({ examples: [32768] })),
    }),
  ),
  v.metadata({ ref: 'BoardStars' }),
)

export type BoardStars = v.InferOutput<typeof BoardStarsSchema>

export const ChannelSchema = v.pipe(
  v.pipe(v.literal('email'), v.metadata({ examples: ['email'] })),
  v.metadata({ ref: 'Channel' }),
)

export type Channel = v.InferOutput<typeof ChannelSchema>

export const CheckItemSchema = v.pipe(
  v.partial(
    v.object({
      idChecklist: v.pipe(TrelloIDSchema, v.metadata({ examples: ['5dc9b507756e182c76007621'] })),
      state: v.pipe(
        v.picklist(['complete', 'incomplete']),
        v.metadata({ examples: ['incomplete'] }),
      ),
      id: v.pipe(TrelloIDSchema, v.metadata({ examples: ['5dc9b509f02f4314edc4303a'] })),
      name: v.string(),
      nameData: v.pipe(v.nullable(v.string()), v.metadata({ examples: [null] })),
      pos: v.pipe(v.string(), v.metadata({ examples: [1673] })),
    }),
  ),
  v.metadata({ ref: 'CheckItem' }),
)

export type CheckItem = v.InferOutput<typeof CheckItemSchema>

export const ChecklistSchema = v.pipe(
  v.partial(v.object({ id: TrelloIDSchema })),
  v.metadata({ ref: 'Checklist' }),
)

export type Checklist = v.InferOutput<typeof ChecklistSchema>

export const LabelSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Label' }),
)

export type Label = v.InferOutput<typeof LabelSchema>

export const CardSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Card' }),
)

export type Card = v.InferOutput<typeof CardSchema>

export const CardFieldsSchema = v.pipe(
  v.pipe(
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
  ),
  v.metadata({ ref: 'CardFields' }),
)

export type CardFields = v.InferOutput<typeof CardFieldsSchema>

export const ClaimableOrganizationsSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'ClaimableOrganizations' }),
)

export type ClaimableOrganizations = v.InferOutput<typeof ClaimableOrganizationsSchema>

export const CustomEmojiSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'CustomEmoji' }),
)

export type CustomEmoji = v.InferOutput<typeof CustomEmojiSchema>

export const CustomFieldSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(TrelloIDSchema, v.metadata({ examples: ['5ab10be237846c43015f108e'] })),
      idModel: v.pipe(v.string(), v.metadata({ examples: ['586e8f681d4fe9b06a928307'] })),
      modelType: v.pipe(
        v.picklist(['card', 'board', 'member']),
        v.metadata({ examples: ['board'] }),
      ),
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
  ),
  v.metadata({ ref: 'CustomField' }),
)

export type CustomField = v.InferOutput<typeof CustomFieldSchema>

export const CustomFieldItemsSchema = v.pipe(
  v.partial(
    v.object({
      id: TrelloIDSchema,
      value: v.partial(
        v.object({ checked: v.pipe(v.string(), v.metadata({ examples: ['true'] })) }),
      ),
      idCustomField: v.pipe(TrelloIDSchema, v.metadata({ examples: ['5b080fd8017bd1653b5480fa'] })),
      idModel: v.pipe(TrelloIDSchema, v.metadata({ examples: ['5b080ff194611b41aaaa9570'] })),
      modelType: v.pipe(
        v.picklist(['card', 'board', 'member']),
        v.metadata({ examples: ['card'] }),
      ),
    }),
  ),
  v.metadata({ ref: 'CustomFieldItems' }),
)

export type CustomFieldItems = v.InferOutput<typeof CustomFieldItemsSchema>

export const CustomStickerSchema = v.pipe(
  v.partial(
    v.object({
      id: TrelloIDSchema,
      url: v.pipe(v.string(), v.url()),
      scaled: v.array(v.partial(v.object({ id: TrelloIDSchema }))),
    }),
  ),
  v.metadata({ ref: 'CustomSticker' }),
)

export type CustomSticker = v.InferOutput<typeof CustomStickerSchema>

export const EmojiSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Emoji' }),
)

export type Emoji = v.InferOutput<typeof EmojiSchema>

export const OrganizationPrefsSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'OrganizationPrefs' }),
)

export type OrganizationPrefs = v.InferOutput<typeof OrganizationPrefsSchema>

export const EnterpriseSchema = v.pipe(
  v.partial(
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
          loginUrl: v.pipe(
            v.nullable(v.pipe(v.string(), v.url())),
            v.metadata({ examples: [null] }),
          ),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'Enterprise' }),
)

export type Enterprise = v.InferOutput<typeof EnterpriseSchema>

export const EnterpriseAdminSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(TrelloIDSchema, v.metadata({ examples: ['5dced8665015383ed5ca248c'] })),
      fullName: v.pipe(v.string(), v.metadata({ examples: ['Bob Loblaw'] })),
      username: v.pipe(v.string(), v.metadata({ examples: ['bobloblaw'] })),
    }),
  ),
  v.metadata({ ref: 'EnterpriseAdmin' }),
)

export type EnterpriseAdmin = v.InferOutput<typeof EnterpriseAdminSchema>

export const EnterpriseAuditLogSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'EnterpriseAuditLog' }),
)

export type EnterpriseAuditLog = v.InferOutput<typeof EnterpriseAuditLogSchema>

export const ExportSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Export' }),
)

export type Export = v.InferOutput<typeof ExportSchema>

export const ViewFilterSchema = v.pipe(
  v.picklist(['all', 'closed', 'none', 'open']),
  v.metadata({ ref: 'ViewFilter' }),
)

export type ViewFilter = v.InferOutput<typeof ViewFilterSchema>

export const ListFieldsSchema = v.pipe(v.literal('id'), v.metadata({ ref: 'ListFields' }))

export type ListFields = v.InferOutput<typeof ListFieldsSchema>

export const TrelloListSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'TrelloList' }),
)

export type TrelloList = v.InferOutput<typeof TrelloListSchema>

export const MemberFieldsSchema = v.pipe(v.literal('id'), v.metadata({ ref: 'MemberFields' }))

export type MemberFields = v.InferOutput<typeof MemberFieldsSchema>

export const MembershipSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Membership' }),
)

export type Membership = v.InferOutput<typeof MembershipSchema>

export const MemberPrefsSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'MemberPrefs' }),
)

export type MemberPrefs = v.InferOutput<typeof MemberPrefsSchema>

export const MemberSchema = v.pipe(
  v.partial(
    v.object({
      id: TrelloIDSchema,
      activityBlocked: v.pipe(v.boolean(), v.metadata({ examples: [false] })),
      avatarHash: v.pipe(
        v.string(),
        v.metadata({ examples: ['fc8faaaee46666a4eb8b626c08933e16'] }),
      ),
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
  ),
  v.metadata({ ref: 'Member' }),
)

export type Member = v.InferOutput<typeof MemberSchema>

export const MembershipsSchema = v.pipe(
  v.pipe(v.partial(v.object({ id: TrelloIDSchema })), v.description('')),
  v.metadata({ ref: 'Memberships' }),
)

export type Memberships = v.InferOutput<typeof MembershipsSchema>

export const NotificationFieldsSchema = v.pipe(
  v.picklist([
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
  ]),
  v.metadata({ ref: 'NotificationFields' }),
)

export type NotificationFields = v.InferOutput<typeof NotificationFieldsSchema>

export const NotificationSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Notification' }),
)

export type Notification = v.InferOutput<typeof NotificationSchema>

export const NotificationChannelSettingsSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(v.string(), v.metadata({ examples: ['5dc591ac425f2a223aba0a8e'] })),
      idMember: v.pipe(TrelloIDSchema, v.metadata({ examples: ['5589c3ea49b40cedc28cf70e'] })),
      blockedKeys: v.array(BlockedKeySchema),
      channel: ChannelSchema,
    }),
  ),
  v.metadata({ ref: 'NotificationChannelSettings' }),
)

export type NotificationChannelSettings = v.InferOutput<typeof NotificationChannelSettingsSchema>

export const OrganizationFieldsSchema = v.pipe(
  v.picklist(['id', 'name']),
  v.metadata({ ref: 'OrganizationFields' }),
)

export type OrganizationFields = v.InferOutput<typeof OrganizationFieldsSchema>

export const OrganizationSchema = v.pipe(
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
  ),
  v.metadata({ ref: 'Organization' }),
)

export type Organization = v.InferOutput<typeof OrganizationSchema>

export const PendingOrganizationsSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'PendingOrganizations' }),
)

export type PendingOrganizations = v.InferOutput<typeof PendingOrganizationsSchema>

export const PluginSchema = v.pipe(
  v.partial(v.object({ id: TrelloIDSchema })),
  v.metadata({ ref: 'Plugin' }),
)

export type Plugin = v.InferOutput<typeof PluginSchema>

export const PluginDataSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'PluginData' }),
)

export type PluginData = v.InferOutput<typeof PluginDataSchema>

export const PluginListingSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'PluginListing' }),
)

export type PluginListing = v.InferOutput<typeof PluginListingSchema>

export const SavedSearchSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(TrelloIDSchema, v.metadata({ examples: ['5589b47349b40cedc28ceae2'] })),
      name: v.pipe(v.string(), v.metadata({ examples: ['My Cards'] })),
      query: v.pipe(v.string(), v.metadata({ examples: ['@me'] })),
      pos: v.pipe(PosStringOrNumberSchema, v.metadata({ examples: [1638] })),
    }),
  ),
  v.metadata({ ref: 'SavedSearch' }),
)

export type SavedSearch = v.InferOutput<typeof SavedSearchSchema>

export const TagSchema = v.pipe(
  v.partial(
    v.object({
      id: v.pipe(TrelloIDSchema, v.metadata({ examples: ['58dd6dcaf8b86744d3cb4cde'] })),
      name: v.pipe(v.string(), v.metadata({ examples: ['My Collection'] })),
    }),
  ),
  v.metadata({ ref: 'Tag' }),
)

export type Tag = v.InferOutput<typeof TagSchema>

export const TokenPermissionSchema = v.pipe(
  v.partial(
    v.object({
      idModel: v.union([TrelloIDSchema, v.literal('*')]),
      modelType: v.picklist(['board', 'member', 'organization', 'enterprise']),
      read: v.boolean(),
      write: v.boolean(),
    }),
  ),
  v.metadata({ ref: 'TokenPermission' }),
)

export type TokenPermission = v.InferOutput<typeof TokenPermissionSchema>

export const TokenFieldsSchema = v.pipe(
  v.picklist(['identifier', 'idMember', 'dateCreated', 'dateExpires', 'permissions']),
  v.metadata({ ref: 'TokenFields' }),
)

export type TokenFields = v.InferOutput<typeof TokenFieldsSchema>

export const TokenSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Token' }),
)

export type Token = v.InferOutput<typeof TokenSchema>

export const TransferrableOrganizationSchema = v.pipe(
  v.partial(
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
  v.metadata({ ref: 'TransferrableOrganization' }),
)

export type TransferrableOrganization = v.InferOutput<typeof TransferrableOrganizationSchema>

export const WebhookSchema = v.pipe(
  v.partial(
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
  ),
  v.metadata({ ref: 'Webhook' }),
)

export type Webhook = v.InferOutput<typeof WebhookSchema>

export const ErrorSchema = v.pipe(
  v.object({ code: v.string(), message: v.string() }),
  v.metadata({ ref: 'Error' }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const CFValueSchema = v.pipe(
  v.partial(v.object({ number: v.string() })),
  v.metadata({ ref: 'CFValue' }),
)

export type CFValue = v.InferOutput<typeof CFValueSchema>

export const CustomFieldItemValueSchema = v.pipe(
  v.partial(v.object({ value: v.object({}) })),
  v.metadata({ ref: 'customFieldItemValue' }),
)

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
  content: { 'application/json': { schema: resolver(ErrorSchema) } },
}
export const UnauthorizedResponse = {
  description: 'Unauthorized',
  content: { 'application/json': { schema: resolver(ErrorSchema) } },
}
