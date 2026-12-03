import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const RuleTagSchema = v.pipe(
  v.string(),
  v.description('A tag meant for the labeling of user provided rules.'),
  v.metadata({ examples: ['Non-retweeted coffee Tweets'] }),
)

export type RuleTag = v.InferOutput<typeof RuleTagSchema>

export const RuleValueSchema = v.pipe(
  v.string(),
  v.description('The filterlang value of the rule.'),
  v.metadata({ examples: ['coffee -is:retweet'] }),
)

export type RuleValue = v.InferOutput<typeof RuleValueSchema>

export const RuleNoIdSchema = v.pipe(
  v.object({ tag: v.optional(RuleTagSchema), value: RuleValueSchema }),
  v.description('A user-provided stream filtering rule.'),
)

export type RuleNoId = v.InferOutput<typeof RuleNoIdSchema>

export const AddRulesRequestSchema = v.pipe(
  v.object({ add: v.array(RuleNoIdSchema) }),
  v.description('A request to add a user-specified stream filtering rule.'),
)

export type AddRulesRequest = v.InferOutput<typeof AddRulesRequestSchema>

export const RuleIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)),
  v.description('Unique identifier of this rule.'),
  v.metadata({ examples: ['120897978112909812'] }),
)

export type RuleId = v.InferOutput<typeof RuleIdSchema>

export const DeleteRulesRequestSchema = v.pipe(
  v.object({
    delete: v.pipe(
      v.partial(
        v.object({
          ids: v.pipe(
            v.array(RuleIdSchema),
            v.description('IDs of all deleted user-specified stream filtering rules.'),
          ),
          values: v.pipe(
            v.array(RuleValueSchema),
            v.description('Values of all deleted user-specified stream filtering rules.'),
          ),
        }),
      ),
      v.description('IDs and values of all deleted user-specified stream filtering rules.'),
    ),
  }),
  v.description('A response from deleting user-specified stream filtering rules.'),
)

export type DeleteRulesRequest = v.InferOutput<typeof DeleteRulesRequestSchema>

export const AddOrDeleteRulesRequestSchema = v.union([
  AddRulesRequestSchema,
  DeleteRulesRequestSchema,
])

export type AddOrDeleteRulesRequest = v.InferOutput<typeof AddOrDeleteRulesRequestSchema>

export const RuleSchema = v.pipe(
  v.object({
    id: v.optional(RuleIdSchema),
    tag: v.optional(RuleTagSchema),
    value: RuleValueSchema,
  }),
  v.description('A user-provided stream filtering rule.'),
)

export type Rule = v.InferOutput<typeof RuleSchema>

export const ProblemSchema = v.pipe(
  v.object({
    detail: v.optional(v.string()),
    status: v.optional(v.pipe(v.number(), v.integer())),
    title: v.string(),
    type: v.string(),
  }),
  v.description(
    'An HTTP Problem Details object, as defined in IETF RFC 7807 (https://tools.ietf.org/html/rfc7807).',
  ),
)

export type Problem = v.InferOutput<typeof ProblemSchema>

export const NextTokenSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1)),
  v.description('The next token.'),
)

export type NextToken = v.InferOutput<typeof NextTokenSchema>

export const RulesRequestSummarySchema = v.union([
  v.pipe(
    v.object({
      created: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Number of user-specified stream filtering rules that were created.'),
        v.metadata({ examples: [1] }),
      ),
      invalid: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Number of invalid user-specified stream filtering rules.'),
        v.metadata({ examples: [1] }),
      ),
      not_created: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Number of user-specified stream filtering rules that were not created.'),
        v.metadata({ examples: [1] }),
      ),
      valid: v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('Number of valid user-specified stream filtering rules.'),
        v.metadata({ examples: [1] }),
      ),
    }),
    v.description(
      'A summary of the results of the addition of user-specified stream filtering rules.',
    ),
  ),
  v.object({
    deleted: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Number of user-specified stream filtering rules that were deleted.'),
    ),
    not_deleted: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Number of user-specified stream filtering rules that were not deleted.'),
    ),
  }),
])

export type RulesRequestSummary = v.InferOutput<typeof RulesRequestSummarySchema>

export const RulesResponseMetadataSchema = v.object({
  next_token: v.optional(NextTokenSchema),
  result_count: v.optional(
    v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('Number of Rules in result set.'),
    ),
  ),
  sent: v.string(),
  summary: v.optional(RulesRequestSummarySchema),
})

export type RulesResponseMetadata = v.InferOutput<typeof RulesResponseMetadataSchema>

export const AddOrDeleteRulesResponseSchema = v.pipe(
  v.object({
    data: v.optional(
      v.pipe(
        v.array(RuleSchema),
        v.description('All user-specified stream filtering rules that were created.'),
      ),
    ),
    errors: v.optional(v.pipe(v.array(ProblemSchema), v.minLength(1))),
    meta: RulesResponseMetadataSchema,
  }),
  v.description('A response from modifying user-specified stream filtering rules.'),
)

export type AddOrDeleteRulesResponse = v.InferOutput<typeof AddOrDeleteRulesResponseSchema>

export const AggregateSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  v.description('The sum of results returned in this response.'),
)

export type Aggregate = v.InferOutput<typeof AggregateSchema>

export const MediaHeightSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0)),
  v.description('The height of the media in pixels.'),
)

export type MediaHeight = v.InferOutput<typeof MediaHeightSchema>

export const MediaKeySchema = v.pipe(
  v.pipe(v.string(), v.regex(/^([0-9]+)_([0-9]+)$/)),
  v.description('The Media Key identifier for this attachment.'),
)

export type MediaKey = v.InferOutput<typeof MediaKeySchema>

export const MediaWidthSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(0)),
  v.description('The width of the media in pixels.'),
)

export type MediaWidth = v.InferOutput<typeof MediaWidthSchema>

export const MediaSchema = v.object({
  height: v.optional(MediaHeightSchema),
  media_key: v.optional(MediaKeySchema),
  type: v.string(),
  width: v.optional(MediaWidthSchema),
})

export type Media = v.InferOutput<typeof MediaSchema>

export const VariantSchema = v.partial(
  v.object({
    bit_rate: v.pipe(v.pipe(v.number(), v.integer()), v.description('The bit rate of the media.')),
    content_type: v.pipe(v.string(), v.description('The content type of the media.')),
    url: v.pipe(v.pipe(v.string(), v.url()), v.description('The url to the media.')),
  }),
)

export type Variant = v.InferOutput<typeof VariantSchema>

export const VariantsSchema = v.pipe(
  v.array(VariantSchema),
  v.description('An array of all available variants of the media.'),
)

export type Variants = v.InferOutput<typeof VariantsSchema>

export const AnimatedGifSchema = v.intersect([
  MediaSchema,
  v.partial(v.object({ preview_image_url: v.pipe(v.string(), v.url()), variants: VariantsSchema })),
])

export type AnimatedGif = v.InferOutput<typeof AnimatedGifSchema>

export const BlockUserMutationResponseSchema = v.partial(
  v.object({
    data: v.partial(v.object({ blocking: v.boolean() })),
    errors: v.pipe(v.array(ProblemSchema), v.minLength(1)),
  }),
)

export type BlockUserMutationResponse = v.InferOutput<typeof BlockUserMutationResponseSchema>

export const UserIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)),
  v.description(
    'Unique identifier of this User. This is returned as a string in order to avoid complications with languages and tools that cannot handle large integers.',
  ),
  v.metadata({ examples: ['2244994945'] }),
)

export type UserId = v.InferOutput<typeof UserIdSchema>

export const BlockUserRequestSchema = v.object({ target_user_id: UserIdSchema })

export type BlockUserRequest = v.InferOutput<typeof BlockUserRequestSchema>

export const TweetIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)),
  v.description(
    'Unique identifier of this Tweet. This is returned as a string in order to avoid complications with languages and tools that cannot handle large integers.',
  ),
  v.metadata({ examples: ['1346889436626259968'] }),
)

export type TweetId = v.InferOutput<typeof TweetIdSchema>

export const BookmarkAddRequestSchema = v.object({ tweet_id: TweetIdSchema })

export type BookmarkAddRequest = v.InferOutput<typeof BookmarkAddRequestSchema>

export const BookmarkMutationResponseSchema = v.partial(
  v.object({
    data: v.partial(v.object({ bookmarked: v.boolean() })),
    errors: v.pipe(v.array(ProblemSchema), v.minLength(1)),
  }),
)

export type BookmarkMutationResponse = v.InferOutput<typeof BookmarkMutationResponseSchema>

export const EntityIndicesInclusiveExclusiveSchema = v.pipe(
  v.object({
    end: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0)),
      v.description(
        'Index (zero-based) at which position this entity ends.  The index is exclusive.',
      ),
      v.metadata({ examples: [61] }),
    ),
    start: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0)),
      v.description(
        'Index (zero-based) at which position this entity starts.  The index is inclusive.',
      ),
      v.metadata({ examples: [50] }),
    ),
  }),
  v.description(
    'Represent a boundary range (start and end index) for a recognized entity (for example a hashtag or a mention). `start` must be smaller than `end`.  The start index is inclusive, the end index is exclusive.',
  ),
)

export type EntityIndicesInclusiveExclusive = v.InferOutput<
  typeof EntityIndicesInclusiveExclusiveSchema
>

export const CashtagFieldsSchema = v.pipe(
  v.object({ tag: v.pipe(v.string(), v.metadata({ examples: ['TWTR'] })) }),
  v.description(
    'Represent the portion of text recognized as a Cashtag, and its start and end position within the text.',
  ),
)

export type CashtagFields = v.InferOutput<typeof CashtagFieldsSchema>

export const CashtagEntitySchema = v.intersect([
  EntityIndicesInclusiveExclusiveSchema,
  CashtagFieldsSchema,
])

export type CashtagEntity = v.InferOutput<typeof CashtagEntitySchema>

export const ClientDisconnectedProblemSchema = v.pipe(
  ProblemSchema,
  v.description('Your client has gone away.'),
)

export type ClientDisconnectedProblem = v.InferOutput<typeof ClientDisconnectedProblemSchema>

export const ClientForbiddenProblemSchema = v.pipe(
  v.intersect([
    ProblemSchema,
    v.partial(
      v.object({
        reason: v.picklist(['official-client-forbidden', 'client-not-enrolled']),
        registration_url: v.pipe(v.string(), v.url()),
      }),
    ),
  ]),
  v.description('A problem that indicates your client is forbidden from making this request.'),
)

export type ClientForbiddenProblem = v.InferOutput<typeof ClientForbiddenProblemSchema>

export const CreatedAtSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.description('Creation time of the compliance job.'),
  v.metadata({ examples: ['2021-01-06T18:40:40.000Z'] }),
)

export type CreatedAt = v.InferOutput<typeof CreatedAtSchema>

export const DownloadExpirationSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.description('Expiration time of the download URL.'),
  v.metadata({ examples: ['2021-01-06T18:40:40.000Z'] }),
)

export type DownloadExpiration = v.InferOutput<typeof DownloadExpirationSchema>

export const DownloadUrlSchema = v.pipe(
  v.pipe(v.string(), v.url()),
  v.description('URL from which the user will retrieve their compliance results.'),
)

export type DownloadUrl = v.InferOutput<typeof DownloadUrlSchema>

export const JobIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)),
  v.description('Compliance Job ID.'),
  v.metadata({ examples: ['1372966999991541762'] }),
)

export type JobId = v.InferOutput<typeof JobIdSchema>

export const ComplianceJobNameSchema = v.pipe(
  v.pipe(v.string(), v.maxCodePoints(64)),
  v.description('User-provided name for a compliance job.'),
  v.metadata({ examples: ['my-job'] }),
)

export type ComplianceJobName = v.InferOutput<typeof ComplianceJobNameSchema>

export const ComplianceJobStatusSchema = v.pipe(
  v.picklist(['created', 'in_progress', 'failed', 'complete', 'expired']),
  v.description('Status of a compliance job.'),
)

export type ComplianceJobStatus = v.InferOutput<typeof ComplianceJobStatusSchema>

export const ComplianceJobTypeSchema = v.pipe(
  v.picklist(['tweets', 'users']),
  v.description('Type of compliance job to list.'),
)

export type ComplianceJobType = v.InferOutput<typeof ComplianceJobTypeSchema>

export const UploadExpirationSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.description('Expiration time of the upload URL.'),
  v.metadata({ examples: ['2021-01-06T18:40:40.000Z'] }),
)

export type UploadExpiration = v.InferOutput<typeof UploadExpirationSchema>

export const UploadUrlSchema = v.pipe(
  v.pipe(v.string(), v.url()),
  v.description('URL to which the user will upload their Tweet or user IDs.'),
)

export type UploadUrl = v.InferOutput<typeof UploadUrlSchema>

export const ComplianceJobSchema = v.object({
  created_at: CreatedAtSchema,
  download_expires_at: DownloadExpirationSchema,
  download_url: DownloadUrlSchema,
  id: JobIdSchema,
  name: v.optional(ComplianceJobNameSchema),
  status: ComplianceJobStatusSchema,
  type: ComplianceJobTypeSchema,
  upload_expires_at: UploadExpirationSchema,
  upload_url: UploadUrlSchema,
})

export type ComplianceJob = v.InferOutput<typeof ComplianceJobSchema>

export const ConflictProblemSchema = v.pipe(
  ProblemSchema,
  v.description('You cannot create a new job if one is already in progress.'),
)

export type ConflictProblem = v.InferOutput<typeof ConflictProblemSchema>

export const ConnectionExceptionProblemSchema = v.pipe(
  v.intersect([
    ProblemSchema,
    v.partial(
      v.object({
        connection_issue: v.picklist([
          'TooManyConnections',
          'ProvisioningSubscription',
          'RuleConfigurationIssue',
          'RulesInvalidIssue',
        ]),
      }),
    ),
  ]),
  v.description('A problem that indicates something is wrong with the connection.'),
)

export type ConnectionExceptionProblem = v.InferOutput<typeof ConnectionExceptionProblemSchema>

export const ContextAnnotationDomainFieldsSchema = v.pipe(
  v.object({
    description: v.optional(
      v.pipe(v.string(), v.description('Description of the context annotation domain.')),
    ),
    id: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)),
      v.description('The unique id for a context annotation domain.'),
    ),
    name: v.optional(v.pipe(v.string(), v.description('Name of the context annotation domain.'))),
  }),
  v.description('Represents the data for the context annotation domain.'),
)

export type ContextAnnotationDomainFields = v.InferOutput<
  typeof ContextAnnotationDomainFieldsSchema
>

export const ContextAnnotationEntityFieldsSchema = v.pipe(
  v.object({
    description: v.optional(
      v.pipe(v.string(), v.description('Description of the context annotation entity.')),
    ),
    id: v.pipe(
      v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)),
      v.description('The unique id for a context annotation entity.'),
    ),
    name: v.optional(v.pipe(v.string(), v.description('Name of the context annotation entity.'))),
  }),
  v.description('Represents the data for the context annotation entity.'),
)

export type ContextAnnotationEntityFields = v.InferOutput<
  typeof ContextAnnotationEntityFieldsSchema
>

export const ContextAnnotationSchema = v.pipe(
  v.object({
    domain: ContextAnnotationDomainFieldsSchema,
    entity: ContextAnnotationEntityFieldsSchema,
  }),
  v.description('Annotation inferred from the Tweet text.'),
)

export type ContextAnnotation = v.InferOutput<typeof ContextAnnotationSchema>

export const CountryCodeSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[A-Z]{2}$/)),
  v.description('A two-letter ISO 3166-1 alpha-2 country code.'),
  v.metadata({ examples: ['US'] }),
)

export type CountryCode = v.InferOutput<typeof CountryCodeSchema>

export const MediaIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)),
  v.description('The unique identifier of this Media.'),
  v.metadata({ examples: ['1146654567674912769'] }),
)

export type MediaId = v.InferOutput<typeof MediaIdSchema>

export const DmMediaAttachmentSchema = v.object({ media_id: MediaIdSchema })

export type DmMediaAttachment = v.InferOutput<typeof DmMediaAttachmentSchema>

export const DmAttachmentsSchema = v.pipe(
  v.array(DmMediaAttachmentSchema),
  v.description('Attachments to a DM Event.'),
)

export type DmAttachments = v.InferOutput<typeof DmAttachmentsSchema>

export const CreateAttachmentsMessageRequestSchema = v.object({
  attachments: DmAttachmentsSchema,
  text: v.optional(
    v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Text of the message.')),
  ),
})

export type CreateAttachmentsMessageRequest = v.InferOutput<
  typeof CreateAttachmentsMessageRequestSchema
>

export const CreateComplianceJobRequestSchema = v.pipe(
  v.object({
    name: v.optional(ComplianceJobNameSchema),
    resumable: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'If true, this endpoint will return a pre-signed URL with resumable uploads enabled.',
        ),
      ),
    ),
    type: v.pipe(v.picklist(['tweets', 'users']), v.description('Type of compliance job to list.')),
  }),
  v.description('A request to create a new batch compliance job.'),
)

export type CreateComplianceJobRequest = v.InferOutput<typeof CreateComplianceJobRequestSchema>

export const CreateComplianceJobResponseSchema = v.partial(
  v.object({ data: ComplianceJobSchema, errors: v.pipe(v.array(ProblemSchema), v.minLength(1)) }),
)

export type CreateComplianceJobResponse = v.InferOutput<typeof CreateComplianceJobResponseSchema>

export const CreateTextMessageRequestSchema = v.object({
  attachments: v.optional(DmAttachmentsSchema),
  text: v.pipe(v.pipe(v.string(), v.minCodePoints(1)), v.description('Text of the message.')),
})

export type CreateTextMessageRequest = v.InferOutput<typeof CreateTextMessageRequestSchema>

export const CreateMessageRequestSchema = v.union([
  CreateTextMessageRequestSchema,
  CreateAttachmentsMessageRequestSchema,
])

export type CreateMessageRequest = v.InferOutput<typeof CreateMessageRequestSchema>

export const DmParticipantsSchema = v.pipe(
  v.pipe(v.array(UserIdSchema), v.minLength(2), v.maxLength(49)),
  v.description('Participants for the DM Conversation.'),
)

export type DmParticipants = v.InferOutput<typeof DmParticipantsSchema>

export const CreateDmConversationRequestSchema = v.strictObject({
  conversation_type: v.pipe(
    v.literal('Group'),
    v.description('The conversation type that is being created.'),
  ),
  message: CreateMessageRequestSchema,
  participant_ids: DmParticipantsSchema,
})

export type CreateDmConversationRequest = v.InferOutput<typeof CreateDmConversationRequestSchema>

export const DmConversationIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^([0-9]{1,19}-[0-9]{1,19}|[0-9]{15,19})$/)),
  v.description(
    "Unique identifier of a DM conversation. This can either be a numeric string, or a pair of numeric strings separated by a '-' character in the case of one-on-one DM Conversations.",
  ),
  v.metadata({ examples: ['123123123-456456456'] }),
)

export type DmConversationId = v.InferOutput<typeof DmConversationIdSchema>

export const DmEventIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)),
  v.description('Unique identifier of a DM Event.'),
  v.metadata({ examples: ['1146654567674912769'] }),
)

export type DmEventId = v.InferOutput<typeof DmEventIdSchema>

export const CreateDmEventResponseSchema = v.partial(
  v.object({
    data: v.object({ dm_conversation_id: DmConversationIdSchema, dm_event_id: DmEventIdSchema }),
    errors: v.pipe(v.array(ProblemSchema), v.minLength(1)),
  }),
)

export type CreateDmEventResponse = v.InferOutput<typeof CreateDmEventResponseSchema>

export const DisallowedResourceProblemSchema = v.pipe(
  v.intersect([
    ProblemSchema,
    v.object({
      resource_id: v.string(),
      resource_type: v.picklist(['user', 'tweet', 'media', 'list', 'space']),
      section: v.picklist(['data', 'includes']),
    }),
  ]),
  v.description(
    'A problem that indicates that the resource requested violates the precepts of this API.',
  ),
)

export type DisallowedResourceProblem = v.InferOutput<typeof DisallowedResourceProblemSchema>

export const DmEventSchema = v.object({
  attachments: v.optional(
    v.pipe(
      v.partial(
        v.object({
          card_ids: v.pipe(
            v.pipe(v.array(v.string()), v.minLength(1)),
            v.description('A list of card IDs (if cards are attached).'),
          ),
          media_keys: v.pipe(
            v.pipe(v.array(MediaKeySchema), v.minLength(1)),
            v.description(
              'A list of Media Keys for each one of the media attachments (if media are attached).',
            ),
          ),
        }),
      ),
      v.description('Specifies the type of attachments (if any) present in this DM.'),
    ),
  ),
  created_at: v.optional(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
  ),
  dm_conversation_id: v.optional(DmConversationIdSchema),
  event_type: v.pipe(v.string(), v.metadata({ examples: ['MessageCreate'] })),
  id: DmEventIdSchema,
  participant_ids: v.optional(
    v.pipe(
      v.pipe(v.array(UserIdSchema), v.minLength(1)),
      v.description(
        'A list of participants for a ParticipantsJoin or ParticipantsLeave event_type.',
      ),
    ),
  ),
  referenced_tweets: v.optional(
    v.pipe(
      v.pipe(v.array(v.object({ id: TweetIdSchema })), v.minLength(1)),
      v.description('A list of Tweets this DM refers to.'),
    ),
  ),
  sender_id: v.optional(UserIdSchema),
  text: v.optional(v.string()),
})

export type DmEvent = v.InferOutput<typeof DmEventSchema>

export const DuplicateRuleProblemSchema = v.pipe(
  v.intersect([ProblemSchema, v.partial(v.object({ id: v.string(), value: v.string() }))]),
  v.description('The rule you have submitted is a duplicate.'),
)

export type DuplicateRuleProblem = v.InferOutput<typeof DuplicateRuleProblemSchema>

export const EndSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.description('The end time of the bucket.'),
)

export type End = v.InferOutput<typeof EndSchema>

export const EntityIndicesInclusiveInclusiveSchema = v.pipe(
  v.object({
    end: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0)),
      v.description(
        'Index (zero-based) at which position this entity ends.  The index is inclusive.',
      ),
      v.metadata({ examples: [61] }),
    ),
    start: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(0)),
      v.description(
        'Index (zero-based) at which position this entity starts.  The index is inclusive.',
      ),
      v.metadata({ examples: [50] }),
    ),
  }),
  v.description(
    'Represent a boundary range (start and end index) for a recognized entity (for example a hashtag or a mention). `start` must be smaller than `end`.  The start index is inclusive, the end index is inclusive.',
  ),
)

export type EntityIndicesInclusiveInclusive = v.InferOutput<
  typeof EntityIndicesInclusiveInclusiveSchema
>

export const ErrorSchema = v.object({
  code: v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  message: v.string(),
})

export type Error = v.InferOutput<typeof ErrorSchema>

export const PlaceIdSchema = v.pipe(
  v.string(),
  v.description('The identifier for this place.'),
  v.metadata({ examples: ['f7eb2fa2fea288b1'] }),
)

export type PlaceId = v.InferOutput<typeof PlaceIdSchema>

export const PositionSchema = v.pipe(
  v.pipe(v.array(v.number()), v.length(2)),
  v.description(
    'A [GeoJson Position](https://tools.ietf.org/html/rfc7946#section-3.1.1) in the format `[longitude,latitude]`.',
  ),
  v.metadata({ examples: [[-105.18816086351444, 40.247749999999996]] }),
)

export type Position = v.InferOutput<typeof PositionSchema>

export const PointSchema = v.pipe(
  v.object({
    coordinates: PositionSchema,
    type: v.pipe(v.literal('Point'), v.metadata({ examples: ['Point'] })),
  }),
  v.description(
    'A [GeoJson Point](https://tools.ietf.org/html/rfc7946#section-3.1.2) geometry object.',
  ),
)

export type Point = v.InferOutput<typeof PointSchema>

export const GeoSchema = v.object({
  bbox: v.pipe(
    v.pipe(v.array(v.pipe(v.number(), v.minValue(-180), v.maxValue(180))), v.length(4)),
    v.metadata({ examples: [[-105.193475, 39.60973, -105.053164, 39.761974]] }),
  ),
  geometry: v.optional(PointSchema),
  properties: v.object({}),
  type: v.literal('Feature'),
})

export type Geo = v.InferOutput<typeof GeoSchema>

export const PlaceTypeSchema = v.pipe(
  v.picklist(['poi', 'neighborhood', 'city', 'admin', 'country', 'unknown']),
  v.metadata({ examples: ['city'] }),
)

export type PlaceType = v.InferOutput<typeof PlaceTypeSchema>

export const PlaceSchema = v.object({
  contained_within: v.optional(v.pipe(v.array(PlaceIdSchema), v.minLength(1))),
  country: v.optional(
    v.pipe(
      v.string(),
      v.description('The full name of the county in which this place exists.'),
      v.metadata({ examples: ['United States'] }),
    ),
  ),
  country_code: v.optional(CountryCodeSchema),
  full_name: v.pipe(
    v.string(),
    v.description('The full name of this place.'),
    v.metadata({ examples: ['Lakewood, CO'] }),
  ),
  geo: v.optional(GeoSchema),
  id: PlaceIdSchema,
  name: v.optional(
    v.pipe(
      v.string(),
      v.description('The human readable name of this place.'),
      v.metadata({ examples: ['Lakewood'] }),
    ),
  ),
  place_type: v.optional(PlaceTypeSchema),
})

export type Place = v.InferOutput<typeof PlaceSchema>

export const PollIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)),
  v.description('Unique identifier of this poll.'),
  v.metadata({ examples: ['1365059861688410112'] }),
)

export type PollId = v.InferOutput<typeof PollIdSchema>

export const PollOptionLabelSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(25)),
  v.description('The text of a poll choice.'),
)

export type PollOptionLabel = v.InferOutput<typeof PollOptionLabelSchema>

export const PollOptionSchema = v.pipe(
  v.object({
    label: PollOptionLabelSchema,
    position: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Position of this choice in the poll.'),
    ),
    votes: v.pipe(
      v.pipe(v.number(), v.integer()),
      v.description('Number of users who voted for this choice.'),
    ),
  }),
  v.description('Describes a choice in a Poll object.'),
)

export type PollOption = v.InferOutput<typeof PollOptionSchema>

export const PollSchema = v.pipe(
  v.object({
    duration_minutes: v.optional(
      v.pipe(
        v.number(),
        v.integer(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(5),
        v.maxValue(10080),
      ),
    ),
    end_datetime: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    id: PollIdSchema,
    options: v.pipe(v.array(PollOptionSchema), v.minLength(2), v.maxLength(4)),
    voting_status: v.optional(v.picklist(['open', 'closed'])),
  }),
  v.description('Represent a Poll attached to a Tweet.'),
)

export type Poll = v.InferOutput<typeof PollSchema>

export const TopicIdSchema = v.pipe(v.string(), v.description('Unique identifier of this Topic.'))

export type TopicId = v.InferOutput<typeof TopicIdSchema>

export const TopicSchema = v.pipe(
  v.object({
    description: v.optional(
      v.pipe(
        v.string(),
        v.description('The description of the given topic.'),
        v.metadata({ examples: ['All about technology'] }),
      ),
    ),
    id: TopicIdSchema,
    name: v.pipe(
      v.string(),
      v.description('The name of the given topic.'),
      v.metadata({ examples: ['Technology'] }),
    ),
  }),
  v.description('The topic of a Space, as selected by its creator.'),
)

export type Topic = v.InferOutput<typeof TopicSchema>

export const HashtagFieldsSchema = v.pipe(
  v.object({
    tag: v.pipe(
      v.string(),
      v.description('The text of the Hashtag.'),
      v.metadata({ examples: ['MondayMotivation'] }),
    ),
  }),
  v.description(
    'Represent the portion of text recognized as a Hashtag, and its start and end position within the text.',
  ),
)

export type HashtagFields = v.InferOutput<typeof HashtagFieldsSchema>

export const HashtagEntitySchema = v.intersect([
  EntityIndicesInclusiveExclusiveSchema,
  HashtagFieldsSchema,
])

export type HashtagEntity = v.InferOutput<typeof HashtagEntitySchema>

export const UserNameSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[A-Za-z0-9_]{1,15}$/)),
  v.description('The Twitter handle (screen name) of this user.'),
)

export type UserName = v.InferOutput<typeof UserNameSchema>

export const MentionFieldsSchema = v.pipe(
  v.object({ id: v.optional(UserIdSchema), username: UserNameSchema }),
  v.description(
    'Represent the portion of text recognized as a User mention, and its start and end position within the text.',
  ),
)

export type MentionFields = v.InferOutput<typeof MentionFieldsSchema>

export const MentionEntitySchema = v.intersect([
  EntityIndicesInclusiveExclusiveSchema,
  MentionFieldsSchema,
])

export type MentionEntity = v.InferOutput<typeof MentionEntitySchema>

export const UrlSchema = v.pipe(
  v.pipe(v.string(), v.url()),
  v.description('A validly formatted URL.'),
  v.metadata({ examples: ['https://developer.twitter.com/en/docs/twitter-api'] }),
)

export type Url = v.InferOutput<typeof UrlSchema>

export const UrlImageSchema = v.pipe(
  v.partial(v.object({ height: MediaHeightSchema, url: UrlSchema, width: MediaWidthSchema })),
  v.description('Represent the information for the URL image.'),
)

export type UrlImage = v.InferOutput<typeof UrlImageSchema>

export const HttpStatusCodeSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(100), v.maxValue(599)),
  v.description('HTTP Status Code.'),
)

export type HttpStatusCode = v.InferOutput<typeof HttpStatusCodeSchema>

export const UrlFieldsSchema = v.pipe(
  v.object({
    description: v.optional(
      v.pipe(
        v.string(),
        v.description('Description of the URL landing page.'),
        v.metadata({ examples: ['This is a description of the website.'] }),
      ),
    ),
    display_url: v.optional(
      v.pipe(
        v.string(),
        v.description('The URL as displayed in the Twitter client.'),
        v.metadata({ examples: ['twittercommunity.com/t/introducing-…'] }),
      ),
    ),
    expanded_url: v.optional(UrlSchema),
    images: v.optional(v.pipe(v.array(UrlImageSchema), v.minLength(1))),
    media_key: v.optional(MediaKeySchema),
    status: v.optional(HttpStatusCodeSchema),
    title: v.optional(
      v.pipe(
        v.string(),
        v.description('Title of the page the URL points to.'),
        v.metadata({ examples: ['Introducing the v2 follow lookup endpoints'] }),
      ),
    ),
    unwound_url: v.optional(
      v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('Fully resolved url.'),
        v.metadata({
          examples: [
            'https://twittercommunity.com/t/introducing-the-v2-follow-lookup-endpoints/147118',
          ],
        }),
      ),
    ),
    url: UrlSchema,
  }),
  v.description('Represent the portion of text recognized as a URL.'),
)

export type UrlFields = v.InferOutput<typeof UrlFieldsSchema>

export const UrlEntitySchema = v.pipe(
  v.intersect([EntityIndicesInclusiveExclusiveSchema, UrlFieldsSchema]),
  v.description(
    'Represent the portion of text recognized as a URL, and its start and end position within the text.',
  ),
)

export type UrlEntity = v.InferOutput<typeof UrlEntitySchema>

export const FullTextEntitiesSchema = v.partial(
  v.object({
    annotations: v.pipe(
      v.array(
        v.pipe(
          v.intersect([
            EntityIndicesInclusiveInclusiveSchema,
            v.pipe(
              v.partial(
                v.object({
                  normalized_text: v.pipe(
                    v.string(),
                    v.description('Text used to determine annotation.'),
                    v.metadata({ examples: ['Barack Obama'] }),
                  ),
                  probability: v.pipe(
                    v.pipe(v.number(), v.minValue(0), v.maxValue(1)),
                    v.description('Confidence factor for annotation type.'),
                  ),
                  type: v.pipe(
                    v.string(),
                    v.description('Annotation type.'),
                    v.metadata({ examples: ['Person'] }),
                  ),
                }),
              ),
              v.description('Represents the data for the annotation.'),
            ),
          ]),
          v.description('Annotation for entities based on the Tweet text.'),
        ),
      ),
      v.minLength(1),
    ),
    cashtags: v.pipe(v.array(CashtagEntitySchema), v.minLength(1)),
    hashtags: v.pipe(v.array(HashtagEntitySchema), v.minLength(1)),
    mentions: v.pipe(v.array(MentionEntitySchema), v.minLength(1)),
    urls: v.pipe(v.array(UrlEntitySchema), v.minLength(1)),
  }),
)

export type FullTextEntities = v.InferOutput<typeof FullTextEntitiesSchema>

export const ReplySettingsSchema = v.pipe(
  v.picklist(['everyone', 'mentionedUsers', 'following', 'other']),
  v.description(
    'Shows who can reply a Tweet. Fields returned are everyone, mentioned_users, and following.',
  ),
)

export type ReplySettings = v.InferOutput<typeof ReplySettingsSchema>

export const TweetTextSchema = v.pipe(
  v.string(),
  v.description('The content of the Tweet.'),
  v.metadata({
    examples: [
      'Learn how to use the user Tweet timeline and user mention timeline endpoints in the Twitter API v2 to explore Tweet\\u2026 https:\\/\\/t.co\\/56a0vZUx7i',
    ],
  }),
)

export type TweetText = v.InferOutput<typeof TweetTextSchema>

export const TweetWithheldSchema = v.pipe(
  v.object({
    copyright: v.pipe(
      v.boolean(),
      v.description(
        'Indicates if the content is being withheld for on the basis of copyright infringement.',
      ),
    ),
    country_codes: v.pipe(
      v.pipe(
        v.array(CountryCodeSchema),
        v.minLength(1),
        v.check((input) => new Set(input).size === input.length),
      ),
      v.description('Provides a list of countries where this content is not available.'),
    ),
    scope: v.optional(
      v.pipe(
        v.picklist(['tweet', 'user']),
        v.description('Indicates whether the content being withheld is the `tweet` or a `user`.'),
      ),
    ),
  }),
  v.description(
    'Indicates withholding details for [withheld content](https://help.twitter.com/en/rules-and-policies/tweet-withheld-by-country).',
  ),
)

export type TweetWithheld = v.InferOutput<typeof TweetWithheldSchema>

export const TweetSchema = v.pipe(
  v.object({
    attachments: v.optional(
      v.pipe(
        v.partial(
          v.object({
            media_keys: v.pipe(
              v.pipe(v.array(MediaKeySchema), v.minLength(1)),
              v.description(
                'A list of Media Keys for each one of the media attachments (if media are attached).',
              ),
            ),
            poll_ids: v.pipe(
              v.pipe(v.array(PollIdSchema), v.minLength(1)),
              v.description('A list of poll IDs (if polls are attached).'),
            ),
          }),
        ),
        v.description('Specifies the type of attachments (if any) present in this Tweet.'),
      ),
    ),
    author_id: v.optional(UserIdSchema),
    context_annotations: v.optional(v.pipe(v.array(ContextAnnotationSchema), v.minLength(1))),
    conversation_id: v.optional(TweetIdSchema),
    created_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Creation time of the Tweet.'),
        v.metadata({ examples: ['2021-01-06T18:40:40.000Z'] }),
      ),
    ),
    edit_controls: v.optional(
      v.object({
        editable_until: v.pipe(
          v.pipe(
            v.string(),
            v.regex(
              /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
            ),
          ),
          v.description('Time when Tweet is no longer editable.'),
          v.metadata({ examples: ['2021-01-06T18:40:40.000Z'] }),
        ),
        edits_remaining: v.pipe(
          v.pipe(v.number(), v.integer()),
          v.description('Number of times this Tweet can be edited.'),
        ),
        is_edit_eligible: v.pipe(
          v.boolean(),
          v.description('Indicates if this Tweet is eligible to be edited.'),
          v.metadata({ examples: [false] }),
        ),
      }),
    ),
    edit_history_tweet_ids: v.pipe(
      v.pipe(v.array(TweetIdSchema), v.minLength(1)),
      v.description('A list of Tweet Ids in this Tweet chain.'),
    ),
    entities: v.optional(FullTextEntitiesSchema),
    geo: v.optional(
      v.pipe(
        v.partial(v.object({ coordinates: PointSchema, place_id: PlaceIdSchema })),
        v.description('The location tagged on the Tweet, if the user provided one.'),
      ),
    ),
    id: TweetIdSchema,
    in_reply_to_user_id: v.optional(UserIdSchema),
    lang: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'Language of the Tweet, if detected by Twitter. Returned as a BCP47 language tag.',
        ),
        v.metadata({ examples: ['en'] }),
      ),
    ),
    non_public_metrics: v.optional(
      v.pipe(
        v.partial(
          v.object({
            impression_count: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description('Number of times this Tweet has been viewed.'),
            ),
          }),
        ),
        v.description('Nonpublic engagement metrics for the Tweet at the time of the request.'),
      ),
    ),
    organic_metrics: v.optional(
      v.pipe(
        v.object({
          impression_count: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of times this Tweet has been viewed.'),
          ),
          like_count: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of times this Tweet has been liked.'),
          ),
          reply_count: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of times this Tweet has been replied to.'),
          ),
          retweet_count: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of times this Tweet has been Retweeted.'),
          ),
        }),
        v.description(
          'Organic nonpublic engagement metrics for the Tweet at the time of the request.',
        ),
      ),
    ),
    possibly_sensitive: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          'Indicates if this Tweet contains URLs marked as sensitive, for example content suitable for mature audiences.',
        ),
        v.metadata({ examples: [false] }),
      ),
    ),
    promoted_metrics: v.optional(
      v.pipe(
        v.partial(
          v.object({
            impression_count: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description('Number of times this Tweet has been viewed.'),
            ),
            like_count: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description('Number of times this Tweet has been liked.'),
            ),
            reply_count: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description('Number of times this Tweet has been replied to.'),
            ),
            retweet_count: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description('Number of times this Tweet has been Retweeted.'),
            ),
          }),
        ),
        v.description(
          'Promoted nonpublic engagement metrics for the Tweet at the time of the request.',
        ),
      ),
    ),
    public_metrics: v.optional(
      v.pipe(
        v.object({
          impression_count: v.pipe(
            v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
            v.description('Number of times this Tweet has been viewed.'),
          ),
          like_count: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of times this Tweet has been liked.'),
          ),
          quote_count: v.optional(
            v.pipe(
              v.pipe(v.number(), v.integer()),
              v.description('Number of times this Tweet has been quoted.'),
            ),
          ),
          reply_count: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of times this Tweet has been replied to.'),
          ),
          retweet_count: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of times this Tweet has been Retweeted.'),
          ),
        }),
        v.description('Engagement metrics for the Tweet at the time of the request.'),
      ),
    ),
    referenced_tweets: v.optional(
      v.pipe(
        v.pipe(
          v.array(
            v.object({
              id: TweetIdSchema,
              type: v.picklist(['retweeted', 'quoted', 'replied_to']),
            }),
          ),
          v.minLength(1),
        ),
        v.description(
          'A list of Tweets this Tweet refers to. For example, if the parent Tweet is a Retweet, a Quoted Tweet or a Reply, it will include the related Tweet referenced to by its parent.',
        ),
      ),
    ),
    reply_settings: v.optional(ReplySettingsSchema),
    source: v.optional(v.pipe(v.string(), v.description('This is deprecated.'))),
    text: TweetTextSchema,
    withheld: v.optional(TweetWithheldSchema),
  }),
  v.metadata({
    examples: [
      {
        author_id: '2244994945',
        created_at: 'Wed Jan 06 18:40:40 +0000 2021',
        id: '1346889436626259968',
        text: 'Learn how to use the user Tweet timeline and user mention timeline endpoints in the Twitter API v2 to explore Tweet\\u2026 https:\\/\\/t.co\\/56a0vZUx7i',
      },
    ],
  }),
)

export type Tweet = v.InferOutput<typeof TweetSchema>

export const UserWithheldSchema = v.pipe(
  v.object({
    country_codes: v.pipe(
      v.pipe(
        v.array(CountryCodeSchema),
        v.minLength(1),
        v.check((input) => new Set(input).size === input.length),
      ),
      v.description('Provides a list of countries where this content is not available.'),
    ),
    scope: v.optional(
      v.pipe(
        v.literal('user'),
        v.description('Indicates that the content being withheld is a `user`.'),
      ),
    ),
  }),
  v.description(
    'Indicates withholding details for [withheld content](https://help.twitter.com/en/rules-and-policies/tweet-withheld-by-country).',
  ),
)

export type UserWithheld = v.InferOutput<typeof UserWithheldSchema>

export const UserSchema = v.pipe(
  v.object({
    created_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Creation time of this User.'),
      ),
    ),
    description: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The text of this User's profile description (also known as bio), if the User provided one.",
        ),
      ),
    ),
    entities: v.optional(
      v.pipe(
        v.partial(
          v.object({
            description: FullTextEntitiesSchema,
            url: v.pipe(
              v.partial(v.object({ urls: v.pipe(v.array(UrlEntitySchema), v.minLength(1)) })),
              v.description(
                "Expanded details for the URL specified in the User's profile, with start and end indices.",
              ),
            ),
          }),
        ),
        v.description("A list of metadata found in the User's profile description."),
      ),
    ),
    id: UserIdSchema,
    location: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The location specified in the User's profile, if the User provided one. As this is a freeform value, it may not indicate a valid location, but it may be fuzzily evaluated when performing searches with location queries.",
        ),
      ),
    ),
    name: v.pipe(
      v.string(),
      v.description('The friendly name of this User, as shown on their profile.'),
    ),
    pinned_tweet_id: v.optional(TweetIdSchema),
    profile_image_url: v.optional(
      v.pipe(
        v.pipe(v.string(), v.url()),
        v.description('The URL to the profile image for this User.'),
      ),
    ),
    protected: v.optional(
      v.pipe(
        v.boolean(),
        v.description(
          "Indicates if this User has chosen to protect their Tweets (in other words, if this User's Tweets are private).",
        ),
      ),
    ),
    public_metrics: v.optional(
      v.pipe(
        v.object({
          followers_count: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of Users who are following this User.'),
          ),
          following_count: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('Number of Users this User is following.'),
          ),
          listed_count: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The number of lists that include this User.'),
          ),
          tweet_count: v.pipe(
            v.pipe(v.number(), v.integer()),
            v.description('The number of Tweets (including Retweets) posted by this User.'),
          ),
        }),
        v.description('A list of metrics for this User.'),
      ),
    ),
    url: v.optional(v.pipe(v.string(), v.description("The URL specified in the User's profile."))),
    username: UserNameSchema,
    verified: v.optional(
      v.pipe(v.boolean(), v.description('Indicate if this User is a verified Twitter User.')),
    ),
    verified_type: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'The Twitter Blue verified type of the user, eg: blue, government, business or none.',
        ),
      ),
    ),
    withheld: v.optional(UserWithheldSchema),
  }),
  v.description('The Twitter User object.'),
  v.metadata({
    examples: [
      {
        created_at: '2013-12-14T04:35:55Z',
        id: '2244994945',
        name: 'Twitter Dev',
        protected: false,
        username: 'TwitterDev',
      },
    ],
  }),
)

export type User = v.InferOutput<typeof UserSchema>

export const ExpansionsSchema = v.partial(
  v.object({
    media: v.pipe(v.array(MediaSchema), v.minLength(1)),
    places: v.pipe(v.array(PlaceSchema), v.minLength(1)),
    polls: v.pipe(v.array(PollSchema), v.minLength(1)),
    topics: v.pipe(v.array(TopicSchema), v.minLength(1)),
    tweets: v.pipe(v.array(TweetSchema), v.minLength(1)),
    users: v.pipe(v.array(UserSchema), v.minLength(1)),
  }),
)

export type Expansions = v.InferOutput<typeof ExpansionsSchema>

export const FieldUnauthorizedProblemSchema = v.pipe(
  v.intersect([
    ProblemSchema,
    v.object({
      field: v.string(),
      resource_type: v.picklist(['user', 'tweet', 'media', 'list', 'space']),
      section: v.picklist(['data', 'includes']),
    }),
  ]),
  v.description(
    'A problem that indicates that you are not allowed to see a particular field on a Tweet, User, etc.',
  ),
)

export type FieldUnauthorizedProblem = v.InferOutput<typeof FieldUnauthorizedProblemSchema>

export const FilteredStreamingTweetResponseSchema = v.pipe(
  v.partial(
    v.object({
      data: TweetSchema,
      errors: v.pipe(v.array(ProblemSchema), v.minLength(1)),
      includes: ExpansionsSchema,
      matching_rules: v.pipe(
        v.array(v.object({ id: RuleIdSchema, tag: v.optional(RuleTagSchema) })),
        v.description('The list of rules which matched the Tweet'),
      ),
    }),
  ),
  v.description(
    'A Tweet or error that can be returned by the streaming Tweet API. The values returned with a successful streamed Tweet includes the user provided rules that the Tweet matched.',
  ),
)

export type FilteredStreamingTweetResponse = v.InferOutput<
  typeof FilteredStreamingTweetResponseSchema
>

export const GenericProblemSchema = v.pipe(
  ProblemSchema,
  v.description(
    'A generic problem with no additional information beyond that provided by the HTTP status code.',
  ),
)

export type GenericProblem = v.InferOutput<typeof GenericProblemSchema>

export const Get2ComplianceJobsIdResponseSchema = v.partial(
  v.object({ data: ComplianceJobSchema, errors: v.pipe(v.array(ProblemSchema), v.minLength(1)) }),
)

export type Get2ComplianceJobsIdResponse = v.InferOutput<typeof Get2ComplianceJobsIdResponseSchema>

export const ResultCountSchema = v.pipe(
  v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
  v.description('The number of results returned in this response.'),
)

export type ResultCount = v.InferOutput<typeof ResultCountSchema>

export const Get2ComplianceJobsResponseSchema = v.partial(
  v.object({
    data: v.pipe(v.array(ComplianceJobSchema), v.minLength(1)),
    errors: v.pipe(v.array(ProblemSchema), v.minLength(1)),
    meta: v.partial(v.object({ result_count: ResultCountSchema })),
  }),
)

export type Get2ComplianceJobsResponse = v.InferOutput<typeof Get2ComplianceJobsResponseSchema>

export const PreviousTokenSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1)),
  v.description('The previous token.'),
)

export type PreviousToken = v.InferOutput<typeof PreviousTokenSchema>

export const Get2DmConversationsIdDmEventsResponseSchema = v.partial(
  v.object({
    data: v.pipe(v.array(DmEventSchema), v.minLength(1)),
    errors: v.pipe(v.array(ProblemSchema), v.minLength(1)),
    includes: ExpansionsSchema,
    meta: v.partial(
      v.object({
        next_token: NextTokenSchema,
        previous_token: PreviousTokenSchema,
        result_count: ResultCountSchema,
      }),
    ),
  }),
)

export type Get2DmConversationsIdDmEventsResponse = v.InferOutput<
  typeof Get2DmConversationsIdDmEventsResponseSchema
>

export const Get2DmConversationsWithParticipantIdDmEventsResponseSchema = v.partial(
  v.object({
    data: v.pipe(v.array(DmEventSchema), v.minLength(1)),
    errors: v.pipe(v.array(ProblemSchema), v.minLength(1)),
    includes: ExpansionsSchema,
    meta: v.partial(
      v.object({
        next_token: NextTokenSchema,
        previous_token: PreviousTokenSchema,
        result_count: ResultCountSchema,
      }),
    ),
  }),
)

export type Get2DmConversationsWithParticipantIdDmEventsResponse = v.InferOutput<
  typeof Get2DmConversationsWithParticipantIdDmEventsResponseSchema
>

export const Get2DmEventsResponseSchema = v.partial(
  v.object({
    data: v.pipe(v.array(DmEventSchema), v.minLength(1)),
    errors: v.pipe(v.array(ProblemSchema), v.minLength(1)),
    includes: ExpansionsSchema,
    meta: v.partial(
      v.object({
        next_token: NextTokenSchema,
        previous_token: PreviousTokenSchema,
        result_count: ResultCountSchema,
      }),
    ),
  }),
)

export type Get2DmEventsResponse = v.InferOutput<typeof Get2DmEventsResponseSchema>

export const Get2ListsIdFollowersResponseSchema = v.partial(
  v.object({
    data: v.pipe(v.array(UserSchema), v.minLength(1)),
    errors: v.pipe(v.array(ProblemSchema), v.minLength(1)),
    includes: ExpansionsSchema,
    meta: v.partial(
      v.object({
        next_token: NextTokenSchema,
        previous_token: PreviousTokenSchema,
        result_count: ResultCountSchema,
      }),
    ),
  }),
)

export type Get2ListsIdFollowersResponse = v.InferOutput<typeof Get2ListsIdFollowersResponseSchema>

export const Get2ListsIdMembersResponseSchema = v.partial(
  v.object({
    data: v.pipe(v.array(UserSchema), v.minLength(1)),
    errors: v.pipe(v.array(ProblemSchema), v.minLength(1)),
    includes: ExpansionsSchema,
    meta: v.partial(
      v.object({
        next_token: NextTokenSchema,
        previous_token: PreviousTokenSchema,
        result_count: ResultCountSchema,
      }),
    ),
  }),
)

export type Get2ListsIdMembersResponse = v.InferOutput<typeof Get2ListsIdMembersResponseSchema>

export const ListIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[0-9]{1,19}$/)),
  v.description('The unique identifier of this List.'),
  v.metadata({ examples: ['1146654567674912769'] }),
)

export type ListId = v.InferOutput<typeof ListIdSchema>

export const ListSchema = v.pipe(
  v.object({
    created_at: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    description: v.optional(v.string()),
    follower_count: v.optional(v.pipe(v.number(), v.integer())),
    id: ListIdSchema,
    member_count: v.optional(v.pipe(v.number(), v.integer())),
    name: v.pipe(v.string(), v.description('The name of this List.')),
    owner_id: v.optional(UserIdSchema),
    private: v.optional(v.boolean()),
  }),
  v.description('A Twitter List is a curated group of accounts.'),
)

export type List = v.InferOutput<typeof ListSchema>

export const Get2ListsIdResponseSchema = v.partial(
  v.object({
    data: ListSchema,
    errors: v.pipe(v.array(ProblemSchema), v.minLength(1)),
    includes: ExpansionsSchema,
  }),
)

export type Get2ListsIdResponse = v.InferOutput<typeof Get2ListsIdResponseSchema>

export const Get2ListsIdTweetsResponseSchema = v.partial(
  v.object({
    data: v.pipe(v.array(TweetSchema), v.minLength(1)),
    errors: v.pipe(v.array(ProblemSchema), v.minLength(1)),
    includes: ExpansionsSchema,
    meta: v.partial(
      v.object({
        next_token: NextTokenSchema,
        previous_token: PreviousTokenSchema,
        result_count: ResultCountSchema,
      }),
    ),
  }),
)

export type Get2ListsIdTweetsResponse = v.InferOutput<typeof Get2ListsIdTweetsResponseSchema>

export const SpaceIdSchema = v.pipe(
  v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]{1,13}$/)),
  v.description('The unique identifier of this Space.'),
  v.metadata({ examples: ['1SLjjRYNejbKM'] }),
)

export type SpaceId = v.InferOutput<typeof SpaceIdSchema>

export const SpaceSchema = v.pipe(
  v.object({
    created_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('Creation time of the Space.'),
        v.metadata({ examples: ['2021-07-06T18:40:40.000Z'] }),
      ),
    ),
    creator_id: v.optional(UserIdSchema),
    ended_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('End time of the Space.'),
        v.metadata({ examples: ['2021-07-06T18:40:40.000Z'] }),
      ),
    ),
    host_ids: v.optional(
      v.pipe(v.array(UserIdSchema), v.description('The user ids for the hosts of the Space.')),
    ),
    id: SpaceIdSchema,
    invited_user_ids: v.optional(
      v.pipe(
        v.array(UserIdSchema),
        v.description('An array of user ids for people who were invited to a Space.'),
      ),
    ),
    is_ticketed: v.optional(
      v.pipe(
        v.boolean(),
        v.description('Denotes if the Space is a ticketed Space.'),
        v.metadata({ examples: ['false'] }),
      ),
    ),
    lang: v.optional(
      v.pipe(
        v.string(),
        v.description('The language of the Space.'),
        v.metadata({ examples: ['en'] }),
      ),
    ),
    participant_count: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description('The number of participants in a Space.'),
        v.metadata({ examples: [10] }),
      ),
    ),
    scheduled_start: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('A date time stamp for when a Space is scheduled to begin.'),
        v.metadata({ examples: ['2021-07-06T18:40:40.000Z'] }),
      ),
    ),
    speaker_ids: v.optional(
      v.pipe(
        v.array(UserIdSchema),
        v.description('An array of user ids for people who were speakers in a Space.'),
      ),
    ),
    started_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('When the Space was started as a date string.'),
        v.metadata({ examples: ['2021-7-14T04:35:55Z'] }),
      ),
    ),
    state: v.pipe(
      v.picklist(['live', 'scheduled', 'ended']),
      v.description('The current state of the Space.'),
      v.metadata({ examples: ['live'] }),
    ),
    subscriber_count: v.optional(
      v.pipe(
        v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
        v.description(
          'The number of people who have either purchased a ticket or set a reminder for this Space.',
        ),
        v.metadata({ examples: [10] }),
      ),
    ),
    title: v.optional(
      v.pipe(
        v.string(),
        v.description('The title of the Space.'),
        v.metadata({ examples: ['Spaces are Awesome'] }),
      ),
    ),
    topics: v.optional(
      v.pipe(
        v.array(
          v.pipe(
            v.object({
              description: v.optional(
                v.pipe(v.string(), v.description('The description of the given topic.')),
              ),
              id: v.pipe(v.string(), v.description('An ID suitable for use in the REST API.')),
              name: v.pipe(v.string(), v.description('The name of the given topic.')),
            }),
            v.description('The Twitter Topic object.'),
            v.metadata({
              examples: [
                {
                  description: 'All about technology',
                  id: '848920371311001600',
                  name: 'Technology',
                },
              ],
            }),
          ),
        ),
        v.description('The topics of a Space, as selected by its creator.'),
      ),
    ),
    updated_at: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('When the Space was last updated.'),
        v.metadata({ examples: ['2021-7-14T04:35:55Z'] }),
      ),
    ),
  }),
  v.description(''),
)

export type Space = v.InferOutput<typeof SpaceSchema>

export const Get2SpacesByCreatorIdsResponseSchema = v.partial(
  v.object({
    data: v.pipe(v.array(SpaceSchema), v.minLength(1)),
    errors: v.pipe(v.array(ProblemSchema), v.minLength(1)),
    includes: ExpansionsSchema,
    meta: v.partial(v.object({ result_count: ResultCountSchema })),
  }),
)

export type Get2SpacesByCreatorIdsResponse = v.InferOutput<
  typeof Get2SpacesByCreatorIdsResponseSchema
>

export const Get2SpacesIdBuyersResponseSchema = v.partial(
  v.object({
    data: v.pipe(v.array(UserSchema), v.minLength(1)),
    errors: v.pipe(v.array(ProblemSchema), v.minLength(1)),
    includes: ExpansionsSchema,
    meta: v.partial(
      v.object({
        next_token: NextTokenSchema,
        previous_token: PreviousTokenSchema,
        result_count: ResultCountSchema,
      }),
    ),
  }),
)

export type Get2SpacesIdBuyersResponse = v.InferOutput<typeof Get2SpacesIdBuyersResponseSchema>

export const Get2SpacesIdResponseSchema = v.partial(
  v.object({
    data: SpaceSchema,
    errors: v.pipe(v.array(ProblemSchema), v.minLength(1)),
    includes: ExpansionsSchema,
  }),
)

export type Get2SpacesIdResponse = v.InferOutput<typeof Get2SpacesIdResponseSchema>

export const Get2SpacesIdTweetsResponseSchema = v.partial(
  v.object({
    data: v.pipe(v.array(TweetSchema), v.minLength(1)),
    errors: v.pipe(v.array(ProblemSchema), v.minLength(1)),
    includes: ExpansionsSchema,
    meta: v.partial(
      v.object({
        next_token: NextTokenSchema,
        previous_token: PreviousTokenSchema,
        result_count: ResultCountSchema,
      }),
    ),
  }),
)

export type Get2SpacesIdTweetsResponse = v.InferOutput<typeof Get2SpacesIdTweetsResponseSchema>

export const Get2SpacesResponseSchema = v.partial(
  v.object({
    data: v.pipe(v.array(SpaceSchema), v.minLength(1)),
    errors: v.pipe(v.array(ProblemSchema), v.minLength(1)),
    includes: ExpansionsSchema,
  }),
)

export type Get2SpacesResponse = v.InferOutput<typeof Get2SpacesResponseSchema>

export const Get2SpacesSearchResponseSchema = v.partial(
  v.object({
    data: v.pipe(v.array(SpaceSchema), v.minLength(1)),
    errors: v.pipe(v.array(ProblemSchema), v.minLength(1)),
    includes: ExpansionsSchema,
    meta: v.partial(v.object({ result_count: ResultCountSchema })),
  }),
)

export type Get2SpacesSearchResponse = v.InferOutput<typeof Get2SpacesSearchResponseSchema>

export const StartSchema = v.pipe(
  v.pipe(
    v.string(),
    v.regex(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ),
  v.description('The start time of the bucket.'),
)

export type Start = v.InferOutput<typeof StartSchema>

export const TweetCountSchema = v.pipe(
  v.pipe(v.number(), v.integer()),
  v.description('The count for the bucket.'),
)

export type TweetCount = v.InferOutput<typeof TweetCountSchema>

export const SearchCountSchema = v.pipe(
  v.object({ end: EndSchema, start: StartSchema, tweet_count: TweetCountSchema }),
  v.description('Represent a Search Count Result.'),
)

export type SearchCount = v.InferOutput<typeof SearchCountSchema>

export const NewestIdSchema = v.pipe(v.string(), v.description('The newest id in this response.'))

export type NewestId = v.InferOutput<typeof NewestIdSchema>

export const OldestIdSchema = v.pipe(v.string(), v.description('The oldest id in this response.'))

export type OldestId = v.InferOutput<typeof OldestIdSchema>

export const Get2TweetsCountsAllResponseSchema = v.partial(
  v.object({
    data: v.pipe(v.array(SearchCountSchema), v.minLength(1)),
    errors: v.pipe(v.array(ProblemSchema), v.minLength(1)),
    meta: v.partial(
      v.object({
        newest_id: NewestIdSchema,
        next_token: NextTokenSchema,
        oldest_id: OldestIdSchema,
        total_tweet_count: AggregateSchema,
      }),
    ),
  }),
)

export type Get2TweetsCountsAllResponse = v.InferOutput<typeof Get2TweetsCountsAllResponseSchema>

export const Get2TweetsCountsRecentResponseSchema = v.partial(
  v.object({
    data: v.pipe(v.array(SearchCountSchema), v.minLength(1)),
    errors: v.pipe(v.array(ProblemSchema), v.minLength(1)),
    meta: v.partial(
      v.object({
        newest_id: NewestIdSchema,
        next_token: NextTokenSchema,
        oldest_id: OldestIdSchema,
        total_tweet_count: AggregateSchema,
      }),
    ),
  }),
)

export type Get2TweetsCountsRecentResponse = v.InferOutput<
  typeof Get2TweetsCountsRecentResponseSchema
>

export const Get2TweetsFirehoseStreamResponseSchema = v.partial(
  v.object({
    data: TweetSchema,
    errors: v.pipe(v.array(ProblemSchema), v.minLength(1)),
    includes: ExpansionsSchema,
  }),
)

export type Get2TweetsFirehoseStreamResponse = v.InferOutput<
  typeof Get2TweetsFirehoseStreamResponseSchema
>

export const Get2TweetsIdLikingUsersResponseSchema = v.partial(
  v.object({
    data: v.pipe(v.array(UserSchema), v.minLength(1)),
    errors: v.pipe(v.array(ProblemSchema), v.minLength(1)),
    includes: ExpansionsSchema,
    meta: v.partial(
      v.object({
        next_token: NextTokenSchema,
        previous_token: PreviousTokenSchema,
        result_count: ResultCountSchema,
      }),
    ),
  }),
)

export type Get2TweetsIdLikingUsersResponse = v.InferOutput<
  typeof Get2TweetsIdLikingUsersResponseSchema
>

export const Get2TweetsIdQuoteTweetsResponseSchema = v.partial(
  v.object({
    data: v.pipe(v.array(TweetSchema), v.minLength(1)),
    errors: v.pipe(v.array(ProblemSchema), v.minLength(1)),
    includes: ExpansionsSchema,
    meta: v.partial(v.object({ next_token: NextTokenSchema, result_count: ResultCountSchema })),
  }),
)

export type Get2TweetsIdQuoteTweetsResponse = v.InferOutput<
  typeof Get2TweetsIdQuoteTweetsResponseSchema
>

export const Get2TweetsIdResponseSchema = v.partial(
  v.object({
    data: TweetSchema,
    errors: v.pipe(v.array(ProblemSchema), v.minLength(1)),
    includes: ExpansionsSchema,
  }),
)

export type Get2TweetsIdResponse = v.InferOutput<typeof Get2TweetsIdResponseSchema>

export const Get2TweetsIdRetweetedByResponseSchema = v.partial(
  v.object({
    data: v.pipe(v.array(UserSchema), v.minLength(1)),
    errors: v.pipe(v.array(ProblemSchema), v.minLength(1)),
    includes: ExpansionsSchema,
    meta: v.partial(
      v.object({
        next_token: NextTokenSchema,
        previous_token: PreviousTokenSchema,
        result_count: ResultCountSchema,
      }),
    ),
  }),
)

export type Get2TweetsIdRetweetedByResponse = v.InferOutput<
  typeof Get2TweetsIdRetweetedByResponseSchema
>

export const Get2TweetsResponseSchema = v.partial(
  v.object({
    data: v.pipe(v.array(TweetSchema), v.minLength(1)),
    errors: v.pipe(v.array(ProblemSchema), v.minLength(1)),
    includes: ExpansionsSchema,
  }),
)

export type Get2TweetsResponse = v.InferOutput<typeof Get2TweetsResponseSchema>

export const Get2TweetsSample10StreamResponseSchema = v.partial(
  v.object({
    data: TweetSchema,
    errors: v.pipe(v.array(ProblemSchema), v.minLength(1)),
    includes: ExpansionsSchema,
  }),
)

export type Get2TweetsSample10StreamResponse = v.InferOutput<
  typeof Get2TweetsSample10StreamResponseSchema
>

export const Get2TweetsSampleStreamResponseSchema = v.partial(
  v.object({
    data: TweetSchema,
    errors: v.pipe(v.array(ProblemSchema), v.minLength(1)),
    includes: ExpansionsSchema,
  }),
)

export type Get2TweetsSampleStreamResponse = v.InferOutput<
  typeof Get2TweetsSampleStreamResponseSchema
>

export const Get2TweetsSearchAllResponseSchema = v.partial(
  v.object({
    data: v.pipe(v.array(TweetSchema), v.minLength(1)),
    errors: v.pipe(v.array(ProblemSchema), v.minLength(1)),
    includes: ExpansionsSchema,
    meta: v.partial(
      v.object({
        newest_id: NewestIdSchema,
        next_token: NextTokenSchema,
        oldest_id: OldestIdSchema,
        result_count: ResultCountSchema,
      }),
    ),
  }),
)

export type Get2TweetsSearchAllResponse = v.InferOutput<typeof Get2TweetsSearchAllResponseSchema>

export const Get2TweetsSearchRecentResponseSchema = v.partial(
  v.object({
    data: v.pipe(v.array(TweetSchema), v.minLength(1)),
    errors: v.pipe(v.array(ProblemSchema), v.minLength(1)),
    includes: ExpansionsSchema,
    meta: v.partial(
      v.object({
        newest_id: NewestIdSchema,
        next_token: NextTokenSchema,
        oldest_id: OldestIdSchema,
        result_count: ResultCountSchema,
      }),
    ),
  }),
)

export type Get2TweetsSearchRecentResponse = v.InferOutput<
  typeof Get2TweetsSearchRecentResponseSchema
>

export const Get2TweetsSearchStreamResponseSchema = v.partial(
  v.object({
    data: TweetSchema,
    errors: v.pipe(v.array(ProblemSchema), v.minLength(1)),
    includes: ExpansionsSchema,
  }),
)

export type Get2TweetsSearchStreamResponse = v.InferOutput<
  typeof Get2TweetsSearchStreamResponseSchema
>

export const Get2UsersByResponseSchema = v.partial(
  v.object({
    data: v.pipe(v.array(UserSchema), v.minLength(1)),
    errors: v.pipe(v.array(ProblemSchema), v.minLength(1)),
    includes: ExpansionsSchema,
  }),
)

export type Get2UsersByResponse = v.InferOutput<typeof Get2UsersByResponseSchema>

export const Get2UsersByUsernameUsernameResponseSchema = v.partial(
  v.object({
    data: UserSchema,
    errors: v.pipe(v.array(ProblemSchema), v.minLength(1)),
    includes: ExpansionsSchema,
  }),
)

export type Get2UsersByUsernameUsernameResponse = v.InferOutput<
  typeof Get2UsersByUsernameUsernameResponseSchema
>

export const Get2UsersIdBlockingResponseSchema = v.partial(
  v.object({
    data: v.pipe(v.array(UserSchema), v.minLength(1)),
    errors: v.pipe(v.array(ProblemSchema), v.minLength(1)),
    includes: ExpansionsSchema,
    meta: v.partial(
      v.object({
        next_token: NextTokenSchema,
        previous_token: PreviousTokenSchema,
        result_count: ResultCountSchema,
      }),
    ),
  }),
)

export type Get2UsersIdBlockingResponse = v.InferOutput<typeof Get2UsersIdBlockingResponseSchema>

export const Get2UsersIdBookmarksResponseSchema = v.partial(
  v.object({
    data: v.pipe(v.array(TweetSchema), v.minLength(1)),
    errors: v.pipe(v.array(ProblemSchema), v.minLength(1)),
    includes: ExpansionsSchema,
    meta: v.partial(
      v.object({
        next_token: NextTokenSchema,
        previous_token: PreviousTokenSchema,
        result_count: ResultCountSchema,
      }),
    ),
  }),
)

export type Get2UsersIdBookmarksResponse = v.InferOutput<typeof Get2UsersIdBookmarksResponseSchema>

export const Get2UsersIdFollowedListsResponseSchema = v.partial(
  v.object({
    data: v.pipe(v.array(ListSchema), v.minLength(1)),
    errors: v.pipe(v.array(ProblemSchema), v.minLength(1)),
    includes: ExpansionsSchema,
    meta: v.partial(
      v.object({
        next_token: NextTokenSchema,
        previous_token: PreviousTokenSchema,
        result_count: ResultCountSchema,
      }),
    ),
  }),
)

export type Get2UsersIdFollowedListsResponse = v.InferOutput<
  typeof Get2UsersIdFollowedListsResponseSchema
>

export const Get2UsersIdFollowersResponseSchema = v.partial(
  v.object({
    data: v.pipe(v.array(UserSchema), v.minLength(1)),
    errors: v.pipe(v.array(ProblemSchema), v.minLength(1)),
    includes: ExpansionsSchema,
    meta: v.partial(
      v.object({
        next_token: NextTokenSchema,
        previous_token: PreviousTokenSchema,
        result_count: ResultCountSchema,
      }),
    ),
  }),
)

export type Get2UsersIdFollowersResponse = v.InferOutput<typeof Get2UsersIdFollowersResponseSchema>

export const Get2UsersIdFollowingResponseSchema = v.partial(
  v.object({
    data: v.pipe(v.array(UserSchema), v.minLength(1)),
    errors: v.pipe(v.array(ProblemSchema), v.minLength(1)),
    includes: ExpansionsSchema,
    meta: v.partial(
      v.object({
        next_token: NextTokenSchema,
        previous_token: PreviousTokenSchema,
        result_count: ResultCountSchema,
      }),
    ),
  }),
)

export type Get2UsersIdFollowingResponse = v.InferOutput<typeof Get2UsersIdFollowingResponseSchema>

export const Get2UsersIdLikedTweetsResponseSchema = v.partial(
  v.object({
    data: v.pipe(v.array(TweetSchema), v.minLength(1)),
    errors: v.pipe(v.array(ProblemSchema), v.minLength(1)),
    includes: ExpansionsSchema,
    meta: v.partial(
      v.object({
        next_token: NextTokenSchema,
        previous_token: PreviousTokenSchema,
        result_count: ResultCountSchema,
      }),
    ),
  }),
)

export type Get2UsersIdLikedTweetsResponse = v.InferOutput<
  typeof Get2UsersIdLikedTweetsResponseSchema
>

export const Get2UsersIdListMembershipsResponseSchema = v.partial(
  v.object({
    data: v.pipe(v.array(ListSchema), v.minLength(1)),
    errors: v.pipe(v.array(ProblemSchema), v.minLength(1)),
    includes: ExpansionsSchema,
    meta: v.partial(
      v.object({
        next_token: NextTokenSchema,
        previous_token: PreviousTokenSchema,
        result_count: ResultCountSchema,
      }),
    ),
  }),
)

export type Get2UsersIdListMembershipsResponse = v.InferOutput<
  typeof Get2UsersIdListMembershipsResponseSchema
>

export const Get2UsersIdMentionsResponseSchema = v.partial(
  v.object({
    data: v.pipe(v.array(TweetSchema), v.minLength(1)),
    errors: v.pipe(v.array(ProblemSchema), v.minLength(1)),
    includes: ExpansionsSchema,
    meta: v.partial(
      v.object({
        newest_id: NewestIdSchema,
        next_token: NextTokenSchema,
        oldest_id: OldestIdSchema,
        previous_token: PreviousTokenSchema,
        result_count: ResultCountSchema,
      }),
    ),
  }),
)

export type Get2UsersIdMentionsResponse = v.InferOutput<typeof Get2UsersIdMentionsResponseSchema>

export const Get2UsersIdMutingResponseSchema = v.partial(
  v.object({
    data: v.pipe(v.array(UserSchema), v.minLength(1)),
    errors: v.pipe(v.array(ProblemSchema), v.minLength(1)),
    includes: ExpansionsSchema,
    meta: v.partial(
      v.object({
        next_token: NextTokenSchema,
        previous_token: PreviousTokenSchema,
        result_count: ResultCountSchema,
      }),
    ),
  }),
)

export type Get2UsersIdMutingResponse = v.InferOutput<typeof Get2UsersIdMutingResponseSchema>

export const Get2UsersIdOwnedListsResponseSchema = v.partial(
  v.object({
    data: v.pipe(v.array(ListSchema), v.minLength(1)),
    errors: v.pipe(v.array(ProblemSchema), v.minLength(1)),
    includes: ExpansionsSchema,
    meta: v.partial(
      v.object({
        next_token: NextTokenSchema,
        previous_token: PreviousTokenSchema,
        result_count: ResultCountSchema,
      }),
    ),
  }),
)

export type Get2UsersIdOwnedListsResponse = v.InferOutput<
  typeof Get2UsersIdOwnedListsResponseSchema
>

export const Get2UsersIdPinnedListsResponseSchema = v.partial(
  v.object({
    data: v.pipe(v.array(ListSchema), v.minLength(1)),
    errors: v.pipe(v.array(ProblemSchema), v.minLength(1)),
    includes: ExpansionsSchema,
    meta: v.partial(v.object({ result_count: ResultCountSchema })),
  }),
)

export type Get2UsersIdPinnedListsResponse = v.InferOutput<
  typeof Get2UsersIdPinnedListsResponseSchema
>

export const Get2UsersIdResponseSchema = v.partial(
  v.object({
    data: UserSchema,
    errors: v.pipe(v.array(ProblemSchema), v.minLength(1)),
    includes: ExpansionsSchema,
  }),
)

export type Get2UsersIdResponse = v.InferOutput<typeof Get2UsersIdResponseSchema>

export const Get2UsersIdTimelinesReverseChronologicalResponseSchema = v.partial(
  v.object({
    data: v.pipe(v.array(TweetSchema), v.minLength(1)),
    errors: v.pipe(v.array(ProblemSchema), v.minLength(1)),
    includes: ExpansionsSchema,
    meta: v.partial(
      v.object({
        newest_id: NewestIdSchema,
        next_token: NextTokenSchema,
        oldest_id: OldestIdSchema,
        previous_token: PreviousTokenSchema,
        result_count: ResultCountSchema,
      }),
    ),
  }),
)

export type Get2UsersIdTimelinesReverseChronologicalResponse = v.InferOutput<
  typeof Get2UsersIdTimelinesReverseChronologicalResponseSchema
>

export const Get2UsersIdTweetsResponseSchema = v.partial(
  v.object({
    data: v.pipe(v.array(TweetSchema), v.minLength(1)),
    errors: v.pipe(v.array(ProblemSchema), v.minLength(1)),
    includes: ExpansionsSchema,
    meta: v.partial(
      v.object({
        newest_id: NewestIdSchema,
        next_token: NextTokenSchema,
        oldest_id: OldestIdSchema,
        previous_token: PreviousTokenSchema,
        result_count: ResultCountSchema,
      }),
    ),
  }),
)

export type Get2UsersIdTweetsResponse = v.InferOutput<typeof Get2UsersIdTweetsResponseSchema>

export const Get2UsersMeResponseSchema = v.partial(
  v.object({
    data: UserSchema,
    errors: v.pipe(v.array(ProblemSchema), v.minLength(1)),
    includes: ExpansionsSchema,
  }),
)

export type Get2UsersMeResponse = v.InferOutput<typeof Get2UsersMeResponseSchema>

export const Get2UsersResponseSchema = v.partial(
  v.object({
    data: v.pipe(v.array(UserSchema), v.minLength(1)),
    errors: v.pipe(v.array(ProblemSchema), v.minLength(1)),
    includes: ExpansionsSchema,
  }),
)

export type Get2UsersResponse = v.InferOutput<typeof Get2UsersResponseSchema>

export const InvalidRequestProblemSchema = v.pipe(
  v.intersect([
    ProblemSchema,
    v.partial(
      v.object({
        errors: v.pipe(
          v.array(
            v.partial(
              v.object({
                message: v.string(),
                parameters: v.record(v.string(), v.array(v.string())),
              }),
            ),
          ),
          v.minLength(1),
        ),
      }),
    ),
  ]),
  v.description('A problem that indicates this request is invalid.'),
)

export type InvalidRequestProblem = v.InferOutput<typeof InvalidRequestProblemSchema>

export const InvalidRuleProblemSchema = v.pipe(
  ProblemSchema,
  v.description('The rule you have submitted is invalid.'),
)

export type InvalidRuleProblem = v.InferOutput<typeof InvalidRuleProblemSchema>

export const ListAddUserRequestSchema = v.object({ user_id: UserIdSchema })

export type ListAddUserRequest = v.InferOutput<typeof ListAddUserRequestSchema>

export const ListCreateRequestSchema = v.object({
  description: v.optional(v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(100))),
  name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(25)),
  private: v.optional(v.boolean(), false),
})

export type ListCreateRequest = v.InferOutput<typeof ListCreateRequestSchema>

export const ListCreateResponseSchema = v.partial(
  v.object({
    data: v.pipe(
      v.object({
        id: ListIdSchema,
        name: v.pipe(v.string(), v.description('The name of this List.')),
      }),
      v.description('A Twitter List is a curated group of accounts.'),
    ),
    errors: v.pipe(v.array(ProblemSchema), v.minLength(1)),
  }),
)

export type ListCreateResponse = v.InferOutput<typeof ListCreateResponseSchema>

export const ListDeleteResponseSchema = v.partial(
  v.object({
    data: v.partial(v.object({ deleted: v.boolean() })),
    errors: v.pipe(v.array(ProblemSchema), v.minLength(1)),
  }),
)

export type ListDeleteResponse = v.InferOutput<typeof ListDeleteResponseSchema>

export const ListFollowedRequestSchema = v.object({ list_id: ListIdSchema })

export type ListFollowedRequest = v.InferOutput<typeof ListFollowedRequestSchema>

export const ListFollowedResponseSchema = v.partial(
  v.object({
    data: v.partial(v.object({ following: v.boolean() })),
    errors: v.pipe(v.array(ProblemSchema), v.minLength(1)),
  }),
)

export type ListFollowedResponse = v.InferOutput<typeof ListFollowedResponseSchema>

export const ListMutateResponseSchema = v.partial(
  v.object({
    data: v.partial(v.object({ is_member: v.boolean() })),
    errors: v.pipe(v.array(ProblemSchema), v.minLength(1)),
  }),
)

export type ListMutateResponse = v.InferOutput<typeof ListMutateResponseSchema>

export const ListPinnedRequestSchema = v.object({ list_id: ListIdSchema })

export type ListPinnedRequest = v.InferOutput<typeof ListPinnedRequestSchema>

export const ListPinnedResponseSchema = v.partial(
  v.object({
    data: v.partial(v.object({ pinned: v.boolean() })),
    errors: v.pipe(v.array(ProblemSchema), v.minLength(1)),
  }),
)

export type ListPinnedResponse = v.InferOutput<typeof ListPinnedResponseSchema>

export const ListUnpinResponseSchema = v.partial(
  v.object({
    data: v.partial(v.object({ pinned: v.boolean() })),
    errors: v.pipe(v.array(ProblemSchema), v.minLength(1)),
  }),
)

export type ListUnpinResponse = v.InferOutput<typeof ListUnpinResponseSchema>

export const ListUpdateRequestSchema = v.partial(
  v.object({
    description: v.pipe(v.string(), v.minCodePoints(0), v.maxCodePoints(100)),
    name: v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(25)),
    private: v.boolean(),
  }),
)

export type ListUpdateRequest = v.InferOutput<typeof ListUpdateRequestSchema>

export const ListUpdateResponseSchema = v.partial(
  v.object({
    data: v.partial(v.object({ updated: v.boolean() })),
    errors: v.pipe(v.array(ProblemSchema), v.minLength(1)),
  }),
)

export type ListUpdateResponse = v.InferOutput<typeof ListUpdateResponseSchema>

export const MuteUserMutationResponseSchema = v.partial(
  v.object({
    data: v.partial(v.object({ muting: v.boolean() })),
    errors: v.pipe(v.array(ProblemSchema), v.minLength(1)),
  }),
)

export type MuteUserMutationResponse = v.InferOutput<typeof MuteUserMutationResponseSchema>

export const MuteUserRequestSchema = v.object({ target_user_id: UserIdSchema })

export type MuteUserRequest = v.InferOutput<typeof MuteUserRequestSchema>

export const NonCompliantRulesProblemSchema = v.pipe(
  ProblemSchema,
  v.description("A problem that indicates the user's rule set is not compliant."),
)

export type NonCompliantRulesProblem = v.InferOutput<typeof NonCompliantRulesProblemSchema>

export const Oauth1PermissionsProblemSchema = v.pipe(
  ProblemSchema,
  v.description(
    'A problem that indicates your client application does not have the required OAuth1 permissions for the requested endpoint.',
  ),
)

export type Oauth1PermissionsProblem = v.InferOutput<typeof Oauth1PermissionsProblemSchema>

export const OperationalDisconnectProblemSchema = v.pipe(
  v.intersect([
    ProblemSchema,
    v.partial(
      v.object({
        disconnect_type: v.picklist([
          'OperationalDisconnect',
          'UpstreamOperationalDisconnect',
          'ForceDisconnect',
          'UpstreamUncleanDisconnect',
          'SlowReader',
          'InternalError',
          'ClientApplicationStateDegraded',
          'InvalidRules',
        ]),
      }),
    ),
  ]),
  v.description('You have been disconnected for operational reasons.'),
)

export type OperationalDisconnectProblem = v.InferOutput<typeof OperationalDisconnectProblemSchema>

export const PaginationToken32Schema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(16)),
  v.description('A base32 pagination token.'),
)

export type PaginationToken32 = v.InferOutput<typeof PaginationToken32Schema>

export const PaginationToken36Schema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1)),
  v.description('A base36 pagination token.'),
)

export type PaginationToken36 = v.InferOutput<typeof PaginationToken36Schema>

export const PaginationTokenLongSchema = v.pipe(
  v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(19)),
  v.description("A 'long' pagination token."),
)

export type PaginationTokenLong = v.InferOutput<typeof PaginationTokenLongSchema>

export const PhotoSchema = v.intersect([
  MediaSchema,
  v.partial(v.object({ alt_text: v.string(), url: v.pipe(v.string(), v.url()) })),
])

export type Photo = v.InferOutput<typeof PhotoSchema>

export const ResourceNotFoundProblemSchema = v.pipe(
  v.intersect([
    ProblemSchema,
    v.object({
      parameter: v.pipe(v.string(), v.minCodePoints(1)),
      resource_id: v.string(),
      resource_type: v.picklist(['user', 'tweet', 'media', 'list', 'space']),
      value: v.pipe(v.string(), v.description('Value will match the schema of the field.')),
    }),
  ]),
  v.description('A problem that indicates that a given Tweet, User, etc. does not exist.'),
)

export type ResourceNotFoundProblem = v.InferOutput<typeof ResourceNotFoundProblemSchema>

export const ResourceUnauthorizedProblemSchema = v.pipe(
  v.intersect([
    ProblemSchema,
    v.object({
      parameter: v.string(),
      resource_id: v.string(),
      resource_type: v.picklist(['user', 'tweet', 'media', 'list', 'space']),
      section: v.picklist(['data', 'includes']),
      value: v.string(),
    }),
  ]),
  v.description(
    'A problem that indicates you are not allowed to see a particular Tweet, User, etc.',
  ),
)

export type ResourceUnauthorizedProblem = v.InferOutput<typeof ResourceUnauthorizedProblemSchema>

export const ResourceUnavailableProblemSchema = v.pipe(
  v.intersect([
    ProblemSchema,
    v.object({
      parameter: v.pipe(v.string(), v.minCodePoints(1)),
      resource_id: v.string(),
      resource_type: v.picklist(['user', 'tweet', 'media', 'list', 'space']),
    }),
  ]),
  v.description('A problem that indicates a particular Tweet, User, etc. is not available to you.'),
)

export type ResourceUnavailableProblem = v.InferOutput<typeof ResourceUnavailableProblemSchema>

export const RulesCapProblemSchema = v.pipe(
  ProblemSchema,
  v.description('You have exceeded the maximum number of rules.'),
)

export type RulesCapProblem = v.InferOutput<typeof RulesCapProblemSchema>

export const RulesLookupResponseSchema = v.object({
  data: v.optional(v.array(RuleSchema)),
  meta: RulesResponseMetadataSchema,
})

export type RulesLookupResponse = v.InferOutput<typeof RulesLookupResponseSchema>

export const StreamingTweetResponseSchema = v.partial(
  v.object({
    data: TweetSchema,
    errors: v.pipe(v.array(ProblemSchema), v.minLength(1)),
    includes: ExpansionsSchema,
  }),
)

export type StreamingTweetResponse = v.InferOutput<typeof StreamingTweetResponseSchema>

export const TweetComplianceSchemaSchema = v.object({
  event_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Event time.'),
    v.metadata({ examples: ['2021-07-06T18:40:40.000Z'] }),
  ),
  quote_tweet_id: v.optional(TweetIdSchema),
  tweet: v.object({ author_id: UserIdSchema, id: TweetIdSchema }),
})

export type TweetComplianceSchema = v.InferOutput<typeof TweetComplianceSchemaSchema>

export const TweetDeleteComplianceSchemaSchema = v.object({ delete: TweetComplianceSchemaSchema })

export type TweetDeleteComplianceSchema = v.InferOutput<typeof TweetDeleteComplianceSchemaSchema>

export const TweetTakedownComplianceSchemaSchema = v.object({
  event_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Event time.'),
    v.metadata({ examples: ['2021-07-06T18:40:40.000Z'] }),
  ),
  quote_tweet_id: v.optional(TweetIdSchema),
  tweet: v.object({ author_id: UserIdSchema, id: TweetIdSchema }),
  withheld_in_countries: v.pipe(v.array(CountryCodeSchema), v.minLength(1)),
})

export type TweetTakedownComplianceSchema = v.InferOutput<
  typeof TweetTakedownComplianceSchemaSchema
>

export const TweetWithheldComplianceSchemaSchema = v.object({
  withheld: TweetTakedownComplianceSchemaSchema,
})

export type TweetWithheldComplianceSchema = v.InferOutput<
  typeof TweetWithheldComplianceSchemaSchema
>

export const TweetDropComplianceSchemaSchema = v.object({ drop: TweetComplianceSchemaSchema })

export type TweetDropComplianceSchema = v.InferOutput<typeof TweetDropComplianceSchemaSchema>

export const TweetUndropComplianceSchemaSchema = v.object({ undrop: TweetComplianceSchemaSchema })

export type TweetUndropComplianceSchema = v.InferOutput<typeof TweetUndropComplianceSchemaSchema>

export const TweetEditComplianceObjectSchemaSchema = v.object({
  edit_tweet_ids: v.pipe(v.array(TweetIdSchema), v.minLength(1)),
  event_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Event time.'),
    v.metadata({ examples: ['2021-07-06T18:40:40.000Z'] }),
  ),
  initial_tweet_id: TweetIdSchema,
  tweet: v.object({ id: TweetIdSchema }),
})

export type TweetEditComplianceObjectSchema = v.InferOutput<
  typeof TweetEditComplianceObjectSchemaSchema
>

export const TweetEditComplianceSchemaSchema = v.object({
  tweet_edit: TweetEditComplianceObjectSchemaSchema,
})

export type TweetEditComplianceSchema = v.InferOutput<typeof TweetEditComplianceSchemaSchema>

export const TweetComplianceDataSchema = v.pipe(
  v.union([
    TweetDeleteComplianceSchemaSchema,
    TweetWithheldComplianceSchemaSchema,
    TweetDropComplianceSchemaSchema,
    TweetUndropComplianceSchemaSchema,
    TweetEditComplianceSchemaSchema,
  ]),
  v.description('Tweet compliance data.'),
)

export type TweetComplianceData = v.InferOutput<typeof TweetComplianceDataSchema>

export const TweetComplianceStreamResponseSchema = v.pipe(
  v.union([
    v.pipe(v.object({ data: TweetComplianceDataSchema }), v.description('Compliance event.')),
    v.object({ errors: v.pipe(v.array(ProblemSchema), v.minLength(1)) }),
  ]),
  v.description('Tweet compliance stream events.'),
)

export type TweetComplianceStreamResponse = v.InferOutput<
  typeof TweetComplianceStreamResponseSchema
>

export const TweetCreateRequestSchema = v.strictObject({
  card_uri: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Card Uri Parameter. This is mutually exclusive from Quote Tweet Id, Poll, Media, and Direct Message Deep Link.',
      ),
    ),
  ),
  direct_message_deep_link: v.optional(
    v.pipe(
      v.string(),
      v.description(
        'Link to take the conversation from the public timeline to a private Direct Message.',
      ),
    ),
  ),
  for_super_followers_only: v.pipe(
    v.optional(v.boolean(), false),
    v.description('Exclusive Tweet for super followers.'),
  ),
  geo: v.optional(
    v.pipe(
      v.partial(v.strictObject({ place_id: v.string() })),
      v.description('Place ID being attached to the Tweet for geo location.'),
    ),
  ),
  media: v.optional(
    v.pipe(
      v.strictObject({
        media_ids: v.pipe(
          v.pipe(v.array(MediaIdSchema), v.minLength(1), v.maxLength(4)),
          v.description('A list of Media Ids to be attached to a created Tweet.'),
        ),
        tagged_user_ids: v.optional(
          v.pipe(
            v.pipe(v.array(UserIdSchema), v.minLength(0), v.maxLength(10)),
            v.description('A list of User Ids to be tagged in the media for created Tweet.'),
          ),
        ),
      }),
      v.description(
        'Media information being attached to created Tweet. This is mutually exclusive from Quote Tweet Id, Poll, and Card URI.',
      ),
    ),
  ),
  nullcast: v.pipe(
    v.optional(v.boolean(), false),
    v.description(
      'Nullcasted (promoted-only) Tweets do not appear in the public timeline and are not served to followers.',
    ),
  ),
  poll: v.optional(
    v.pipe(
      v.strictObject({
        duration_minutes: v.pipe(
          v.pipe(
            v.number(),
            v.integer(),
            v.minValue(-2147483648),
            v.maxValue(2147483647),
            v.minValue(5),
            v.maxValue(10080),
          ),
          v.description('Duration of the poll in minutes.'),
        ),
        options: v.pipe(
          v.array(
            v.pipe(
              v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(25)),
              v.description('The text of a poll choice.'),
            ),
          ),
          v.minLength(2),
          v.maxLength(4),
        ),
        reply_settings: v.optional(
          v.pipe(
            v.picklist(['following', 'mentionedUsers']),
            v.description('Settings to indicate who can reply to the Tweet.'),
          ),
        ),
      }),
      v.description(
        'Poll options for a Tweet with a poll. This is mutually exclusive from Media, Quote Tweet Id, and Card URI.',
      ),
    ),
  ),
  quote_tweet_id: v.optional(TweetIdSchema),
  reply: v.optional(
    v.pipe(
      v.strictObject({
        exclude_reply_user_ids: v.optional(
          v.pipe(
            v.array(UserIdSchema),
            v.description('A list of User Ids to be excluded from the reply Tweet.'),
          ),
        ),
        in_reply_to_tweet_id: TweetIdSchema,
      }),
      v.description('Tweet information of the Tweet being replied to.'),
    ),
  ),
  reply_settings: v.optional(
    v.pipe(
      v.picklist(['following', 'mentionedUsers']),
      v.description('Settings to indicate who can reply to the Tweet.'),
    ),
  ),
  text: v.optional(TweetTextSchema),
})

export type TweetCreateRequest = v.InferOutput<typeof TweetCreateRequestSchema>

export const TweetCreateResponseSchema = v.partial(
  v.object({
    data: v.object({ id: TweetIdSchema, text: TweetTextSchema }),
    errors: v.pipe(v.array(ProblemSchema), v.minLength(1)),
  }),
)

export type TweetCreateResponse = v.InferOutput<typeof TweetCreateResponseSchema>

export const TweetDeleteResponseSchema = v.partial(
  v.object({
    data: v.object({ deleted: v.boolean() }),
    errors: v.pipe(v.array(ProblemSchema), v.minLength(1)),
  }),
)

export type TweetDeleteResponse = v.InferOutput<typeof TweetDeleteResponseSchema>

export const TweetHideRequestSchema = v.object({ hidden: v.boolean() })

export type TweetHideRequest = v.InferOutput<typeof TweetHideRequestSchema>

export const TweetHideResponseSchema = v.partial(
  v.object({ data: v.partial(v.object({ hidden: v.boolean() })) }),
)

export type TweetHideResponse = v.InferOutput<typeof TweetHideResponseSchema>

export const TweetNoticeSchema = v.object({
  application: v.pipe(
    v.string(),
    v.description(
      'If the label is being applied or removed. Possible values are ‘apply’ or ‘remove’.',
    ),
    v.metadata({ examples: ['apply'] }),
  ),
  details: v.optional(v.pipe(v.string(), v.description('Information shown on the Tweet label'))),
  event_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Event time.'),
    v.metadata({ examples: ['2021-07-06T18:40:40.000Z'] }),
  ),
  event_type: v.pipe(
    v.string(),
    v.description('The type of label on the Tweet'),
    v.metadata({ examples: ['misleading'] }),
  ),
  extended_details_url: v.optional(
    v.pipe(v.string(), v.description('Link to more information about this kind of label')),
  ),
  label_title: v.optional(v.pipe(v.string(), v.description('Title/header of the Tweet label'))),
  tweet: v.object({ author_id: UserIdSchema, id: TweetIdSchema }),
})

export type TweetNotice = v.InferOutput<typeof TweetNoticeSchema>

export const TweetNoticeSchemaSchema = v.object({ public_tweet_notice: TweetNoticeSchema })

export type TweetNoticeSchema = v.InferOutput<typeof TweetNoticeSchemaSchema>

export const TweetUnviewableSchema = v.object({
  application: v.pipe(
    v.string(),
    v.description(
      'If the label is being applied or removed. Possible values are ‘apply’ or ‘remove’.',
    ),
    v.metadata({ examples: ['apply'] }),
  ),
  event_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Event time.'),
    v.metadata({ examples: ['2021-07-06T18:40:40.000Z'] }),
  ),
  tweet: v.object({ author_id: UserIdSchema, id: TweetIdSchema }),
})

export type TweetUnviewable = v.InferOutput<typeof TweetUnviewableSchema>

export const TweetUnviewableSchemaSchema = v.object({
  public_tweet_unviewable: TweetUnviewableSchema,
})

export type TweetUnviewableSchema = v.InferOutput<typeof TweetUnviewableSchemaSchema>

export const TweetLabelDataSchema = v.pipe(
  v.union([TweetNoticeSchemaSchema, TweetUnviewableSchemaSchema]),
  v.description('Tweet label data.'),
)

export type TweetLabelData = v.InferOutput<typeof TweetLabelDataSchema>

export const TweetLabelStreamResponseSchema = v.pipe(
  v.union([
    v.pipe(v.object({ data: TweetLabelDataSchema }), v.description('Tweet Label event.')),
    v.object({ errors: v.pipe(v.array(ProblemSchema), v.minLength(1)) }),
  ]),
  v.description('Tweet label stream events.'),
)

export type TweetLabelStreamResponse = v.InferOutput<typeof TweetLabelStreamResponseSchema>

export const UnsupportedAuthenticationProblemSchema = v.pipe(
  ProblemSchema,
  v.description('A problem that indicates that the authentication used is not supported.'),
)

export type UnsupportedAuthenticationProblem = v.InferOutput<
  typeof UnsupportedAuthenticationProblemSchema
>

export const UsageCapExceededProblemSchema = v.pipe(
  v.intersect([
    ProblemSchema,
    v.partial(
      v.object({
        period: v.picklist(['Daily', 'Monthly']),
        scope: v.picklist(['Account', 'Product']),
      }),
    ),
  ]),
  v.description('A problem that indicates that a usage cap has been exceeded.'),
)

export type UsageCapExceededProblem = v.InferOutput<typeof UsageCapExceededProblemSchema>

export const UserComplianceSchemaSchema = v.object({
  event_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Event time.'),
    v.metadata({ examples: ['2021-07-06T18:40:40.000Z'] }),
  ),
  user: v.object({ id: UserIdSchema }),
})

export type UserComplianceSchema = v.InferOutput<typeof UserComplianceSchemaSchema>

export const UserProtectComplianceSchemaSchema = v.object({
  user_protect: UserComplianceSchemaSchema,
})

export type UserProtectComplianceSchema = v.InferOutput<typeof UserProtectComplianceSchemaSchema>

export const UserUnprotectComplianceSchemaSchema = v.object({
  user_unprotect: UserComplianceSchemaSchema,
})

export type UserUnprotectComplianceSchema = v.InferOutput<
  typeof UserUnprotectComplianceSchemaSchema
>

export const UserDeleteComplianceSchemaSchema = v.object({
  user_delete: UserComplianceSchemaSchema,
})

export type UserDeleteComplianceSchema = v.InferOutput<typeof UserDeleteComplianceSchemaSchema>

export const UserUndeleteComplianceSchemaSchema = v.object({
  user_undelete: UserComplianceSchemaSchema,
})

export type UserUndeleteComplianceSchema = v.InferOutput<typeof UserUndeleteComplianceSchemaSchema>

export const UserSuspendComplianceSchemaSchema = v.object({
  user_suspend: UserComplianceSchemaSchema,
})

export type UserSuspendComplianceSchema = v.InferOutput<typeof UserSuspendComplianceSchemaSchema>

export const UserUnsuspendComplianceSchemaSchema = v.object({
  user_unsuspend: UserComplianceSchemaSchema,
})

export type UserUnsuspendComplianceSchema = v.InferOutput<
  typeof UserUnsuspendComplianceSchemaSchema
>

export const UserTakedownComplianceSchemaSchema = v.object({
  event_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Event time.'),
    v.metadata({ examples: ['2021-07-06T18:40:40.000Z'] }),
  ),
  user: v.object({ id: UserIdSchema }),
  withheld_in_countries: v.pipe(v.array(CountryCodeSchema), v.minLength(1)),
})

export type UserTakedownComplianceSchema = v.InferOutput<typeof UserTakedownComplianceSchemaSchema>

export const UserWithheldComplianceSchemaSchema = v.object({
  user_withheld: UserTakedownComplianceSchemaSchema,
})

export type UserWithheldComplianceSchema = v.InferOutput<typeof UserWithheldComplianceSchemaSchema>

export const UserScrubGeoObjectSchemaSchema = v.object({
  event_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Event time.'),
    v.metadata({ examples: ['2021-07-06T18:40:40.000Z'] }),
  ),
  up_to_tweet_id: TweetIdSchema,
  user: v.object({ id: UserIdSchema }),
})

export type UserScrubGeoObjectSchema = v.InferOutput<typeof UserScrubGeoObjectSchemaSchema>

export const UserScrubGeoSchemaSchema = v.object({ scrub_geo: UserScrubGeoObjectSchemaSchema })

export type UserScrubGeoSchema = v.InferOutput<typeof UserScrubGeoSchemaSchema>

export const UserProfileModificationObjectSchemaSchema = v.object({
  event_at: v.pipe(
    v.pipe(
      v.string(),
      v.regex(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ),
    v.description('Event time.'),
    v.metadata({ examples: ['2021-07-06T18:40:40.000Z'] }),
  ),
  new_value: v.string(),
  profile_field: v.string(),
  user: v.object({ id: UserIdSchema }),
})

export type UserProfileModificationObjectSchema = v.InferOutput<
  typeof UserProfileModificationObjectSchemaSchema
>

export const UserProfileModificationComplianceSchemaSchema = v.object({
  user_profile_modification: UserProfileModificationObjectSchemaSchema,
})

export type UserProfileModificationComplianceSchema = v.InferOutput<
  typeof UserProfileModificationComplianceSchemaSchema
>

export const UserComplianceDataSchema = v.pipe(
  v.union([
    UserProtectComplianceSchemaSchema,
    UserUnprotectComplianceSchemaSchema,
    UserDeleteComplianceSchemaSchema,
    UserUndeleteComplianceSchemaSchema,
    UserSuspendComplianceSchemaSchema,
    UserUnsuspendComplianceSchemaSchema,
    UserWithheldComplianceSchemaSchema,
    UserScrubGeoSchemaSchema,
    UserProfileModificationComplianceSchemaSchema,
  ]),
  v.description('User compliance data.'),
)

export type UserComplianceData = v.InferOutput<typeof UserComplianceDataSchema>

export const UserComplianceStreamResponseSchema = v.pipe(
  v.union([
    v.pipe(v.object({ data: UserComplianceDataSchema }), v.description('User compliance event.')),
    v.object({ errors: v.pipe(v.array(ProblemSchema), v.minLength(1)) }),
  ]),
  v.description('User compliance stream events.'),
)

export type UserComplianceStreamResponse = v.InferOutput<typeof UserComplianceStreamResponseSchema>

export const UserIdMatchesAuthenticatedUserSchema = v.pipe(
  v.string(),
  v.description(
    'Unique identifier of this User. The value must be the same as the authenticated user.',
  ),
  v.metadata({ examples: ['2244994945'] }),
)

export type UserIdMatchesAuthenticatedUser = v.InferOutput<
  typeof UserIdMatchesAuthenticatedUserSchema
>

export const UsersFollowingCreateRequestSchema = v.object({ target_user_id: UserIdSchema })

export type UsersFollowingCreateRequest = v.InferOutput<typeof UsersFollowingCreateRequestSchema>

export const UsersFollowingCreateResponseSchema = v.partial(
  v.object({
    data: v.partial(v.object({ following: v.boolean(), pending_follow: v.boolean() })),
    errors: v.pipe(v.array(ProblemSchema), v.minLength(1)),
  }),
)

export type UsersFollowingCreateResponse = v.InferOutput<typeof UsersFollowingCreateResponseSchema>

export const UsersFollowingDeleteResponseSchema = v.partial(
  v.object({
    data: v.partial(v.object({ following: v.boolean() })),
    errors: v.pipe(v.array(ProblemSchema), v.minLength(1)),
  }),
)

export type UsersFollowingDeleteResponse = v.InferOutput<typeof UsersFollowingDeleteResponseSchema>

export const UsersLikesCreateRequestSchema = v.object({ tweet_id: TweetIdSchema })

export type UsersLikesCreateRequest = v.InferOutput<typeof UsersLikesCreateRequestSchema>

export const UsersLikesCreateResponseSchema = v.partial(
  v.object({
    data: v.partial(v.object({ liked: v.boolean() })),
    errors: v.pipe(v.array(ProblemSchema), v.minLength(1)),
  }),
)

export type UsersLikesCreateResponse = v.InferOutput<typeof UsersLikesCreateResponseSchema>

export const UsersLikesDeleteResponseSchema = v.partial(
  v.object({
    data: v.partial(v.object({ liked: v.boolean() })),
    errors: v.pipe(v.array(ProblemSchema), v.minLength(1)),
  }),
)

export type UsersLikesDeleteResponse = v.InferOutput<typeof UsersLikesDeleteResponseSchema>

export const UsersRetweetsCreateRequestSchema = v.object({ tweet_id: TweetIdSchema })

export type UsersRetweetsCreateRequest = v.InferOutput<typeof UsersRetweetsCreateRequestSchema>

export const UsersRetweetsCreateResponseSchema = v.partial(
  v.object({
    data: v.partial(v.object({ retweeted: v.boolean() })),
    errors: v.pipe(v.array(ProblemSchema), v.minLength(1)),
  }),
)

export type UsersRetweetsCreateResponse = v.InferOutput<typeof UsersRetweetsCreateResponseSchema>

export const UsersRetweetsDeleteResponseSchema = v.partial(
  v.object({
    data: v.partial(v.object({ retweeted: v.boolean() })),
    errors: v.pipe(v.array(ProblemSchema), v.minLength(1)),
  }),
)

export type UsersRetweetsDeleteResponse = v.InferOutput<typeof UsersRetweetsDeleteResponseSchema>

export const VideoSchema = v.intersect([
  MediaSchema,
  v.partial(
    v.object({
      duration_ms: v.pipe(v.number(), v.integer()),
      non_public_metrics: v.pipe(
        v.partial(
          v.object({
            playback_0_count: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description('Number of users who made it through 0% of the video.'),
            ),
            playback_100_count: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description('Number of users who made it through 100% of the video.'),
            ),
            playback_25_count: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description('Number of users who made it through 25% of the video.'),
            ),
            playback_50_count: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description('Number of users who made it through 50% of the video.'),
            ),
            playback_75_count: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description('Number of users who made it through 75% of the video.'),
            ),
          }),
        ),
        v.description('Nonpublic engagement metrics for the Media at the time of the request.'),
      ),
      organic_metrics: v.pipe(
        v.partial(
          v.object({
            playback_0_count: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description('Number of users who made it through 0% of the video.'),
            ),
            playback_100_count: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description('Number of users who made it through 100% of the video.'),
            ),
            playback_25_count: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description('Number of users who made it through 25% of the video.'),
            ),
            playback_50_count: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description('Number of users who made it through 50% of the video.'),
            ),
            playback_75_count: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description('Number of users who made it through 75% of the video.'),
            ),
            view_count: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description('Number of times this video has been viewed.'),
            ),
          }),
        ),
        v.description(
          'Organic nonpublic engagement metrics for the Media at the time of the request.',
        ),
      ),
      preview_image_url: v.pipe(v.string(), v.url()),
      promoted_metrics: v.pipe(
        v.partial(
          v.object({
            playback_0_count: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description('Number of users who made it through 0% of the video.'),
            ),
            playback_100_count: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description('Number of users who made it through 100% of the video.'),
            ),
            playback_25_count: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description('Number of users who made it through 25% of the video.'),
            ),
            playback_50_count: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description('Number of users who made it through 50% of the video.'),
            ),
            playback_75_count: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description('Number of users who made it through 75% of the video.'),
            ),
            view_count: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description('Number of times this video has been viewed.'),
            ),
          }),
        ),
        v.description(
          'Promoted nonpublic engagement metrics for the Media at the time of the request.',
        ),
      ),
      public_metrics: v.pipe(
        v.partial(
          v.object({
            view_count: v.pipe(
              v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
              v.description('Number of times this video has been viewed.'),
            ),
          }),
        ),
        v.description('Engagement metrics for the Media at the time of the request.'),
      ),
      variants: VariantsSchema,
    }),
  ),
])

export type Video = v.InferOutput<typeof VideoSchema>

export const ComplianceJobFieldsParameterParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => {
    if (typeof input !== 'string') return input
    const text = input
    return text === '' ? [] : text.split(',')
  }),
  v.pipe(
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(
      v.picklist([
        'created_at',
        'download_expires_at',
        'download_url',
        'id',
        'name',
        'resumable',
        'status',
        'type',
        'upload_expires_at',
        'upload_url',
      ]),
    ),
    v.minLength(1),
    v.check((input) => new Set(input).size === input.length),
  ),
  v.description('The fields available for a ComplianceJob object.'),
  v.metadata({
    examples: [
      [
        'created_at',
        'download_expires_at',
        'download_url',
        'id',
        'name',
        'resumable',
        'status',
        'type',
        'upload_expires_at',
        'upload_url',
      ],
    ],
  }),
)
export const DmConversationFieldsParameterParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => {
    if (typeof input !== 'string') return input
    const text = input
    return text === '' ? [] : text.split(',')
  }),
  v.pipe(
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.literal('id')),
    v.minLength(1),
    v.check((input) => new Set(input).size === input.length),
  ),
  v.description('The fields available for a DmConversation object.'),
  v.metadata({ examples: [['id']] }),
)
export const DmEventExpansionsParameterParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => {
    if (typeof input !== 'string') return input
    const text = input
    return text === '' ? [] : text.split(',')
  }),
  v.pipe(
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(
      v.picklist([
        'attachments.media_keys',
        'participant_ids',
        'referenced_tweets.id',
        'sender_id',
      ]),
    ),
    v.minLength(1),
    v.check((input) => new Set(input).size === input.length),
  ),
  v.description(
    'The list of fields you can expand for a [DmEvent](#DmEvent) object. If the field has an ID, it can be expanded into a full object.',
  ),
  v.metadata({
    examples: [['attachments.media_keys', 'participant_ids', 'referenced_tweets.id', 'sender_id']],
  }),
)
export const DmEventFieldsParameterParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => {
    if (typeof input !== 'string') return input
    const text = input
    return text === '' ? [] : text.split(',')
  }),
  v.pipe(
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(
      v.picklist([
        'attachments',
        'created_at',
        'dm_conversation_id',
        'event_type',
        'id',
        'participant_ids',
        'referenced_tweets',
        'sender_id',
        'text',
      ]),
    ),
    v.minLength(1),
    v.check((input) => new Set(input).size === input.length),
  ),
  v.description('The fields available for a DmEvent object.'),
  v.metadata({
    examples: [
      [
        'attachments',
        'created_at',
        'dm_conversation_id',
        'event_type',
        'id',
        'participant_ids',
        'referenced_tweets',
        'sender_id',
        'text',
      ],
    ],
  }),
)
export const ListExpansionsParameterParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => {
    if (typeof input !== 'string') return input
    const text = input
    return text === '' ? [] : text.split(',')
  }),
  v.pipe(
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.literal('owner_id')),
    v.minLength(1),
    v.check((input) => new Set(input).size === input.length),
  ),
  v.description(
    'The list of fields you can expand for a [List](#List) object. If the field has an ID, it can be expanded into a full object.',
  ),
  v.metadata({ examples: [['owner_id']] }),
)
export const ListFieldsParameterParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => {
    if (typeof input !== 'string') return input
    const text = input
    return text === '' ? [] : text.split(',')
  }),
  v.pipe(
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(
      v.picklist([
        'created_at',
        'description',
        'follower_count',
        'id',
        'member_count',
        'name',
        'owner_id',
        'private',
      ]),
    ),
    v.minLength(1),
    v.check((input) => new Set(input).size === input.length),
  ),
  v.description('The fields available for a List object.'),
  v.metadata({
    examples: [
      [
        'created_at',
        'description',
        'follower_count',
        'id',
        'member_count',
        'name',
        'owner_id',
        'private',
      ],
    ],
  }),
)
export const MediaFieldsParameterParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => {
    if (typeof input !== 'string') return input
    const text = input
    return text === '' ? [] : text.split(',')
  }),
  v.pipe(
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(
      v.picklist([
        'alt_text',
        'duration_ms',
        'height',
        'media_key',
        'non_public_metrics',
        'organic_metrics',
        'preview_image_url',
        'promoted_metrics',
        'public_metrics',
        'type',
        'url',
        'variants',
        'width',
      ]),
    ),
    v.minLength(1),
    v.check((input) => new Set(input).size === input.length),
  ),
  v.description('The fields available for a Media object.'),
  v.metadata({
    examples: [
      [
        'alt_text',
        'duration_ms',
        'height',
        'media_key',
        'non_public_metrics',
        'organic_metrics',
        'preview_image_url',
        'promoted_metrics',
        'public_metrics',
        'type',
        'url',
        'variants',
        'width',
      ],
    ],
  }),
)
export const PlaceFieldsParameterParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => {
    if (typeof input !== 'string') return input
    const text = input
    return text === '' ? [] : text.split(',')
  }),
  v.pipe(
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(
      v.picklist([
        'contained_within',
        'country',
        'country_code',
        'full_name',
        'geo',
        'id',
        'name',
        'place_type',
      ]),
    ),
    v.minLength(1),
    v.check((input) => new Set(input).size === input.length),
  ),
  v.description('The fields available for a Place object.'),
  v.metadata({
    examples: [
      [
        'contained_within',
        'country',
        'country_code',
        'full_name',
        'geo',
        'id',
        'name',
        'place_type',
      ],
    ],
  }),
)
export const PollFieldsParameterParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => {
    if (typeof input !== 'string') return input
    const text = input
    return text === '' ? [] : text.split(',')
  }),
  v.pipe(
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.picklist(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status'])),
    v.minLength(1),
    v.check((input) => new Set(input).size === input.length),
  ),
  v.description('The fields available for a Poll object.'),
  v.metadata({
    examples: [['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']],
  }),
)
export const SearchCountFieldsParameterParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => {
    if (typeof input !== 'string') return input
    const text = input
    return text === '' ? [] : text.split(',')
  }),
  v.pipe(
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.picklist(['end', 'start', 'tweet_count'])),
    v.minLength(1),
    v.check((input) => new Set(input).size === input.length),
  ),
  v.description('The fields available for a SearchCount object.'),
  v.metadata({ examples: [['end', 'start', 'tweet_count']] }),
)
export const SpaceExpansionsParameterParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => {
    if (typeof input !== 'string') return input
    const text = input
    return text === '' ? [] : text.split(',')
  }),
  v.pipe(
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.picklist(['creator_id', 'host_ids', 'invited_user_ids', 'speaker_ids', 'topic_ids'])),
    v.minLength(1),
    v.check((input) => new Set(input).size === input.length),
  ),
  v.description(
    'The list of fields you can expand for a [Space](#Space) object. If the field has an ID, it can be expanded into a full object.',
  ),
  v.metadata({
    examples: [['creator_id', 'host_ids', 'invited_user_ids', 'speaker_ids', 'topic_ids']],
  }),
)
export const SpaceFieldsParameterParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => {
    if (typeof input !== 'string') return input
    const text = input
    return text === '' ? [] : text.split(',')
  }),
  v.pipe(
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(
      v.picklist([
        'created_at',
        'creator_id',
        'ended_at',
        'host_ids',
        'id',
        'invited_user_ids',
        'is_ticketed',
        'lang',
        'participant_count',
        'scheduled_start',
        'speaker_ids',
        'started_at',
        'state',
        'subscriber_count',
        'title',
        'topic_ids',
        'updated_at',
      ]),
    ),
    v.minLength(1),
    v.check((input) => new Set(input).size === input.length),
  ),
  v.description('The fields available for a Space object.'),
  v.metadata({
    examples: [
      [
        'created_at',
        'creator_id',
        'ended_at',
        'host_ids',
        'id',
        'invited_user_ids',
        'is_ticketed',
        'lang',
        'participant_count',
        'scheduled_start',
        'speaker_ids',
        'started_at',
        'state',
        'subscriber_count',
        'title',
        'topic_ids',
        'updated_at',
      ],
    ],
  }),
)
export const TopicFieldsParameterParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => {
    if (typeof input !== 'string') return input
    const text = input
    return text === '' ? [] : text.split(',')
  }),
  v.pipe(
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.picklist(['description', 'id', 'name'])),
    v.minLength(1),
    v.check((input) => new Set(input).size === input.length),
  ),
  v.description('The fields available for a Topic object.'),
  v.metadata({ examples: [['description', 'id', 'name']] }),
)
export const TweetExpansionsParameterParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => {
    if (typeof input !== 'string') return input
    const text = input
    return text === '' ? [] : text.split(',')
  }),
  v.pipe(
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(
      v.picklist([
        'attachments.media_keys',
        'attachments.poll_ids',
        'author_id',
        'edit_history_tweet_ids',
        'entities.mentions.username',
        'geo.place_id',
        'in_reply_to_user_id',
        'referenced_tweets.id',
        'referenced_tweets.id.author_id',
      ]),
    ),
    v.minLength(1),
    v.check((input) => new Set(input).size === input.length),
  ),
  v.description(
    'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
  ),
  v.metadata({
    examples: [
      [
        'attachments.media_keys',
        'attachments.poll_ids',
        'author_id',
        'edit_history_tweet_ids',
        'entities.mentions.username',
        'geo.place_id',
        'in_reply_to_user_id',
        'referenced_tweets.id',
        'referenced_tweets.id.author_id',
      ],
    ],
  }),
)
export const TweetFieldsParameterParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => {
    if (typeof input !== 'string') return input
    const text = input
    return text === '' ? [] : text.split(',')
  }),
  v.pipe(
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(
      v.picklist([
        'attachments',
        'author_id',
        'context_annotations',
        'conversation_id',
        'created_at',
        'edit_controls',
        'edit_history_tweet_ids',
        'entities',
        'geo',
        'id',
        'in_reply_to_user_id',
        'lang',
        'non_public_metrics',
        'organic_metrics',
        'possibly_sensitive',
        'promoted_metrics',
        'public_metrics',
        'referenced_tweets',
        'reply_settings',
        'source',
        'text',
        'withheld',
      ]),
    ),
    v.minLength(1),
    v.check((input) => new Set(input).size === input.length),
  ),
  v.description('The fields available for a Tweet object.'),
  v.metadata({
    examples: [
      [
        'attachments',
        'author_id',
        'context_annotations',
        'conversation_id',
        'created_at',
        'edit_controls',
        'edit_history_tweet_ids',
        'entities',
        'geo',
        'id',
        'in_reply_to_user_id',
        'lang',
        'non_public_metrics',
        'organic_metrics',
        'possibly_sensitive',
        'promoted_metrics',
        'public_metrics',
        'referenced_tweets',
        'reply_settings',
        'source',
        'text',
        'withheld',
      ],
    ],
  }),
)
export const UserExpansionsParameterParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => {
    if (typeof input !== 'string') return input
    const text = input
    return text === '' ? [] : text.split(',')
  }),
  v.pipe(
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(v.literal('pinned_tweet_id')),
    v.minLength(1),
    v.check((input) => new Set(input).size === input.length),
  ),
  v.description(
    'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
  ),
  v.metadata({ examples: [['pinned_tweet_id']] }),
)
export const UserFieldsParameterParamsSchema = v.pipe(
  v.unknown(),
  v.transform((input) => {
    if (typeof input !== 'string') return input
    const text = input
    return text === '' ? [] : text.split(',')
  }),
  v.pipe(
    v.unknown(),
    v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
    v.array(
      v.picklist([
        'created_at',
        'description',
        'entities',
        'id',
        'location',
        'name',
        'pinned_tweet_id',
        'profile_image_url',
        'protected',
        'public_metrics',
        'url',
        'username',
        'verified',
        'verified_type',
        'withheld',
      ]),
    ),
    v.minLength(1),
    v.check((input) => new Set(input).size === input.length),
  ),
  v.description('The fields available for a User object.'),
  v.metadata({
    examples: [
      [
        'created_at',
        'description',
        'entities',
        'id',
        'location',
        'name',
        'pinned_tweet_id',
        'profile_image_url',
        'protected',
        'public_metrics',
        'url',
        'username',
        'verified',
        'verified_type',
        'withheld',
      ],
    ],
  }),
)

export const BearerTokenSecurityScheme = { scheme: 'bearer', type: 'http' }
export const OAuth2UserTokenSecurityScheme = {
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://api.twitter.com/2/oauth2/authorize',
      scopes: {
        'block.read': 'Accounts you’ve blocked.',
        'block.write': 'Block and unblock accounts for you.',
        'bookmark.read': 'Allows an app to read bookmarked Tweets',
        'bookmark.write': 'Allows an app to create and delete bookmarks',
        'dm.read': 'All your Direct Messages',
        'dm.write': 'Send and manage Direct Messages for you',
        'follows.read': 'People who follow you and people who you follow.',
        'follows.write': 'Follow and unfollow people for you.',
        'like.read': 'Tweets you’ve liked and likes you can view.',
        'like.write': 'Like and un-like Tweets for you.',
        'list.read':
          'Lists, list members, and list followers of lists you’ve created or are a member of, including private lists.',
        'list.write': 'Create and manage Lists for you.',
        'mute.read': 'Accounts you’ve muted.',
        'mute.write': 'Mute and unmute accounts for you.',
        'offline.access': 'App can request refresh token.',
        'space.read': 'Access all of the Spaces you can see.',
        'tweet.moderate.write': 'Hide and unhide replies to your Tweets.',
        'tweet.read': 'All the Tweets you can see, including Tweets from protected accounts.',
        'tweet.write': 'Tweet and retweet for you.',
        'users.read':
          'Any account you can see, including protected accounts. Any account you can see, including protected accounts.',
      },
      tokenUrl: 'https://api.twitter.com/2/oauth2/token',
    },
  },
  type: 'oauth2',
}
export const UserTokenSecurityScheme = { scheme: 'OAuth', type: 'http' }

export const get2ComplianceJobsHandler = defineHandler({
  query: v.object({
    type: v.picklist(['tweets', 'users']),
    status: v.optional(v.picklist(['created', 'in_progress', 'failed', 'complete'])),
    'compliance_job.fields': v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'created_at',
              'download_expires_at',
              'download_url',
              'id',
              'name',
              'resumable',
              'status',
              'type',
              'upload_expires_at',
              'upload_url',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a ComplianceJob object.'),
        v.metadata({
          examples: [
            [
              'created_at',
              'download_expires_at',
              'download_url',
              'id',
              'name',
              'resumable',
              'status',
              'type',
              'upload_expires_at',
              'upload_url',
            ],
          ],
        }),
      ),
    ),
  }),
  response: Get2ComplianceJobsResponseSchema,
})

export const post2ComplianceJobsHandler = defineHandler({
  json: CreateComplianceJobRequestSchema,
  response: CreateComplianceJobResponseSchema,
})

export const get2ComplianceJobsIdHandler = defineHandler({
  param: v.object({ id: JobIdSchema }),
  query: v.partial(
    v.object({
      'compliance_job.fields': v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'created_at',
              'download_expires_at',
              'download_url',
              'id',
              'name',
              'resumable',
              'status',
              'type',
              'upload_expires_at',
              'upload_url',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a ComplianceJob object.'),
        v.metadata({
          examples: [
            [
              'created_at',
              'download_expires_at',
              'download_url',
              'id',
              'name',
              'resumable',
              'status',
              'type',
              'upload_expires_at',
              'upload_url',
            ],
          ],
        }),
      ),
    }),
  ),
  response: Get2ComplianceJobsIdResponseSchema,
})

export const post2DmConversationsHandler = defineHandler({
  json: CreateDmConversationRequestSchema,
  response: CreateDmEventResponseSchema,
})

export const get2DmConversationsWithParticipantIdDmEventsHandler = defineHandler({
  param: v.object({ participant_id: UserIdSchema }),
  query: v.object({
    max_results: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(100),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    pagination_token: v.optional(PaginationToken32Schema),
    event_types: v.pipe(
      v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['MessageCreate', 'ParticipantsJoin', 'ParticipantsLeave'])),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        ['MessageCreate', 'ParticipantsLeave', 'ParticipantsJoin'],
      ),
      v.metadata({ examples: [['MessageCreate', 'ParticipantsLeave']] }),
    ),
    'dm_event.fields': v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'attachments',
              'created_at',
              'dm_conversation_id',
              'event_type',
              'id',
              'participant_ids',
              'referenced_tweets',
              'sender_id',
              'text',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a DmEvent object.'),
        v.metadata({
          examples: [
            [
              'attachments',
              'created_at',
              'dm_conversation_id',
              'event_type',
              'id',
              'participant_ids',
              'referenced_tweets',
              'sender_id',
              'text',
            ],
          ],
        }),
      ),
    ),
    expansions: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'attachments.media_keys',
              'participant_ids',
              'referenced_tweets.id',
              'sender_id',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description(
          'The list of fields you can expand for a [DmEvent](#DmEvent) object. If the field has an ID, it can be expanded into a full object.',
        ),
        v.metadata({
          examples: [
            ['attachments.media_keys', 'participant_ids', 'referenced_tweets.id', 'sender_id'],
          ],
        }),
      ),
    ),
    'media.fields': v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'alt_text',
              'duration_ms',
              'height',
              'media_key',
              'non_public_metrics',
              'organic_metrics',
              'preview_image_url',
              'promoted_metrics',
              'public_metrics',
              'type',
              'url',
              'variants',
              'width',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a Media object.'),
        v.metadata({
          examples: [
            [
              'alt_text',
              'duration_ms',
              'height',
              'media_key',
              'non_public_metrics',
              'organic_metrics',
              'preview_image_url',
              'promoted_metrics',
              'public_metrics',
              'type',
              'url',
              'variants',
              'width',
            ],
          ],
        }),
      ),
    ),
    'user.fields': v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'created_at',
              'description',
              'entities',
              'id',
              'location',
              'name',
              'pinned_tweet_id',
              'profile_image_url',
              'protected',
              'public_metrics',
              'url',
              'username',
              'verified',
              'verified_type',
              'withheld',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a User object.'),
        v.metadata({
          examples: [
            [
              'created_at',
              'description',
              'entities',
              'id',
              'location',
              'name',
              'pinned_tweet_id',
              'profile_image_url',
              'protected',
              'public_metrics',
              'url',
              'username',
              'verified',
              'verified_type',
              'withheld',
            ],
          ],
        }),
      ),
    ),
    'tweet.fields': v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'attachments',
              'author_id',
              'context_annotations',
              'conversation_id',
              'created_at',
              'edit_controls',
              'edit_history_tweet_ids',
              'entities',
              'geo',
              'id',
              'in_reply_to_user_id',
              'lang',
              'non_public_metrics',
              'organic_metrics',
              'possibly_sensitive',
              'promoted_metrics',
              'public_metrics',
              'referenced_tweets',
              'reply_settings',
              'source',
              'text',
              'withheld',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a Tweet object.'),
        v.metadata({
          examples: [
            [
              'attachments',
              'author_id',
              'context_annotations',
              'conversation_id',
              'created_at',
              'edit_controls',
              'edit_history_tweet_ids',
              'entities',
              'geo',
              'id',
              'in_reply_to_user_id',
              'lang',
              'non_public_metrics',
              'organic_metrics',
              'possibly_sensitive',
              'promoted_metrics',
              'public_metrics',
              'referenced_tweets',
              'reply_settings',
              'source',
              'text',
              'withheld',
            ],
          ],
        }),
      ),
    ),
  }),
  response: Get2DmConversationsWithParticipantIdDmEventsResponseSchema,
})

export const post2DmConversationsWithParticipantIdMessagesHandler = defineHandler({
  param: v.object({ participant_id: UserIdSchema }),
  json: CreateMessageRequestSchema,
  response: CreateDmEventResponseSchema,
})

export const post2DmConversationsDmConversationIdMessagesHandler = defineHandler({
  param: v.object({ dm_conversation_id: v.string() }),
  json: CreateMessageRequestSchema,
  response: CreateDmEventResponseSchema,
})

export const get2DmConversationsIdDmEventsHandler = defineHandler({
  param: v.object({ id: DmConversationIdSchema }),
  query: v.object({
    max_results: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(100),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    pagination_token: v.optional(PaginationToken32Schema),
    event_types: v.pipe(
      v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['MessageCreate', 'ParticipantsJoin', 'ParticipantsLeave'])),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        ['MessageCreate', 'ParticipantsLeave', 'ParticipantsJoin'],
      ),
      v.metadata({ examples: [['MessageCreate', 'ParticipantsLeave']] }),
    ),
    'dm_event.fields': v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'attachments',
              'created_at',
              'dm_conversation_id',
              'event_type',
              'id',
              'participant_ids',
              'referenced_tweets',
              'sender_id',
              'text',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a DmEvent object.'),
        v.metadata({
          examples: [
            [
              'attachments',
              'created_at',
              'dm_conversation_id',
              'event_type',
              'id',
              'participant_ids',
              'referenced_tweets',
              'sender_id',
              'text',
            ],
          ],
        }),
      ),
    ),
    expansions: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'attachments.media_keys',
              'participant_ids',
              'referenced_tweets.id',
              'sender_id',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description(
          'The list of fields you can expand for a [DmEvent](#DmEvent) object. If the field has an ID, it can be expanded into a full object.',
        ),
        v.metadata({
          examples: [
            ['attachments.media_keys', 'participant_ids', 'referenced_tweets.id', 'sender_id'],
          ],
        }),
      ),
    ),
    'media.fields': v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'alt_text',
              'duration_ms',
              'height',
              'media_key',
              'non_public_metrics',
              'organic_metrics',
              'preview_image_url',
              'promoted_metrics',
              'public_metrics',
              'type',
              'url',
              'variants',
              'width',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a Media object.'),
        v.metadata({
          examples: [
            [
              'alt_text',
              'duration_ms',
              'height',
              'media_key',
              'non_public_metrics',
              'organic_metrics',
              'preview_image_url',
              'promoted_metrics',
              'public_metrics',
              'type',
              'url',
              'variants',
              'width',
            ],
          ],
        }),
      ),
    ),
    'user.fields': v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'created_at',
              'description',
              'entities',
              'id',
              'location',
              'name',
              'pinned_tweet_id',
              'profile_image_url',
              'protected',
              'public_metrics',
              'url',
              'username',
              'verified',
              'verified_type',
              'withheld',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a User object.'),
        v.metadata({
          examples: [
            [
              'created_at',
              'description',
              'entities',
              'id',
              'location',
              'name',
              'pinned_tweet_id',
              'profile_image_url',
              'protected',
              'public_metrics',
              'url',
              'username',
              'verified',
              'verified_type',
              'withheld',
            ],
          ],
        }),
      ),
    ),
    'tweet.fields': v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'attachments',
              'author_id',
              'context_annotations',
              'conversation_id',
              'created_at',
              'edit_controls',
              'edit_history_tweet_ids',
              'entities',
              'geo',
              'id',
              'in_reply_to_user_id',
              'lang',
              'non_public_metrics',
              'organic_metrics',
              'possibly_sensitive',
              'promoted_metrics',
              'public_metrics',
              'referenced_tweets',
              'reply_settings',
              'source',
              'text',
              'withheld',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a Tweet object.'),
        v.metadata({
          examples: [
            [
              'attachments',
              'author_id',
              'context_annotations',
              'conversation_id',
              'created_at',
              'edit_controls',
              'edit_history_tweet_ids',
              'entities',
              'geo',
              'id',
              'in_reply_to_user_id',
              'lang',
              'non_public_metrics',
              'organic_metrics',
              'possibly_sensitive',
              'promoted_metrics',
              'public_metrics',
              'referenced_tweets',
              'reply_settings',
              'source',
              'text',
              'withheld',
            ],
          ],
        }),
      ),
    ),
  }),
  response: Get2DmConversationsIdDmEventsResponseSchema,
})

export const get2DmEventsHandler = defineHandler({
  query: v.object({
    max_results: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(100),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    pagination_token: v.optional(PaginationToken32Schema),
    event_types: v.pipe(
      v.optional(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['MessageCreate', 'ParticipantsJoin', 'ParticipantsLeave'])),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        ['MessageCreate', 'ParticipantsLeave', 'ParticipantsJoin'],
      ),
      v.metadata({ examples: [['MessageCreate', 'ParticipantsLeave']] }),
    ),
    'dm_event.fields': v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'attachments',
              'created_at',
              'dm_conversation_id',
              'event_type',
              'id',
              'participant_ids',
              'referenced_tweets',
              'sender_id',
              'text',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a DmEvent object.'),
        v.metadata({
          examples: [
            [
              'attachments',
              'created_at',
              'dm_conversation_id',
              'event_type',
              'id',
              'participant_ids',
              'referenced_tweets',
              'sender_id',
              'text',
            ],
          ],
        }),
      ),
    ),
    expansions: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'attachments.media_keys',
              'participant_ids',
              'referenced_tweets.id',
              'sender_id',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description(
          'The list of fields you can expand for a [DmEvent](#DmEvent) object. If the field has an ID, it can be expanded into a full object.',
        ),
        v.metadata({
          examples: [
            ['attachments.media_keys', 'participant_ids', 'referenced_tweets.id', 'sender_id'],
          ],
        }),
      ),
    ),
    'media.fields': v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'alt_text',
              'duration_ms',
              'height',
              'media_key',
              'non_public_metrics',
              'organic_metrics',
              'preview_image_url',
              'promoted_metrics',
              'public_metrics',
              'type',
              'url',
              'variants',
              'width',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a Media object.'),
        v.metadata({
          examples: [
            [
              'alt_text',
              'duration_ms',
              'height',
              'media_key',
              'non_public_metrics',
              'organic_metrics',
              'preview_image_url',
              'promoted_metrics',
              'public_metrics',
              'type',
              'url',
              'variants',
              'width',
            ],
          ],
        }),
      ),
    ),
    'user.fields': v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'created_at',
              'description',
              'entities',
              'id',
              'location',
              'name',
              'pinned_tweet_id',
              'profile_image_url',
              'protected',
              'public_metrics',
              'url',
              'username',
              'verified',
              'verified_type',
              'withheld',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a User object.'),
        v.metadata({
          examples: [
            [
              'created_at',
              'description',
              'entities',
              'id',
              'location',
              'name',
              'pinned_tweet_id',
              'profile_image_url',
              'protected',
              'public_metrics',
              'url',
              'username',
              'verified',
              'verified_type',
              'withheld',
            ],
          ],
        }),
      ),
    ),
    'tweet.fields': v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'attachments',
              'author_id',
              'context_annotations',
              'conversation_id',
              'created_at',
              'edit_controls',
              'edit_history_tweet_ids',
              'entities',
              'geo',
              'id',
              'in_reply_to_user_id',
              'lang',
              'non_public_metrics',
              'organic_metrics',
              'possibly_sensitive',
              'promoted_metrics',
              'public_metrics',
              'referenced_tweets',
              'reply_settings',
              'source',
              'text',
              'withheld',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a Tweet object.'),
        v.metadata({
          examples: [
            [
              'attachments',
              'author_id',
              'context_annotations',
              'conversation_id',
              'created_at',
              'edit_controls',
              'edit_history_tweet_ids',
              'entities',
              'geo',
              'id',
              'in_reply_to_user_id',
              'lang',
              'non_public_metrics',
              'organic_metrics',
              'possibly_sensitive',
              'promoted_metrics',
              'public_metrics',
              'referenced_tweets',
              'reply_settings',
              'source',
              'text',
              'withheld',
            ],
          ],
        }),
      ),
    ),
  }),
  response: Get2DmEventsResponseSchema,
})

export const post2ListsHandler = defineHandler({
  json: ListCreateRequestSchema,
  response: ListCreateResponseSchema,
})

export const get2ListsIdHandler = defineHandler({
  param: v.object({ id: ListIdSchema }),
  query: v.partial(
    v.object({
      'list.fields': v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'created_at',
              'description',
              'follower_count',
              'id',
              'member_count',
              'name',
              'owner_id',
              'private',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a List object.'),
        v.metadata({
          examples: [
            [
              'created_at',
              'description',
              'follower_count',
              'id',
              'member_count',
              'name',
              'owner_id',
              'private',
            ],
          ],
        }),
      ),
      expansions: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('owner_id')),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description(
          'The list of fields you can expand for a [List](#List) object. If the field has an ID, it can be expanded into a full object.',
        ),
        v.metadata({ examples: [['owner_id']] }),
      ),
      'user.fields': v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'created_at',
              'description',
              'entities',
              'id',
              'location',
              'name',
              'pinned_tweet_id',
              'profile_image_url',
              'protected',
              'public_metrics',
              'url',
              'username',
              'verified',
              'verified_type',
              'withheld',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a User object.'),
        v.metadata({
          examples: [
            [
              'created_at',
              'description',
              'entities',
              'id',
              'location',
              'name',
              'pinned_tweet_id',
              'profile_image_url',
              'protected',
              'public_metrics',
              'url',
              'username',
              'verified',
              'verified_type',
              'withheld',
            ],
          ],
        }),
      ),
    }),
  ),
  response: Get2ListsIdResponseSchema,
})

export const put2ListsIdHandler = defineHandler({
  param: v.object({ id: ListIdSchema }),
  json: ListUpdateRequestSchema,
  response: ListUpdateResponseSchema,
})

export const delete2ListsIdHandler = defineHandler({
  param: v.object({ id: ListIdSchema }),
  response: ListDeleteResponseSchema,
})

export const get2ListsIdFollowersHandler = defineHandler({
  param: v.object({ id: ListIdSchema }),
  query: v.object({
    max_results: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(100),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    pagination_token: v.optional(PaginationTokenLongSchema),
    'user.fields': v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'created_at',
              'description',
              'entities',
              'id',
              'location',
              'name',
              'pinned_tweet_id',
              'profile_image_url',
              'protected',
              'public_metrics',
              'url',
              'username',
              'verified',
              'verified_type',
              'withheld',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a User object.'),
        v.metadata({
          examples: [
            [
              'created_at',
              'description',
              'entities',
              'id',
              'location',
              'name',
              'pinned_tweet_id',
              'profile_image_url',
              'protected',
              'public_metrics',
              'url',
              'username',
              'verified',
              'verified_type',
              'withheld',
            ],
          ],
        }),
      ),
    ),
    expansions: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('pinned_tweet_id')),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description(
          'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
        ),
        v.metadata({ examples: [['pinned_tweet_id']] }),
      ),
    ),
    'tweet.fields': v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'attachments',
              'author_id',
              'context_annotations',
              'conversation_id',
              'created_at',
              'edit_controls',
              'edit_history_tweet_ids',
              'entities',
              'geo',
              'id',
              'in_reply_to_user_id',
              'lang',
              'non_public_metrics',
              'organic_metrics',
              'possibly_sensitive',
              'promoted_metrics',
              'public_metrics',
              'referenced_tweets',
              'reply_settings',
              'source',
              'text',
              'withheld',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a Tweet object.'),
        v.metadata({
          examples: [
            [
              'attachments',
              'author_id',
              'context_annotations',
              'conversation_id',
              'created_at',
              'edit_controls',
              'edit_history_tweet_ids',
              'entities',
              'geo',
              'id',
              'in_reply_to_user_id',
              'lang',
              'non_public_metrics',
              'organic_metrics',
              'possibly_sensitive',
              'promoted_metrics',
              'public_metrics',
              'referenced_tweets',
              'reply_settings',
              'source',
              'text',
              'withheld',
            ],
          ],
        }),
      ),
    ),
  }),
  response: Get2ListsIdFollowersResponseSchema,
})

export const get2ListsIdMembersHandler = defineHandler({
  param: v.object({ id: ListIdSchema }),
  query: v.object({
    max_results: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(100),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    pagination_token: v.optional(PaginationTokenLongSchema),
    'user.fields': v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'created_at',
              'description',
              'entities',
              'id',
              'location',
              'name',
              'pinned_tweet_id',
              'profile_image_url',
              'protected',
              'public_metrics',
              'url',
              'username',
              'verified',
              'verified_type',
              'withheld',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a User object.'),
        v.metadata({
          examples: [
            [
              'created_at',
              'description',
              'entities',
              'id',
              'location',
              'name',
              'pinned_tweet_id',
              'profile_image_url',
              'protected',
              'public_metrics',
              'url',
              'username',
              'verified',
              'verified_type',
              'withheld',
            ],
          ],
        }),
      ),
    ),
    expansions: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('pinned_tweet_id')),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description(
          'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
        ),
        v.metadata({ examples: [['pinned_tweet_id']] }),
      ),
    ),
    'tweet.fields': v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'attachments',
              'author_id',
              'context_annotations',
              'conversation_id',
              'created_at',
              'edit_controls',
              'edit_history_tweet_ids',
              'entities',
              'geo',
              'id',
              'in_reply_to_user_id',
              'lang',
              'non_public_metrics',
              'organic_metrics',
              'possibly_sensitive',
              'promoted_metrics',
              'public_metrics',
              'referenced_tweets',
              'reply_settings',
              'source',
              'text',
              'withheld',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a Tweet object.'),
        v.metadata({
          examples: [
            [
              'attachments',
              'author_id',
              'context_annotations',
              'conversation_id',
              'created_at',
              'edit_controls',
              'edit_history_tweet_ids',
              'entities',
              'geo',
              'id',
              'in_reply_to_user_id',
              'lang',
              'non_public_metrics',
              'organic_metrics',
              'possibly_sensitive',
              'promoted_metrics',
              'public_metrics',
              'referenced_tweets',
              'reply_settings',
              'source',
              'text',
              'withheld',
            ],
          ],
        }),
      ),
    ),
  }),
  response: Get2ListsIdMembersResponseSchema,
})

export const post2ListsIdMembersHandler = defineHandler({
  param: v.object({ id: ListIdSchema }),
  json: ListAddUserRequestSchema,
  response: ListMutateResponseSchema,
})

export const delete2ListsIdMembersUserIdHandler = defineHandler({
  param: v.object({ id: ListIdSchema, user_id: UserIdSchema }),
  response: ListMutateResponseSchema,
})

export const get2ListsIdTweetsHandler = defineHandler({
  param: v.object({ id: ListIdSchema }),
  query: v.object({
    max_results: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(100),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    pagination_token: v.optional(PaginationToken36Schema),
    'tweet.fields': v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'attachments',
              'author_id',
              'context_annotations',
              'conversation_id',
              'created_at',
              'edit_controls',
              'edit_history_tweet_ids',
              'entities',
              'geo',
              'id',
              'in_reply_to_user_id',
              'lang',
              'non_public_metrics',
              'organic_metrics',
              'possibly_sensitive',
              'promoted_metrics',
              'public_metrics',
              'referenced_tweets',
              'reply_settings',
              'source',
              'text',
              'withheld',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a Tweet object.'),
        v.metadata({
          examples: [
            [
              'attachments',
              'author_id',
              'context_annotations',
              'conversation_id',
              'created_at',
              'edit_controls',
              'edit_history_tweet_ids',
              'entities',
              'geo',
              'id',
              'in_reply_to_user_id',
              'lang',
              'non_public_metrics',
              'organic_metrics',
              'possibly_sensitive',
              'promoted_metrics',
              'public_metrics',
              'referenced_tweets',
              'reply_settings',
              'source',
              'text',
              'withheld',
            ],
          ],
        }),
      ),
    ),
    expansions: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'attachments.media_keys',
              'attachments.poll_ids',
              'author_id',
              'edit_history_tweet_ids',
              'entities.mentions.username',
              'geo.place_id',
              'in_reply_to_user_id',
              'referenced_tweets.id',
              'referenced_tweets.id.author_id',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description(
          'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
        ),
        v.metadata({
          examples: [
            [
              'attachments.media_keys',
              'attachments.poll_ids',
              'author_id',
              'edit_history_tweet_ids',
              'entities.mentions.username',
              'geo.place_id',
              'in_reply_to_user_id',
              'referenced_tweets.id',
              'referenced_tweets.id.author_id',
            ],
          ],
        }),
      ),
    ),
    'media.fields': v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'alt_text',
              'duration_ms',
              'height',
              'media_key',
              'non_public_metrics',
              'organic_metrics',
              'preview_image_url',
              'promoted_metrics',
              'public_metrics',
              'type',
              'url',
              'variants',
              'width',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a Media object.'),
        v.metadata({
          examples: [
            [
              'alt_text',
              'duration_ms',
              'height',
              'media_key',
              'non_public_metrics',
              'organic_metrics',
              'preview_image_url',
              'promoted_metrics',
              'public_metrics',
              'type',
              'url',
              'variants',
              'width',
            ],
          ],
        }),
      ),
    ),
    'poll.fields': v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a Poll object.'),
        v.metadata({
          examples: [['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']],
        }),
      ),
    ),
    'user.fields': v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'created_at',
              'description',
              'entities',
              'id',
              'location',
              'name',
              'pinned_tweet_id',
              'profile_image_url',
              'protected',
              'public_metrics',
              'url',
              'username',
              'verified',
              'verified_type',
              'withheld',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a User object.'),
        v.metadata({
          examples: [
            [
              'created_at',
              'description',
              'entities',
              'id',
              'location',
              'name',
              'pinned_tweet_id',
              'profile_image_url',
              'protected',
              'public_metrics',
              'url',
              'username',
              'verified',
              'verified_type',
              'withheld',
            ],
          ],
        }),
      ),
    ),
    'place.fields': v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'contained_within',
              'country',
              'country_code',
              'full_name',
              'geo',
              'id',
              'name',
              'place_type',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a Place object.'),
        v.metadata({
          examples: [
            [
              'contained_within',
              'country',
              'country_code',
              'full_name',
              'geo',
              'id',
              'name',
              'place_type',
            ],
          ],
        }),
      ),
    ),
  }),
  response: Get2ListsIdTweetsResponseSchema,
})

export const get2OpenapiJsonHandler = defineHandler({ response: v.object({}) })

export const get2SpacesHandler = defineHandler({
  query: v.object({
    ids: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(
        v.pipe(
          v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]{1,13}$/)),
          v.description('The unique identifier of this Space.'),
          v.metadata({ examples: ['1SLjjRYNejbKM'] }),
        ),
      ),
      v.minLength(1),
      v.maxLength(100),
    ),
    'space.fields': v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'created_at',
              'creator_id',
              'ended_at',
              'host_ids',
              'id',
              'invited_user_ids',
              'is_ticketed',
              'lang',
              'participant_count',
              'scheduled_start',
              'speaker_ids',
              'started_at',
              'state',
              'subscriber_count',
              'title',
              'topic_ids',
              'updated_at',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a Space object.'),
        v.metadata({
          examples: [
            [
              'created_at',
              'creator_id',
              'ended_at',
              'host_ids',
              'id',
              'invited_user_ids',
              'is_ticketed',
              'lang',
              'participant_count',
              'scheduled_start',
              'speaker_ids',
              'started_at',
              'state',
              'subscriber_count',
              'title',
              'topic_ids',
              'updated_at',
            ],
          ],
        }),
      ),
    ),
    expansions: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist(['creator_id', 'host_ids', 'invited_user_ids', 'speaker_ids', 'topic_ids']),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description(
          'The list of fields you can expand for a [Space](#Space) object. If the field has an ID, it can be expanded into a full object.',
        ),
        v.metadata({
          examples: [['creator_id', 'host_ids', 'invited_user_ids', 'speaker_ids', 'topic_ids']],
        }),
      ),
    ),
    'user.fields': v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'created_at',
              'description',
              'entities',
              'id',
              'location',
              'name',
              'pinned_tweet_id',
              'profile_image_url',
              'protected',
              'public_metrics',
              'url',
              'username',
              'verified',
              'verified_type',
              'withheld',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a User object.'),
        v.metadata({
          examples: [
            [
              'created_at',
              'description',
              'entities',
              'id',
              'location',
              'name',
              'pinned_tweet_id',
              'profile_image_url',
              'protected',
              'public_metrics',
              'url',
              'username',
              'verified',
              'verified_type',
              'withheld',
            ],
          ],
        }),
      ),
    ),
    'topic.fields': v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['description', 'id', 'name'])),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a Topic object.'),
        v.metadata({ examples: [['description', 'id', 'name']] }),
      ),
    ),
  }),
  response: Get2SpacesResponseSchema,
})

export const get2SpacesByCreatorIdsHandler = defineHandler({
  query: v.object({
    user_ids: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(UserIdSchema),
      v.minLength(1),
      v.maxLength(100),
    ),
    'space.fields': v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'created_at',
              'creator_id',
              'ended_at',
              'host_ids',
              'id',
              'invited_user_ids',
              'is_ticketed',
              'lang',
              'participant_count',
              'scheduled_start',
              'speaker_ids',
              'started_at',
              'state',
              'subscriber_count',
              'title',
              'topic_ids',
              'updated_at',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a Space object.'),
        v.metadata({
          examples: [
            [
              'created_at',
              'creator_id',
              'ended_at',
              'host_ids',
              'id',
              'invited_user_ids',
              'is_ticketed',
              'lang',
              'participant_count',
              'scheduled_start',
              'speaker_ids',
              'started_at',
              'state',
              'subscriber_count',
              'title',
              'topic_ids',
              'updated_at',
            ],
          ],
        }),
      ),
    ),
    expansions: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist(['creator_id', 'host_ids', 'invited_user_ids', 'speaker_ids', 'topic_ids']),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description(
          'The list of fields you can expand for a [Space](#Space) object. If the field has an ID, it can be expanded into a full object.',
        ),
        v.metadata({
          examples: [['creator_id', 'host_ids', 'invited_user_ids', 'speaker_ids', 'topic_ids']],
        }),
      ),
    ),
    'user.fields': v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'created_at',
              'description',
              'entities',
              'id',
              'location',
              'name',
              'pinned_tweet_id',
              'profile_image_url',
              'protected',
              'public_metrics',
              'url',
              'username',
              'verified',
              'verified_type',
              'withheld',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a User object.'),
        v.metadata({
          examples: [
            [
              'created_at',
              'description',
              'entities',
              'id',
              'location',
              'name',
              'pinned_tweet_id',
              'profile_image_url',
              'protected',
              'public_metrics',
              'url',
              'username',
              'verified',
              'verified_type',
              'withheld',
            ],
          ],
        }),
      ),
    ),
    'topic.fields': v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['description', 'id', 'name'])),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a Topic object.'),
        v.metadata({ examples: [['description', 'id', 'name']] }),
      ),
    ),
  }),
  response: Get2SpacesByCreatorIdsResponseSchema,
})

export const get2SpacesSearchHandler = defineHandler({
  query: v.object({
    query: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(2048)),
      v.metadata({ examples: ['crypto'] }),
    ),
    state: v.optional(v.picklist(['live', 'scheduled', 'all']), 'all'),
    max_results: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(100),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    'space.fields': v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'created_at',
              'creator_id',
              'ended_at',
              'host_ids',
              'id',
              'invited_user_ids',
              'is_ticketed',
              'lang',
              'participant_count',
              'scheduled_start',
              'speaker_ids',
              'started_at',
              'state',
              'subscriber_count',
              'title',
              'topic_ids',
              'updated_at',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a Space object.'),
        v.metadata({
          examples: [
            [
              'created_at',
              'creator_id',
              'ended_at',
              'host_ids',
              'id',
              'invited_user_ids',
              'is_ticketed',
              'lang',
              'participant_count',
              'scheduled_start',
              'speaker_ids',
              'started_at',
              'state',
              'subscriber_count',
              'title',
              'topic_ids',
              'updated_at',
            ],
          ],
        }),
      ),
    ),
    expansions: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist(['creator_id', 'host_ids', 'invited_user_ids', 'speaker_ids', 'topic_ids']),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description(
          'The list of fields you can expand for a [Space](#Space) object. If the field has an ID, it can be expanded into a full object.',
        ),
        v.metadata({
          examples: [['creator_id', 'host_ids', 'invited_user_ids', 'speaker_ids', 'topic_ids']],
        }),
      ),
    ),
    'user.fields': v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'created_at',
              'description',
              'entities',
              'id',
              'location',
              'name',
              'pinned_tweet_id',
              'profile_image_url',
              'protected',
              'public_metrics',
              'url',
              'username',
              'verified',
              'verified_type',
              'withheld',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a User object.'),
        v.metadata({
          examples: [
            [
              'created_at',
              'description',
              'entities',
              'id',
              'location',
              'name',
              'pinned_tweet_id',
              'profile_image_url',
              'protected',
              'public_metrics',
              'url',
              'username',
              'verified',
              'verified_type',
              'withheld',
            ],
          ],
        }),
      ),
    ),
    'topic.fields': v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['description', 'id', 'name'])),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a Topic object.'),
        v.metadata({ examples: [['description', 'id', 'name']] }),
      ),
    ),
  }),
  response: Get2SpacesSearchResponseSchema,
})

export const get2SpacesIdHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]{1,13}$/)),
      v.description('The unique identifier of this Space.'),
      v.metadata({ examples: ['1SLjjRYNejbKM'] }),
    ),
  }),
  query: v.partial(
    v.object({
      'space.fields': v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'created_at',
              'creator_id',
              'ended_at',
              'host_ids',
              'id',
              'invited_user_ids',
              'is_ticketed',
              'lang',
              'participant_count',
              'scheduled_start',
              'speaker_ids',
              'started_at',
              'state',
              'subscriber_count',
              'title',
              'topic_ids',
              'updated_at',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a Space object.'),
        v.metadata({
          examples: [
            [
              'created_at',
              'creator_id',
              'ended_at',
              'host_ids',
              'id',
              'invited_user_ids',
              'is_ticketed',
              'lang',
              'participant_count',
              'scheduled_start',
              'speaker_ids',
              'started_at',
              'state',
              'subscriber_count',
              'title',
              'topic_ids',
              'updated_at',
            ],
          ],
        }),
      ),
      expansions: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist(['creator_id', 'host_ids', 'invited_user_ids', 'speaker_ids', 'topic_ids']),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description(
          'The list of fields you can expand for a [Space](#Space) object. If the field has an ID, it can be expanded into a full object.',
        ),
        v.metadata({
          examples: [['creator_id', 'host_ids', 'invited_user_ids', 'speaker_ids', 'topic_ids']],
        }),
      ),
      'user.fields': v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'created_at',
              'description',
              'entities',
              'id',
              'location',
              'name',
              'pinned_tweet_id',
              'profile_image_url',
              'protected',
              'public_metrics',
              'url',
              'username',
              'verified',
              'verified_type',
              'withheld',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a User object.'),
        v.metadata({
          examples: [
            [
              'created_at',
              'description',
              'entities',
              'id',
              'location',
              'name',
              'pinned_tweet_id',
              'profile_image_url',
              'protected',
              'public_metrics',
              'url',
              'username',
              'verified',
              'verified_type',
              'withheld',
            ],
          ],
        }),
      ),
      'topic.fields': v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['description', 'id', 'name'])),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a Topic object.'),
        v.metadata({ examples: [['description', 'id', 'name']] }),
      ),
    }),
  ),
  response: Get2SpacesIdResponseSchema,
})

export const get2SpacesIdBuyersHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]{1,13}$/)),
      v.description('The unique identifier of this Space.'),
      v.metadata({ examples: ['1SLjjRYNejbKM'] }),
    ),
  }),
  query: v.object({
    pagination_token: v.optional(PaginationToken32Schema),
    max_results: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(100),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    'user.fields': v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'created_at',
              'description',
              'entities',
              'id',
              'location',
              'name',
              'pinned_tweet_id',
              'profile_image_url',
              'protected',
              'public_metrics',
              'url',
              'username',
              'verified',
              'verified_type',
              'withheld',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a User object.'),
        v.metadata({
          examples: [
            [
              'created_at',
              'description',
              'entities',
              'id',
              'location',
              'name',
              'pinned_tweet_id',
              'profile_image_url',
              'protected',
              'public_metrics',
              'url',
              'username',
              'verified',
              'verified_type',
              'withheld',
            ],
          ],
        }),
      ),
    ),
    expansions: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('pinned_tweet_id')),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description(
          'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
        ),
        v.metadata({ examples: [['pinned_tweet_id']] }),
      ),
    ),
    'tweet.fields': v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'attachments',
              'author_id',
              'context_annotations',
              'conversation_id',
              'created_at',
              'edit_controls',
              'edit_history_tweet_ids',
              'entities',
              'geo',
              'id',
              'in_reply_to_user_id',
              'lang',
              'non_public_metrics',
              'organic_metrics',
              'possibly_sensitive',
              'promoted_metrics',
              'public_metrics',
              'referenced_tweets',
              'reply_settings',
              'source',
              'text',
              'withheld',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a Tweet object.'),
        v.metadata({
          examples: [
            [
              'attachments',
              'author_id',
              'context_annotations',
              'conversation_id',
              'created_at',
              'edit_controls',
              'edit_history_tweet_ids',
              'entities',
              'geo',
              'id',
              'in_reply_to_user_id',
              'lang',
              'non_public_metrics',
              'organic_metrics',
              'possibly_sensitive',
              'promoted_metrics',
              'public_metrics',
              'referenced_tweets',
              'reply_settings',
              'source',
              'text',
              'withheld',
            ],
          ],
        }),
      ),
    ),
  }),
  response: Get2SpacesIdBuyersResponseSchema,
})

export const get2SpacesIdTweetsHandler = defineHandler({
  param: v.object({
    id: v.pipe(
      v.pipe(v.string(), v.regex(/^[a-zA-Z0-9]{1,13}$/)),
      v.description('The unique identifier of this Space.'),
      v.metadata({ examples: ['1SLjjRYNejbKM'] }),
    ),
  }),
  query: v.object({
    max_results: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(100),
        ),
        '100',
      ),
      v.metadata({ examples: [25], default: 100 }),
    ),
    'tweet.fields': v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'attachments',
              'author_id',
              'context_annotations',
              'conversation_id',
              'created_at',
              'edit_controls',
              'edit_history_tweet_ids',
              'entities',
              'geo',
              'id',
              'in_reply_to_user_id',
              'lang',
              'non_public_metrics',
              'organic_metrics',
              'possibly_sensitive',
              'promoted_metrics',
              'public_metrics',
              'referenced_tweets',
              'reply_settings',
              'source',
              'text',
              'withheld',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a Tweet object.'),
        v.metadata({
          examples: [
            [
              'attachments',
              'author_id',
              'context_annotations',
              'conversation_id',
              'created_at',
              'edit_controls',
              'edit_history_tweet_ids',
              'entities',
              'geo',
              'id',
              'in_reply_to_user_id',
              'lang',
              'non_public_metrics',
              'organic_metrics',
              'possibly_sensitive',
              'promoted_metrics',
              'public_metrics',
              'referenced_tweets',
              'reply_settings',
              'source',
              'text',
              'withheld',
            ],
          ],
        }),
      ),
    ),
    expansions: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'attachments.media_keys',
              'attachments.poll_ids',
              'author_id',
              'edit_history_tweet_ids',
              'entities.mentions.username',
              'geo.place_id',
              'in_reply_to_user_id',
              'referenced_tweets.id',
              'referenced_tweets.id.author_id',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description(
          'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
        ),
        v.metadata({
          examples: [
            [
              'attachments.media_keys',
              'attachments.poll_ids',
              'author_id',
              'edit_history_tweet_ids',
              'entities.mentions.username',
              'geo.place_id',
              'in_reply_to_user_id',
              'referenced_tweets.id',
              'referenced_tweets.id.author_id',
            ],
          ],
        }),
      ),
    ),
    'media.fields': v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'alt_text',
              'duration_ms',
              'height',
              'media_key',
              'non_public_metrics',
              'organic_metrics',
              'preview_image_url',
              'promoted_metrics',
              'public_metrics',
              'type',
              'url',
              'variants',
              'width',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a Media object.'),
        v.metadata({
          examples: [
            [
              'alt_text',
              'duration_ms',
              'height',
              'media_key',
              'non_public_metrics',
              'organic_metrics',
              'preview_image_url',
              'promoted_metrics',
              'public_metrics',
              'type',
              'url',
              'variants',
              'width',
            ],
          ],
        }),
      ),
    ),
    'poll.fields': v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a Poll object.'),
        v.metadata({
          examples: [['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']],
        }),
      ),
    ),
    'user.fields': v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'created_at',
              'description',
              'entities',
              'id',
              'location',
              'name',
              'pinned_tweet_id',
              'profile_image_url',
              'protected',
              'public_metrics',
              'url',
              'username',
              'verified',
              'verified_type',
              'withheld',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a User object.'),
        v.metadata({
          examples: [
            [
              'created_at',
              'description',
              'entities',
              'id',
              'location',
              'name',
              'pinned_tweet_id',
              'profile_image_url',
              'protected',
              'public_metrics',
              'url',
              'username',
              'verified',
              'verified_type',
              'withheld',
            ],
          ],
        }),
      ),
    ),
    'place.fields': v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'contained_within',
              'country',
              'country_code',
              'full_name',
              'geo',
              'id',
              'name',
              'place_type',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a Place object.'),
        v.metadata({
          examples: [
            [
              'contained_within',
              'country',
              'country_code',
              'full_name',
              'geo',
              'id',
              'name',
              'place_type',
            ],
          ],
        }),
      ),
    ),
  }),
  response: Get2SpacesIdTweetsResponseSchema,
})

export const get2TweetsHandler = defineHandler({
  query: v.object({
    ids: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(TweetIdSchema),
      v.minLength(1),
      v.maxLength(100),
    ),
    'tweet.fields': v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'attachments',
              'author_id',
              'context_annotations',
              'conversation_id',
              'created_at',
              'edit_controls',
              'edit_history_tweet_ids',
              'entities',
              'geo',
              'id',
              'in_reply_to_user_id',
              'lang',
              'non_public_metrics',
              'organic_metrics',
              'possibly_sensitive',
              'promoted_metrics',
              'public_metrics',
              'referenced_tweets',
              'reply_settings',
              'source',
              'text',
              'withheld',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a Tweet object.'),
        v.metadata({
          examples: [
            [
              'attachments',
              'author_id',
              'context_annotations',
              'conversation_id',
              'created_at',
              'edit_controls',
              'edit_history_tweet_ids',
              'entities',
              'geo',
              'id',
              'in_reply_to_user_id',
              'lang',
              'non_public_metrics',
              'organic_metrics',
              'possibly_sensitive',
              'promoted_metrics',
              'public_metrics',
              'referenced_tweets',
              'reply_settings',
              'source',
              'text',
              'withheld',
            ],
          ],
        }),
      ),
    ),
    expansions: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'attachments.media_keys',
              'attachments.poll_ids',
              'author_id',
              'edit_history_tweet_ids',
              'entities.mentions.username',
              'geo.place_id',
              'in_reply_to_user_id',
              'referenced_tweets.id',
              'referenced_tweets.id.author_id',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description(
          'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
        ),
        v.metadata({
          examples: [
            [
              'attachments.media_keys',
              'attachments.poll_ids',
              'author_id',
              'edit_history_tweet_ids',
              'entities.mentions.username',
              'geo.place_id',
              'in_reply_to_user_id',
              'referenced_tweets.id',
              'referenced_tweets.id.author_id',
            ],
          ],
        }),
      ),
    ),
    'media.fields': v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'alt_text',
              'duration_ms',
              'height',
              'media_key',
              'non_public_metrics',
              'organic_metrics',
              'preview_image_url',
              'promoted_metrics',
              'public_metrics',
              'type',
              'url',
              'variants',
              'width',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a Media object.'),
        v.metadata({
          examples: [
            [
              'alt_text',
              'duration_ms',
              'height',
              'media_key',
              'non_public_metrics',
              'organic_metrics',
              'preview_image_url',
              'promoted_metrics',
              'public_metrics',
              'type',
              'url',
              'variants',
              'width',
            ],
          ],
        }),
      ),
    ),
    'poll.fields': v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a Poll object.'),
        v.metadata({
          examples: [['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']],
        }),
      ),
    ),
    'user.fields': v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'created_at',
              'description',
              'entities',
              'id',
              'location',
              'name',
              'pinned_tweet_id',
              'profile_image_url',
              'protected',
              'public_metrics',
              'url',
              'username',
              'verified',
              'verified_type',
              'withheld',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a User object.'),
        v.metadata({
          examples: [
            [
              'created_at',
              'description',
              'entities',
              'id',
              'location',
              'name',
              'pinned_tweet_id',
              'profile_image_url',
              'protected',
              'public_metrics',
              'url',
              'username',
              'verified',
              'verified_type',
              'withheld',
            ],
          ],
        }),
      ),
    ),
    'place.fields': v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'contained_within',
              'country',
              'country_code',
              'full_name',
              'geo',
              'id',
              'name',
              'place_type',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a Place object.'),
        v.metadata({
          examples: [
            [
              'contained_within',
              'country',
              'country_code',
              'full_name',
              'geo',
              'id',
              'name',
              'place_type',
            ],
          ],
        }),
      ),
    ),
  }),
  response: Get2TweetsResponseSchema,
})

export const post2TweetsHandler = defineHandler({
  json: TweetCreateRequestSchema,
  response: TweetCreateResponseSchema,
})

export const get2TweetsComplianceStreamHandler = defineHandler({
  query: v.object({
    backfill_minutes: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 5 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
        v.maxValue(5),
      ),
    ),
    partition: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 4 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(4),
    ),
    start_time: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    end_time: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
  response: TweetComplianceStreamResponseSchema,
})

export const get2TweetsCountsAllHandler = defineHandler({
  query: v.object({
    query: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(4096)),
      v.metadata({ examples: ['(from:TwitterDev OR from:TwitterAPI) has:media -is:retweet'] }),
    ),
    start_time: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    end_time: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    since_id: v.optional(TweetIdSchema),
    until_id: v.optional(TweetIdSchema),
    next_token: v.optional(PaginationToken36Schema),
    pagination_token: v.optional(PaginationToken36Schema),
    granularity: v.optional(v.picklist(['minute', 'hour', 'day']), 'hour'),
    'search_count.fields': v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['end', 'start', 'tweet_count'])),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a SearchCount object.'),
        v.metadata({ examples: [['end', 'start', 'tweet_count']] }),
      ),
    ),
  }),
  response: Get2TweetsCountsAllResponseSchema,
})

export const get2TweetsCountsRecentHandler = defineHandler({
  query: v.object({
    query: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(4096)),
      v.metadata({ examples: ['(from:TwitterDev OR from:TwitterAPI) has:media -is:retweet'] }),
    ),
    start_time: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    end_time: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    since_id: v.optional(TweetIdSchema),
    until_id: v.optional(TweetIdSchema),
    next_token: v.optional(PaginationToken36Schema),
    pagination_token: v.optional(PaginationToken36Schema),
    granularity: v.optional(v.picklist(['minute', 'hour', 'day']), 'hour'),
    'search_count.fields': v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['end', 'start', 'tweet_count'])),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a SearchCount object.'),
        v.metadata({ examples: [['end', 'start', 'tweet_count']] }),
      ),
    ),
  }),
  response: Get2TweetsCountsRecentResponseSchema,
})

export const get2TweetsFirehoseStreamHandler = defineHandler({
  query: v.object({
    backfill_minutes: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 5 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
        v.maxValue(5),
      ),
    ),
    partition: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 20 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(20),
    ),
    start_time: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    end_time: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    'tweet.fields': v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'attachments',
              'author_id',
              'context_annotations',
              'conversation_id',
              'created_at',
              'edit_controls',
              'edit_history_tweet_ids',
              'entities',
              'geo',
              'id',
              'in_reply_to_user_id',
              'lang',
              'non_public_metrics',
              'organic_metrics',
              'possibly_sensitive',
              'promoted_metrics',
              'public_metrics',
              'referenced_tweets',
              'reply_settings',
              'source',
              'text',
              'withheld',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a Tweet object.'),
        v.metadata({
          examples: [
            [
              'attachments',
              'author_id',
              'context_annotations',
              'conversation_id',
              'created_at',
              'edit_controls',
              'edit_history_tweet_ids',
              'entities',
              'geo',
              'id',
              'in_reply_to_user_id',
              'lang',
              'non_public_metrics',
              'organic_metrics',
              'possibly_sensitive',
              'promoted_metrics',
              'public_metrics',
              'referenced_tweets',
              'reply_settings',
              'source',
              'text',
              'withheld',
            ],
          ],
        }),
      ),
    ),
    expansions: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'attachments.media_keys',
              'attachments.poll_ids',
              'author_id',
              'edit_history_tweet_ids',
              'entities.mentions.username',
              'geo.place_id',
              'in_reply_to_user_id',
              'referenced_tweets.id',
              'referenced_tweets.id.author_id',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description(
          'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
        ),
        v.metadata({
          examples: [
            [
              'attachments.media_keys',
              'attachments.poll_ids',
              'author_id',
              'edit_history_tweet_ids',
              'entities.mentions.username',
              'geo.place_id',
              'in_reply_to_user_id',
              'referenced_tweets.id',
              'referenced_tweets.id.author_id',
            ],
          ],
        }),
      ),
    ),
    'media.fields': v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'alt_text',
              'duration_ms',
              'height',
              'media_key',
              'non_public_metrics',
              'organic_metrics',
              'preview_image_url',
              'promoted_metrics',
              'public_metrics',
              'type',
              'url',
              'variants',
              'width',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a Media object.'),
        v.metadata({
          examples: [
            [
              'alt_text',
              'duration_ms',
              'height',
              'media_key',
              'non_public_metrics',
              'organic_metrics',
              'preview_image_url',
              'promoted_metrics',
              'public_metrics',
              'type',
              'url',
              'variants',
              'width',
            ],
          ],
        }),
      ),
    ),
    'poll.fields': v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a Poll object.'),
        v.metadata({
          examples: [['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']],
        }),
      ),
    ),
    'user.fields': v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'created_at',
              'description',
              'entities',
              'id',
              'location',
              'name',
              'pinned_tweet_id',
              'profile_image_url',
              'protected',
              'public_metrics',
              'url',
              'username',
              'verified',
              'verified_type',
              'withheld',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a User object.'),
        v.metadata({
          examples: [
            [
              'created_at',
              'description',
              'entities',
              'id',
              'location',
              'name',
              'pinned_tweet_id',
              'profile_image_url',
              'protected',
              'public_metrics',
              'url',
              'username',
              'verified',
              'verified_type',
              'withheld',
            ],
          ],
        }),
      ),
    ),
    'place.fields': v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'contained_within',
              'country',
              'country_code',
              'full_name',
              'geo',
              'id',
              'name',
              'place_type',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a Place object.'),
        v.metadata({
          examples: [
            [
              'contained_within',
              'country',
              'country_code',
              'full_name',
              'geo',
              'id',
              'name',
              'place_type',
            ],
          ],
        }),
      ),
    ),
  }),
  response: StreamingTweetResponseSchema,
})

export const get2TweetsLabelStreamHandler = defineHandler({
  query: v.partial(
    v.object({
      backfill_minutes: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 5 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
        v.maxValue(5),
      ),
      start_time: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      end_time: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    }),
  ),
  response: TweetLabelStreamResponseSchema,
})

export const get2TweetsSampleStreamHandler = defineHandler({
  query: v.partial(
    v.object({
      backfill_minutes: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 5 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
        v.maxValue(5),
      ),
      'tweet.fields': v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'attachments',
              'author_id',
              'context_annotations',
              'conversation_id',
              'created_at',
              'edit_controls',
              'edit_history_tweet_ids',
              'entities',
              'geo',
              'id',
              'in_reply_to_user_id',
              'lang',
              'non_public_metrics',
              'organic_metrics',
              'possibly_sensitive',
              'promoted_metrics',
              'public_metrics',
              'referenced_tweets',
              'reply_settings',
              'source',
              'text',
              'withheld',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a Tweet object.'),
        v.metadata({
          examples: [
            [
              'attachments',
              'author_id',
              'context_annotations',
              'conversation_id',
              'created_at',
              'edit_controls',
              'edit_history_tweet_ids',
              'entities',
              'geo',
              'id',
              'in_reply_to_user_id',
              'lang',
              'non_public_metrics',
              'organic_metrics',
              'possibly_sensitive',
              'promoted_metrics',
              'public_metrics',
              'referenced_tweets',
              'reply_settings',
              'source',
              'text',
              'withheld',
            ],
          ],
        }),
      ),
      expansions: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'attachments.media_keys',
              'attachments.poll_ids',
              'author_id',
              'edit_history_tweet_ids',
              'entities.mentions.username',
              'geo.place_id',
              'in_reply_to_user_id',
              'referenced_tweets.id',
              'referenced_tweets.id.author_id',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description(
          'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
        ),
        v.metadata({
          examples: [
            [
              'attachments.media_keys',
              'attachments.poll_ids',
              'author_id',
              'edit_history_tweet_ids',
              'entities.mentions.username',
              'geo.place_id',
              'in_reply_to_user_id',
              'referenced_tweets.id',
              'referenced_tweets.id.author_id',
            ],
          ],
        }),
      ),
      'media.fields': v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'alt_text',
              'duration_ms',
              'height',
              'media_key',
              'non_public_metrics',
              'organic_metrics',
              'preview_image_url',
              'promoted_metrics',
              'public_metrics',
              'type',
              'url',
              'variants',
              'width',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a Media object.'),
        v.metadata({
          examples: [
            [
              'alt_text',
              'duration_ms',
              'height',
              'media_key',
              'non_public_metrics',
              'organic_metrics',
              'preview_image_url',
              'promoted_metrics',
              'public_metrics',
              'type',
              'url',
              'variants',
              'width',
            ],
          ],
        }),
      ),
      'poll.fields': v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a Poll object.'),
        v.metadata({
          examples: [['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']],
        }),
      ),
      'user.fields': v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'created_at',
              'description',
              'entities',
              'id',
              'location',
              'name',
              'pinned_tweet_id',
              'profile_image_url',
              'protected',
              'public_metrics',
              'url',
              'username',
              'verified',
              'verified_type',
              'withheld',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a User object.'),
        v.metadata({
          examples: [
            [
              'created_at',
              'description',
              'entities',
              'id',
              'location',
              'name',
              'pinned_tweet_id',
              'profile_image_url',
              'protected',
              'public_metrics',
              'url',
              'username',
              'verified',
              'verified_type',
              'withheld',
            ],
          ],
        }),
      ),
      'place.fields': v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'contained_within',
              'country',
              'country_code',
              'full_name',
              'geo',
              'id',
              'name',
              'place_type',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a Place object.'),
        v.metadata({
          examples: [
            [
              'contained_within',
              'country',
              'country_code',
              'full_name',
              'geo',
              'id',
              'name',
              'place_type',
            ],
          ],
        }),
      ),
    }),
  ),
  response: StreamingTweetResponseSchema,
})

export const get2TweetsSample10StreamHandler = defineHandler({
  query: v.object({
    backfill_minutes: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 5 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
        v.maxValue(5),
      ),
    ),
    partition: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 2 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(2),
    ),
    start_time: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    end_time: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    'tweet.fields': v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'attachments',
              'author_id',
              'context_annotations',
              'conversation_id',
              'created_at',
              'edit_controls',
              'edit_history_tweet_ids',
              'entities',
              'geo',
              'id',
              'in_reply_to_user_id',
              'lang',
              'non_public_metrics',
              'organic_metrics',
              'possibly_sensitive',
              'promoted_metrics',
              'public_metrics',
              'referenced_tweets',
              'reply_settings',
              'source',
              'text',
              'withheld',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a Tweet object.'),
        v.metadata({
          examples: [
            [
              'attachments',
              'author_id',
              'context_annotations',
              'conversation_id',
              'created_at',
              'edit_controls',
              'edit_history_tweet_ids',
              'entities',
              'geo',
              'id',
              'in_reply_to_user_id',
              'lang',
              'non_public_metrics',
              'organic_metrics',
              'possibly_sensitive',
              'promoted_metrics',
              'public_metrics',
              'referenced_tweets',
              'reply_settings',
              'source',
              'text',
              'withheld',
            ],
          ],
        }),
      ),
    ),
    expansions: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'attachments.media_keys',
              'attachments.poll_ids',
              'author_id',
              'edit_history_tweet_ids',
              'entities.mentions.username',
              'geo.place_id',
              'in_reply_to_user_id',
              'referenced_tweets.id',
              'referenced_tweets.id.author_id',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description(
          'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
        ),
        v.metadata({
          examples: [
            [
              'attachments.media_keys',
              'attachments.poll_ids',
              'author_id',
              'edit_history_tweet_ids',
              'entities.mentions.username',
              'geo.place_id',
              'in_reply_to_user_id',
              'referenced_tweets.id',
              'referenced_tweets.id.author_id',
            ],
          ],
        }),
      ),
    ),
    'media.fields': v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'alt_text',
              'duration_ms',
              'height',
              'media_key',
              'non_public_metrics',
              'organic_metrics',
              'preview_image_url',
              'promoted_metrics',
              'public_metrics',
              'type',
              'url',
              'variants',
              'width',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a Media object.'),
        v.metadata({
          examples: [
            [
              'alt_text',
              'duration_ms',
              'height',
              'media_key',
              'non_public_metrics',
              'organic_metrics',
              'preview_image_url',
              'promoted_metrics',
              'public_metrics',
              'type',
              'url',
              'variants',
              'width',
            ],
          ],
        }),
      ),
    ),
    'poll.fields': v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a Poll object.'),
        v.metadata({
          examples: [['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']],
        }),
      ),
    ),
    'user.fields': v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'created_at',
              'description',
              'entities',
              'id',
              'location',
              'name',
              'pinned_tweet_id',
              'profile_image_url',
              'protected',
              'public_metrics',
              'url',
              'username',
              'verified',
              'verified_type',
              'withheld',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a User object.'),
        v.metadata({
          examples: [
            [
              'created_at',
              'description',
              'entities',
              'id',
              'location',
              'name',
              'pinned_tweet_id',
              'profile_image_url',
              'protected',
              'public_metrics',
              'url',
              'username',
              'verified',
              'verified_type',
              'withheld',
            ],
          ],
        }),
      ),
    ),
    'place.fields': v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'contained_within',
              'country',
              'country_code',
              'full_name',
              'geo',
              'id',
              'name',
              'place_type',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a Place object.'),
        v.metadata({
          examples: [
            [
              'contained_within',
              'country',
              'country_code',
              'full_name',
              'geo',
              'id',
              'name',
              'place_type',
            ],
          ],
        }),
      ),
    ),
  }),
  response: Get2TweetsSample10StreamResponseSchema,
})

export const get2TweetsSearchAllHandler = defineHandler({
  query: v.object({
    query: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(4096)),
      v.metadata({ examples: ['(from:TwitterDev OR from:TwitterAPI) has:media -is:retweet'] }),
    ),
    start_time: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    end_time: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    since_id: v.optional(TweetIdSchema),
    until_id: v.optional(TweetIdSchema),
    max_results: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 10, maximum: 500 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(10),
          v.maxValue(500),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    next_token: v.optional(PaginationToken36Schema),
    pagination_token: v.optional(PaginationToken36Schema),
    sort_order: v.optional(v.picklist(['recency', 'relevancy'])),
    'tweet.fields': v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'attachments',
              'author_id',
              'context_annotations',
              'conversation_id',
              'created_at',
              'edit_controls',
              'edit_history_tweet_ids',
              'entities',
              'geo',
              'id',
              'in_reply_to_user_id',
              'lang',
              'non_public_metrics',
              'organic_metrics',
              'possibly_sensitive',
              'promoted_metrics',
              'public_metrics',
              'referenced_tweets',
              'reply_settings',
              'source',
              'text',
              'withheld',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a Tweet object.'),
        v.metadata({
          examples: [
            [
              'attachments',
              'author_id',
              'context_annotations',
              'conversation_id',
              'created_at',
              'edit_controls',
              'edit_history_tweet_ids',
              'entities',
              'geo',
              'id',
              'in_reply_to_user_id',
              'lang',
              'non_public_metrics',
              'organic_metrics',
              'possibly_sensitive',
              'promoted_metrics',
              'public_metrics',
              'referenced_tweets',
              'reply_settings',
              'source',
              'text',
              'withheld',
            ],
          ],
        }),
      ),
    ),
    expansions: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'attachments.media_keys',
              'attachments.poll_ids',
              'author_id',
              'edit_history_tweet_ids',
              'entities.mentions.username',
              'geo.place_id',
              'in_reply_to_user_id',
              'referenced_tweets.id',
              'referenced_tweets.id.author_id',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description(
          'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
        ),
        v.metadata({
          examples: [
            [
              'attachments.media_keys',
              'attachments.poll_ids',
              'author_id',
              'edit_history_tweet_ids',
              'entities.mentions.username',
              'geo.place_id',
              'in_reply_to_user_id',
              'referenced_tweets.id',
              'referenced_tweets.id.author_id',
            ],
          ],
        }),
      ),
    ),
    'media.fields': v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'alt_text',
              'duration_ms',
              'height',
              'media_key',
              'non_public_metrics',
              'organic_metrics',
              'preview_image_url',
              'promoted_metrics',
              'public_metrics',
              'type',
              'url',
              'variants',
              'width',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a Media object.'),
        v.metadata({
          examples: [
            [
              'alt_text',
              'duration_ms',
              'height',
              'media_key',
              'non_public_metrics',
              'organic_metrics',
              'preview_image_url',
              'promoted_metrics',
              'public_metrics',
              'type',
              'url',
              'variants',
              'width',
            ],
          ],
        }),
      ),
    ),
    'poll.fields': v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a Poll object.'),
        v.metadata({
          examples: [['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']],
        }),
      ),
    ),
    'user.fields': v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'created_at',
              'description',
              'entities',
              'id',
              'location',
              'name',
              'pinned_tweet_id',
              'profile_image_url',
              'protected',
              'public_metrics',
              'url',
              'username',
              'verified',
              'verified_type',
              'withheld',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a User object.'),
        v.metadata({
          examples: [
            [
              'created_at',
              'description',
              'entities',
              'id',
              'location',
              'name',
              'pinned_tweet_id',
              'profile_image_url',
              'protected',
              'public_metrics',
              'url',
              'username',
              'verified',
              'verified_type',
              'withheld',
            ],
          ],
        }),
      ),
    ),
    'place.fields': v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'contained_within',
              'country',
              'country_code',
              'full_name',
              'geo',
              'id',
              'name',
              'place_type',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a Place object.'),
        v.metadata({
          examples: [
            [
              'contained_within',
              'country',
              'country_code',
              'full_name',
              'geo',
              'id',
              'name',
              'place_type',
            ],
          ],
        }),
      ),
    ),
  }),
  response: Get2TweetsSearchAllResponseSchema,
})

export const get2TweetsSearchRecentHandler = defineHandler({
  query: v.object({
    query: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(4096)),
      v.metadata({ examples: ['(from:TwitterDev OR from:TwitterAPI) has:media -is:retweet'] }),
    ),
    start_time: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    end_time: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    since_id: v.optional(TweetIdSchema),
    until_id: v.optional(TweetIdSchema),
    max_results: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 10, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(10),
          v.maxValue(100),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    next_token: v.optional(PaginationToken36Schema),
    pagination_token: v.optional(PaginationToken36Schema),
    sort_order: v.optional(v.picklist(['recency', 'relevancy'])),
    'tweet.fields': v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'attachments',
              'author_id',
              'context_annotations',
              'conversation_id',
              'created_at',
              'edit_controls',
              'edit_history_tweet_ids',
              'entities',
              'geo',
              'id',
              'in_reply_to_user_id',
              'lang',
              'non_public_metrics',
              'organic_metrics',
              'possibly_sensitive',
              'promoted_metrics',
              'public_metrics',
              'referenced_tweets',
              'reply_settings',
              'source',
              'text',
              'withheld',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a Tweet object.'),
        v.metadata({
          examples: [
            [
              'attachments',
              'author_id',
              'context_annotations',
              'conversation_id',
              'created_at',
              'edit_controls',
              'edit_history_tweet_ids',
              'entities',
              'geo',
              'id',
              'in_reply_to_user_id',
              'lang',
              'non_public_metrics',
              'organic_metrics',
              'possibly_sensitive',
              'promoted_metrics',
              'public_metrics',
              'referenced_tweets',
              'reply_settings',
              'source',
              'text',
              'withheld',
            ],
          ],
        }),
      ),
    ),
    expansions: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'attachments.media_keys',
              'attachments.poll_ids',
              'author_id',
              'edit_history_tweet_ids',
              'entities.mentions.username',
              'geo.place_id',
              'in_reply_to_user_id',
              'referenced_tweets.id',
              'referenced_tweets.id.author_id',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description(
          'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
        ),
        v.metadata({
          examples: [
            [
              'attachments.media_keys',
              'attachments.poll_ids',
              'author_id',
              'edit_history_tweet_ids',
              'entities.mentions.username',
              'geo.place_id',
              'in_reply_to_user_id',
              'referenced_tweets.id',
              'referenced_tweets.id.author_id',
            ],
          ],
        }),
      ),
    ),
    'media.fields': v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'alt_text',
              'duration_ms',
              'height',
              'media_key',
              'non_public_metrics',
              'organic_metrics',
              'preview_image_url',
              'promoted_metrics',
              'public_metrics',
              'type',
              'url',
              'variants',
              'width',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a Media object.'),
        v.metadata({
          examples: [
            [
              'alt_text',
              'duration_ms',
              'height',
              'media_key',
              'non_public_metrics',
              'organic_metrics',
              'preview_image_url',
              'promoted_metrics',
              'public_metrics',
              'type',
              'url',
              'variants',
              'width',
            ],
          ],
        }),
      ),
    ),
    'poll.fields': v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a Poll object.'),
        v.metadata({
          examples: [['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']],
        }),
      ),
    ),
    'user.fields': v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'created_at',
              'description',
              'entities',
              'id',
              'location',
              'name',
              'pinned_tweet_id',
              'profile_image_url',
              'protected',
              'public_metrics',
              'url',
              'username',
              'verified',
              'verified_type',
              'withheld',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a User object.'),
        v.metadata({
          examples: [
            [
              'created_at',
              'description',
              'entities',
              'id',
              'location',
              'name',
              'pinned_tweet_id',
              'profile_image_url',
              'protected',
              'public_metrics',
              'url',
              'username',
              'verified',
              'verified_type',
              'withheld',
            ],
          ],
        }),
      ),
    ),
    'place.fields': v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'contained_within',
              'country',
              'country_code',
              'full_name',
              'geo',
              'id',
              'name',
              'place_type',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a Place object.'),
        v.metadata({
          examples: [
            [
              'contained_within',
              'country',
              'country_code',
              'full_name',
              'geo',
              'id',
              'name',
              'place_type',
            ],
          ],
        }),
      ),
    ),
  }),
  response: Get2TweetsSearchRecentResponseSchema,
})

export const get2TweetsSearchStreamHandler = defineHandler({
  query: v.partial(
    v.object({
      backfill_minutes: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 5 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
        v.maxValue(5),
      ),
      start_time: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      end_time: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      'tweet.fields': v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'attachments',
              'author_id',
              'context_annotations',
              'conversation_id',
              'created_at',
              'edit_controls',
              'edit_history_tweet_ids',
              'entities',
              'geo',
              'id',
              'in_reply_to_user_id',
              'lang',
              'non_public_metrics',
              'organic_metrics',
              'possibly_sensitive',
              'promoted_metrics',
              'public_metrics',
              'referenced_tweets',
              'reply_settings',
              'source',
              'text',
              'withheld',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a Tweet object.'),
        v.metadata({
          examples: [
            [
              'attachments',
              'author_id',
              'context_annotations',
              'conversation_id',
              'created_at',
              'edit_controls',
              'edit_history_tweet_ids',
              'entities',
              'geo',
              'id',
              'in_reply_to_user_id',
              'lang',
              'non_public_metrics',
              'organic_metrics',
              'possibly_sensitive',
              'promoted_metrics',
              'public_metrics',
              'referenced_tweets',
              'reply_settings',
              'source',
              'text',
              'withheld',
            ],
          ],
        }),
      ),
      expansions: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'attachments.media_keys',
              'attachments.poll_ids',
              'author_id',
              'edit_history_tweet_ids',
              'entities.mentions.username',
              'geo.place_id',
              'in_reply_to_user_id',
              'referenced_tweets.id',
              'referenced_tweets.id.author_id',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description(
          'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
        ),
        v.metadata({
          examples: [
            [
              'attachments.media_keys',
              'attachments.poll_ids',
              'author_id',
              'edit_history_tweet_ids',
              'entities.mentions.username',
              'geo.place_id',
              'in_reply_to_user_id',
              'referenced_tweets.id',
              'referenced_tweets.id.author_id',
            ],
          ],
        }),
      ),
      'media.fields': v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'alt_text',
              'duration_ms',
              'height',
              'media_key',
              'non_public_metrics',
              'organic_metrics',
              'preview_image_url',
              'promoted_metrics',
              'public_metrics',
              'type',
              'url',
              'variants',
              'width',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a Media object.'),
        v.metadata({
          examples: [
            [
              'alt_text',
              'duration_ms',
              'height',
              'media_key',
              'non_public_metrics',
              'organic_metrics',
              'preview_image_url',
              'promoted_metrics',
              'public_metrics',
              'type',
              'url',
              'variants',
              'width',
            ],
          ],
        }),
      ),
      'poll.fields': v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a Poll object.'),
        v.metadata({
          examples: [['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']],
        }),
      ),
      'user.fields': v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'created_at',
              'description',
              'entities',
              'id',
              'location',
              'name',
              'pinned_tweet_id',
              'profile_image_url',
              'protected',
              'public_metrics',
              'url',
              'username',
              'verified',
              'verified_type',
              'withheld',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a User object.'),
        v.metadata({
          examples: [
            [
              'created_at',
              'description',
              'entities',
              'id',
              'location',
              'name',
              'pinned_tweet_id',
              'profile_image_url',
              'protected',
              'public_metrics',
              'url',
              'username',
              'verified',
              'verified_type',
              'withheld',
            ],
          ],
        }),
      ),
      'place.fields': v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'contained_within',
              'country',
              'country_code',
              'full_name',
              'geo',
              'id',
              'name',
              'place_type',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a Place object.'),
        v.metadata({
          examples: [
            [
              'contained_within',
              'country',
              'country_code',
              'full_name',
              'geo',
              'id',
              'name',
              'place_type',
            ],
          ],
        }),
      ),
    }),
  ),
  response: FilteredStreamingTweetResponseSchema,
})

export const get2TweetsSearchStreamRulesHandler = defineHandler({
  query: v.object({
    ids: v.optional(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(RuleIdSchema),
      ),
    ),
    max_results: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(1000),
        ),
        '1000',
      ),
      v.metadata({ default: 1000 }),
    ),
    pagination_token: v.optional(v.pipe(v.string(), v.codePoints(16))),
  }),
  response: RulesLookupResponseSchema,
})

export const post2TweetsSearchStreamRulesHandler = defineHandler({
  query: v.partial(
    v.object({
      dry_run: v.pipe(
        v.string(),
        v.regex(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i),
        v.transform((input) => /^(?:true|1|yes|on|y|enabled)$/i.test(input)),
      ),
    }),
  ),
  json: AddOrDeleteRulesRequestSchema,
  response: AddOrDeleteRulesResponseSchema,
})

export const get2TweetsIdHandler = defineHandler({
  param: v.object({ id: TweetIdSchema }),
  query: v.partial(
    v.object({
      'tweet.fields': v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'attachments',
              'author_id',
              'context_annotations',
              'conversation_id',
              'created_at',
              'edit_controls',
              'edit_history_tweet_ids',
              'entities',
              'geo',
              'id',
              'in_reply_to_user_id',
              'lang',
              'non_public_metrics',
              'organic_metrics',
              'possibly_sensitive',
              'promoted_metrics',
              'public_metrics',
              'referenced_tweets',
              'reply_settings',
              'source',
              'text',
              'withheld',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a Tweet object.'),
        v.metadata({
          examples: [
            [
              'attachments',
              'author_id',
              'context_annotations',
              'conversation_id',
              'created_at',
              'edit_controls',
              'edit_history_tweet_ids',
              'entities',
              'geo',
              'id',
              'in_reply_to_user_id',
              'lang',
              'non_public_metrics',
              'organic_metrics',
              'possibly_sensitive',
              'promoted_metrics',
              'public_metrics',
              'referenced_tweets',
              'reply_settings',
              'source',
              'text',
              'withheld',
            ],
          ],
        }),
      ),
      expansions: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'attachments.media_keys',
              'attachments.poll_ids',
              'author_id',
              'edit_history_tweet_ids',
              'entities.mentions.username',
              'geo.place_id',
              'in_reply_to_user_id',
              'referenced_tweets.id',
              'referenced_tweets.id.author_id',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description(
          'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
        ),
        v.metadata({
          examples: [
            [
              'attachments.media_keys',
              'attachments.poll_ids',
              'author_id',
              'edit_history_tweet_ids',
              'entities.mentions.username',
              'geo.place_id',
              'in_reply_to_user_id',
              'referenced_tweets.id',
              'referenced_tweets.id.author_id',
            ],
          ],
        }),
      ),
      'media.fields': v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'alt_text',
              'duration_ms',
              'height',
              'media_key',
              'non_public_metrics',
              'organic_metrics',
              'preview_image_url',
              'promoted_metrics',
              'public_metrics',
              'type',
              'url',
              'variants',
              'width',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a Media object.'),
        v.metadata({
          examples: [
            [
              'alt_text',
              'duration_ms',
              'height',
              'media_key',
              'non_public_metrics',
              'organic_metrics',
              'preview_image_url',
              'promoted_metrics',
              'public_metrics',
              'type',
              'url',
              'variants',
              'width',
            ],
          ],
        }),
      ),
      'poll.fields': v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a Poll object.'),
        v.metadata({
          examples: [['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']],
        }),
      ),
      'user.fields': v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'created_at',
              'description',
              'entities',
              'id',
              'location',
              'name',
              'pinned_tweet_id',
              'profile_image_url',
              'protected',
              'public_metrics',
              'url',
              'username',
              'verified',
              'verified_type',
              'withheld',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a User object.'),
        v.metadata({
          examples: [
            [
              'created_at',
              'description',
              'entities',
              'id',
              'location',
              'name',
              'pinned_tweet_id',
              'profile_image_url',
              'protected',
              'public_metrics',
              'url',
              'username',
              'verified',
              'verified_type',
              'withheld',
            ],
          ],
        }),
      ),
      'place.fields': v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'contained_within',
              'country',
              'country_code',
              'full_name',
              'geo',
              'id',
              'name',
              'place_type',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a Place object.'),
        v.metadata({
          examples: [
            [
              'contained_within',
              'country',
              'country_code',
              'full_name',
              'geo',
              'id',
              'name',
              'place_type',
            ],
          ],
        }),
      ),
    }),
  ),
  response: Get2TweetsIdResponseSchema,
})

export const delete2TweetsIdHandler = defineHandler({
  param: v.object({ id: TweetIdSchema }),
  response: TweetDeleteResponseSchema,
})

export const get2TweetsIdLikingUsersHandler = defineHandler({
  param: v.object({ id: TweetIdSchema }),
  query: v.object({
    max_results: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(100),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    pagination_token: v.optional(PaginationToken36Schema),
    'user.fields': v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'created_at',
              'description',
              'entities',
              'id',
              'location',
              'name',
              'pinned_tweet_id',
              'profile_image_url',
              'protected',
              'public_metrics',
              'url',
              'username',
              'verified',
              'verified_type',
              'withheld',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a User object.'),
        v.metadata({
          examples: [
            [
              'created_at',
              'description',
              'entities',
              'id',
              'location',
              'name',
              'pinned_tweet_id',
              'profile_image_url',
              'protected',
              'public_metrics',
              'url',
              'username',
              'verified',
              'verified_type',
              'withheld',
            ],
          ],
        }),
      ),
    ),
    expansions: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('pinned_tweet_id')),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description(
          'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
        ),
        v.metadata({ examples: [['pinned_tweet_id']] }),
      ),
    ),
    'tweet.fields': v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'attachments',
              'author_id',
              'context_annotations',
              'conversation_id',
              'created_at',
              'edit_controls',
              'edit_history_tweet_ids',
              'entities',
              'geo',
              'id',
              'in_reply_to_user_id',
              'lang',
              'non_public_metrics',
              'organic_metrics',
              'possibly_sensitive',
              'promoted_metrics',
              'public_metrics',
              'referenced_tweets',
              'reply_settings',
              'source',
              'text',
              'withheld',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a Tweet object.'),
        v.metadata({
          examples: [
            [
              'attachments',
              'author_id',
              'context_annotations',
              'conversation_id',
              'created_at',
              'edit_controls',
              'edit_history_tweet_ids',
              'entities',
              'geo',
              'id',
              'in_reply_to_user_id',
              'lang',
              'non_public_metrics',
              'organic_metrics',
              'possibly_sensitive',
              'promoted_metrics',
              'public_metrics',
              'referenced_tweets',
              'reply_settings',
              'source',
              'text',
              'withheld',
            ],
          ],
        }),
      ),
    ),
  }),
  response: Get2TweetsIdLikingUsersResponseSchema,
})

export const get2TweetsIdQuoteTweetsHandler = defineHandler({
  param: v.object({ id: TweetIdSchema }),
  query: v.object({
    max_results: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 10, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(10),
          v.maxValue(100),
        ),
        '10',
      ),
      v.metadata({ default: 10 }),
    ),
    pagination_token: v.optional(PaginationToken36Schema),
    exclude: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['replies', 'retweets'])),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.metadata({ examples: [['replies', 'retweets']] }),
      ),
    ),
    'tweet.fields': v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'attachments',
              'author_id',
              'context_annotations',
              'conversation_id',
              'created_at',
              'edit_controls',
              'edit_history_tweet_ids',
              'entities',
              'geo',
              'id',
              'in_reply_to_user_id',
              'lang',
              'non_public_metrics',
              'organic_metrics',
              'possibly_sensitive',
              'promoted_metrics',
              'public_metrics',
              'referenced_tweets',
              'reply_settings',
              'source',
              'text',
              'withheld',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a Tweet object.'),
        v.metadata({
          examples: [
            [
              'attachments',
              'author_id',
              'context_annotations',
              'conversation_id',
              'created_at',
              'edit_controls',
              'edit_history_tweet_ids',
              'entities',
              'geo',
              'id',
              'in_reply_to_user_id',
              'lang',
              'non_public_metrics',
              'organic_metrics',
              'possibly_sensitive',
              'promoted_metrics',
              'public_metrics',
              'referenced_tweets',
              'reply_settings',
              'source',
              'text',
              'withheld',
            ],
          ],
        }),
      ),
    ),
    expansions: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'attachments.media_keys',
              'attachments.poll_ids',
              'author_id',
              'edit_history_tweet_ids',
              'entities.mentions.username',
              'geo.place_id',
              'in_reply_to_user_id',
              'referenced_tweets.id',
              'referenced_tweets.id.author_id',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description(
          'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
        ),
        v.metadata({
          examples: [
            [
              'attachments.media_keys',
              'attachments.poll_ids',
              'author_id',
              'edit_history_tweet_ids',
              'entities.mentions.username',
              'geo.place_id',
              'in_reply_to_user_id',
              'referenced_tweets.id',
              'referenced_tweets.id.author_id',
            ],
          ],
        }),
      ),
    ),
    'media.fields': v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'alt_text',
              'duration_ms',
              'height',
              'media_key',
              'non_public_metrics',
              'organic_metrics',
              'preview_image_url',
              'promoted_metrics',
              'public_metrics',
              'type',
              'url',
              'variants',
              'width',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a Media object.'),
        v.metadata({
          examples: [
            [
              'alt_text',
              'duration_ms',
              'height',
              'media_key',
              'non_public_metrics',
              'organic_metrics',
              'preview_image_url',
              'promoted_metrics',
              'public_metrics',
              'type',
              'url',
              'variants',
              'width',
            ],
          ],
        }),
      ),
    ),
    'poll.fields': v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a Poll object.'),
        v.metadata({
          examples: [['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']],
        }),
      ),
    ),
    'user.fields': v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'created_at',
              'description',
              'entities',
              'id',
              'location',
              'name',
              'pinned_tweet_id',
              'profile_image_url',
              'protected',
              'public_metrics',
              'url',
              'username',
              'verified',
              'verified_type',
              'withheld',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a User object.'),
        v.metadata({
          examples: [
            [
              'created_at',
              'description',
              'entities',
              'id',
              'location',
              'name',
              'pinned_tweet_id',
              'profile_image_url',
              'protected',
              'public_metrics',
              'url',
              'username',
              'verified',
              'verified_type',
              'withheld',
            ],
          ],
        }),
      ),
    ),
    'place.fields': v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'contained_within',
              'country',
              'country_code',
              'full_name',
              'geo',
              'id',
              'name',
              'place_type',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a Place object.'),
        v.metadata({
          examples: [
            [
              'contained_within',
              'country',
              'country_code',
              'full_name',
              'geo',
              'id',
              'name',
              'place_type',
            ],
          ],
        }),
      ),
    ),
  }),
  response: Get2TweetsIdQuoteTweetsResponseSchema,
})

export const get2TweetsIdRetweetedByHandler = defineHandler({
  param: v.object({ id: TweetIdSchema }),
  query: v.object({
    max_results: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(100),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    pagination_token: v.optional(PaginationToken36Schema),
    'user.fields': v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'created_at',
              'description',
              'entities',
              'id',
              'location',
              'name',
              'pinned_tweet_id',
              'profile_image_url',
              'protected',
              'public_metrics',
              'url',
              'username',
              'verified',
              'verified_type',
              'withheld',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a User object.'),
        v.metadata({
          examples: [
            [
              'created_at',
              'description',
              'entities',
              'id',
              'location',
              'name',
              'pinned_tweet_id',
              'profile_image_url',
              'protected',
              'public_metrics',
              'url',
              'username',
              'verified',
              'verified_type',
              'withheld',
            ],
          ],
        }),
      ),
    ),
    expansions: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('pinned_tweet_id')),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description(
          'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
        ),
        v.metadata({ examples: [['pinned_tweet_id']] }),
      ),
    ),
    'tweet.fields': v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'attachments',
              'author_id',
              'context_annotations',
              'conversation_id',
              'created_at',
              'edit_controls',
              'edit_history_tweet_ids',
              'entities',
              'geo',
              'id',
              'in_reply_to_user_id',
              'lang',
              'non_public_metrics',
              'organic_metrics',
              'possibly_sensitive',
              'promoted_metrics',
              'public_metrics',
              'referenced_tweets',
              'reply_settings',
              'source',
              'text',
              'withheld',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a Tweet object.'),
        v.metadata({
          examples: [
            [
              'attachments',
              'author_id',
              'context_annotations',
              'conversation_id',
              'created_at',
              'edit_controls',
              'edit_history_tweet_ids',
              'entities',
              'geo',
              'id',
              'in_reply_to_user_id',
              'lang',
              'non_public_metrics',
              'organic_metrics',
              'possibly_sensitive',
              'promoted_metrics',
              'public_metrics',
              'referenced_tweets',
              'reply_settings',
              'source',
              'text',
              'withheld',
            ],
          ],
        }),
      ),
    ),
  }),
  response: Get2TweetsIdRetweetedByResponseSchema,
})

export const put2TweetsTweetIdHiddenHandler = defineHandler({
  param: v.object({ tweet_id: TweetIdSchema }),
  json: TweetHideRequestSchema,
  response: TweetHideResponseSchema,
})

export const get2UsersHandler = defineHandler({
  query: v.object({
    ids: v.pipe(
      v.unknown(),
      v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
      v.array(UserIdSchema),
      v.minLength(1),
      v.maxLength(100),
    ),
    'user.fields': v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'created_at',
              'description',
              'entities',
              'id',
              'location',
              'name',
              'pinned_tweet_id',
              'profile_image_url',
              'protected',
              'public_metrics',
              'url',
              'username',
              'verified',
              'verified_type',
              'withheld',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a User object.'),
        v.metadata({
          examples: [
            [
              'created_at',
              'description',
              'entities',
              'id',
              'location',
              'name',
              'pinned_tweet_id',
              'profile_image_url',
              'protected',
              'public_metrics',
              'url',
              'username',
              'verified',
              'verified_type',
              'withheld',
            ],
          ],
        }),
      ),
    ),
    expansions: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('pinned_tweet_id')),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description(
          'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
        ),
        v.metadata({ examples: [['pinned_tweet_id']] }),
      ),
    ),
    'tweet.fields': v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'attachments',
              'author_id',
              'context_annotations',
              'conversation_id',
              'created_at',
              'edit_controls',
              'edit_history_tweet_ids',
              'entities',
              'geo',
              'id',
              'in_reply_to_user_id',
              'lang',
              'non_public_metrics',
              'organic_metrics',
              'possibly_sensitive',
              'promoted_metrics',
              'public_metrics',
              'referenced_tweets',
              'reply_settings',
              'source',
              'text',
              'withheld',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a Tweet object.'),
        v.metadata({
          examples: [
            [
              'attachments',
              'author_id',
              'context_annotations',
              'conversation_id',
              'created_at',
              'edit_controls',
              'edit_history_tweet_ids',
              'entities',
              'geo',
              'id',
              'in_reply_to_user_id',
              'lang',
              'non_public_metrics',
              'organic_metrics',
              'possibly_sensitive',
              'promoted_metrics',
              'public_metrics',
              'referenced_tweets',
              'reply_settings',
              'source',
              'text',
              'withheld',
            ],
          ],
        }),
      ),
    ),
  }),
  response: Get2UsersResponseSchema,
})

export const get2UsersByHandler = defineHandler({
  query: v.object({
    usernames: v.pipe(
      v.pipe(
        v.unknown(),
        v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
        v.array(
          v.pipe(
            v.pipe(v.string(), v.regex(/^[A-Za-z0-9_]{1,15}$/)),
            v.description('The Twitter handle (screen name) of this User.'),
          ),
        ),
        v.minLength(1),
        v.maxLength(100),
      ),
      v.metadata({ examples: ['TwitterDev,TwitterAPI'] }),
    ),
    'user.fields': v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'created_at',
              'description',
              'entities',
              'id',
              'location',
              'name',
              'pinned_tweet_id',
              'profile_image_url',
              'protected',
              'public_metrics',
              'url',
              'username',
              'verified',
              'verified_type',
              'withheld',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a User object.'),
        v.metadata({
          examples: [
            [
              'created_at',
              'description',
              'entities',
              'id',
              'location',
              'name',
              'pinned_tweet_id',
              'profile_image_url',
              'protected',
              'public_metrics',
              'url',
              'username',
              'verified',
              'verified_type',
              'withheld',
            ],
          ],
        }),
      ),
    ),
    expansions: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('pinned_tweet_id')),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description(
          'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
        ),
        v.metadata({ examples: [['pinned_tweet_id']] }),
      ),
    ),
    'tweet.fields': v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'attachments',
              'author_id',
              'context_annotations',
              'conversation_id',
              'created_at',
              'edit_controls',
              'edit_history_tweet_ids',
              'entities',
              'geo',
              'id',
              'in_reply_to_user_id',
              'lang',
              'non_public_metrics',
              'organic_metrics',
              'possibly_sensitive',
              'promoted_metrics',
              'public_metrics',
              'referenced_tweets',
              'reply_settings',
              'source',
              'text',
              'withheld',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a Tweet object.'),
        v.metadata({
          examples: [
            [
              'attachments',
              'author_id',
              'context_annotations',
              'conversation_id',
              'created_at',
              'edit_controls',
              'edit_history_tweet_ids',
              'entities',
              'geo',
              'id',
              'in_reply_to_user_id',
              'lang',
              'non_public_metrics',
              'organic_metrics',
              'possibly_sensitive',
              'promoted_metrics',
              'public_metrics',
              'referenced_tweets',
              'reply_settings',
              'source',
              'text',
              'withheld',
            ],
          ],
        }),
      ),
    ),
  }),
  response: Get2UsersByResponseSchema,
})

export const get2UsersByUsernameUsernameHandler = defineHandler({
  param: v.object({ username: v.pipe(v.string(), v.regex(/^[A-Za-z0-9_]{1,15}$/)) }),
  query: v.partial(
    v.object({
      'user.fields': v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'created_at',
              'description',
              'entities',
              'id',
              'location',
              'name',
              'pinned_tweet_id',
              'profile_image_url',
              'protected',
              'public_metrics',
              'url',
              'username',
              'verified',
              'verified_type',
              'withheld',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a User object.'),
        v.metadata({
          examples: [
            [
              'created_at',
              'description',
              'entities',
              'id',
              'location',
              'name',
              'pinned_tweet_id',
              'profile_image_url',
              'protected',
              'public_metrics',
              'url',
              'username',
              'verified',
              'verified_type',
              'withheld',
            ],
          ],
        }),
      ),
      expansions: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('pinned_tweet_id')),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description(
          'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
        ),
        v.metadata({ examples: [['pinned_tweet_id']] }),
      ),
      'tweet.fields': v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'attachments',
              'author_id',
              'context_annotations',
              'conversation_id',
              'created_at',
              'edit_controls',
              'edit_history_tweet_ids',
              'entities',
              'geo',
              'id',
              'in_reply_to_user_id',
              'lang',
              'non_public_metrics',
              'organic_metrics',
              'possibly_sensitive',
              'promoted_metrics',
              'public_metrics',
              'referenced_tweets',
              'reply_settings',
              'source',
              'text',
              'withheld',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a Tweet object.'),
        v.metadata({
          examples: [
            [
              'attachments',
              'author_id',
              'context_annotations',
              'conversation_id',
              'created_at',
              'edit_controls',
              'edit_history_tweet_ids',
              'entities',
              'geo',
              'id',
              'in_reply_to_user_id',
              'lang',
              'non_public_metrics',
              'organic_metrics',
              'possibly_sensitive',
              'promoted_metrics',
              'public_metrics',
              'referenced_tweets',
              'reply_settings',
              'source',
              'text',
              'withheld',
            ],
          ],
        }),
      ),
    }),
  ),
  response: Get2UsersByUsernameUsernameResponseSchema,
})

export const get2UsersComplianceStreamHandler = defineHandler({
  query: v.object({
    backfill_minutes: v.optional(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 0, maximum: 5 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(0),
        v.maxValue(5),
      ),
    ),
    partition: v.pipe(
      v.string(),
      v.regex(/^-?(?:0|[1-9]\d*)$/),
      v.metadata({ type: 'integer', minimum: 1, maximum: 4 }),
      v.transform((input) => Number(input)),
      v.number(),
      v.safeInteger(),
      v.minValue(-2147483648),
      v.maxValue(2147483647),
      v.minValue(1),
      v.maxValue(4),
    ),
    start_time: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
    end_time: v.optional(
      v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
    ),
  }),
  response: UserComplianceStreamResponseSchema,
})

export const get2UsersMeHandler = defineHandler({
  query: v.partial(
    v.object({
      'user.fields': v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'created_at',
              'description',
              'entities',
              'id',
              'location',
              'name',
              'pinned_tweet_id',
              'profile_image_url',
              'protected',
              'public_metrics',
              'url',
              'username',
              'verified',
              'verified_type',
              'withheld',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a User object.'),
        v.metadata({
          examples: [
            [
              'created_at',
              'description',
              'entities',
              'id',
              'location',
              'name',
              'pinned_tweet_id',
              'profile_image_url',
              'protected',
              'public_metrics',
              'url',
              'username',
              'verified',
              'verified_type',
              'withheld',
            ],
          ],
        }),
      ),
      expansions: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('pinned_tweet_id')),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description(
          'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
        ),
        v.metadata({ examples: [['pinned_tweet_id']] }),
      ),
      'tweet.fields': v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'attachments',
              'author_id',
              'context_annotations',
              'conversation_id',
              'created_at',
              'edit_controls',
              'edit_history_tweet_ids',
              'entities',
              'geo',
              'id',
              'in_reply_to_user_id',
              'lang',
              'non_public_metrics',
              'organic_metrics',
              'possibly_sensitive',
              'promoted_metrics',
              'public_metrics',
              'referenced_tweets',
              'reply_settings',
              'source',
              'text',
              'withheld',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a Tweet object.'),
        v.metadata({
          examples: [
            [
              'attachments',
              'author_id',
              'context_annotations',
              'conversation_id',
              'created_at',
              'edit_controls',
              'edit_history_tweet_ids',
              'entities',
              'geo',
              'id',
              'in_reply_to_user_id',
              'lang',
              'non_public_metrics',
              'organic_metrics',
              'possibly_sensitive',
              'promoted_metrics',
              'public_metrics',
              'referenced_tweets',
              'reply_settings',
              'source',
              'text',
              'withheld',
            ],
          ],
        }),
      ),
    }),
  ),
  response: Get2UsersMeResponseSchema,
})

export const get2UsersIdHandler = defineHandler({
  param: v.object({ id: UserIdSchema }),
  query: v.partial(
    v.object({
      'user.fields': v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'created_at',
              'description',
              'entities',
              'id',
              'location',
              'name',
              'pinned_tweet_id',
              'profile_image_url',
              'protected',
              'public_metrics',
              'url',
              'username',
              'verified',
              'verified_type',
              'withheld',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a User object.'),
        v.metadata({
          examples: [
            [
              'created_at',
              'description',
              'entities',
              'id',
              'location',
              'name',
              'pinned_tweet_id',
              'profile_image_url',
              'protected',
              'public_metrics',
              'url',
              'username',
              'verified',
              'verified_type',
              'withheld',
            ],
          ],
        }),
      ),
      expansions: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('pinned_tweet_id')),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description(
          'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
        ),
        v.metadata({ examples: [['pinned_tweet_id']] }),
      ),
      'tweet.fields': v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'attachments',
              'author_id',
              'context_annotations',
              'conversation_id',
              'created_at',
              'edit_controls',
              'edit_history_tweet_ids',
              'entities',
              'geo',
              'id',
              'in_reply_to_user_id',
              'lang',
              'non_public_metrics',
              'organic_metrics',
              'possibly_sensitive',
              'promoted_metrics',
              'public_metrics',
              'referenced_tweets',
              'reply_settings',
              'source',
              'text',
              'withheld',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a Tweet object.'),
        v.metadata({
          examples: [
            [
              'attachments',
              'author_id',
              'context_annotations',
              'conversation_id',
              'created_at',
              'edit_controls',
              'edit_history_tweet_ids',
              'entities',
              'geo',
              'id',
              'in_reply_to_user_id',
              'lang',
              'non_public_metrics',
              'organic_metrics',
              'possibly_sensitive',
              'promoted_metrics',
              'public_metrics',
              'referenced_tweets',
              'reply_settings',
              'source',
              'text',
              'withheld',
            ],
          ],
        }),
      ),
    }),
  ),
  response: Get2UsersIdResponseSchema,
})

export const get2UsersIdBlockingHandler = defineHandler({
  param: v.object({ id: UserIdMatchesAuthenticatedUserSchema }),
  query: v.partial(
    v.object({
      max_results: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(1000),
      ),
      pagination_token: PaginationToken32Schema,
      'user.fields': v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'created_at',
              'description',
              'entities',
              'id',
              'location',
              'name',
              'pinned_tweet_id',
              'profile_image_url',
              'protected',
              'public_metrics',
              'url',
              'username',
              'verified',
              'verified_type',
              'withheld',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a User object.'),
        v.metadata({
          examples: [
            [
              'created_at',
              'description',
              'entities',
              'id',
              'location',
              'name',
              'pinned_tweet_id',
              'profile_image_url',
              'protected',
              'public_metrics',
              'url',
              'username',
              'verified',
              'verified_type',
              'withheld',
            ],
          ],
        }),
      ),
      expansions: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('pinned_tweet_id')),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description(
          'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
        ),
        v.metadata({ examples: [['pinned_tweet_id']] }),
      ),
      'tweet.fields': v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'attachments',
              'author_id',
              'context_annotations',
              'conversation_id',
              'created_at',
              'edit_controls',
              'edit_history_tweet_ids',
              'entities',
              'geo',
              'id',
              'in_reply_to_user_id',
              'lang',
              'non_public_metrics',
              'organic_metrics',
              'possibly_sensitive',
              'promoted_metrics',
              'public_metrics',
              'referenced_tweets',
              'reply_settings',
              'source',
              'text',
              'withheld',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a Tweet object.'),
        v.metadata({
          examples: [
            [
              'attachments',
              'author_id',
              'context_annotations',
              'conversation_id',
              'created_at',
              'edit_controls',
              'edit_history_tweet_ids',
              'entities',
              'geo',
              'id',
              'in_reply_to_user_id',
              'lang',
              'non_public_metrics',
              'organic_metrics',
              'possibly_sensitive',
              'promoted_metrics',
              'public_metrics',
              'referenced_tweets',
              'reply_settings',
              'source',
              'text',
              'withheld',
            ],
          ],
        }),
      ),
    }),
  ),
  response: Get2UsersIdBlockingResponseSchema,
})

export const post2UsersIdBlockingHandler = defineHandler({
  param: v.object({ id: UserIdMatchesAuthenticatedUserSchema }),
  json: BlockUserRequestSchema,
  response: BlockUserMutationResponseSchema,
})

export const get2UsersIdBookmarksHandler = defineHandler({
  param: v.object({ id: UserIdMatchesAuthenticatedUserSchema }),
  query: v.partial(
    v.object({
      max_results: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(100),
      ),
      pagination_token: PaginationToken36Schema,
      'tweet.fields': v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'attachments',
              'author_id',
              'context_annotations',
              'conversation_id',
              'created_at',
              'edit_controls',
              'edit_history_tweet_ids',
              'entities',
              'geo',
              'id',
              'in_reply_to_user_id',
              'lang',
              'non_public_metrics',
              'organic_metrics',
              'possibly_sensitive',
              'promoted_metrics',
              'public_metrics',
              'referenced_tweets',
              'reply_settings',
              'source',
              'text',
              'withheld',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a Tweet object.'),
        v.metadata({
          examples: [
            [
              'attachments',
              'author_id',
              'context_annotations',
              'conversation_id',
              'created_at',
              'edit_controls',
              'edit_history_tweet_ids',
              'entities',
              'geo',
              'id',
              'in_reply_to_user_id',
              'lang',
              'non_public_metrics',
              'organic_metrics',
              'possibly_sensitive',
              'promoted_metrics',
              'public_metrics',
              'referenced_tweets',
              'reply_settings',
              'source',
              'text',
              'withheld',
            ],
          ],
        }),
      ),
      expansions: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'attachments.media_keys',
              'attachments.poll_ids',
              'author_id',
              'edit_history_tweet_ids',
              'entities.mentions.username',
              'geo.place_id',
              'in_reply_to_user_id',
              'referenced_tweets.id',
              'referenced_tweets.id.author_id',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description(
          'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
        ),
        v.metadata({
          examples: [
            [
              'attachments.media_keys',
              'attachments.poll_ids',
              'author_id',
              'edit_history_tweet_ids',
              'entities.mentions.username',
              'geo.place_id',
              'in_reply_to_user_id',
              'referenced_tweets.id',
              'referenced_tweets.id.author_id',
            ],
          ],
        }),
      ),
      'media.fields': v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'alt_text',
              'duration_ms',
              'height',
              'media_key',
              'non_public_metrics',
              'organic_metrics',
              'preview_image_url',
              'promoted_metrics',
              'public_metrics',
              'type',
              'url',
              'variants',
              'width',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a Media object.'),
        v.metadata({
          examples: [
            [
              'alt_text',
              'duration_ms',
              'height',
              'media_key',
              'non_public_metrics',
              'organic_metrics',
              'preview_image_url',
              'promoted_metrics',
              'public_metrics',
              'type',
              'url',
              'variants',
              'width',
            ],
          ],
        }),
      ),
      'poll.fields': v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a Poll object.'),
        v.metadata({
          examples: [['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']],
        }),
      ),
      'user.fields': v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'created_at',
              'description',
              'entities',
              'id',
              'location',
              'name',
              'pinned_tweet_id',
              'profile_image_url',
              'protected',
              'public_metrics',
              'url',
              'username',
              'verified',
              'verified_type',
              'withheld',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a User object.'),
        v.metadata({
          examples: [
            [
              'created_at',
              'description',
              'entities',
              'id',
              'location',
              'name',
              'pinned_tweet_id',
              'profile_image_url',
              'protected',
              'public_metrics',
              'url',
              'username',
              'verified',
              'verified_type',
              'withheld',
            ],
          ],
        }),
      ),
      'place.fields': v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'contained_within',
              'country',
              'country_code',
              'full_name',
              'geo',
              'id',
              'name',
              'place_type',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a Place object.'),
        v.metadata({
          examples: [
            [
              'contained_within',
              'country',
              'country_code',
              'full_name',
              'geo',
              'id',
              'name',
              'place_type',
            ],
          ],
        }),
      ),
    }),
  ),
  response: Get2UsersIdBookmarksResponseSchema,
})

export const post2UsersIdBookmarksHandler = defineHandler({
  param: v.object({ id: UserIdMatchesAuthenticatedUserSchema }),
  json: BookmarkAddRequestSchema,
  response: BookmarkMutationResponseSchema,
})

export const delete2UsersIdBookmarksTweetIdHandler = defineHandler({
  param: v.object({ id: UserIdMatchesAuthenticatedUserSchema, tweet_id: TweetIdSchema }),
  response: BookmarkMutationResponseSchema,
})

export const get2UsersIdFollowedListsHandler = defineHandler({
  param: v.object({ id: UserIdSchema }),
  query: v.object({
    max_results: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(100),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    pagination_token: v.optional(PaginationTokenLongSchema),
    'list.fields': v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'created_at',
              'description',
              'follower_count',
              'id',
              'member_count',
              'name',
              'owner_id',
              'private',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a List object.'),
        v.metadata({
          examples: [
            [
              'created_at',
              'description',
              'follower_count',
              'id',
              'member_count',
              'name',
              'owner_id',
              'private',
            ],
          ],
        }),
      ),
    ),
    expansions: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('owner_id')),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description(
          'The list of fields you can expand for a [List](#List) object. If the field has an ID, it can be expanded into a full object.',
        ),
        v.metadata({ examples: [['owner_id']] }),
      ),
    ),
    'user.fields': v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'created_at',
              'description',
              'entities',
              'id',
              'location',
              'name',
              'pinned_tweet_id',
              'profile_image_url',
              'protected',
              'public_metrics',
              'url',
              'username',
              'verified',
              'verified_type',
              'withheld',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a User object.'),
        v.metadata({
          examples: [
            [
              'created_at',
              'description',
              'entities',
              'id',
              'location',
              'name',
              'pinned_tweet_id',
              'profile_image_url',
              'protected',
              'public_metrics',
              'url',
              'username',
              'verified',
              'verified_type',
              'withheld',
            ],
          ],
        }),
      ),
    ),
  }),
  response: Get2UsersIdFollowedListsResponseSchema,
})

export const post2UsersIdFollowedListsHandler = defineHandler({
  param: v.object({ id: UserIdMatchesAuthenticatedUserSchema }),
  json: ListFollowedRequestSchema,
  response: ListFollowedResponseSchema,
})

export const delete2UsersIdFollowedListsListIdHandler = defineHandler({
  param: v.object({ id: UserIdMatchesAuthenticatedUserSchema, list_id: ListIdSchema }),
  response: ListFollowedResponseSchema,
})

export const get2UsersIdFollowersHandler = defineHandler({
  param: v.object({ id: UserIdSchema }),
  query: v.partial(
    v.object({
      max_results: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(1000),
      ),
      pagination_token: PaginationToken32Schema,
      'user.fields': v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'created_at',
              'description',
              'entities',
              'id',
              'location',
              'name',
              'pinned_tweet_id',
              'profile_image_url',
              'protected',
              'public_metrics',
              'url',
              'username',
              'verified',
              'verified_type',
              'withheld',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a User object.'),
        v.metadata({
          examples: [
            [
              'created_at',
              'description',
              'entities',
              'id',
              'location',
              'name',
              'pinned_tweet_id',
              'profile_image_url',
              'protected',
              'public_metrics',
              'url',
              'username',
              'verified',
              'verified_type',
              'withheld',
            ],
          ],
        }),
      ),
      expansions: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('pinned_tweet_id')),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description(
          'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
        ),
        v.metadata({ examples: [['pinned_tweet_id']] }),
      ),
      'tweet.fields': v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'attachments',
              'author_id',
              'context_annotations',
              'conversation_id',
              'created_at',
              'edit_controls',
              'edit_history_tweet_ids',
              'entities',
              'geo',
              'id',
              'in_reply_to_user_id',
              'lang',
              'non_public_metrics',
              'organic_metrics',
              'possibly_sensitive',
              'promoted_metrics',
              'public_metrics',
              'referenced_tweets',
              'reply_settings',
              'source',
              'text',
              'withheld',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a Tweet object.'),
        v.metadata({
          examples: [
            [
              'attachments',
              'author_id',
              'context_annotations',
              'conversation_id',
              'created_at',
              'edit_controls',
              'edit_history_tweet_ids',
              'entities',
              'geo',
              'id',
              'in_reply_to_user_id',
              'lang',
              'non_public_metrics',
              'organic_metrics',
              'possibly_sensitive',
              'promoted_metrics',
              'public_metrics',
              'referenced_tweets',
              'reply_settings',
              'source',
              'text',
              'withheld',
            ],
          ],
        }),
      ),
    }),
  ),
  response: Get2UsersIdFollowersResponseSchema,
})

export const get2UsersIdFollowingHandler = defineHandler({
  param: v.object({ id: UserIdSchema }),
  query: v.partial(
    v.object({
      max_results: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(1000),
      ),
      pagination_token: PaginationToken32Schema,
      'user.fields': v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'created_at',
              'description',
              'entities',
              'id',
              'location',
              'name',
              'pinned_tweet_id',
              'profile_image_url',
              'protected',
              'public_metrics',
              'url',
              'username',
              'verified',
              'verified_type',
              'withheld',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a User object.'),
        v.metadata({
          examples: [
            [
              'created_at',
              'description',
              'entities',
              'id',
              'location',
              'name',
              'pinned_tweet_id',
              'profile_image_url',
              'protected',
              'public_metrics',
              'url',
              'username',
              'verified',
              'verified_type',
              'withheld',
            ],
          ],
        }),
      ),
      expansions: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('pinned_tweet_id')),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description(
          'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
        ),
        v.metadata({ examples: [['pinned_tweet_id']] }),
      ),
      'tweet.fields': v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'attachments',
              'author_id',
              'context_annotations',
              'conversation_id',
              'created_at',
              'edit_controls',
              'edit_history_tweet_ids',
              'entities',
              'geo',
              'id',
              'in_reply_to_user_id',
              'lang',
              'non_public_metrics',
              'organic_metrics',
              'possibly_sensitive',
              'promoted_metrics',
              'public_metrics',
              'referenced_tweets',
              'reply_settings',
              'source',
              'text',
              'withheld',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a Tweet object.'),
        v.metadata({
          examples: [
            [
              'attachments',
              'author_id',
              'context_annotations',
              'conversation_id',
              'created_at',
              'edit_controls',
              'edit_history_tweet_ids',
              'entities',
              'geo',
              'id',
              'in_reply_to_user_id',
              'lang',
              'non_public_metrics',
              'organic_metrics',
              'possibly_sensitive',
              'promoted_metrics',
              'public_metrics',
              'referenced_tweets',
              'reply_settings',
              'source',
              'text',
              'withheld',
            ],
          ],
        }),
      ),
    }),
  ),
  response: Get2UsersIdFollowingResponseSchema,
})

export const post2UsersIdFollowingHandler = defineHandler({
  param: v.object({ id: UserIdMatchesAuthenticatedUserSchema }),
  json: UsersFollowingCreateRequestSchema,
  response: UsersFollowingCreateResponseSchema,
})

export const get2UsersIdLikedTweetsHandler = defineHandler({
  param: v.object({ id: UserIdSchema }),
  query: v.partial(
    v.object({
      max_results: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 5, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(5),
        v.maxValue(100),
      ),
      pagination_token: PaginationToken36Schema,
      'tweet.fields': v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'attachments',
              'author_id',
              'context_annotations',
              'conversation_id',
              'created_at',
              'edit_controls',
              'edit_history_tweet_ids',
              'entities',
              'geo',
              'id',
              'in_reply_to_user_id',
              'lang',
              'non_public_metrics',
              'organic_metrics',
              'possibly_sensitive',
              'promoted_metrics',
              'public_metrics',
              'referenced_tweets',
              'reply_settings',
              'source',
              'text',
              'withheld',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a Tweet object.'),
        v.metadata({
          examples: [
            [
              'attachments',
              'author_id',
              'context_annotations',
              'conversation_id',
              'created_at',
              'edit_controls',
              'edit_history_tweet_ids',
              'entities',
              'geo',
              'id',
              'in_reply_to_user_id',
              'lang',
              'non_public_metrics',
              'organic_metrics',
              'possibly_sensitive',
              'promoted_metrics',
              'public_metrics',
              'referenced_tweets',
              'reply_settings',
              'source',
              'text',
              'withheld',
            ],
          ],
        }),
      ),
      expansions: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'attachments.media_keys',
              'attachments.poll_ids',
              'author_id',
              'edit_history_tweet_ids',
              'entities.mentions.username',
              'geo.place_id',
              'in_reply_to_user_id',
              'referenced_tweets.id',
              'referenced_tweets.id.author_id',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description(
          'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
        ),
        v.metadata({
          examples: [
            [
              'attachments.media_keys',
              'attachments.poll_ids',
              'author_id',
              'edit_history_tweet_ids',
              'entities.mentions.username',
              'geo.place_id',
              'in_reply_to_user_id',
              'referenced_tweets.id',
              'referenced_tweets.id.author_id',
            ],
          ],
        }),
      ),
      'media.fields': v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'alt_text',
              'duration_ms',
              'height',
              'media_key',
              'non_public_metrics',
              'organic_metrics',
              'preview_image_url',
              'promoted_metrics',
              'public_metrics',
              'type',
              'url',
              'variants',
              'width',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a Media object.'),
        v.metadata({
          examples: [
            [
              'alt_text',
              'duration_ms',
              'height',
              'media_key',
              'non_public_metrics',
              'organic_metrics',
              'preview_image_url',
              'promoted_metrics',
              'public_metrics',
              'type',
              'url',
              'variants',
              'width',
            ],
          ],
        }),
      ),
      'poll.fields': v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a Poll object.'),
        v.metadata({
          examples: [['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']],
        }),
      ),
      'user.fields': v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'created_at',
              'description',
              'entities',
              'id',
              'location',
              'name',
              'pinned_tweet_id',
              'profile_image_url',
              'protected',
              'public_metrics',
              'url',
              'username',
              'verified',
              'verified_type',
              'withheld',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a User object.'),
        v.metadata({
          examples: [
            [
              'created_at',
              'description',
              'entities',
              'id',
              'location',
              'name',
              'pinned_tweet_id',
              'profile_image_url',
              'protected',
              'public_metrics',
              'url',
              'username',
              'verified',
              'verified_type',
              'withheld',
            ],
          ],
        }),
      ),
      'place.fields': v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'contained_within',
              'country',
              'country_code',
              'full_name',
              'geo',
              'id',
              'name',
              'place_type',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a Place object.'),
        v.metadata({
          examples: [
            [
              'contained_within',
              'country',
              'country_code',
              'full_name',
              'geo',
              'id',
              'name',
              'place_type',
            ],
          ],
        }),
      ),
    }),
  ),
  response: Get2UsersIdLikedTweetsResponseSchema,
})

export const post2UsersIdLikesHandler = defineHandler({
  param: v.object({ id: UserIdMatchesAuthenticatedUserSchema }),
  json: UsersLikesCreateRequestSchema,
  response: UsersLikesCreateResponseSchema,
})

export const delete2UsersIdLikesTweetIdHandler = defineHandler({
  param: v.object({ id: UserIdMatchesAuthenticatedUserSchema, tweet_id: TweetIdSchema }),
  response: UsersLikesDeleteResponseSchema,
})

export const get2UsersIdListMembershipsHandler = defineHandler({
  param: v.object({ id: UserIdSchema }),
  query: v.object({
    max_results: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(100),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    pagination_token: v.optional(PaginationTokenLongSchema),
    'list.fields': v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'created_at',
              'description',
              'follower_count',
              'id',
              'member_count',
              'name',
              'owner_id',
              'private',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a List object.'),
        v.metadata({
          examples: [
            [
              'created_at',
              'description',
              'follower_count',
              'id',
              'member_count',
              'name',
              'owner_id',
              'private',
            ],
          ],
        }),
      ),
    ),
    expansions: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('owner_id')),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description(
          'The list of fields you can expand for a [List](#List) object. If the field has an ID, it can be expanded into a full object.',
        ),
        v.metadata({ examples: [['owner_id']] }),
      ),
    ),
    'user.fields': v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'created_at',
              'description',
              'entities',
              'id',
              'location',
              'name',
              'pinned_tweet_id',
              'profile_image_url',
              'protected',
              'public_metrics',
              'url',
              'username',
              'verified',
              'verified_type',
              'withheld',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a User object.'),
        v.metadata({
          examples: [
            [
              'created_at',
              'description',
              'entities',
              'id',
              'location',
              'name',
              'pinned_tweet_id',
              'profile_image_url',
              'protected',
              'public_metrics',
              'url',
              'username',
              'verified',
              'verified_type',
              'withheld',
            ],
          ],
        }),
      ),
    ),
  }),
  response: Get2UsersIdListMembershipsResponseSchema,
})

export const get2UsersIdMentionsHandler = defineHandler({
  param: v.object({ id: UserIdSchema }),
  query: v.partial(
    v.object({
      since_id: TweetIdSchema,
      until_id: TweetIdSchema,
      max_results: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 5, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(5),
        v.maxValue(100),
      ),
      pagination_token: PaginationToken36Schema,
      start_time: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      end_time: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      'tweet.fields': v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'attachments',
              'author_id',
              'context_annotations',
              'conversation_id',
              'created_at',
              'edit_controls',
              'edit_history_tweet_ids',
              'entities',
              'geo',
              'id',
              'in_reply_to_user_id',
              'lang',
              'non_public_metrics',
              'organic_metrics',
              'possibly_sensitive',
              'promoted_metrics',
              'public_metrics',
              'referenced_tweets',
              'reply_settings',
              'source',
              'text',
              'withheld',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a Tweet object.'),
        v.metadata({
          examples: [
            [
              'attachments',
              'author_id',
              'context_annotations',
              'conversation_id',
              'created_at',
              'edit_controls',
              'edit_history_tweet_ids',
              'entities',
              'geo',
              'id',
              'in_reply_to_user_id',
              'lang',
              'non_public_metrics',
              'organic_metrics',
              'possibly_sensitive',
              'promoted_metrics',
              'public_metrics',
              'referenced_tweets',
              'reply_settings',
              'source',
              'text',
              'withheld',
            ],
          ],
        }),
      ),
      expansions: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'attachments.media_keys',
              'attachments.poll_ids',
              'author_id',
              'edit_history_tweet_ids',
              'entities.mentions.username',
              'geo.place_id',
              'in_reply_to_user_id',
              'referenced_tweets.id',
              'referenced_tweets.id.author_id',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description(
          'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
        ),
        v.metadata({
          examples: [
            [
              'attachments.media_keys',
              'attachments.poll_ids',
              'author_id',
              'edit_history_tweet_ids',
              'entities.mentions.username',
              'geo.place_id',
              'in_reply_to_user_id',
              'referenced_tweets.id',
              'referenced_tweets.id.author_id',
            ],
          ],
        }),
      ),
      'media.fields': v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'alt_text',
              'duration_ms',
              'height',
              'media_key',
              'non_public_metrics',
              'organic_metrics',
              'preview_image_url',
              'promoted_metrics',
              'public_metrics',
              'type',
              'url',
              'variants',
              'width',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a Media object.'),
        v.metadata({
          examples: [
            [
              'alt_text',
              'duration_ms',
              'height',
              'media_key',
              'non_public_metrics',
              'organic_metrics',
              'preview_image_url',
              'promoted_metrics',
              'public_metrics',
              'type',
              'url',
              'variants',
              'width',
            ],
          ],
        }),
      ),
      'poll.fields': v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a Poll object.'),
        v.metadata({
          examples: [['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']],
        }),
      ),
      'user.fields': v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'created_at',
              'description',
              'entities',
              'id',
              'location',
              'name',
              'pinned_tweet_id',
              'profile_image_url',
              'protected',
              'public_metrics',
              'url',
              'username',
              'verified',
              'verified_type',
              'withheld',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a User object.'),
        v.metadata({
          examples: [
            [
              'created_at',
              'description',
              'entities',
              'id',
              'location',
              'name',
              'pinned_tweet_id',
              'profile_image_url',
              'protected',
              'public_metrics',
              'url',
              'username',
              'verified',
              'verified_type',
              'withheld',
            ],
          ],
        }),
      ),
      'place.fields': v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'contained_within',
              'country',
              'country_code',
              'full_name',
              'geo',
              'id',
              'name',
              'place_type',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a Place object.'),
        v.metadata({
          examples: [
            [
              'contained_within',
              'country',
              'country_code',
              'full_name',
              'geo',
              'id',
              'name',
              'place_type',
            ],
          ],
        }),
      ),
    }),
  ),
  response: Get2UsersIdMentionsResponseSchema,
})

export const get2UsersIdMutingHandler = defineHandler({
  param: v.object({ id: UserIdMatchesAuthenticatedUserSchema }),
  query: v.object({
    max_results: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 1000 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(1000),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    pagination_token: v.optional(PaginationTokenLongSchema),
    'user.fields': v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'created_at',
              'description',
              'entities',
              'id',
              'location',
              'name',
              'pinned_tweet_id',
              'profile_image_url',
              'protected',
              'public_metrics',
              'url',
              'username',
              'verified',
              'verified_type',
              'withheld',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a User object.'),
        v.metadata({
          examples: [
            [
              'created_at',
              'description',
              'entities',
              'id',
              'location',
              'name',
              'pinned_tweet_id',
              'profile_image_url',
              'protected',
              'public_metrics',
              'url',
              'username',
              'verified',
              'verified_type',
              'withheld',
            ],
          ],
        }),
      ),
    ),
    expansions: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('pinned_tweet_id')),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description(
          'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
        ),
        v.metadata({ examples: [['pinned_tweet_id']] }),
      ),
    ),
    'tweet.fields': v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'attachments',
              'author_id',
              'context_annotations',
              'conversation_id',
              'created_at',
              'edit_controls',
              'edit_history_tweet_ids',
              'entities',
              'geo',
              'id',
              'in_reply_to_user_id',
              'lang',
              'non_public_metrics',
              'organic_metrics',
              'possibly_sensitive',
              'promoted_metrics',
              'public_metrics',
              'referenced_tweets',
              'reply_settings',
              'source',
              'text',
              'withheld',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a Tweet object.'),
        v.metadata({
          examples: [
            [
              'attachments',
              'author_id',
              'context_annotations',
              'conversation_id',
              'created_at',
              'edit_controls',
              'edit_history_tweet_ids',
              'entities',
              'geo',
              'id',
              'in_reply_to_user_id',
              'lang',
              'non_public_metrics',
              'organic_metrics',
              'possibly_sensitive',
              'promoted_metrics',
              'public_metrics',
              'referenced_tweets',
              'reply_settings',
              'source',
              'text',
              'withheld',
            ],
          ],
        }),
      ),
    ),
  }),
  response: Get2UsersIdMutingResponseSchema,
})

export const post2UsersIdMutingHandler = defineHandler({
  param: v.object({ id: UserIdMatchesAuthenticatedUserSchema }),
  json: MuteUserRequestSchema,
  response: MuteUserMutationResponseSchema,
})

export const get2UsersIdOwnedListsHandler = defineHandler({
  param: v.object({ id: UserIdSchema }),
  query: v.object({
    max_results: v.pipe(
      v.optional(
        v.pipe(
          v.string(),
          v.regex(/^-?(?:0|[1-9]\d*)$/),
          v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
          v.transform((input) => Number(input)),
          v.number(),
          v.safeInteger(),
          v.minValue(-2147483648),
          v.maxValue(2147483647),
          v.minValue(1),
          v.maxValue(100),
        ),
        '100',
      ),
      v.metadata({ default: 100 }),
    ),
    pagination_token: v.optional(PaginationTokenLongSchema),
    'list.fields': v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'created_at',
              'description',
              'follower_count',
              'id',
              'member_count',
              'name',
              'owner_id',
              'private',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a List object.'),
        v.metadata({
          examples: [
            [
              'created_at',
              'description',
              'follower_count',
              'id',
              'member_count',
              'name',
              'owner_id',
              'private',
            ],
          ],
        }),
      ),
    ),
    expansions: v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('owner_id')),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description(
          'The list of fields you can expand for a [List](#List) object. If the field has an ID, it can be expanded into a full object.',
        ),
        v.metadata({ examples: [['owner_id']] }),
      ),
    ),
    'user.fields': v.optional(
      v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'created_at',
              'description',
              'entities',
              'id',
              'location',
              'name',
              'pinned_tweet_id',
              'profile_image_url',
              'protected',
              'public_metrics',
              'url',
              'username',
              'verified',
              'verified_type',
              'withheld',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a User object.'),
        v.metadata({
          examples: [
            [
              'created_at',
              'description',
              'entities',
              'id',
              'location',
              'name',
              'pinned_tweet_id',
              'profile_image_url',
              'protected',
              'public_metrics',
              'url',
              'username',
              'verified',
              'verified_type',
              'withheld',
            ],
          ],
        }),
      ),
    ),
  }),
  response: Get2UsersIdOwnedListsResponseSchema,
})

export const get2UsersIdPinnedListsHandler = defineHandler({
  param: v.object({ id: UserIdMatchesAuthenticatedUserSchema }),
  query: v.partial(
    v.object({
      'list.fields': v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'created_at',
              'description',
              'follower_count',
              'id',
              'member_count',
              'name',
              'owner_id',
              'private',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a List object.'),
        v.metadata({
          examples: [
            [
              'created_at',
              'description',
              'follower_count',
              'id',
              'member_count',
              'name',
              'owner_id',
              'private',
            ],
          ],
        }),
      ),
      expansions: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.literal('owner_id')),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description(
          'The list of fields you can expand for a [List](#List) object. If the field has an ID, it can be expanded into a full object.',
        ),
        v.metadata({ examples: [['owner_id']] }),
      ),
      'user.fields': v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'created_at',
              'description',
              'entities',
              'id',
              'location',
              'name',
              'pinned_tweet_id',
              'profile_image_url',
              'protected',
              'public_metrics',
              'url',
              'username',
              'verified',
              'verified_type',
              'withheld',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a User object.'),
        v.metadata({
          examples: [
            [
              'created_at',
              'description',
              'entities',
              'id',
              'location',
              'name',
              'pinned_tweet_id',
              'profile_image_url',
              'protected',
              'public_metrics',
              'url',
              'username',
              'verified',
              'verified_type',
              'withheld',
            ],
          ],
        }),
      ),
    }),
  ),
  response: Get2UsersIdPinnedListsResponseSchema,
})

export const post2UsersIdPinnedListsHandler = defineHandler({
  param: v.object({ id: UserIdMatchesAuthenticatedUserSchema }),
  json: ListPinnedRequestSchema,
  response: ListPinnedResponseSchema,
})

export const delete2UsersIdPinnedListsListIdHandler = defineHandler({
  param: v.object({ id: UserIdMatchesAuthenticatedUserSchema, list_id: ListIdSchema }),
  response: ListUnpinResponseSchema,
})

export const post2UsersIdRetweetsHandler = defineHandler({
  param: v.object({ id: UserIdMatchesAuthenticatedUserSchema }),
  json: UsersRetweetsCreateRequestSchema,
  response: UsersRetweetsCreateResponseSchema,
})

export const delete2UsersIdRetweetsSourceTweetIdHandler = defineHandler({
  param: v.object({ id: UserIdMatchesAuthenticatedUserSchema, source_tweet_id: TweetIdSchema }),
  response: UsersRetweetsDeleteResponseSchema,
})

export const get2UsersIdTimelinesReverseChronologicalHandler = defineHandler({
  param: v.object({ id: UserIdMatchesAuthenticatedUserSchema }),
  query: v.partial(
    v.object({
      since_id: TweetIdSchema,
      until_id: TweetIdSchema,
      max_results: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 1, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(1),
        v.maxValue(100),
      ),
      pagination_token: PaginationToken36Schema,
      exclude: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['replies', 'retweets'])),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.metadata({ examples: [['replies', 'retweets']] }),
      ),
      start_time: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      end_time: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      'tweet.fields': v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'attachments',
              'author_id',
              'context_annotations',
              'conversation_id',
              'created_at',
              'edit_controls',
              'edit_history_tweet_ids',
              'entities',
              'geo',
              'id',
              'in_reply_to_user_id',
              'lang',
              'non_public_metrics',
              'organic_metrics',
              'possibly_sensitive',
              'promoted_metrics',
              'public_metrics',
              'referenced_tweets',
              'reply_settings',
              'source',
              'text',
              'withheld',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a Tweet object.'),
        v.metadata({
          examples: [
            [
              'attachments',
              'author_id',
              'context_annotations',
              'conversation_id',
              'created_at',
              'edit_controls',
              'edit_history_tweet_ids',
              'entities',
              'geo',
              'id',
              'in_reply_to_user_id',
              'lang',
              'non_public_metrics',
              'organic_metrics',
              'possibly_sensitive',
              'promoted_metrics',
              'public_metrics',
              'referenced_tweets',
              'reply_settings',
              'source',
              'text',
              'withheld',
            ],
          ],
        }),
      ),
      expansions: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'attachments.media_keys',
              'attachments.poll_ids',
              'author_id',
              'edit_history_tweet_ids',
              'entities.mentions.username',
              'geo.place_id',
              'in_reply_to_user_id',
              'referenced_tweets.id',
              'referenced_tweets.id.author_id',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description(
          'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
        ),
        v.metadata({
          examples: [
            [
              'attachments.media_keys',
              'attachments.poll_ids',
              'author_id',
              'edit_history_tweet_ids',
              'entities.mentions.username',
              'geo.place_id',
              'in_reply_to_user_id',
              'referenced_tweets.id',
              'referenced_tweets.id.author_id',
            ],
          ],
        }),
      ),
      'media.fields': v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'alt_text',
              'duration_ms',
              'height',
              'media_key',
              'non_public_metrics',
              'organic_metrics',
              'preview_image_url',
              'promoted_metrics',
              'public_metrics',
              'type',
              'url',
              'variants',
              'width',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a Media object.'),
        v.metadata({
          examples: [
            [
              'alt_text',
              'duration_ms',
              'height',
              'media_key',
              'non_public_metrics',
              'organic_metrics',
              'preview_image_url',
              'promoted_metrics',
              'public_metrics',
              'type',
              'url',
              'variants',
              'width',
            ],
          ],
        }),
      ),
      'poll.fields': v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a Poll object.'),
        v.metadata({
          examples: [['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']],
        }),
      ),
      'user.fields': v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'created_at',
              'description',
              'entities',
              'id',
              'location',
              'name',
              'pinned_tweet_id',
              'profile_image_url',
              'protected',
              'public_metrics',
              'url',
              'username',
              'verified',
              'verified_type',
              'withheld',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a User object.'),
        v.metadata({
          examples: [
            [
              'created_at',
              'description',
              'entities',
              'id',
              'location',
              'name',
              'pinned_tweet_id',
              'profile_image_url',
              'protected',
              'public_metrics',
              'url',
              'username',
              'verified',
              'verified_type',
              'withheld',
            ],
          ],
        }),
      ),
      'place.fields': v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'contained_within',
              'country',
              'country_code',
              'full_name',
              'geo',
              'id',
              'name',
              'place_type',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a Place object.'),
        v.metadata({
          examples: [
            [
              'contained_within',
              'country',
              'country_code',
              'full_name',
              'geo',
              'id',
              'name',
              'place_type',
            ],
          ],
        }),
      ),
    }),
  ),
  response: Get2UsersIdTimelinesReverseChronologicalResponseSchema,
})

export const get2UsersIdTweetsHandler = defineHandler({
  param: v.object({ id: UserIdSchema }),
  query: v.partial(
    v.object({
      since_id: TweetIdSchema,
      until_id: TweetIdSchema,
      max_results: v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: 5, maximum: 100 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
        v.minValue(5),
        v.maxValue(100),
      ),
      pagination_token: PaginationToken36Schema,
      exclude: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(v.picklist(['replies', 'retweets'])),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.metadata({ examples: [['replies', 'retweets']] }),
      ),
      start_time: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      end_time: v.pipe(
        v.string(),
        v.regex(
          /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
        ),
      ),
      'tweet.fields': v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'attachments',
              'author_id',
              'context_annotations',
              'conversation_id',
              'created_at',
              'edit_controls',
              'edit_history_tweet_ids',
              'entities',
              'geo',
              'id',
              'in_reply_to_user_id',
              'lang',
              'non_public_metrics',
              'organic_metrics',
              'possibly_sensitive',
              'promoted_metrics',
              'public_metrics',
              'referenced_tweets',
              'reply_settings',
              'source',
              'text',
              'withheld',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a Tweet object.'),
        v.metadata({
          examples: [
            [
              'attachments',
              'author_id',
              'context_annotations',
              'conversation_id',
              'created_at',
              'edit_controls',
              'edit_history_tweet_ids',
              'entities',
              'geo',
              'id',
              'in_reply_to_user_id',
              'lang',
              'non_public_metrics',
              'organic_metrics',
              'possibly_sensitive',
              'promoted_metrics',
              'public_metrics',
              'referenced_tweets',
              'reply_settings',
              'source',
              'text',
              'withheld',
            ],
          ],
        }),
      ),
      expansions: v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'attachments.media_keys',
              'attachments.poll_ids',
              'author_id',
              'edit_history_tweet_ids',
              'entities.mentions.username',
              'geo.place_id',
              'in_reply_to_user_id',
              'referenced_tweets.id',
              'referenced_tweets.id.author_id',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description(
          'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
        ),
        v.metadata({
          examples: [
            [
              'attachments.media_keys',
              'attachments.poll_ids',
              'author_id',
              'edit_history_tweet_ids',
              'entities.mentions.username',
              'geo.place_id',
              'in_reply_to_user_id',
              'referenced_tweets.id',
              'referenced_tweets.id.author_id',
            ],
          ],
        }),
      ),
      'media.fields': v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'alt_text',
              'duration_ms',
              'height',
              'media_key',
              'non_public_metrics',
              'organic_metrics',
              'preview_image_url',
              'promoted_metrics',
              'public_metrics',
              'type',
              'url',
              'variants',
              'width',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a Media object.'),
        v.metadata({
          examples: [
            [
              'alt_text',
              'duration_ms',
              'height',
              'media_key',
              'non_public_metrics',
              'organic_metrics',
              'preview_image_url',
              'promoted_metrics',
              'public_metrics',
              'type',
              'url',
              'variants',
              'width',
            ],
          ],
        }),
      ),
      'poll.fields': v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a Poll object.'),
        v.metadata({
          examples: [['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']],
        }),
      ),
      'user.fields': v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'created_at',
              'description',
              'entities',
              'id',
              'location',
              'name',
              'pinned_tweet_id',
              'profile_image_url',
              'protected',
              'public_metrics',
              'url',
              'username',
              'verified',
              'verified_type',
              'withheld',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a User object.'),
        v.metadata({
          examples: [
            [
              'created_at',
              'description',
              'entities',
              'id',
              'location',
              'name',
              'pinned_tweet_id',
              'profile_image_url',
              'protected',
              'public_metrics',
              'url',
              'username',
              'verified',
              'verified_type',
              'withheld',
            ],
          ],
        }),
      ),
      'place.fields': v.pipe(
        v.pipe(
          v.unknown(),
          v.transform((input) => (input === undefined || Array.isArray(input) ? input : [input])),
          v.array(
            v.picklist([
              'contained_within',
              'country',
              'country_code',
              'full_name',
              'geo',
              'id',
              'name',
              'place_type',
            ]),
          ),
          v.minLength(1),
          v.check((input) => new Set(input).size === input.length),
        ),
        v.description('The fields available for a Place object.'),
        v.metadata({
          examples: [
            [
              'contained_within',
              'country',
              'country_code',
              'full_name',
              'geo',
              'id',
              'name',
              'place_type',
            ],
          ],
        }),
      ),
    }),
  ),
  response: Get2UsersIdTweetsResponseSchema,
})

export const delete2UsersSourceUserIdBlockingTargetUserIdHandler = defineHandler({
  param: v.object({
    source_user_id: UserIdMatchesAuthenticatedUserSchema,
    target_user_id: UserIdSchema,
  }),
  response: BlockUserMutationResponseSchema,
})

export const delete2UsersSourceUserIdFollowingTargetUserIdHandler = defineHandler({
  param: v.object({
    source_user_id: UserIdMatchesAuthenticatedUserSchema,
    target_user_id: UserIdSchema,
  }),
  response: UsersFollowingDeleteResponseSchema,
})

export const delete2UsersSourceUserIdMutingTargetUserIdHandler = defineHandler({
  param: v.object({
    source_user_id: UserIdMatchesAuthenticatedUserSchema,
    target_user_id: UserIdSchema,
  }),
  response: MuteUserMutationResponseSchema,
})
