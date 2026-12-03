import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const RuleTagSchema = z
  .string()
  .meta({
    description: 'A tag meant for the labeling of user provided rules.',
    examples: ['Non-retweeted coffee Tweets'],
  })

export type RuleTag = z.infer<typeof RuleTagSchema>

export const RuleValueSchema = z
  .string()
  .meta({ description: 'The filterlang value of the rule.', examples: ['coffee -is:retweet'] })

export type RuleValue = z.infer<typeof RuleValueSchema>

export const RuleNoIdSchema = z
  .object({ tag: RuleTagSchema.exactOptional(), value: RuleValueSchema })
  .meta({ description: 'A user-provided stream filtering rule.' })

export type RuleNoId = z.infer<typeof RuleNoIdSchema>

export const AddRulesRequestSchema = z
  .object({ add: z.array(RuleNoIdSchema) })
  .meta({ description: 'A request to add a user-specified stream filtering rule.' })

export type AddRulesRequest = z.infer<typeof AddRulesRequestSchema>

export const RuleIdSchema = z
  .string()
  .regex(/^[0-9]{1,19}$/)
  .meta({ description: 'Unique identifier of this rule.', examples: ['120897978112909812'] })

export type RuleId = z.infer<typeof RuleIdSchema>

export const DeleteRulesRequestSchema = z
  .object({
    delete: z
      .object({
        ids: z
          .array(RuleIdSchema)
          .meta({ description: 'IDs of all deleted user-specified stream filtering rules.' })
          .exactOptional(),
        values: z
          .array(RuleValueSchema)
          .meta({ description: 'Values of all deleted user-specified stream filtering rules.' })
          .exactOptional(),
      })
      .meta({
        description: 'IDs and values of all deleted user-specified stream filtering rules.',
      }),
  })
  .meta({ description: 'A response from deleting user-specified stream filtering rules.' })

export type DeleteRulesRequest = z.infer<typeof DeleteRulesRequestSchema>

export const AddOrDeleteRulesRequestSchema = z.xor([
  AddRulesRequestSchema,
  DeleteRulesRequestSchema,
])

export type AddOrDeleteRulesRequest = z.infer<typeof AddOrDeleteRulesRequestSchema>

export const RuleSchema = z
  .object({
    id: RuleIdSchema.exactOptional(),
    tag: RuleTagSchema.exactOptional(),
    value: RuleValueSchema,
  })
  .meta({ description: 'A user-provided stream filtering rule.' })

export type Rule = z.infer<typeof RuleSchema>

export const ProblemSchema = z
  .object({
    detail: z.string().exactOptional(),
    status: z.int().exactOptional(),
    title: z.string(),
    type: z.string(),
  })
  .meta({
    description:
      'An HTTP Problem Details object, as defined in IETF RFC 7807 (https://tools.ietf.org/html/rfc7807).',
  })

export type Problem = z.infer<typeof ProblemSchema>

export const NextTokenSchema = z.string().min(1).meta({ description: 'The next token.' })

export type NextToken = z.infer<typeof NextTokenSchema>

export const RulesRequestSummarySchema = z.xor([
  z
    .object({
      created: z
        .int32()
        .meta({
          description: 'Number of user-specified stream filtering rules that were created.',
          examples: [1],
        }),
      invalid: z
        .int32()
        .meta({
          description: 'Number of invalid user-specified stream filtering rules.',
          examples: [1],
        }),
      not_created: z
        .int32()
        .meta({
          description: 'Number of user-specified stream filtering rules that were not created.',
          examples: [1],
        }),
      valid: z
        .int32()
        .meta({
          description: 'Number of valid user-specified stream filtering rules.',
          examples: [1],
        }),
    })
    .meta({
      description:
        'A summary of the results of the addition of user-specified stream filtering rules.',
    }),
  z.object({
    deleted: z
      .int32()
      .meta({ description: 'Number of user-specified stream filtering rules that were deleted.' }),
    not_deleted: z
      .int32()
      .meta({
        description: 'Number of user-specified stream filtering rules that were not deleted.',
      }),
  }),
])

export type RulesRequestSummary = z.infer<typeof RulesRequestSummarySchema>

export const RulesResponseMetadataSchema = z.object({
  next_token: NextTokenSchema.exactOptional(),
  result_count: z.int32().meta({ description: 'Number of Rules in result set.' }).exactOptional(),
  sent: z.string(),
  summary: RulesRequestSummarySchema.exactOptional(),
})

export type RulesResponseMetadata = z.infer<typeof RulesResponseMetadataSchema>

export const AddOrDeleteRulesResponseSchema = z
  .object({
    data: z
      .array(RuleSchema)
      .meta({ description: 'All user-specified stream filtering rules that were created.' })
      .exactOptional(),
    errors: z.array(ProblemSchema).min(1).exactOptional(),
    meta: RulesResponseMetadataSchema,
  })
  .meta({ description: 'A response from modifying user-specified stream filtering rules.' })

export type AddOrDeleteRulesResponse = z.infer<typeof AddOrDeleteRulesResponseSchema>

export const AggregateSchema = z
  .int32()
  .meta({ description: 'The sum of results returned in this response.' })

export type Aggregate = z.infer<typeof AggregateSchema>

export const MediaHeightSchema = z
  .int()
  .min(0)
  .meta({ description: 'The height of the media in pixels.' })

export type MediaHeight = z.infer<typeof MediaHeightSchema>

export const MediaKeySchema = z
  .string()
  .regex(/^([0-9]+)_([0-9]+)$/)
  .meta({ description: 'The Media Key identifier for this attachment.' })

export type MediaKey = z.infer<typeof MediaKeySchema>

export const MediaWidthSchema = z
  .int()
  .min(0)
  .meta({ description: 'The width of the media in pixels.' })

export type MediaWidth = z.infer<typeof MediaWidthSchema>

export const MediaSchema = z.object({
  height: MediaHeightSchema.exactOptional(),
  media_key: MediaKeySchema.exactOptional(),
  type: z.string(),
  width: MediaWidthSchema.exactOptional(),
})

export type Media = z.infer<typeof MediaSchema>

export const VariantSchema = z.object({
  bit_rate: z.int().meta({ description: 'The bit rate of the media.' }).exactOptional(),
  content_type: z.string().meta({ description: 'The content type of the media.' }).exactOptional(),
  url: z.url().meta({ description: 'The url to the media.' }).exactOptional(),
})

export type Variant = z.infer<typeof VariantSchema>

export const VariantsSchema = z
  .array(VariantSchema)
  .meta({ description: 'An array of all available variants of the media.' })

export type Variants = z.infer<typeof VariantsSchema>

export const AnimatedGifSchema = z.intersection(
  MediaSchema,
  z.object({
    preview_image_url: z.url().exactOptional(),
    variants: VariantsSchema.exactOptional(),
  }),
)

export type AnimatedGif = z.infer<typeof AnimatedGifSchema>

export const BlockUserMutationResponseSchema = z.object({
  data: z.object({ blocking: z.boolean().exactOptional() }).exactOptional(),
  errors: z.array(ProblemSchema).min(1).exactOptional(),
})

export type BlockUserMutationResponse = z.infer<typeof BlockUserMutationResponseSchema>

export const UserIdSchema = z
  .string()
  .regex(/^[0-9]{1,19}$/)
  .meta({
    description:
      'Unique identifier of this User. This is returned as a string in order to avoid complications with languages and tools that cannot handle large integers.',
    examples: ['2244994945'],
  })

export type UserId = z.infer<typeof UserIdSchema>

export const BlockUserRequestSchema = z.object({ target_user_id: UserIdSchema })

export type BlockUserRequest = z.infer<typeof BlockUserRequestSchema>

export const TweetIdSchema = z
  .string()
  .regex(/^[0-9]{1,19}$/)
  .meta({
    description:
      'Unique identifier of this Tweet. This is returned as a string in order to avoid complications with languages and tools that cannot handle large integers.',
    examples: ['1346889436626259968'],
  })

export type TweetId = z.infer<typeof TweetIdSchema>

export const BookmarkAddRequestSchema = z.object({ tweet_id: TweetIdSchema })

export type BookmarkAddRequest = z.infer<typeof BookmarkAddRequestSchema>

export const BookmarkMutationResponseSchema = z.object({
  data: z.object({ bookmarked: z.boolean().exactOptional() }).exactOptional(),
  errors: z.array(ProblemSchema).min(1).exactOptional(),
})

export type BookmarkMutationResponse = z.infer<typeof BookmarkMutationResponseSchema>

export const EntityIndicesInclusiveExclusiveSchema = z
  .object({
    end: z
      .int()
      .min(0)
      .meta({
        description:
          'Index (zero-based) at which position this entity ends.  The index is exclusive.',
        examples: [61],
      }),
    start: z
      .int()
      .min(0)
      .meta({
        description:
          'Index (zero-based) at which position this entity starts.  The index is inclusive.',
        examples: [50],
      }),
  })
  .meta({
    description:
      'Represent a boundary range (start and end index) for a recognized entity (for example a hashtag or a mention). `start` must be smaller than `end`.  The start index is inclusive, the end index is exclusive.',
  })

export type EntityIndicesInclusiveExclusive = z.infer<typeof EntityIndicesInclusiveExclusiveSchema>

export const CashtagFieldsSchema = z
  .object({ tag: z.string().meta({ examples: ['TWTR'] }) })
  .meta({
    description:
      'Represent the portion of text recognized as a Cashtag, and its start and end position within the text.',
  })

export type CashtagFields = z.infer<typeof CashtagFieldsSchema>

export const CashtagEntitySchema = z.intersection(
  EntityIndicesInclusiveExclusiveSchema,
  CashtagFieldsSchema,
)

export type CashtagEntity = z.infer<typeof CashtagEntitySchema>

export const ClientDisconnectedProblemSchema = ProblemSchema.meta({
  description: 'Your client has gone away.',
})

export type ClientDisconnectedProblem = z.infer<typeof ClientDisconnectedProblemSchema>

export const ClientForbiddenProblemSchema = z
  .intersection(
    ProblemSchema,
    z.object({
      reason: z.enum(['official-client-forbidden', 'client-not-enrolled']).exactOptional(),
      registration_url: z.url().exactOptional(),
    }),
  )
  .meta({
    description: 'A problem that indicates your client is forbidden from making this request.',
  })

export type ClientForbiddenProblem = z.infer<typeof ClientForbiddenProblemSchema>

export const CreatedAtSchema = z.iso
  .datetime({ offset: true })
  .meta({
    description: 'Creation time of the compliance job.',
    examples: ['2021-01-06T18:40:40.000Z'],
  })

export type CreatedAt = z.infer<typeof CreatedAtSchema>

export const DownloadExpirationSchema = z.iso
  .datetime({ offset: true })
  .meta({
    description: 'Expiration time of the download URL.',
    examples: ['2021-01-06T18:40:40.000Z'],
  })

export type DownloadExpiration = z.infer<typeof DownloadExpirationSchema>

export const DownloadUrlSchema = z
  .url()
  .meta({ description: 'URL from which the user will retrieve their compliance results.' })

export type DownloadUrl = z.infer<typeof DownloadUrlSchema>

export const JobIdSchema = z
  .string()
  .regex(/^[0-9]{1,19}$/)
  .meta({ description: 'Compliance Job ID.', examples: ['1372966999991541762'] })

export type JobId = z.infer<typeof JobIdSchema>

export const ComplianceJobNameSchema = z
  .string()
  .max(64)
  .meta({ description: 'User-provided name for a compliance job.', examples: ['my-job'] })

export type ComplianceJobName = z.infer<typeof ComplianceJobNameSchema>

export const ComplianceJobStatusSchema = z
  .enum(['created', 'in_progress', 'failed', 'complete', 'expired'])
  .meta({ description: 'Status of a compliance job.' })

export type ComplianceJobStatus = z.infer<typeof ComplianceJobStatusSchema>

export const ComplianceJobTypeSchema = z
  .enum(['tweets', 'users'])
  .meta({ description: 'Type of compliance job to list.' })

export type ComplianceJobType = z.infer<typeof ComplianceJobTypeSchema>

export const UploadExpirationSchema = z.iso
  .datetime({ offset: true })
  .meta({
    description: 'Expiration time of the upload URL.',
    examples: ['2021-01-06T18:40:40.000Z'],
  })

export type UploadExpiration = z.infer<typeof UploadExpirationSchema>

export const UploadUrlSchema = z
  .url()
  .meta({ description: 'URL to which the user will upload their Tweet or user IDs.' })

export type UploadUrl = z.infer<typeof UploadUrlSchema>

export const ComplianceJobSchema = z.object({
  created_at: CreatedAtSchema,
  download_expires_at: DownloadExpirationSchema,
  download_url: DownloadUrlSchema,
  id: JobIdSchema,
  name: ComplianceJobNameSchema.exactOptional(),
  status: ComplianceJobStatusSchema,
  type: ComplianceJobTypeSchema,
  upload_expires_at: UploadExpirationSchema,
  upload_url: UploadUrlSchema,
})

export type ComplianceJob = z.infer<typeof ComplianceJobSchema>

export const ConflictProblemSchema = ProblemSchema.meta({
  description: 'You cannot create a new job if one is already in progress.',
})

export type ConflictProblem = z.infer<typeof ConflictProblemSchema>

export const ConnectionExceptionProblemSchema = z
  .intersection(
    ProblemSchema,
    z.object({
      connection_issue: z
        .enum([
          'TooManyConnections',
          'ProvisioningSubscription',
          'RuleConfigurationIssue',
          'RulesInvalidIssue',
        ])
        .exactOptional(),
    }),
  )
  .meta({ description: 'A problem that indicates something is wrong with the connection.' })

export type ConnectionExceptionProblem = z.infer<typeof ConnectionExceptionProblemSchema>

export const ContextAnnotationDomainFieldsSchema = z
  .object({
    description: z
      .string()
      .meta({ description: 'Description of the context annotation domain.' })
      .exactOptional(),
    id: z
      .string()
      .regex(/^[0-9]{1,19}$/)
      .meta({ description: 'The unique id for a context annotation domain.' }),
    name: z
      .string()
      .meta({ description: 'Name of the context annotation domain.' })
      .exactOptional(),
  })
  .meta({ description: 'Represents the data for the context annotation domain.' })

export type ContextAnnotationDomainFields = z.infer<typeof ContextAnnotationDomainFieldsSchema>

export const ContextAnnotationEntityFieldsSchema = z
  .object({
    description: z
      .string()
      .meta({ description: 'Description of the context annotation entity.' })
      .exactOptional(),
    id: z
      .string()
      .regex(/^[0-9]{1,19}$/)
      .meta({ description: 'The unique id for a context annotation entity.' }),
    name: z
      .string()
      .meta({ description: 'Name of the context annotation entity.' })
      .exactOptional(),
  })
  .meta({ description: 'Represents the data for the context annotation entity.' })

export type ContextAnnotationEntityFields = z.infer<typeof ContextAnnotationEntityFieldsSchema>

export const ContextAnnotationSchema = z
  .object({
    domain: ContextAnnotationDomainFieldsSchema,
    entity: ContextAnnotationEntityFieldsSchema,
  })
  .meta({ description: 'Annotation inferred from the Tweet text.' })

export type ContextAnnotation = z.infer<typeof ContextAnnotationSchema>

export const CountryCodeSchema = z
  .string()
  .regex(/^[A-Z]{2}$/)
  .meta({ description: 'A two-letter ISO 3166-1 alpha-2 country code.', examples: ['US'] })

export type CountryCode = z.infer<typeof CountryCodeSchema>

export const MediaIdSchema = z
  .string()
  .regex(/^[0-9]{1,19}$/)
  .meta({ description: 'The unique identifier of this Media.', examples: ['1146654567674912769'] })

export type MediaId = z.infer<typeof MediaIdSchema>

export const DmMediaAttachmentSchema = z.object({ media_id: MediaIdSchema })

export type DmMediaAttachment = z.infer<typeof DmMediaAttachmentSchema>

export const DmAttachmentsSchema = z
  .array(DmMediaAttachmentSchema)
  .meta({ description: 'Attachments to a DM Event.' })

export type DmAttachments = z.infer<typeof DmAttachmentsSchema>

export const CreateAttachmentsMessageRequestSchema = z.object({
  attachments: DmAttachmentsSchema,
  text: z.string().min(1).meta({ description: 'Text of the message.' }).exactOptional(),
})

export type CreateAttachmentsMessageRequest = z.infer<typeof CreateAttachmentsMessageRequestSchema>

export const CreateComplianceJobRequestSchema = z
  .object({
    name: ComplianceJobNameSchema.exactOptional(),
    resumable: z
      .boolean()
      .meta({
        description:
          'If true, this endpoint will return a pre-signed URL with resumable uploads enabled.',
      })
      .exactOptional(),
    type: z.enum(['tweets', 'users']).meta({ description: 'Type of compliance job to list.' }),
  })
  .meta({ description: 'A request to create a new batch compliance job.' })

export type CreateComplianceJobRequest = z.infer<typeof CreateComplianceJobRequestSchema>

export const CreateComplianceJobResponseSchema = z.object({
  data: ComplianceJobSchema.exactOptional(),
  errors: z.array(ProblemSchema).min(1).exactOptional(),
})

export type CreateComplianceJobResponse = z.infer<typeof CreateComplianceJobResponseSchema>

export const CreateTextMessageRequestSchema = z.object({
  attachments: DmAttachmentsSchema.exactOptional(),
  text: z.string().min(1).meta({ description: 'Text of the message.' }),
})

export type CreateTextMessageRequest = z.infer<typeof CreateTextMessageRequestSchema>

export const CreateMessageRequestSchema = z.union([
  CreateTextMessageRequestSchema,
  CreateAttachmentsMessageRequestSchema,
])

export type CreateMessageRequest = z.infer<typeof CreateMessageRequestSchema>

export const DmParticipantsSchema = z
  .array(UserIdSchema)
  .min(2)
  .max(49)
  .meta({ description: 'Participants for the DM Conversation.' })

export type DmParticipants = z.infer<typeof DmParticipantsSchema>

export const CreateDmConversationRequestSchema = z.strictObject({
  conversation_type: z
    .literal('Group')
    .meta({ description: 'The conversation type that is being created.' }),
  message: CreateMessageRequestSchema,
  participant_ids: DmParticipantsSchema,
})

export type CreateDmConversationRequest = z.infer<typeof CreateDmConversationRequestSchema>

export const DmConversationIdSchema = z
  .string()
  .regex(/^([0-9]{1,19}-[0-9]{1,19}|[0-9]{15,19})$/)
  .meta({
    description:
      "Unique identifier of a DM conversation. This can either be a numeric string, or a pair of numeric strings separated by a '-' character in the case of one-on-one DM Conversations.",
    examples: ['123123123-456456456'],
  })

export type DmConversationId = z.infer<typeof DmConversationIdSchema>

export const DmEventIdSchema = z
  .string()
  .regex(/^[0-9]{1,19}$/)
  .meta({ description: 'Unique identifier of a DM Event.', examples: ['1146654567674912769'] })

export type DmEventId = z.infer<typeof DmEventIdSchema>

export const CreateDmEventResponseSchema = z.object({
  data: z
    .object({ dm_conversation_id: DmConversationIdSchema, dm_event_id: DmEventIdSchema })
    .exactOptional(),
  errors: z.array(ProblemSchema).min(1).exactOptional(),
})

export type CreateDmEventResponse = z.infer<typeof CreateDmEventResponseSchema>

export const DisallowedResourceProblemSchema = z
  .intersection(
    ProblemSchema,
    z.object({
      resource_id: z.string(),
      resource_type: z.enum(['user', 'tweet', 'media', 'list', 'space']),
      section: z.enum(['data', 'includes']),
    }),
  )
  .meta({
    description:
      'A problem that indicates that the resource requested violates the precepts of this API.',
  })

export type DisallowedResourceProblem = z.infer<typeof DisallowedResourceProblemSchema>

export const DmEventSchema = z.object({
  attachments: z
    .object({
      card_ids: z
        .array(z.string())
        .min(1)
        .meta({ description: 'A list of card IDs (if cards are attached).' })
        .exactOptional(),
      media_keys: z
        .array(MediaKeySchema)
        .min(1)
        .meta({
          description:
            'A list of Media Keys for each one of the media attachments (if media are attached).',
        })
        .exactOptional(),
    })
    .meta({ description: 'Specifies the type of attachments (if any) present in this DM.' })
    .exactOptional(),
  created_at: z.iso.datetime({ offset: true }).exactOptional(),
  dm_conversation_id: DmConversationIdSchema.exactOptional(),
  event_type: z.string().meta({ examples: ['MessageCreate'] }),
  id: DmEventIdSchema,
  participant_ids: z
    .array(UserIdSchema)
    .min(1)
    .meta({
      description: 'A list of participants for a ParticipantsJoin or ParticipantsLeave event_type.',
    })
    .exactOptional(),
  referenced_tweets: z
    .array(z.object({ id: TweetIdSchema }))
    .min(1)
    .meta({ description: 'A list of Tweets this DM refers to.' })
    .exactOptional(),
  sender_id: UserIdSchema.exactOptional(),
  text: z.string().exactOptional(),
})

export type DmEvent = z.infer<typeof DmEventSchema>

export const DuplicateRuleProblemSchema = z
  .intersection(
    ProblemSchema,
    z.object({ id: z.string().exactOptional(), value: z.string().exactOptional() }),
  )
  .meta({ description: 'The rule you have submitted is a duplicate.' })

export type DuplicateRuleProblem = z.infer<typeof DuplicateRuleProblemSchema>

export const EndSchema = z.iso
  .datetime({ offset: true })
  .meta({ description: 'The end time of the bucket.' })

export type End = z.infer<typeof EndSchema>

export const EntityIndicesInclusiveInclusiveSchema = z
  .object({
    end: z
      .int()
      .min(0)
      .meta({
        description:
          'Index (zero-based) at which position this entity ends.  The index is inclusive.',
        examples: [61],
      }),
    start: z
      .int()
      .min(0)
      .meta({
        description:
          'Index (zero-based) at which position this entity starts.  The index is inclusive.',
        examples: [50],
      }),
  })
  .meta({
    description:
      'Represent a boundary range (start and end index) for a recognized entity (for example a hashtag or a mention). `start` must be smaller than `end`.  The start index is inclusive, the end index is inclusive.',
  })

export type EntityIndicesInclusiveInclusive = z.infer<typeof EntityIndicesInclusiveInclusiveSchema>

export const ErrorSchema = z.object({ code: z.int32(), message: z.string() })

export type Error = z.infer<typeof ErrorSchema>

export const PlaceIdSchema = z
  .string()
  .meta({ description: 'The identifier for this place.', examples: ['f7eb2fa2fea288b1'] })

export type PlaceId = z.infer<typeof PlaceIdSchema>

export const PositionSchema = z
  .array(z.number())
  .length(2)
  .meta({
    description:
      'A [GeoJson Position](https://tools.ietf.org/html/rfc7946#section-3.1.1) in the format `[longitude,latitude]`.',
    examples: [[-105.18816086351444, 40.247749999999996]],
  })

export type Position = z.infer<typeof PositionSchema>

export const PointSchema = z
  .object({ coordinates: PositionSchema, type: z.literal('Point').meta({ examples: ['Point'] }) })
  .meta({
    description:
      'A [GeoJson Point](https://tools.ietf.org/html/rfc7946#section-3.1.2) geometry object.',
  })

export type Point = z.infer<typeof PointSchema>

export const GeoSchema = z.object({
  bbox: z
    .array(z.number().min(-180).max(180))
    .length(4)
    .meta({ examples: [[-105.193475, 39.60973, -105.053164, 39.761974]] }),
  geometry: PointSchema.exactOptional(),
  properties: z.object({}),
  type: z.literal('Feature'),
})

export type Geo = z.infer<typeof GeoSchema>

export const PlaceTypeSchema = z
  .enum(['poi', 'neighborhood', 'city', 'admin', 'country', 'unknown'])
  .meta({ examples: ['city'] })

export type PlaceType = z.infer<typeof PlaceTypeSchema>

export const PlaceSchema = z.object({
  contained_within: z.array(PlaceIdSchema).min(1).exactOptional(),
  country: z
    .string()
    .meta({
      description: 'The full name of the county in which this place exists.',
      examples: ['United States'],
    })
    .exactOptional(),
  country_code: CountryCodeSchema.exactOptional(),
  full_name: z
    .string()
    .meta({ description: 'The full name of this place.', examples: ['Lakewood, CO'] }),
  geo: GeoSchema.exactOptional(),
  id: PlaceIdSchema,
  name: z
    .string()
    .meta({ description: 'The human readable name of this place.', examples: ['Lakewood'] })
    .exactOptional(),
  place_type: PlaceTypeSchema.exactOptional(),
})

export type Place = z.infer<typeof PlaceSchema>

export const PollIdSchema = z
  .string()
  .regex(/^[0-9]{1,19}$/)
  .meta({ description: 'Unique identifier of this poll.', examples: ['1365059861688410112'] })

export type PollId = z.infer<typeof PollIdSchema>

export const PollOptionLabelSchema = z
  .string()
  .min(1)
  .max(25)
  .meta({ description: 'The text of a poll choice.' })

export type PollOptionLabel = z.infer<typeof PollOptionLabelSchema>

export const PollOptionSchema = z
  .object({
    label: PollOptionLabelSchema,
    position: z.int().meta({ description: 'Position of this choice in the poll.' }),
    votes: z.int().meta({ description: 'Number of users who voted for this choice.' }),
  })
  .meta({ description: 'Describes a choice in a Poll object.' })

export type PollOption = z.infer<typeof PollOptionSchema>

export const PollSchema = z
  .object({
    duration_minutes: z.int32().min(5).max(10080).exactOptional(),
    end_datetime: z.iso.datetime({ offset: true }).exactOptional(),
    id: PollIdSchema,
    options: z.array(PollOptionSchema).min(2).max(4),
    voting_status: z.enum(['open', 'closed']).exactOptional(),
  })
  .meta({ description: 'Represent a Poll attached to a Tweet.' })

export type Poll = z.infer<typeof PollSchema>

export const TopicIdSchema = z.string().meta({ description: 'Unique identifier of this Topic.' })

export type TopicId = z.infer<typeof TopicIdSchema>

export const TopicSchema = z
  .object({
    description: z
      .string()
      .meta({
        description: 'The description of the given topic.',
        examples: ['All about technology'],
      })
      .exactOptional(),
    id: TopicIdSchema,
    name: z
      .string()
      .meta({ description: 'The name of the given topic.', examples: ['Technology'] }),
  })
  .meta({ description: 'The topic of a Space, as selected by its creator.' })

export type Topic = z.infer<typeof TopicSchema>

export const HashtagFieldsSchema = z
  .object({
    tag: z
      .string()
      .meta({ description: 'The text of the Hashtag.', examples: ['MondayMotivation'] }),
  })
  .meta({
    description:
      'Represent the portion of text recognized as a Hashtag, and its start and end position within the text.',
  })

export type HashtagFields = z.infer<typeof HashtagFieldsSchema>

export const HashtagEntitySchema = z.intersection(
  EntityIndicesInclusiveExclusiveSchema,
  HashtagFieldsSchema,
)

export type HashtagEntity = z.infer<typeof HashtagEntitySchema>

export const UserNameSchema = z
  .string()
  .regex(/^[A-Za-z0-9_]{1,15}$/)
  .meta({ description: 'The Twitter handle (screen name) of this user.' })

export type UserName = z.infer<typeof UserNameSchema>

export const MentionFieldsSchema = z
  .object({ id: UserIdSchema.exactOptional(), username: UserNameSchema })
  .meta({
    description:
      'Represent the portion of text recognized as a User mention, and its start and end position within the text.',
  })

export type MentionFields = z.infer<typeof MentionFieldsSchema>

export const MentionEntitySchema = z.intersection(
  EntityIndicesInclusiveExclusiveSchema,
  MentionFieldsSchema,
)

export type MentionEntity = z.infer<typeof MentionEntitySchema>

export const UrlSchema = z
  .url()
  .meta({
    description: 'A validly formatted URL.',
    examples: ['https://developer.twitter.com/en/docs/twitter-api'],
  })

export type Url = z.infer<typeof UrlSchema>

export const UrlImageSchema = z
  .object({
    height: MediaHeightSchema.exactOptional(),
    url: UrlSchema.exactOptional(),
    width: MediaWidthSchema.exactOptional(),
  })
  .meta({ description: 'Represent the information for the URL image.' })

export type UrlImage = z.infer<typeof UrlImageSchema>

export const HttpStatusCodeSchema = z
  .int()
  .min(100)
  .max(599)
  .meta({ description: 'HTTP Status Code.' })

export type HttpStatusCode = z.infer<typeof HttpStatusCodeSchema>

export const UrlFieldsSchema = z
  .object({
    description: z
      .string()
      .meta({
        description: 'Description of the URL landing page.',
        examples: ['This is a description of the website.'],
      })
      .exactOptional(),
    display_url: z
      .string()
      .meta({
        description: 'The URL as displayed in the Twitter client.',
        examples: ['twittercommunity.com/t/introducing-…'],
      })
      .exactOptional(),
    expanded_url: UrlSchema.exactOptional(),
    images: z.array(UrlImageSchema).min(1).exactOptional(),
    media_key: MediaKeySchema.exactOptional(),
    status: HttpStatusCodeSchema.exactOptional(),
    title: z
      .string()
      .meta({
        description: 'Title of the page the URL points to.',
        examples: ['Introducing the v2 follow lookup endpoints'],
      })
      .exactOptional(),
    unwound_url: z
      .url()
      .meta({
        description: 'Fully resolved url.',
        examples: [
          'https://twittercommunity.com/t/introducing-the-v2-follow-lookup-endpoints/147118',
        ],
      })
      .exactOptional(),
    url: UrlSchema,
  })
  .meta({ description: 'Represent the portion of text recognized as a URL.' })

export type UrlFields = z.infer<typeof UrlFieldsSchema>

export const UrlEntitySchema = z
  .intersection(EntityIndicesInclusiveExclusiveSchema, UrlFieldsSchema)
  .meta({
    description:
      'Represent the portion of text recognized as a URL, and its start and end position within the text.',
  })

export type UrlEntity = z.infer<typeof UrlEntitySchema>

export const FullTextEntitiesSchema = z.object({
  annotations: z
    .array(
      z
        .intersection(
          EntityIndicesInclusiveInclusiveSchema,
          z
            .object({
              normalized_text: z
                .string()
                .meta({
                  description: 'Text used to determine annotation.',
                  examples: ['Barack Obama'],
                })
                .exactOptional(),
              probability: z
                .number()
                .min(0)
                .max(1)
                .meta({ description: 'Confidence factor for annotation type.' })
                .exactOptional(),
              type: z
                .string()
                .meta({ description: 'Annotation type.', examples: ['Person'] })
                .exactOptional(),
            })
            .meta({ description: 'Represents the data for the annotation.' }),
        )
        .meta({ description: 'Annotation for entities based on the Tweet text.' }),
    )
    .min(1)
    .exactOptional(),
  cashtags: z.array(CashtagEntitySchema).min(1).exactOptional(),
  hashtags: z.array(HashtagEntitySchema).min(1).exactOptional(),
  mentions: z.array(MentionEntitySchema).min(1).exactOptional(),
  urls: z.array(UrlEntitySchema).min(1).exactOptional(),
})

export type FullTextEntities = z.infer<typeof FullTextEntitiesSchema>

export const ReplySettingsSchema = z
  .enum(['everyone', 'mentionedUsers', 'following', 'other'])
  .meta({
    description:
      'Shows who can reply a Tweet. Fields returned are everyone, mentioned_users, and following.',
  })

export type ReplySettings = z.infer<typeof ReplySettingsSchema>

export const TweetTextSchema = z
  .string()
  .meta({
    description: 'The content of the Tweet.',
    examples: [
      'Learn how to use the user Tweet timeline and user mention timeline endpoints in the Twitter API v2 to explore Tweet\\u2026 https:\\/\\/t.co\\/56a0vZUx7i',
    ],
  })

export type TweetText = z.infer<typeof TweetTextSchema>

export const TweetWithheldSchema = z
  .object({
    copyright: z
      .boolean()
      .meta({
        description:
          'Indicates if the content is being withheld for on the basis of copyright infringement.',
      }),
    country_codes: z
      .array(CountryCodeSchema)
      .min(1)
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'Provides a list of countries where this content is not available.' }),
    scope: z
      .enum(['tweet', 'user'])
      .meta({
        description: 'Indicates whether the content being withheld is the `tweet` or a `user`.',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Indicates withholding details for [withheld content](https://help.twitter.com/en/rules-and-policies/tweet-withheld-by-country).',
  })

export type TweetWithheld = z.infer<typeof TweetWithheldSchema>

export const TweetSchema = z
  .object({
    attachments: z
      .object({
        media_keys: z
          .array(MediaKeySchema)
          .min(1)
          .meta({
            description:
              'A list of Media Keys for each one of the media attachments (if media are attached).',
          })
          .exactOptional(),
        poll_ids: z
          .array(PollIdSchema)
          .min(1)
          .meta({ description: 'A list of poll IDs (if polls are attached).' })
          .exactOptional(),
      })
      .meta({ description: 'Specifies the type of attachments (if any) present in this Tweet.' })
      .exactOptional(),
    author_id: UserIdSchema.exactOptional(),
    context_annotations: z.array(ContextAnnotationSchema).min(1).exactOptional(),
    conversation_id: TweetIdSchema.exactOptional(),
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Creation time of the Tweet.', examples: ['2021-01-06T18:40:40.000Z'] })
      .exactOptional(),
    edit_controls: z
      .object({
        editable_until: z.iso
          .datetime({ offset: true })
          .meta({
            description: 'Time when Tweet is no longer editable.',
            examples: ['2021-01-06T18:40:40.000Z'],
          }),
        edits_remaining: z.int().meta({ description: 'Number of times this Tweet can be edited.' }),
        is_edit_eligible: z
          .boolean()
          .meta({
            description: 'Indicates if this Tweet is eligible to be edited.',
            examples: [false],
          }),
      })
      .exactOptional(),
    edit_history_tweet_ids: z
      .array(TweetIdSchema)
      .min(1)
      .meta({ description: 'A list of Tweet Ids in this Tweet chain.' }),
    entities: FullTextEntitiesSchema.exactOptional(),
    geo: z
      .object({ coordinates: PointSchema.exactOptional(), place_id: PlaceIdSchema.exactOptional() })
      .meta({ description: 'The location tagged on the Tweet, if the user provided one.' })
      .exactOptional(),
    id: TweetIdSchema,
    in_reply_to_user_id: UserIdSchema.exactOptional(),
    lang: z
      .string()
      .meta({
        description:
          'Language of the Tweet, if detected by Twitter. Returned as a BCP47 language tag.',
        examples: ['en'],
      })
      .exactOptional(),
    non_public_metrics: z
      .object({
        impression_count: z
          .int32()
          .meta({ description: 'Number of times this Tweet has been viewed.' })
          .exactOptional(),
      })
      .meta({
        description: 'Nonpublic engagement metrics for the Tweet at the time of the request.',
      })
      .exactOptional(),
    organic_metrics: z
      .object({
        impression_count: z
          .int()
          .meta({ description: 'Number of times this Tweet has been viewed.' }),
        like_count: z.int().meta({ description: 'Number of times this Tweet has been liked.' }),
        reply_count: z
          .int()
          .meta({ description: 'Number of times this Tweet has been replied to.' }),
        retweet_count: z
          .int()
          .meta({ description: 'Number of times this Tweet has been Retweeted.' }),
      })
      .meta({
        description:
          'Organic nonpublic engagement metrics for the Tweet at the time of the request.',
      })
      .exactOptional(),
    possibly_sensitive: z
      .boolean()
      .meta({
        description:
          'Indicates if this Tweet contains URLs marked as sensitive, for example content suitable for mature audiences.',
        examples: [false],
      })
      .exactOptional(),
    promoted_metrics: z
      .object({
        impression_count: z
          .int32()
          .meta({ description: 'Number of times this Tweet has been viewed.' })
          .exactOptional(),
        like_count: z
          .int32()
          .meta({ description: 'Number of times this Tweet has been liked.' })
          .exactOptional(),
        reply_count: z
          .int32()
          .meta({ description: 'Number of times this Tweet has been replied to.' })
          .exactOptional(),
        retweet_count: z
          .int32()
          .meta({ description: 'Number of times this Tweet has been Retweeted.' })
          .exactOptional(),
      })
      .meta({
        description:
          'Promoted nonpublic engagement metrics for the Tweet at the time of the request.',
      })
      .exactOptional(),
    public_metrics: z
      .object({
        impression_count: z
          .int32()
          .meta({ description: 'Number of times this Tweet has been viewed.' }),
        like_count: z.int().meta({ description: 'Number of times this Tweet has been liked.' }),
        quote_count: z
          .int()
          .meta({ description: 'Number of times this Tweet has been quoted.' })
          .exactOptional(),
        reply_count: z
          .int()
          .meta({ description: 'Number of times this Tweet has been replied to.' }),
        retweet_count: z
          .int()
          .meta({ description: 'Number of times this Tweet has been Retweeted.' }),
      })
      .meta({ description: 'Engagement metrics for the Tweet at the time of the request.' })
      .exactOptional(),
    referenced_tweets: z
      .array(z.object({ id: TweetIdSchema, type: z.enum(['retweeted', 'quoted', 'replied_to']) }))
      .min(1)
      .meta({
        description:
          'A list of Tweets this Tweet refers to. For example, if the parent Tweet is a Retweet, a Quoted Tweet or a Reply, it will include the related Tweet referenced to by its parent.',
      })
      .exactOptional(),
    reply_settings: ReplySettingsSchema.exactOptional(),
    source: z.string().meta({ description: 'This is deprecated.' }).exactOptional(),
    text: TweetTextSchema,
    withheld: TweetWithheldSchema.exactOptional(),
  })
  .meta({
    examples: [
      {
        author_id: '2244994945',
        created_at: 'Wed Jan 06 18:40:40 +0000 2021',
        id: '1346889436626259968',
        text: 'Learn how to use the user Tweet timeline and user mention timeline endpoints in the Twitter API v2 to explore Tweet\\u2026 https:\\/\\/t.co\\/56a0vZUx7i',
      },
    ],
  })

export type Tweet = z.infer<typeof TweetSchema>

export const UserWithheldSchema = z
  .object({
    country_codes: z
      .array(CountryCodeSchema)
      .min(1)
      .refine((val) => new Set(val).size === val.length)
      .meta({ description: 'Provides a list of countries where this content is not available.' }),
    scope: z
      .literal('user')
      .meta({ description: 'Indicates that the content being withheld is a `user`.' })
      .exactOptional(),
  })
  .meta({
    description:
      'Indicates withholding details for [withheld content](https://help.twitter.com/en/rules-and-policies/tweet-withheld-by-country).',
  })

export type UserWithheld = z.infer<typeof UserWithheldSchema>

export const UserSchema = z
  .object({
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Creation time of this User.' })
      .exactOptional(),
    description: z
      .string()
      .meta({
        description:
          "The text of this User's profile description (also known as bio), if the User provided one.",
      })
      .exactOptional(),
    entities: z
      .object({
        description: FullTextEntitiesSchema.exactOptional(),
        url: z
          .object({ urls: z.array(UrlEntitySchema).min(1).exactOptional() })
          .meta({
            description:
              "Expanded details for the URL specified in the User's profile, with start and end indices.",
          })
          .exactOptional(),
      })
      .meta({ description: "A list of metadata found in the User's profile description." })
      .exactOptional(),
    id: UserIdSchema,
    location: z
      .string()
      .meta({
        description:
          "The location specified in the User's profile, if the User provided one. As this is a freeform value, it may not indicate a valid location, but it may be fuzzily evaluated when performing searches with location queries.",
      })
      .exactOptional(),
    name: z
      .string()
      .meta({ description: 'The friendly name of this User, as shown on their profile.' }),
    pinned_tweet_id: TweetIdSchema.exactOptional(),
    profile_image_url: z
      .url()
      .meta({ description: 'The URL to the profile image for this User.' })
      .exactOptional(),
    protected: z
      .boolean()
      .meta({
        description:
          "Indicates if this User has chosen to protect their Tweets (in other words, if this User's Tweets are private).",
      })
      .exactOptional(),
    public_metrics: z
      .object({
        followers_count: z
          .int()
          .meta({ description: 'Number of Users who are following this User.' }),
        following_count: z.int().meta({ description: 'Number of Users this User is following.' }),
        listed_count: z.int().meta({ description: 'The number of lists that include this User.' }),
        tweet_count: z
          .int()
          .meta({ description: 'The number of Tweets (including Retweets) posted by this User.' }),
      })
      .meta({ description: 'A list of metrics for this User.' })
      .exactOptional(),
    url: z
      .string()
      .meta({ description: "The URL specified in the User's profile." })
      .exactOptional(),
    username: UserNameSchema,
    verified: z
      .boolean()
      .meta({ description: 'Indicate if this User is a verified Twitter User.' })
      .exactOptional(),
    verified_type: z
      .string()
      .meta({
        description:
          'The Twitter Blue verified type of the user, eg: blue, government, business or none.',
      })
      .exactOptional(),
    withheld: UserWithheldSchema.exactOptional(),
  })
  .meta({
    description: 'The Twitter User object.',
    examples: [
      {
        created_at: '2013-12-14T04:35:55Z',
        id: '2244994945',
        name: 'Twitter Dev',
        protected: false,
        username: 'TwitterDev',
      },
    ],
  })

export type User = z.infer<typeof UserSchema>

export const ExpansionsSchema = z.object({
  media: z.array(MediaSchema).min(1).exactOptional(),
  places: z.array(PlaceSchema).min(1).exactOptional(),
  polls: z.array(PollSchema).min(1).exactOptional(),
  topics: z.array(TopicSchema).min(1).exactOptional(),
  tweets: z.array(TweetSchema).min(1).exactOptional(),
  users: z.array(UserSchema).min(1).exactOptional(),
})

export type Expansions = z.infer<typeof ExpansionsSchema>

export const FieldUnauthorizedProblemSchema = z
  .intersection(
    ProblemSchema,
    z.object({
      field: z.string(),
      resource_type: z.enum(['user', 'tweet', 'media', 'list', 'space']),
      section: z.enum(['data', 'includes']),
    }),
  )
  .meta({
    description:
      'A problem that indicates that you are not allowed to see a particular field on a Tweet, User, etc.',
  })

export type FieldUnauthorizedProblem = z.infer<typeof FieldUnauthorizedProblemSchema>

export const FilteredStreamingTweetResponseSchema = z
  .object({
    data: TweetSchema.exactOptional(),
    errors: z.array(ProblemSchema).min(1).exactOptional(),
    includes: ExpansionsSchema.exactOptional(),
    matching_rules: z
      .array(z.object({ id: RuleIdSchema, tag: RuleTagSchema.exactOptional() }))
      .meta({ description: 'The list of rules which matched the Tweet' })
      .exactOptional(),
  })
  .meta({
    description:
      'A Tweet or error that can be returned by the streaming Tweet API. The values returned with a successful streamed Tweet includes the user provided rules that the Tweet matched.',
  })

export type FilteredStreamingTweetResponse = z.infer<typeof FilteredStreamingTweetResponseSchema>

export const GenericProblemSchema = ProblemSchema.meta({
  description:
    'A generic problem with no additional information beyond that provided by the HTTP status code.',
})

export type GenericProblem = z.infer<typeof GenericProblemSchema>

export const Get2ComplianceJobsIdResponseSchema = z.object({
  data: ComplianceJobSchema.exactOptional(),
  errors: z.array(ProblemSchema).min(1).exactOptional(),
})

export type Get2ComplianceJobsIdResponse = z.infer<typeof Get2ComplianceJobsIdResponseSchema>

export const ResultCountSchema = z
  .int32()
  .meta({ description: 'The number of results returned in this response.' })

export type ResultCount = z.infer<typeof ResultCountSchema>

export const Get2ComplianceJobsResponseSchema = z.object({
  data: z.array(ComplianceJobSchema).min(1).exactOptional(),
  errors: z.array(ProblemSchema).min(1).exactOptional(),
  meta: z.object({ result_count: ResultCountSchema.exactOptional() }).exactOptional(),
})

export type Get2ComplianceJobsResponse = z.infer<typeof Get2ComplianceJobsResponseSchema>

export const PreviousTokenSchema = z.string().min(1).meta({ description: 'The previous token.' })

export type PreviousToken = z.infer<typeof PreviousTokenSchema>

export const Get2DmConversationsIdDmEventsResponseSchema = z.object({
  data: z.array(DmEventSchema).min(1).exactOptional(),
  errors: z.array(ProblemSchema).min(1).exactOptional(),
  includes: ExpansionsSchema.exactOptional(),
  meta: z
    .object({
      next_token: NextTokenSchema.exactOptional(),
      previous_token: PreviousTokenSchema.exactOptional(),
      result_count: ResultCountSchema.exactOptional(),
    })
    .exactOptional(),
})

export type Get2DmConversationsIdDmEventsResponse = z.infer<
  typeof Get2DmConversationsIdDmEventsResponseSchema
>

export const Get2DmConversationsWithParticipantIdDmEventsResponseSchema = z.object({
  data: z.array(DmEventSchema).min(1).exactOptional(),
  errors: z.array(ProblemSchema).min(1).exactOptional(),
  includes: ExpansionsSchema.exactOptional(),
  meta: z
    .object({
      next_token: NextTokenSchema.exactOptional(),
      previous_token: PreviousTokenSchema.exactOptional(),
      result_count: ResultCountSchema.exactOptional(),
    })
    .exactOptional(),
})

export type Get2DmConversationsWithParticipantIdDmEventsResponse = z.infer<
  typeof Get2DmConversationsWithParticipantIdDmEventsResponseSchema
>

export const Get2DmEventsResponseSchema = z.object({
  data: z.array(DmEventSchema).min(1).exactOptional(),
  errors: z.array(ProblemSchema).min(1).exactOptional(),
  includes: ExpansionsSchema.exactOptional(),
  meta: z
    .object({
      next_token: NextTokenSchema.exactOptional(),
      previous_token: PreviousTokenSchema.exactOptional(),
      result_count: ResultCountSchema.exactOptional(),
    })
    .exactOptional(),
})

export type Get2DmEventsResponse = z.infer<typeof Get2DmEventsResponseSchema>

export const Get2ListsIdFollowersResponseSchema = z.object({
  data: z.array(UserSchema).min(1).exactOptional(),
  errors: z.array(ProblemSchema).min(1).exactOptional(),
  includes: ExpansionsSchema.exactOptional(),
  meta: z
    .object({
      next_token: NextTokenSchema.exactOptional(),
      previous_token: PreviousTokenSchema.exactOptional(),
      result_count: ResultCountSchema.exactOptional(),
    })
    .exactOptional(),
})

export type Get2ListsIdFollowersResponse = z.infer<typeof Get2ListsIdFollowersResponseSchema>

export const Get2ListsIdMembersResponseSchema = z.object({
  data: z.array(UserSchema).min(1).exactOptional(),
  errors: z.array(ProblemSchema).min(1).exactOptional(),
  includes: ExpansionsSchema.exactOptional(),
  meta: z
    .object({
      next_token: NextTokenSchema.exactOptional(),
      previous_token: PreviousTokenSchema.exactOptional(),
      result_count: ResultCountSchema.exactOptional(),
    })
    .exactOptional(),
})

export type Get2ListsIdMembersResponse = z.infer<typeof Get2ListsIdMembersResponseSchema>

export const ListIdSchema = z
  .string()
  .regex(/^[0-9]{1,19}$/)
  .meta({ description: 'The unique identifier of this List.', examples: ['1146654567674912769'] })

export type ListId = z.infer<typeof ListIdSchema>

export const ListSchema = z
  .object({
    created_at: z.iso.datetime({ offset: true }).exactOptional(),
    description: z.string().exactOptional(),
    follower_count: z.int().exactOptional(),
    id: ListIdSchema,
    member_count: z.int().exactOptional(),
    name: z.string().meta({ description: 'The name of this List.' }),
    owner_id: UserIdSchema.exactOptional(),
    private: z.boolean().exactOptional(),
  })
  .meta({ description: 'A Twitter List is a curated group of accounts.' })

export type List = z.infer<typeof ListSchema>

export const Get2ListsIdResponseSchema = z.object({
  data: ListSchema.exactOptional(),
  errors: z.array(ProblemSchema).min(1).exactOptional(),
  includes: ExpansionsSchema.exactOptional(),
})

export type Get2ListsIdResponse = z.infer<typeof Get2ListsIdResponseSchema>

export const Get2ListsIdTweetsResponseSchema = z.object({
  data: z.array(TweetSchema).min(1).exactOptional(),
  errors: z.array(ProblemSchema).min(1).exactOptional(),
  includes: ExpansionsSchema.exactOptional(),
  meta: z
    .object({
      next_token: NextTokenSchema.exactOptional(),
      previous_token: PreviousTokenSchema.exactOptional(),
      result_count: ResultCountSchema.exactOptional(),
    })
    .exactOptional(),
})

export type Get2ListsIdTweetsResponse = z.infer<typeof Get2ListsIdTweetsResponseSchema>

export const SpaceIdSchema = z
  .string()
  .regex(/^[a-zA-Z0-9]{1,13}$/)
  .meta({ description: 'The unique identifier of this Space.', examples: ['1SLjjRYNejbKM'] })

export type SpaceId = z.infer<typeof SpaceIdSchema>

export const SpaceSchema = z
  .object({
    created_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'Creation time of the Space.', examples: ['2021-07-06T18:40:40.000Z'] })
      .exactOptional(),
    creator_id: UserIdSchema.exactOptional(),
    ended_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'End time of the Space.', examples: ['2021-07-06T18:40:40.000Z'] })
      .exactOptional(),
    host_ids: z
      .array(UserIdSchema)
      .meta({ description: 'The user ids for the hosts of the Space.' })
      .exactOptional(),
    id: SpaceIdSchema,
    invited_user_ids: z
      .array(UserIdSchema)
      .meta({ description: 'An array of user ids for people who were invited to a Space.' })
      .exactOptional(),
    is_ticketed: z
      .boolean()
      .meta({ description: 'Denotes if the Space is a ticketed Space.', examples: ['false'] })
      .exactOptional(),
    lang: z
      .string()
      .meta({ description: 'The language of the Space.', examples: ['en'] })
      .exactOptional(),
    participant_count: z
      .int32()
      .meta({ description: 'The number of participants in a Space.', examples: [10] })
      .exactOptional(),
    scheduled_start: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'A date time stamp for when a Space is scheduled to begin.',
        examples: ['2021-07-06T18:40:40.000Z'],
      })
      .exactOptional(),
    speaker_ids: z
      .array(UserIdSchema)
      .meta({ description: 'An array of user ids for people who were speakers in a Space.' })
      .exactOptional(),
    started_at: z.iso
      .datetime({ offset: true })
      .meta({
        description: 'When the Space was started as a date string.',
        examples: ['2021-7-14T04:35:55Z'],
      })
      .exactOptional(),
    state: z
      .enum(['live', 'scheduled', 'ended'])
      .meta({ description: 'The current state of the Space.', examples: ['live'] }),
    subscriber_count: z
      .int32()
      .meta({
        description:
          'The number of people who have either purchased a ticket or set a reminder for this Space.',
        examples: [10],
      })
      .exactOptional(),
    title: z
      .string()
      .meta({ description: 'The title of the Space.', examples: ['Spaces are Awesome'] })
      .exactOptional(),
    topics: z
      .array(
        z
          .object({
            description: z
              .string()
              .meta({ description: 'The description of the given topic.' })
              .exactOptional(),
            id: z.string().meta({ description: 'An ID suitable for use in the REST API.' }),
            name: z.string().meta({ description: 'The name of the given topic.' }),
          })
          .meta({
            description: 'The Twitter Topic object.',
            examples: [
              { description: 'All about technology', id: '848920371311001600', name: 'Technology' },
            ],
          }),
      )
      .meta({ description: 'The topics of a Space, as selected by its creator.' })
      .exactOptional(),
    updated_at: z.iso
      .datetime({ offset: true })
      .meta({ description: 'When the Space was last updated.', examples: ['2021-7-14T04:35:55Z'] })
      .exactOptional(),
  })
  .meta({ description: '' })

export type Space = z.infer<typeof SpaceSchema>

export const Get2SpacesByCreatorIdsResponseSchema = z.object({
  data: z.array(SpaceSchema).min(1).exactOptional(),
  errors: z.array(ProblemSchema).min(1).exactOptional(),
  includes: ExpansionsSchema.exactOptional(),
  meta: z.object({ result_count: ResultCountSchema.exactOptional() }).exactOptional(),
})

export type Get2SpacesByCreatorIdsResponse = z.infer<typeof Get2SpacesByCreatorIdsResponseSchema>

export const Get2SpacesIdBuyersResponseSchema = z.object({
  data: z.array(UserSchema).min(1).exactOptional(),
  errors: z.array(ProblemSchema).min(1).exactOptional(),
  includes: ExpansionsSchema.exactOptional(),
  meta: z
    .object({
      next_token: NextTokenSchema.exactOptional(),
      previous_token: PreviousTokenSchema.exactOptional(),
      result_count: ResultCountSchema.exactOptional(),
    })
    .exactOptional(),
})

export type Get2SpacesIdBuyersResponse = z.infer<typeof Get2SpacesIdBuyersResponseSchema>

export const Get2SpacesIdResponseSchema = z.object({
  data: SpaceSchema.exactOptional(),
  errors: z.array(ProblemSchema).min(1).exactOptional(),
  includes: ExpansionsSchema.exactOptional(),
})

export type Get2SpacesIdResponse = z.infer<typeof Get2SpacesIdResponseSchema>

export const Get2SpacesIdTweetsResponseSchema = z.object({
  data: z.array(TweetSchema).min(1).exactOptional(),
  errors: z.array(ProblemSchema).min(1).exactOptional(),
  includes: ExpansionsSchema.exactOptional(),
  meta: z
    .object({
      next_token: NextTokenSchema.exactOptional(),
      previous_token: PreviousTokenSchema.exactOptional(),
      result_count: ResultCountSchema.exactOptional(),
    })
    .exactOptional(),
})

export type Get2SpacesIdTweetsResponse = z.infer<typeof Get2SpacesIdTweetsResponseSchema>

export const Get2SpacesResponseSchema = z.object({
  data: z.array(SpaceSchema).min(1).exactOptional(),
  errors: z.array(ProblemSchema).min(1).exactOptional(),
  includes: ExpansionsSchema.exactOptional(),
})

export type Get2SpacesResponse = z.infer<typeof Get2SpacesResponseSchema>

export const Get2SpacesSearchResponseSchema = z.object({
  data: z.array(SpaceSchema).min(1).exactOptional(),
  errors: z.array(ProblemSchema).min(1).exactOptional(),
  includes: ExpansionsSchema.exactOptional(),
  meta: z.object({ result_count: ResultCountSchema.exactOptional() }).exactOptional(),
})

export type Get2SpacesSearchResponse = z.infer<typeof Get2SpacesSearchResponseSchema>

export const StartSchema = z.iso
  .datetime({ offset: true })
  .meta({ description: 'The start time of the bucket.' })

export type Start = z.infer<typeof StartSchema>

export const TweetCountSchema = z.int().meta({ description: 'The count for the bucket.' })

export type TweetCount = z.infer<typeof TweetCountSchema>

export const SearchCountSchema = z
  .object({ end: EndSchema, start: StartSchema, tweet_count: TweetCountSchema })
  .meta({ description: 'Represent a Search Count Result.' })

export type SearchCount = z.infer<typeof SearchCountSchema>

export const NewestIdSchema = z.string().meta({ description: 'The newest id in this response.' })

export type NewestId = z.infer<typeof NewestIdSchema>

export const OldestIdSchema = z.string().meta({ description: 'The oldest id in this response.' })

export type OldestId = z.infer<typeof OldestIdSchema>

export const Get2TweetsCountsAllResponseSchema = z.object({
  data: z.array(SearchCountSchema).min(1).exactOptional(),
  errors: z.array(ProblemSchema).min(1).exactOptional(),
  meta: z
    .object({
      newest_id: NewestIdSchema.exactOptional(),
      next_token: NextTokenSchema.exactOptional(),
      oldest_id: OldestIdSchema.exactOptional(),
      total_tweet_count: AggregateSchema.exactOptional(),
    })
    .exactOptional(),
})

export type Get2TweetsCountsAllResponse = z.infer<typeof Get2TweetsCountsAllResponseSchema>

export const Get2TweetsCountsRecentResponseSchema = z.object({
  data: z.array(SearchCountSchema).min(1).exactOptional(),
  errors: z.array(ProblemSchema).min(1).exactOptional(),
  meta: z
    .object({
      newest_id: NewestIdSchema.exactOptional(),
      next_token: NextTokenSchema.exactOptional(),
      oldest_id: OldestIdSchema.exactOptional(),
      total_tweet_count: AggregateSchema.exactOptional(),
    })
    .exactOptional(),
})

export type Get2TweetsCountsRecentResponse = z.infer<typeof Get2TweetsCountsRecentResponseSchema>

export const Get2TweetsFirehoseStreamResponseSchema = z.object({
  data: TweetSchema.exactOptional(),
  errors: z.array(ProblemSchema).min(1).exactOptional(),
  includes: ExpansionsSchema.exactOptional(),
})

export type Get2TweetsFirehoseStreamResponse = z.infer<
  typeof Get2TweetsFirehoseStreamResponseSchema
>

export const Get2TweetsIdLikingUsersResponseSchema = z.object({
  data: z.array(UserSchema).min(1).exactOptional(),
  errors: z.array(ProblemSchema).min(1).exactOptional(),
  includes: ExpansionsSchema.exactOptional(),
  meta: z
    .object({
      next_token: NextTokenSchema.exactOptional(),
      previous_token: PreviousTokenSchema.exactOptional(),
      result_count: ResultCountSchema.exactOptional(),
    })
    .exactOptional(),
})

export type Get2TweetsIdLikingUsersResponse = z.infer<typeof Get2TweetsIdLikingUsersResponseSchema>

export const Get2TweetsIdQuoteTweetsResponseSchema = z.object({
  data: z.array(TweetSchema).min(1).exactOptional(),
  errors: z.array(ProblemSchema).min(1).exactOptional(),
  includes: ExpansionsSchema.exactOptional(),
  meta: z
    .object({
      next_token: NextTokenSchema.exactOptional(),
      result_count: ResultCountSchema.exactOptional(),
    })
    .exactOptional(),
})

export type Get2TweetsIdQuoteTweetsResponse = z.infer<typeof Get2TweetsIdQuoteTweetsResponseSchema>

export const Get2TweetsIdResponseSchema = z.object({
  data: TweetSchema.exactOptional(),
  errors: z.array(ProblemSchema).min(1).exactOptional(),
  includes: ExpansionsSchema.exactOptional(),
})

export type Get2TweetsIdResponse = z.infer<typeof Get2TweetsIdResponseSchema>

export const Get2TweetsIdRetweetedByResponseSchema = z.object({
  data: z.array(UserSchema).min(1).exactOptional(),
  errors: z.array(ProblemSchema).min(1).exactOptional(),
  includes: ExpansionsSchema.exactOptional(),
  meta: z
    .object({
      next_token: NextTokenSchema.exactOptional(),
      previous_token: PreviousTokenSchema.exactOptional(),
      result_count: ResultCountSchema.exactOptional(),
    })
    .exactOptional(),
})

export type Get2TweetsIdRetweetedByResponse = z.infer<typeof Get2TweetsIdRetweetedByResponseSchema>

export const Get2TweetsResponseSchema = z.object({
  data: z.array(TweetSchema).min(1).exactOptional(),
  errors: z.array(ProblemSchema).min(1).exactOptional(),
  includes: ExpansionsSchema.exactOptional(),
})

export type Get2TweetsResponse = z.infer<typeof Get2TweetsResponseSchema>

export const Get2TweetsSample10StreamResponseSchema = z.object({
  data: TweetSchema.exactOptional(),
  errors: z.array(ProblemSchema).min(1).exactOptional(),
  includes: ExpansionsSchema.exactOptional(),
})

export type Get2TweetsSample10StreamResponse = z.infer<
  typeof Get2TweetsSample10StreamResponseSchema
>

export const Get2TweetsSampleStreamResponseSchema = z.object({
  data: TweetSchema.exactOptional(),
  errors: z.array(ProblemSchema).min(1).exactOptional(),
  includes: ExpansionsSchema.exactOptional(),
})

export type Get2TweetsSampleStreamResponse = z.infer<typeof Get2TweetsSampleStreamResponseSchema>

export const Get2TweetsSearchAllResponseSchema = z.object({
  data: z.array(TweetSchema).min(1).exactOptional(),
  errors: z.array(ProblemSchema).min(1).exactOptional(),
  includes: ExpansionsSchema.exactOptional(),
  meta: z
    .object({
      newest_id: NewestIdSchema.exactOptional(),
      next_token: NextTokenSchema.exactOptional(),
      oldest_id: OldestIdSchema.exactOptional(),
      result_count: ResultCountSchema.exactOptional(),
    })
    .exactOptional(),
})

export type Get2TweetsSearchAllResponse = z.infer<typeof Get2TweetsSearchAllResponseSchema>

export const Get2TweetsSearchRecentResponseSchema = z.object({
  data: z.array(TweetSchema).min(1).exactOptional(),
  errors: z.array(ProblemSchema).min(1).exactOptional(),
  includes: ExpansionsSchema.exactOptional(),
  meta: z
    .object({
      newest_id: NewestIdSchema.exactOptional(),
      next_token: NextTokenSchema.exactOptional(),
      oldest_id: OldestIdSchema.exactOptional(),
      result_count: ResultCountSchema.exactOptional(),
    })
    .exactOptional(),
})

export type Get2TweetsSearchRecentResponse = z.infer<typeof Get2TweetsSearchRecentResponseSchema>

export const Get2TweetsSearchStreamResponseSchema = z.object({
  data: TweetSchema.exactOptional(),
  errors: z.array(ProblemSchema).min(1).exactOptional(),
  includes: ExpansionsSchema.exactOptional(),
})

export type Get2TweetsSearchStreamResponse = z.infer<typeof Get2TweetsSearchStreamResponseSchema>

export const Get2UsersByResponseSchema = z.object({
  data: z.array(UserSchema).min(1).exactOptional(),
  errors: z.array(ProblemSchema).min(1).exactOptional(),
  includes: ExpansionsSchema.exactOptional(),
})

export type Get2UsersByResponse = z.infer<typeof Get2UsersByResponseSchema>

export const Get2UsersByUsernameUsernameResponseSchema = z.object({
  data: UserSchema.exactOptional(),
  errors: z.array(ProblemSchema).min(1).exactOptional(),
  includes: ExpansionsSchema.exactOptional(),
})

export type Get2UsersByUsernameUsernameResponse = z.infer<
  typeof Get2UsersByUsernameUsernameResponseSchema
>

export const Get2UsersIdBlockingResponseSchema = z.object({
  data: z.array(UserSchema).min(1).exactOptional(),
  errors: z.array(ProblemSchema).min(1).exactOptional(),
  includes: ExpansionsSchema.exactOptional(),
  meta: z
    .object({
      next_token: NextTokenSchema.exactOptional(),
      previous_token: PreviousTokenSchema.exactOptional(),
      result_count: ResultCountSchema.exactOptional(),
    })
    .exactOptional(),
})

export type Get2UsersIdBlockingResponse = z.infer<typeof Get2UsersIdBlockingResponseSchema>

export const Get2UsersIdBookmarksResponseSchema = z.object({
  data: z.array(TweetSchema).min(1).exactOptional(),
  errors: z.array(ProblemSchema).min(1).exactOptional(),
  includes: ExpansionsSchema.exactOptional(),
  meta: z
    .object({
      next_token: NextTokenSchema.exactOptional(),
      previous_token: PreviousTokenSchema.exactOptional(),
      result_count: ResultCountSchema.exactOptional(),
    })
    .exactOptional(),
})

export type Get2UsersIdBookmarksResponse = z.infer<typeof Get2UsersIdBookmarksResponseSchema>

export const Get2UsersIdFollowedListsResponseSchema = z.object({
  data: z.array(ListSchema).min(1).exactOptional(),
  errors: z.array(ProblemSchema).min(1).exactOptional(),
  includes: ExpansionsSchema.exactOptional(),
  meta: z
    .object({
      next_token: NextTokenSchema.exactOptional(),
      previous_token: PreviousTokenSchema.exactOptional(),
      result_count: ResultCountSchema.exactOptional(),
    })
    .exactOptional(),
})

export type Get2UsersIdFollowedListsResponse = z.infer<
  typeof Get2UsersIdFollowedListsResponseSchema
>

export const Get2UsersIdFollowersResponseSchema = z.object({
  data: z.array(UserSchema).min(1).exactOptional(),
  errors: z.array(ProblemSchema).min(1).exactOptional(),
  includes: ExpansionsSchema.exactOptional(),
  meta: z
    .object({
      next_token: NextTokenSchema.exactOptional(),
      previous_token: PreviousTokenSchema.exactOptional(),
      result_count: ResultCountSchema.exactOptional(),
    })
    .exactOptional(),
})

export type Get2UsersIdFollowersResponse = z.infer<typeof Get2UsersIdFollowersResponseSchema>

export const Get2UsersIdFollowingResponseSchema = z.object({
  data: z.array(UserSchema).min(1).exactOptional(),
  errors: z.array(ProblemSchema).min(1).exactOptional(),
  includes: ExpansionsSchema.exactOptional(),
  meta: z
    .object({
      next_token: NextTokenSchema.exactOptional(),
      previous_token: PreviousTokenSchema.exactOptional(),
      result_count: ResultCountSchema.exactOptional(),
    })
    .exactOptional(),
})

export type Get2UsersIdFollowingResponse = z.infer<typeof Get2UsersIdFollowingResponseSchema>

export const Get2UsersIdLikedTweetsResponseSchema = z.object({
  data: z.array(TweetSchema).min(1).exactOptional(),
  errors: z.array(ProblemSchema).min(1).exactOptional(),
  includes: ExpansionsSchema.exactOptional(),
  meta: z
    .object({
      next_token: NextTokenSchema.exactOptional(),
      previous_token: PreviousTokenSchema.exactOptional(),
      result_count: ResultCountSchema.exactOptional(),
    })
    .exactOptional(),
})

export type Get2UsersIdLikedTweetsResponse = z.infer<typeof Get2UsersIdLikedTweetsResponseSchema>

export const Get2UsersIdListMembershipsResponseSchema = z.object({
  data: z.array(ListSchema).min(1).exactOptional(),
  errors: z.array(ProblemSchema).min(1).exactOptional(),
  includes: ExpansionsSchema.exactOptional(),
  meta: z
    .object({
      next_token: NextTokenSchema.exactOptional(),
      previous_token: PreviousTokenSchema.exactOptional(),
      result_count: ResultCountSchema.exactOptional(),
    })
    .exactOptional(),
})

export type Get2UsersIdListMembershipsResponse = z.infer<
  typeof Get2UsersIdListMembershipsResponseSchema
>

export const Get2UsersIdMentionsResponseSchema = z.object({
  data: z.array(TweetSchema).min(1).exactOptional(),
  errors: z.array(ProblemSchema).min(1).exactOptional(),
  includes: ExpansionsSchema.exactOptional(),
  meta: z
    .object({
      newest_id: NewestIdSchema.exactOptional(),
      next_token: NextTokenSchema.exactOptional(),
      oldest_id: OldestIdSchema.exactOptional(),
      previous_token: PreviousTokenSchema.exactOptional(),
      result_count: ResultCountSchema.exactOptional(),
    })
    .exactOptional(),
})

export type Get2UsersIdMentionsResponse = z.infer<typeof Get2UsersIdMentionsResponseSchema>

export const Get2UsersIdMutingResponseSchema = z.object({
  data: z.array(UserSchema).min(1).exactOptional(),
  errors: z.array(ProblemSchema).min(1).exactOptional(),
  includes: ExpansionsSchema.exactOptional(),
  meta: z
    .object({
      next_token: NextTokenSchema.exactOptional(),
      previous_token: PreviousTokenSchema.exactOptional(),
      result_count: ResultCountSchema.exactOptional(),
    })
    .exactOptional(),
})

export type Get2UsersIdMutingResponse = z.infer<typeof Get2UsersIdMutingResponseSchema>

export const Get2UsersIdOwnedListsResponseSchema = z.object({
  data: z.array(ListSchema).min(1).exactOptional(),
  errors: z.array(ProblemSchema).min(1).exactOptional(),
  includes: ExpansionsSchema.exactOptional(),
  meta: z
    .object({
      next_token: NextTokenSchema.exactOptional(),
      previous_token: PreviousTokenSchema.exactOptional(),
      result_count: ResultCountSchema.exactOptional(),
    })
    .exactOptional(),
})

export type Get2UsersIdOwnedListsResponse = z.infer<typeof Get2UsersIdOwnedListsResponseSchema>

export const Get2UsersIdPinnedListsResponseSchema = z.object({
  data: z.array(ListSchema).min(1).exactOptional(),
  errors: z.array(ProblemSchema).min(1).exactOptional(),
  includes: ExpansionsSchema.exactOptional(),
  meta: z.object({ result_count: ResultCountSchema.exactOptional() }).exactOptional(),
})

export type Get2UsersIdPinnedListsResponse = z.infer<typeof Get2UsersIdPinnedListsResponseSchema>

export const Get2UsersIdResponseSchema = z.object({
  data: UserSchema.exactOptional(),
  errors: z.array(ProblemSchema).min(1).exactOptional(),
  includes: ExpansionsSchema.exactOptional(),
})

export type Get2UsersIdResponse = z.infer<typeof Get2UsersIdResponseSchema>

export const Get2UsersIdTimelinesReverseChronologicalResponseSchema = z.object({
  data: z.array(TweetSchema).min(1).exactOptional(),
  errors: z.array(ProblemSchema).min(1).exactOptional(),
  includes: ExpansionsSchema.exactOptional(),
  meta: z
    .object({
      newest_id: NewestIdSchema.exactOptional(),
      next_token: NextTokenSchema.exactOptional(),
      oldest_id: OldestIdSchema.exactOptional(),
      previous_token: PreviousTokenSchema.exactOptional(),
      result_count: ResultCountSchema.exactOptional(),
    })
    .exactOptional(),
})

export type Get2UsersIdTimelinesReverseChronologicalResponse = z.infer<
  typeof Get2UsersIdTimelinesReverseChronologicalResponseSchema
>

export const Get2UsersIdTweetsResponseSchema = z.object({
  data: z.array(TweetSchema).min(1).exactOptional(),
  errors: z.array(ProblemSchema).min(1).exactOptional(),
  includes: ExpansionsSchema.exactOptional(),
  meta: z
    .object({
      newest_id: NewestIdSchema.exactOptional(),
      next_token: NextTokenSchema.exactOptional(),
      oldest_id: OldestIdSchema.exactOptional(),
      previous_token: PreviousTokenSchema.exactOptional(),
      result_count: ResultCountSchema.exactOptional(),
    })
    .exactOptional(),
})

export type Get2UsersIdTweetsResponse = z.infer<typeof Get2UsersIdTweetsResponseSchema>

export const Get2UsersMeResponseSchema = z.object({
  data: UserSchema.exactOptional(),
  errors: z.array(ProblemSchema).min(1).exactOptional(),
  includes: ExpansionsSchema.exactOptional(),
})

export type Get2UsersMeResponse = z.infer<typeof Get2UsersMeResponseSchema>

export const Get2UsersResponseSchema = z.object({
  data: z.array(UserSchema).min(1).exactOptional(),
  errors: z.array(ProblemSchema).min(1).exactOptional(),
  includes: ExpansionsSchema.exactOptional(),
})

export type Get2UsersResponse = z.infer<typeof Get2UsersResponseSchema>

export const InvalidRequestProblemSchema = z
  .intersection(
    ProblemSchema,
    z.object({
      errors: z
        .array(
          z.object({
            message: z.string().exactOptional(),
            parameters: z.record(z.string(), z.array(z.string())).exactOptional(),
          }),
        )
        .min(1)
        .exactOptional(),
    }),
  )
  .meta({ description: 'A problem that indicates this request is invalid.' })

export type InvalidRequestProblem = z.infer<typeof InvalidRequestProblemSchema>

export const InvalidRuleProblemSchema = ProblemSchema.meta({
  description: 'The rule you have submitted is invalid.',
})

export type InvalidRuleProblem = z.infer<typeof InvalidRuleProblemSchema>

export const ListAddUserRequestSchema = z.object({ user_id: UserIdSchema })

export type ListAddUserRequest = z.infer<typeof ListAddUserRequestSchema>

export const ListCreateRequestSchema = z.object({
  description: z.string().min(0).max(100).exactOptional(),
  name: z.string().min(1).max(25),
  private: z.boolean().default(false).exactOptional(),
})

export type ListCreateRequest = z.infer<typeof ListCreateRequestSchema>

export const ListCreateResponseSchema = z.object({
  data: z
    .object({ id: ListIdSchema, name: z.string().meta({ description: 'The name of this List.' }) })
    .meta({ description: 'A Twitter List is a curated group of accounts.' })
    .exactOptional(),
  errors: z.array(ProblemSchema).min(1).exactOptional(),
})

export type ListCreateResponse = z.infer<typeof ListCreateResponseSchema>

export const ListDeleteResponseSchema = z.object({
  data: z.object({ deleted: z.boolean().exactOptional() }).exactOptional(),
  errors: z.array(ProblemSchema).min(1).exactOptional(),
})

export type ListDeleteResponse = z.infer<typeof ListDeleteResponseSchema>

export const ListFollowedRequestSchema = z.object({ list_id: ListIdSchema })

export type ListFollowedRequest = z.infer<typeof ListFollowedRequestSchema>

export const ListFollowedResponseSchema = z.object({
  data: z.object({ following: z.boolean().exactOptional() }).exactOptional(),
  errors: z.array(ProblemSchema).min(1).exactOptional(),
})

export type ListFollowedResponse = z.infer<typeof ListFollowedResponseSchema>

export const ListMutateResponseSchema = z.object({
  data: z.object({ is_member: z.boolean().exactOptional() }).exactOptional(),
  errors: z.array(ProblemSchema).min(1).exactOptional(),
})

export type ListMutateResponse = z.infer<typeof ListMutateResponseSchema>

export const ListPinnedRequestSchema = z.object({ list_id: ListIdSchema })

export type ListPinnedRequest = z.infer<typeof ListPinnedRequestSchema>

export const ListPinnedResponseSchema = z.object({
  data: z.object({ pinned: z.boolean().exactOptional() }).exactOptional(),
  errors: z.array(ProblemSchema).min(1).exactOptional(),
})

export type ListPinnedResponse = z.infer<typeof ListPinnedResponseSchema>

export const ListUnpinResponseSchema = z.object({
  data: z.object({ pinned: z.boolean().exactOptional() }).exactOptional(),
  errors: z.array(ProblemSchema).min(1).exactOptional(),
})

export type ListUnpinResponse = z.infer<typeof ListUnpinResponseSchema>

export const ListUpdateRequestSchema = z.object({
  description: z.string().min(0).max(100).exactOptional(),
  name: z.string().min(1).max(25).exactOptional(),
  private: z.boolean().exactOptional(),
})

export type ListUpdateRequest = z.infer<typeof ListUpdateRequestSchema>

export const ListUpdateResponseSchema = z.object({
  data: z.object({ updated: z.boolean().exactOptional() }).exactOptional(),
  errors: z.array(ProblemSchema).min(1).exactOptional(),
})

export type ListUpdateResponse = z.infer<typeof ListUpdateResponseSchema>

export const MuteUserMutationResponseSchema = z.object({
  data: z.object({ muting: z.boolean().exactOptional() }).exactOptional(),
  errors: z.array(ProblemSchema).min(1).exactOptional(),
})

export type MuteUserMutationResponse = z.infer<typeof MuteUserMutationResponseSchema>

export const MuteUserRequestSchema = z.object({ target_user_id: UserIdSchema })

export type MuteUserRequest = z.infer<typeof MuteUserRequestSchema>

export const NonCompliantRulesProblemSchema = ProblemSchema.meta({
  description: "A problem that indicates the user's rule set is not compliant.",
})

export type NonCompliantRulesProblem = z.infer<typeof NonCompliantRulesProblemSchema>

export const Oauth1PermissionsProblemSchema = ProblemSchema.meta({
  description:
    'A problem that indicates your client application does not have the required OAuth1 permissions for the requested endpoint.',
})

export type Oauth1PermissionsProblem = z.infer<typeof Oauth1PermissionsProblemSchema>

export const OperationalDisconnectProblemSchema = z
  .intersection(
    ProblemSchema,
    z.object({
      disconnect_type: z
        .enum([
          'OperationalDisconnect',
          'UpstreamOperationalDisconnect',
          'ForceDisconnect',
          'UpstreamUncleanDisconnect',
          'SlowReader',
          'InternalError',
          'ClientApplicationStateDegraded',
          'InvalidRules',
        ])
        .exactOptional(),
    }),
  )
  .meta({ description: 'You have been disconnected for operational reasons.' })

export type OperationalDisconnectProblem = z.infer<typeof OperationalDisconnectProblemSchema>

export const PaginationToken32Schema = z
  .string()
  .min(16)
  .meta({ description: 'A base32 pagination token.' })

export type PaginationToken32 = z.infer<typeof PaginationToken32Schema>

export const PaginationToken36Schema = z
  .string()
  .min(1)
  .meta({ description: 'A base36 pagination token.' })

export type PaginationToken36 = z.infer<typeof PaginationToken36Schema>

export const PaginationTokenLongSchema = z
  .string()
  .min(1)
  .max(19)
  .meta({ description: "A 'long' pagination token." })

export type PaginationTokenLong = z.infer<typeof PaginationTokenLongSchema>

export const PhotoSchema = z.intersection(
  MediaSchema,
  z.object({ alt_text: z.string().exactOptional(), url: z.url().exactOptional() }),
)

export type Photo = z.infer<typeof PhotoSchema>

export const ResourceNotFoundProblemSchema = z
  .intersection(
    ProblemSchema,
    z.object({
      parameter: z.string().min(1),
      resource_id: z.string(),
      resource_type: z.enum(['user', 'tweet', 'media', 'list', 'space']),
      value: z.string().meta({ description: 'Value will match the schema of the field.' }),
    }),
  )
  .meta({ description: 'A problem that indicates that a given Tweet, User, etc. does not exist.' })

export type ResourceNotFoundProblem = z.infer<typeof ResourceNotFoundProblemSchema>

export const ResourceUnauthorizedProblemSchema = z
  .intersection(
    ProblemSchema,
    z.object({
      parameter: z.string(),
      resource_id: z.string(),
      resource_type: z.enum(['user', 'tweet', 'media', 'list', 'space']),
      section: z.enum(['data', 'includes']),
      value: z.string(),
    }),
  )
  .meta({
    description:
      'A problem that indicates you are not allowed to see a particular Tweet, User, etc.',
  })

export type ResourceUnauthorizedProblem = z.infer<typeof ResourceUnauthorizedProblemSchema>

export const ResourceUnavailableProblemSchema = z
  .intersection(
    ProblemSchema,
    z.object({
      parameter: z.string().min(1),
      resource_id: z.string(),
      resource_type: z.enum(['user', 'tweet', 'media', 'list', 'space']),
    }),
  )
  .meta({
    description: 'A problem that indicates a particular Tweet, User, etc. is not available to you.',
  })

export type ResourceUnavailableProblem = z.infer<typeof ResourceUnavailableProblemSchema>

export const RulesCapProblemSchema = ProblemSchema.meta({
  description: 'You have exceeded the maximum number of rules.',
})

export type RulesCapProblem = z.infer<typeof RulesCapProblemSchema>

export const RulesLookupResponseSchema = z.object({
  data: z.array(RuleSchema).exactOptional(),
  meta: RulesResponseMetadataSchema,
})

export type RulesLookupResponse = z.infer<typeof RulesLookupResponseSchema>

export const StreamingTweetResponseSchema = z.object({
  data: TweetSchema.exactOptional(),
  errors: z.array(ProblemSchema).min(1).exactOptional(),
  includes: ExpansionsSchema.exactOptional(),
})

export type StreamingTweetResponse = z.infer<typeof StreamingTweetResponseSchema>

export const TweetComplianceSchemaSchema = z.object({
  event_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Event time.', examples: ['2021-07-06T18:40:40.000Z'] }),
  quote_tweet_id: TweetIdSchema.exactOptional(),
  tweet: z.object({ author_id: UserIdSchema, id: TweetIdSchema }),
})

export type TweetComplianceSchema = z.infer<typeof TweetComplianceSchemaSchema>

export const TweetDeleteComplianceSchemaSchema = z.object({ delete: TweetComplianceSchemaSchema })

export type TweetDeleteComplianceSchema = z.infer<typeof TweetDeleteComplianceSchemaSchema>

export const TweetTakedownComplianceSchemaSchema = z.object({
  event_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Event time.', examples: ['2021-07-06T18:40:40.000Z'] }),
  quote_tweet_id: TweetIdSchema.exactOptional(),
  tweet: z.object({ author_id: UserIdSchema, id: TweetIdSchema }),
  withheld_in_countries: z.array(CountryCodeSchema).min(1),
})

export type TweetTakedownComplianceSchema = z.infer<typeof TweetTakedownComplianceSchemaSchema>

export const TweetWithheldComplianceSchemaSchema = z.object({
  withheld: TweetTakedownComplianceSchemaSchema,
})

export type TweetWithheldComplianceSchema = z.infer<typeof TweetWithheldComplianceSchemaSchema>

export const TweetDropComplianceSchemaSchema = z.object({ drop: TweetComplianceSchemaSchema })

export type TweetDropComplianceSchema = z.infer<typeof TweetDropComplianceSchemaSchema>

export const TweetUndropComplianceSchemaSchema = z.object({ undrop: TweetComplianceSchemaSchema })

export type TweetUndropComplianceSchema = z.infer<typeof TweetUndropComplianceSchemaSchema>

export const TweetEditComplianceObjectSchemaSchema = z.object({
  edit_tweet_ids: z.array(TweetIdSchema).min(1),
  event_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Event time.', examples: ['2021-07-06T18:40:40.000Z'] }),
  initial_tweet_id: TweetIdSchema,
  tweet: z.object({ id: TweetIdSchema }),
})

export type TweetEditComplianceObjectSchema = z.infer<typeof TweetEditComplianceObjectSchemaSchema>

export const TweetEditComplianceSchemaSchema = z.object({
  tweet_edit: TweetEditComplianceObjectSchemaSchema,
})

export type TweetEditComplianceSchema = z.infer<typeof TweetEditComplianceSchemaSchema>

export const TweetComplianceDataSchema = z
  .xor([
    TweetDeleteComplianceSchemaSchema,
    TweetWithheldComplianceSchemaSchema,
    TweetDropComplianceSchemaSchema,
    TweetUndropComplianceSchemaSchema,
    TweetEditComplianceSchemaSchema,
  ])
  .meta({ description: 'Tweet compliance data.' })

export type TweetComplianceData = z.infer<typeof TweetComplianceDataSchema>

export const TweetComplianceStreamResponseSchema = z
  .xor([
    z.object({ data: TweetComplianceDataSchema }).meta({ description: 'Compliance event.' }),
    z.object({ errors: z.array(ProblemSchema).min(1) }),
  ])
  .meta({ description: 'Tweet compliance stream events.' })

export type TweetComplianceStreamResponse = z.infer<typeof TweetComplianceStreamResponseSchema>

export const TweetCreateRequestSchema = z.strictObject({
  card_uri: z
    .string()
    .meta({
      description:
        'Card Uri Parameter. This is mutually exclusive from Quote Tweet Id, Poll, Media, and Direct Message Deep Link.',
    })
    .exactOptional(),
  direct_message_deep_link: z
    .string()
    .meta({
      description:
        'Link to take the conversation from the public timeline to a private Direct Message.',
    })
    .exactOptional(),
  for_super_followers_only: z
    .boolean()
    .default(false)
    .meta({ description: 'Exclusive Tweet for super followers.' })
    .exactOptional(),
  geo: z
    .strictObject({ place_id: z.string().exactOptional() })
    .meta({ description: 'Place ID being attached to the Tweet for geo location.' })
    .exactOptional(),
  media: z
    .strictObject({
      media_ids: z
        .array(MediaIdSchema)
        .min(1)
        .max(4)
        .meta({ description: 'A list of Media Ids to be attached to a created Tweet.' }),
      tagged_user_ids: z
        .array(UserIdSchema)
        .min(0)
        .max(10)
        .meta({ description: 'A list of User Ids to be tagged in the media for created Tweet.' })
        .exactOptional(),
    })
    .meta({
      description:
        'Media information being attached to created Tweet. This is mutually exclusive from Quote Tweet Id, Poll, and Card URI.',
    })
    .exactOptional(),
  nullcast: z
    .boolean()
    .default(false)
    .meta({
      description:
        'Nullcasted (promoted-only) Tweets do not appear in the public timeline and are not served to followers.',
    })
    .exactOptional(),
  poll: z
    .strictObject({
      duration_minutes: z
        .int32()
        .min(5)
        .max(10080)
        .meta({ description: 'Duration of the poll in minutes.' }),
      options: z
        .array(z.string().min(1).max(25).meta({ description: 'The text of a poll choice.' }))
        .min(2)
        .max(4),
      reply_settings: z
        .enum(['following', 'mentionedUsers'])
        .meta({ description: 'Settings to indicate who can reply to the Tweet.' })
        .exactOptional(),
    })
    .meta({
      description:
        'Poll options for a Tweet with a poll. This is mutually exclusive from Media, Quote Tweet Id, and Card URI.',
    })
    .exactOptional(),
  quote_tweet_id: TweetIdSchema.exactOptional(),
  reply: z
    .strictObject({
      exclude_reply_user_ids: z
        .array(UserIdSchema)
        .meta({ description: 'A list of User Ids to be excluded from the reply Tweet.' })
        .exactOptional(),
      in_reply_to_tweet_id: TweetIdSchema,
    })
    .meta({ description: 'Tweet information of the Tweet being replied to.' })
    .exactOptional(),
  reply_settings: z
    .enum(['following', 'mentionedUsers'])
    .meta({ description: 'Settings to indicate who can reply to the Tweet.' })
    .exactOptional(),
  text: TweetTextSchema.exactOptional(),
})

export type TweetCreateRequest = z.infer<typeof TweetCreateRequestSchema>

export const TweetCreateResponseSchema = z.object({
  data: z.object({ id: TweetIdSchema, text: TweetTextSchema }).exactOptional(),
  errors: z.array(ProblemSchema).min(1).exactOptional(),
})

export type TweetCreateResponse = z.infer<typeof TweetCreateResponseSchema>

export const TweetDeleteResponseSchema = z.object({
  data: z.object({ deleted: z.boolean() }).exactOptional(),
  errors: z.array(ProblemSchema).min(1).exactOptional(),
})

export type TweetDeleteResponse = z.infer<typeof TweetDeleteResponseSchema>

export const TweetHideRequestSchema = z.object({ hidden: z.boolean() })

export type TweetHideRequest = z.infer<typeof TweetHideRequestSchema>

export const TweetHideResponseSchema = z.object({
  data: z.object({ hidden: z.boolean().exactOptional() }).exactOptional(),
})

export type TweetHideResponse = z.infer<typeof TweetHideResponseSchema>

export const TweetNoticeSchema = z.object({
  application: z
    .string()
    .meta({
      description:
        'If the label is being applied or removed. Possible values are ‘apply’ or ‘remove’.',
      examples: ['apply'],
    }),
  details: z.string().meta({ description: 'Information shown on the Tweet label' }).exactOptional(),
  event_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Event time.', examples: ['2021-07-06T18:40:40.000Z'] }),
  event_type: z
    .string()
    .meta({ description: 'The type of label on the Tweet', examples: ['misleading'] }),
  extended_details_url: z
    .string()
    .meta({ description: 'Link to more information about this kind of label' })
    .exactOptional(),
  label_title: z.string().meta({ description: 'Title/header of the Tweet label' }).exactOptional(),
  tweet: z.object({ author_id: UserIdSchema, id: TweetIdSchema }),
})

export type TweetNotice = z.infer<typeof TweetNoticeSchema>

export const TweetNoticeSchemaSchema = z.object({ public_tweet_notice: TweetNoticeSchema })

export type TweetNoticeSchema = z.infer<typeof TweetNoticeSchemaSchema>

export const TweetUnviewableSchema = z.object({
  application: z
    .string()
    .meta({
      description:
        'If the label is being applied or removed. Possible values are ‘apply’ or ‘remove’.',
      examples: ['apply'],
    }),
  event_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Event time.', examples: ['2021-07-06T18:40:40.000Z'] }),
  tweet: z.object({ author_id: UserIdSchema, id: TweetIdSchema }),
})

export type TweetUnviewable = z.infer<typeof TweetUnviewableSchema>

export const TweetUnviewableSchemaSchema = z.object({
  public_tweet_unviewable: TweetUnviewableSchema,
})

export type TweetUnviewableSchema = z.infer<typeof TweetUnviewableSchemaSchema>

export const TweetLabelDataSchema = z
  .xor([TweetNoticeSchemaSchema, TweetUnviewableSchemaSchema])
  .meta({ description: 'Tweet label data.' })

export type TweetLabelData = z.infer<typeof TweetLabelDataSchema>

export const TweetLabelStreamResponseSchema = z
  .xor([
    z.object({ data: TweetLabelDataSchema }).meta({ description: 'Tweet Label event.' }),
    z.object({ errors: z.array(ProblemSchema).min(1) }),
  ])
  .meta({ description: 'Tweet label stream events.' })

export type TweetLabelStreamResponse = z.infer<typeof TweetLabelStreamResponseSchema>

export const UnsupportedAuthenticationProblemSchema = ProblemSchema.meta({
  description: 'A problem that indicates that the authentication used is not supported.',
})

export type UnsupportedAuthenticationProblem = z.infer<
  typeof UnsupportedAuthenticationProblemSchema
>

export const UsageCapExceededProblemSchema = z
  .intersection(
    ProblemSchema,
    z.object({
      period: z.enum(['Daily', 'Monthly']).exactOptional(),
      scope: z.enum(['Account', 'Product']).exactOptional(),
    }),
  )
  .meta({ description: 'A problem that indicates that a usage cap has been exceeded.' })

export type UsageCapExceededProblem = z.infer<typeof UsageCapExceededProblemSchema>

export const UserComplianceSchemaSchema = z.object({
  event_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Event time.', examples: ['2021-07-06T18:40:40.000Z'] }),
  user: z.object({ id: UserIdSchema }),
})

export type UserComplianceSchema = z.infer<typeof UserComplianceSchemaSchema>

export const UserProtectComplianceSchemaSchema = z.object({
  user_protect: UserComplianceSchemaSchema,
})

export type UserProtectComplianceSchema = z.infer<typeof UserProtectComplianceSchemaSchema>

export const UserUnprotectComplianceSchemaSchema = z.object({
  user_unprotect: UserComplianceSchemaSchema,
})

export type UserUnprotectComplianceSchema = z.infer<typeof UserUnprotectComplianceSchemaSchema>

export const UserDeleteComplianceSchemaSchema = z.object({
  user_delete: UserComplianceSchemaSchema,
})

export type UserDeleteComplianceSchema = z.infer<typeof UserDeleteComplianceSchemaSchema>

export const UserUndeleteComplianceSchemaSchema = z.object({
  user_undelete: UserComplianceSchemaSchema,
})

export type UserUndeleteComplianceSchema = z.infer<typeof UserUndeleteComplianceSchemaSchema>

export const UserSuspendComplianceSchemaSchema = z.object({
  user_suspend: UserComplianceSchemaSchema,
})

export type UserSuspendComplianceSchema = z.infer<typeof UserSuspendComplianceSchemaSchema>

export const UserUnsuspendComplianceSchemaSchema = z.object({
  user_unsuspend: UserComplianceSchemaSchema,
})

export type UserUnsuspendComplianceSchema = z.infer<typeof UserUnsuspendComplianceSchemaSchema>

export const UserTakedownComplianceSchemaSchema = z.object({
  event_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Event time.', examples: ['2021-07-06T18:40:40.000Z'] }),
  user: z.object({ id: UserIdSchema }),
  withheld_in_countries: z.array(CountryCodeSchema).min(1),
})

export type UserTakedownComplianceSchema = z.infer<typeof UserTakedownComplianceSchemaSchema>

export const UserWithheldComplianceSchemaSchema = z.object({
  user_withheld: UserTakedownComplianceSchemaSchema,
})

export type UserWithheldComplianceSchema = z.infer<typeof UserWithheldComplianceSchemaSchema>

export const UserScrubGeoObjectSchemaSchema = z.object({
  event_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Event time.', examples: ['2021-07-06T18:40:40.000Z'] }),
  up_to_tweet_id: TweetIdSchema,
  user: z.object({ id: UserIdSchema }),
})

export type UserScrubGeoObjectSchema = z.infer<typeof UserScrubGeoObjectSchemaSchema>

export const UserScrubGeoSchemaSchema = z.object({ scrub_geo: UserScrubGeoObjectSchemaSchema })

export type UserScrubGeoSchema = z.infer<typeof UserScrubGeoSchemaSchema>

export const UserProfileModificationObjectSchemaSchema = z.object({
  event_at: z.iso
    .datetime({ offset: true })
    .meta({ description: 'Event time.', examples: ['2021-07-06T18:40:40.000Z'] }),
  new_value: z.string(),
  profile_field: z.string(),
  user: z.object({ id: UserIdSchema }),
})

export type UserProfileModificationObjectSchema = z.infer<
  typeof UserProfileModificationObjectSchemaSchema
>

export const UserProfileModificationComplianceSchemaSchema = z.object({
  user_profile_modification: UserProfileModificationObjectSchemaSchema,
})

export type UserProfileModificationComplianceSchema = z.infer<
  typeof UserProfileModificationComplianceSchemaSchema
>

export const UserComplianceDataSchema = z
  .xor([
    UserProtectComplianceSchemaSchema,
    UserUnprotectComplianceSchemaSchema,
    UserDeleteComplianceSchemaSchema,
    UserUndeleteComplianceSchemaSchema,
    UserSuspendComplianceSchemaSchema,
    UserUnsuspendComplianceSchemaSchema,
    UserWithheldComplianceSchemaSchema,
    UserScrubGeoSchemaSchema,
    UserProfileModificationComplianceSchemaSchema,
  ])
  .meta({ description: 'User compliance data.' })

export type UserComplianceData = z.infer<typeof UserComplianceDataSchema>

export const UserComplianceStreamResponseSchema = z
  .xor([
    z.object({ data: UserComplianceDataSchema }).meta({ description: 'User compliance event.' }),
    z.object({ errors: z.array(ProblemSchema).min(1) }),
  ])
  .meta({ description: 'User compliance stream events.' })

export type UserComplianceStreamResponse = z.infer<typeof UserComplianceStreamResponseSchema>

export const UserIdMatchesAuthenticatedUserSchema = z
  .string()
  .meta({
    description:
      'Unique identifier of this User. The value must be the same as the authenticated user.',
    examples: ['2244994945'],
  })

export type UserIdMatchesAuthenticatedUser = z.infer<typeof UserIdMatchesAuthenticatedUserSchema>

export const UsersFollowingCreateRequestSchema = z.object({ target_user_id: UserIdSchema })

export type UsersFollowingCreateRequest = z.infer<typeof UsersFollowingCreateRequestSchema>

export const UsersFollowingCreateResponseSchema = z.object({
  data: z
    .object({ following: z.boolean().exactOptional(), pending_follow: z.boolean().exactOptional() })
    .exactOptional(),
  errors: z.array(ProblemSchema).min(1).exactOptional(),
})

export type UsersFollowingCreateResponse = z.infer<typeof UsersFollowingCreateResponseSchema>

export const UsersFollowingDeleteResponseSchema = z.object({
  data: z.object({ following: z.boolean().exactOptional() }).exactOptional(),
  errors: z.array(ProblemSchema).min(1).exactOptional(),
})

export type UsersFollowingDeleteResponse = z.infer<typeof UsersFollowingDeleteResponseSchema>

export const UsersLikesCreateRequestSchema = z.object({ tweet_id: TweetIdSchema })

export type UsersLikesCreateRequest = z.infer<typeof UsersLikesCreateRequestSchema>

export const UsersLikesCreateResponseSchema = z.object({
  data: z.object({ liked: z.boolean().exactOptional() }).exactOptional(),
  errors: z.array(ProblemSchema).min(1).exactOptional(),
})

export type UsersLikesCreateResponse = z.infer<typeof UsersLikesCreateResponseSchema>

export const UsersLikesDeleteResponseSchema = z.object({
  data: z.object({ liked: z.boolean().exactOptional() }).exactOptional(),
  errors: z.array(ProblemSchema).min(1).exactOptional(),
})

export type UsersLikesDeleteResponse = z.infer<typeof UsersLikesDeleteResponseSchema>

export const UsersRetweetsCreateRequestSchema = z.object({ tweet_id: TweetIdSchema })

export type UsersRetweetsCreateRequest = z.infer<typeof UsersRetweetsCreateRequestSchema>

export const UsersRetweetsCreateResponseSchema = z.object({
  data: z.object({ retweeted: z.boolean().exactOptional() }).exactOptional(),
  errors: z.array(ProblemSchema).min(1).exactOptional(),
})

export type UsersRetweetsCreateResponse = z.infer<typeof UsersRetweetsCreateResponseSchema>

export const UsersRetweetsDeleteResponseSchema = z.object({
  data: z.object({ retweeted: z.boolean().exactOptional() }).exactOptional(),
  errors: z.array(ProblemSchema).min(1).exactOptional(),
})

export type UsersRetweetsDeleteResponse = z.infer<typeof UsersRetweetsDeleteResponseSchema>

export const VideoSchema = z.intersection(
  MediaSchema,
  z.object({
    duration_ms: z.int().exactOptional(),
    non_public_metrics: z
      .object({
        playback_0_count: z
          .int32()
          .meta({ description: 'Number of users who made it through 0% of the video.' })
          .exactOptional(),
        playback_100_count: z
          .int32()
          .meta({ description: 'Number of users who made it through 100% of the video.' })
          .exactOptional(),
        playback_25_count: z
          .int32()
          .meta({ description: 'Number of users who made it through 25% of the video.' })
          .exactOptional(),
        playback_50_count: z
          .int32()
          .meta({ description: 'Number of users who made it through 50% of the video.' })
          .exactOptional(),
        playback_75_count: z
          .int32()
          .meta({ description: 'Number of users who made it through 75% of the video.' })
          .exactOptional(),
      })
      .meta({
        description: 'Nonpublic engagement metrics for the Media at the time of the request.',
      })
      .exactOptional(),
    organic_metrics: z
      .object({
        playback_0_count: z
          .int32()
          .meta({ description: 'Number of users who made it through 0% of the video.' })
          .exactOptional(),
        playback_100_count: z
          .int32()
          .meta({ description: 'Number of users who made it through 100% of the video.' })
          .exactOptional(),
        playback_25_count: z
          .int32()
          .meta({ description: 'Number of users who made it through 25% of the video.' })
          .exactOptional(),
        playback_50_count: z
          .int32()
          .meta({ description: 'Number of users who made it through 50% of the video.' })
          .exactOptional(),
        playback_75_count: z
          .int32()
          .meta({ description: 'Number of users who made it through 75% of the video.' })
          .exactOptional(),
        view_count: z
          .int32()
          .meta({ description: 'Number of times this video has been viewed.' })
          .exactOptional(),
      })
      .meta({
        description:
          'Organic nonpublic engagement metrics for the Media at the time of the request.',
      })
      .exactOptional(),
    preview_image_url: z.url().exactOptional(),
    promoted_metrics: z
      .object({
        playback_0_count: z
          .int32()
          .meta({ description: 'Number of users who made it through 0% of the video.' })
          .exactOptional(),
        playback_100_count: z
          .int32()
          .meta({ description: 'Number of users who made it through 100% of the video.' })
          .exactOptional(),
        playback_25_count: z
          .int32()
          .meta({ description: 'Number of users who made it through 25% of the video.' })
          .exactOptional(),
        playback_50_count: z
          .int32()
          .meta({ description: 'Number of users who made it through 50% of the video.' })
          .exactOptional(),
        playback_75_count: z
          .int32()
          .meta({ description: 'Number of users who made it through 75% of the video.' })
          .exactOptional(),
        view_count: z
          .int32()
          .meta({ description: 'Number of times this video has been viewed.' })
          .exactOptional(),
      })
      .meta({
        description:
          'Promoted nonpublic engagement metrics for the Media at the time of the request.',
      })
      .exactOptional(),
    public_metrics: z
      .object({
        view_count: z
          .int32()
          .meta({ description: 'Number of times this video has been viewed.' })
          .exactOptional(),
      })
      .meta({ description: 'Engagement metrics for the Media at the time of the request.' })
      .exactOptional(),
    variants: VariantsSchema.exactOptional(),
  }),
)

export type Video = z.infer<typeof VideoSchema>

export const ComplianceJobFieldsParameterParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z
    .preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z
        .array(
          z.enum([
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
        )
        .min(1)
        .refine((val) => new Set(val).size === val.length),
    )
    .meta({
      description: 'The fields available for a ComplianceJob object.',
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
export const DmConversationFieldsParameterParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z
    .preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z
        .array(z.literal('id'))
        .min(1)
        .refine((val) => new Set(val).size === val.length),
    )
    .meta({ description: 'The fields available for a DmConversation object.', examples: [['id']] }),
)
export const DmEventExpansionsParameterParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z
    .preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z
        .array(
          z.enum([
            'attachments.media_keys',
            'participant_ids',
            'referenced_tweets.id',
            'sender_id',
          ]),
        )
        .min(1)
        .refine((val) => new Set(val).size === val.length),
    )
    .meta({
      description:
        'The list of fields you can expand for a [DmEvent](#DmEvent) object. If the field has an ID, it can be expanded into a full object.',
      examples: [
        ['attachments.media_keys', 'participant_ids', 'referenced_tweets.id', 'sender_id'],
      ],
    }),
)
export const DmEventFieldsParameterParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z
    .preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z
        .array(
          z.enum([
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
        )
        .min(1)
        .refine((val) => new Set(val).size === val.length),
    )
    .meta({
      description: 'The fields available for a DmEvent object.',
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
export const ListExpansionsParameterParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z
    .preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z
        .array(z.literal('owner_id'))
        .min(1)
        .refine((val) => new Set(val).size === val.length),
    )
    .meta({
      description:
        'The list of fields you can expand for a [List](#List) object. If the field has an ID, it can be expanded into a full object.',
      examples: [['owner_id']],
    }),
)
export const ListFieldsParameterParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z
    .preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z
        .array(
          z.enum([
            'created_at',
            'description',
            'follower_count',
            'id',
            'member_count',
            'name',
            'owner_id',
            'private',
          ]),
        )
        .min(1)
        .refine((val) => new Set(val).size === val.length),
    )
    .meta({
      description: 'The fields available for a List object.',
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
export const MediaFieldsParameterParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z
    .preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z
        .array(
          z.enum([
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
        )
        .min(1)
        .refine((val) => new Set(val).size === val.length),
    )
    .meta({
      description: 'The fields available for a Media object.',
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
export const PlaceFieldsParameterParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z
    .preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z
        .array(
          z.enum([
            'contained_within',
            'country',
            'country_code',
            'full_name',
            'geo',
            'id',
            'name',
            'place_type',
          ]),
        )
        .min(1)
        .refine((val) => new Set(val).size === val.length),
    )
    .meta({
      description: 'The fields available for a Place object.',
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
export const PollFieldsParameterParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z
    .preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z
        .array(z.enum(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']))
        .min(1)
        .refine((val) => new Set(val).size === val.length),
    )
    .meta({
      description: 'The fields available for a Poll object.',
      examples: [['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']],
    }),
)
export const SearchCountFieldsParameterParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z
    .preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z
        .array(z.enum(['end', 'start', 'tweet_count']))
        .min(1)
        .refine((val) => new Set(val).size === val.length),
    )
    .meta({
      description: 'The fields available for a SearchCount object.',
      examples: [['end', 'start', 'tweet_count']],
    }),
)
export const SpaceExpansionsParameterParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z
    .preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z
        .array(z.enum(['creator_id', 'host_ids', 'invited_user_ids', 'speaker_ids', 'topic_ids']))
        .min(1)
        .refine((val) => new Set(val).size === val.length),
    )
    .meta({
      description:
        'The list of fields you can expand for a [Space](#Space) object. If the field has an ID, it can be expanded into a full object.',
      examples: [['creator_id', 'host_ids', 'invited_user_ids', 'speaker_ids', 'topic_ids']],
    }),
)
export const SpaceFieldsParameterParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z
    .preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z
        .array(
          z.enum([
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
        )
        .min(1)
        .refine((val) => new Set(val).size === val.length),
    )
    .meta({
      description: 'The fields available for a Space object.',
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
export const TopicFieldsParameterParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z
    .preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z
        .array(z.enum(['description', 'id', 'name']))
        .min(1)
        .refine((val) => new Set(val).size === val.length),
    )
    .meta({
      description: 'The fields available for a Topic object.',
      examples: [['description', 'id', 'name']],
    }),
)
export const TweetExpansionsParameterParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z
    .preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z
        .array(
          z.enum([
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
        )
        .min(1)
        .refine((val) => new Set(val).size === val.length),
    )
    .meta({
      description:
        'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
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
export const TweetFieldsParameterParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z
    .preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z
        .array(
          z.enum([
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
        )
        .min(1)
        .refine((val) => new Set(val).size === val.length),
    )
    .meta({
      description: 'The fields available for a Tweet object.',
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
export const UserExpansionsParameterParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z
    .preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z
        .array(z.literal('pinned_tweet_id'))
        .min(1)
        .refine((val) => new Set(val).size === val.length),
    )
    .meta({
      description:
        'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
      examples: [['pinned_tweet_id']],
    }),
)
export const UserFieldsParameterParamsSchema = z.preprocess(
  (val) => {
    if (typeof val !== 'string') return val
    const text = val
    return text === '' ? [] : text.split(',')
  },
  z
    .preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z
        .array(
          z.enum([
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
        )
        .min(1)
        .refine((val) => new Set(val).size === val.length),
    )
    .meta({
      description: 'The fields available for a User object.',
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
  query: z.object({
    type: z.enum(['tweets', 'users']),
    status: z.enum(['created', 'in_progress', 'failed', 'complete']).exactOptional(),
    'compliance_job.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a ComplianceJob object.',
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
      })
      .exactOptional(),
  }),
  response: Get2ComplianceJobsResponseSchema,
})

export const post2ComplianceJobsHandler = defineHandler({
  json: CreateComplianceJobRequestSchema,
  response: CreateComplianceJobResponseSchema,
})

export const get2ComplianceJobsIdHandler = defineHandler({
  param: z.object({ id: JobIdSchema }),
  query: z.object({
    'compliance_job.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a ComplianceJob object.',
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
      })
      .exactOptional(),
  }),
  response: Get2ComplianceJobsIdResponseSchema,
})

export const post2DmConversationsHandler = defineHandler({
  json: CreateDmConversationRequestSchema,
  response: CreateDmEventResponseSchema,
})

export const get2DmConversationsWithParticipantIdDmEventsHandler = defineHandler({
  param: z.object({ participant_id: UserIdSchema }),
  query: z.object({
    max_results: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .default(100)
      .exactOptional(),
    pagination_token: PaginationToken32Schema.exactOptional(),
    event_types: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.enum(['MessageCreate', 'ParticipantsJoin', 'ParticipantsLeave']))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .default(['MessageCreate', 'ParticipantsLeave', 'ParticipantsJoin'])
      .meta({ examples: [['MessageCreate', 'ParticipantsLeave']] })
      .exactOptional(),
    'dm_event.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a DmEvent object.',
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
      })
      .exactOptional(),
    expansions: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
              'attachments.media_keys',
              'participant_ids',
              'referenced_tweets.id',
              'sender_id',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description:
          'The list of fields you can expand for a [DmEvent](#DmEvent) object. If the field has an ID, it can be expanded into a full object.',
        examples: [
          ['attachments.media_keys', 'participant_ids', 'referenced_tweets.id', 'sender_id'],
        ],
      })
      .exactOptional(),
    'media.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a Media object.',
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
      })
      .exactOptional(),
    'user.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a User object.',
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
      })
      .exactOptional(),
    'tweet.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a Tweet object.',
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
      })
      .exactOptional(),
  }),
  response: Get2DmConversationsWithParticipantIdDmEventsResponseSchema,
})

export const post2DmConversationsWithParticipantIdMessagesHandler = defineHandler({
  param: z.object({ participant_id: UserIdSchema }),
  json: CreateMessageRequestSchema,
  response: CreateDmEventResponseSchema,
})

export const post2DmConversationsDmConversationIdMessagesHandler = defineHandler({
  param: z.object({ dm_conversation_id: z.string() }),
  json: CreateMessageRequestSchema,
  response: CreateDmEventResponseSchema,
})

export const get2DmConversationsIdDmEventsHandler = defineHandler({
  param: z.object({ id: DmConversationIdSchema }),
  query: z.object({
    max_results: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .default(100)
      .exactOptional(),
    pagination_token: PaginationToken32Schema.exactOptional(),
    event_types: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.enum(['MessageCreate', 'ParticipantsJoin', 'ParticipantsLeave']))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .default(['MessageCreate', 'ParticipantsLeave', 'ParticipantsJoin'])
      .meta({ examples: [['MessageCreate', 'ParticipantsLeave']] })
      .exactOptional(),
    'dm_event.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a DmEvent object.',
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
      })
      .exactOptional(),
    expansions: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
              'attachments.media_keys',
              'participant_ids',
              'referenced_tweets.id',
              'sender_id',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description:
          'The list of fields you can expand for a [DmEvent](#DmEvent) object. If the field has an ID, it can be expanded into a full object.',
        examples: [
          ['attachments.media_keys', 'participant_ids', 'referenced_tweets.id', 'sender_id'],
        ],
      })
      .exactOptional(),
    'media.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a Media object.',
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
      })
      .exactOptional(),
    'user.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a User object.',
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
      })
      .exactOptional(),
    'tweet.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a Tweet object.',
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
      })
      .exactOptional(),
  }),
  response: Get2DmConversationsIdDmEventsResponseSchema,
})

export const get2DmEventsHandler = defineHandler({
  query: z.object({
    max_results: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .default(100)
      .exactOptional(),
    pagination_token: PaginationToken32Schema.exactOptional(),
    event_types: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.enum(['MessageCreate', 'ParticipantsJoin', 'ParticipantsLeave']))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .default(['MessageCreate', 'ParticipantsLeave', 'ParticipantsJoin'])
      .meta({ examples: [['MessageCreate', 'ParticipantsLeave']] })
      .exactOptional(),
    'dm_event.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a DmEvent object.',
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
      })
      .exactOptional(),
    expansions: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
              'attachments.media_keys',
              'participant_ids',
              'referenced_tweets.id',
              'sender_id',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description:
          'The list of fields you can expand for a [DmEvent](#DmEvent) object. If the field has an ID, it can be expanded into a full object.',
        examples: [
          ['attachments.media_keys', 'participant_ids', 'referenced_tweets.id', 'sender_id'],
        ],
      })
      .exactOptional(),
    'media.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a Media object.',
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
      })
      .exactOptional(),
    'user.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a User object.',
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
      })
      .exactOptional(),
    'tweet.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a Tweet object.',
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
      })
      .exactOptional(),
  }),
  response: Get2DmEventsResponseSchema,
})

export const post2ListsHandler = defineHandler({
  json: ListCreateRequestSchema,
  response: ListCreateResponseSchema,
})

export const get2ListsIdHandler = defineHandler({
  param: z.object({ id: ListIdSchema }),
  query: z.object({
    'list.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
              'created_at',
              'description',
              'follower_count',
              'id',
              'member_count',
              'name',
              'owner_id',
              'private',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a List object.',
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
      })
      .exactOptional(),
    expansions: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.literal('owner_id'))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description:
          'The list of fields you can expand for a [List](#List) object. If the field has an ID, it can be expanded into a full object.',
        examples: [['owner_id']],
      })
      .exactOptional(),
    'user.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a User object.',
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
      })
      .exactOptional(),
  }),
  response: Get2ListsIdResponseSchema,
})

export const put2ListsIdHandler = defineHandler({
  param: z.object({ id: ListIdSchema }),
  json: ListUpdateRequestSchema,
  response: ListUpdateResponseSchema,
})

export const delete2ListsIdHandler = defineHandler({
  param: z.object({ id: ListIdSchema }),
  response: ListDeleteResponseSchema,
})

export const get2ListsIdFollowersHandler = defineHandler({
  param: z.object({ id: ListIdSchema }),
  query: z.object({
    max_results: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .default(100)
      .exactOptional(),
    pagination_token: PaginationTokenLongSchema.exactOptional(),
    'user.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a User object.',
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
      })
      .exactOptional(),
    expansions: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.literal('pinned_tweet_id'))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description:
          'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
        examples: [['pinned_tweet_id']],
      })
      .exactOptional(),
    'tweet.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a Tweet object.',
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
      })
      .exactOptional(),
  }),
  response: Get2ListsIdFollowersResponseSchema,
})

export const get2ListsIdMembersHandler = defineHandler({
  param: z.object({ id: ListIdSchema }),
  query: z.object({
    max_results: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .default(100)
      .exactOptional(),
    pagination_token: PaginationTokenLongSchema.exactOptional(),
    'user.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a User object.',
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
      })
      .exactOptional(),
    expansions: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.literal('pinned_tweet_id'))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description:
          'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
        examples: [['pinned_tweet_id']],
      })
      .exactOptional(),
    'tweet.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a Tweet object.',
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
      })
      .exactOptional(),
  }),
  response: Get2ListsIdMembersResponseSchema,
})

export const post2ListsIdMembersHandler = defineHandler({
  param: z.object({ id: ListIdSchema }),
  json: ListAddUserRequestSchema,
  response: ListMutateResponseSchema,
})

export const delete2ListsIdMembersUserIdHandler = defineHandler({
  param: z.object({ id: ListIdSchema, user_id: UserIdSchema }),
  response: ListMutateResponseSchema,
})

export const get2ListsIdTweetsHandler = defineHandler({
  param: z.object({ id: ListIdSchema }),
  query: z.object({
    max_results: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .default(100)
      .exactOptional(),
    pagination_token: PaginationToken36Schema.exactOptional(),
    'tweet.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a Tweet object.',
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
      })
      .exactOptional(),
    expansions: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description:
          'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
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
      })
      .exactOptional(),
    'media.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a Media object.',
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
      })
      .exactOptional(),
    'poll.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.enum(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a Poll object.',
        examples: [['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']],
      })
      .exactOptional(),
    'user.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a User object.',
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
      })
      .exactOptional(),
    'place.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
              'contained_within',
              'country',
              'country_code',
              'full_name',
              'geo',
              'id',
              'name',
              'place_type',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a Place object.',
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
      })
      .exactOptional(),
  }),
  response: Get2ListsIdTweetsResponseSchema,
})

export const get2OpenapiJsonHandler = defineHandler({ response: z.object({}) })

export const get2SpacesHandler = defineHandler({
  query: z.object({
    ids: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z
        .array(
          z
            .string()
            .regex(/^[a-zA-Z0-9]{1,13}$/)
            .meta({
              description: 'The unique identifier of this Space.',
              examples: ['1SLjjRYNejbKM'],
            }),
        )
        .min(1)
        .max(100),
    ),
    'space.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a Space object.',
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
      })
      .exactOptional(),
    expansions: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.enum(['creator_id', 'host_ids', 'invited_user_ids', 'speaker_ids', 'topic_ids']))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description:
          'The list of fields you can expand for a [Space](#Space) object. If the field has an ID, it can be expanded into a full object.',
        examples: [['creator_id', 'host_ids', 'invited_user_ids', 'speaker_ids', 'topic_ids']],
      })
      .exactOptional(),
    'user.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a User object.',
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
      })
      .exactOptional(),
    'topic.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.enum(['description', 'id', 'name']))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a Topic object.',
        examples: [['description', 'id', 'name']],
      })
      .exactOptional(),
  }),
  response: Get2SpacesResponseSchema,
})

export const get2SpacesByCreatorIdsHandler = defineHandler({
  query: z.object({
    user_ids: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(UserIdSchema).min(1).max(100),
    ),
    'space.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a Space object.',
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
      })
      .exactOptional(),
    expansions: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.enum(['creator_id', 'host_ids', 'invited_user_ids', 'speaker_ids', 'topic_ids']))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description:
          'The list of fields you can expand for a [Space](#Space) object. If the field has an ID, it can be expanded into a full object.',
        examples: [['creator_id', 'host_ids', 'invited_user_ids', 'speaker_ids', 'topic_ids']],
      })
      .exactOptional(),
    'user.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a User object.',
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
      })
      .exactOptional(),
    'topic.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.enum(['description', 'id', 'name']))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a Topic object.',
        examples: [['description', 'id', 'name']],
      })
      .exactOptional(),
  }),
  response: Get2SpacesByCreatorIdsResponseSchema,
})

export const get2SpacesSearchHandler = defineHandler({
  query: z.object({
    query: z
      .string()
      .min(1)
      .max(2048)
      .meta({ examples: ['crypto'] }),
    state: z.enum(['live', 'scheduled', 'all']).default('all').exactOptional(),
    max_results: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .default(100)
      .exactOptional(),
    'space.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a Space object.',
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
      })
      .exactOptional(),
    expansions: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.enum(['creator_id', 'host_ids', 'invited_user_ids', 'speaker_ids', 'topic_ids']))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description:
          'The list of fields you can expand for a [Space](#Space) object. If the field has an ID, it can be expanded into a full object.',
        examples: [['creator_id', 'host_ids', 'invited_user_ids', 'speaker_ids', 'topic_ids']],
      })
      .exactOptional(),
    'user.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a User object.',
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
      })
      .exactOptional(),
    'topic.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.enum(['description', 'id', 'name']))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a Topic object.',
        examples: [['description', 'id', 'name']],
      })
      .exactOptional(),
  }),
  response: Get2SpacesSearchResponseSchema,
})

export const get2SpacesIdHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[a-zA-Z0-9]{1,13}$/)
      .meta({ description: 'The unique identifier of this Space.', examples: ['1SLjjRYNejbKM'] }),
  }),
  query: z.object({
    'space.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a Space object.',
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
      })
      .exactOptional(),
    expansions: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.enum(['creator_id', 'host_ids', 'invited_user_ids', 'speaker_ids', 'topic_ids']))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description:
          'The list of fields you can expand for a [Space](#Space) object. If the field has an ID, it can be expanded into a full object.',
        examples: [['creator_id', 'host_ids', 'invited_user_ids', 'speaker_ids', 'topic_ids']],
      })
      .exactOptional(),
    'user.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a User object.',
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
      })
      .exactOptional(),
    'topic.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.enum(['description', 'id', 'name']))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a Topic object.',
        examples: [['description', 'id', 'name']],
      })
      .exactOptional(),
  }),
  response: Get2SpacesIdResponseSchema,
})

export const get2SpacesIdBuyersHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[a-zA-Z0-9]{1,13}$/)
      .meta({ description: 'The unique identifier of this Space.', examples: ['1SLjjRYNejbKM'] }),
  }),
  query: z.object({
    pagination_token: PaginationToken32Schema.exactOptional(),
    max_results: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .default(100)
      .exactOptional(),
    'user.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a User object.',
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
      })
      .exactOptional(),
    expansions: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.literal('pinned_tweet_id'))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description:
          'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
        examples: [['pinned_tweet_id']],
      })
      .exactOptional(),
    'tweet.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a Tweet object.',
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
      })
      .exactOptional(),
  }),
  response: Get2SpacesIdBuyersResponseSchema,
})

export const get2SpacesIdTweetsHandler = defineHandler({
  param: z.object({
    id: z
      .string()
      .regex(/^[a-zA-Z0-9]{1,13}$/)
      .meta({ description: 'The unique identifier of this Space.', examples: ['1SLjjRYNejbKM'] }),
  }),
  query: z.object({
    max_results: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .default(100)
      .meta({ examples: [25] })
      .exactOptional(),
    'tweet.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a Tweet object.',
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
      })
      .exactOptional(),
    expansions: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description:
          'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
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
      })
      .exactOptional(),
    'media.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a Media object.',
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
      })
      .exactOptional(),
    'poll.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.enum(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a Poll object.',
        examples: [['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']],
      })
      .exactOptional(),
    'user.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a User object.',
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
      })
      .exactOptional(),
    'place.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
              'contained_within',
              'country',
              'country_code',
              'full_name',
              'geo',
              'id',
              'name',
              'place_type',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a Place object.',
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
      })
      .exactOptional(),
  }),
  response: Get2SpacesIdTweetsResponseSchema,
})

export const get2TweetsHandler = defineHandler({
  query: z.object({
    ids: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(TweetIdSchema).min(1).max(100),
    ),
    'tweet.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a Tweet object.',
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
      })
      .exactOptional(),
    expansions: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description:
          'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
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
      })
      .exactOptional(),
    'media.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a Media object.',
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
      })
      .exactOptional(),
    'poll.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.enum(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a Poll object.',
        examples: [['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']],
      })
      .exactOptional(),
    'user.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a User object.',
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
      })
      .exactOptional(),
    'place.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
              'contained_within',
              'country',
              'country_code',
              'full_name',
              'geo',
              'id',
              'name',
              'place_type',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a Place object.',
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
      })
      .exactOptional(),
  }),
  response: Get2TweetsResponseSchema,
})

export const post2TweetsHandler = defineHandler({
  json: TweetCreateRequestSchema,
  response: TweetCreateResponseSchema,
})

export const get2TweetsComplianceStreamHandler = defineHandler({
  query: z.object({
    backfill_minutes: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0).max(5),
      )
      .exactOptional(),
    partition: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32().min(1).max(4),
    ),
    start_time: z.iso.datetime({ offset: true }).exactOptional(),
    end_time: z.iso.datetime({ offset: true }).exactOptional(),
  }),
  response: TweetComplianceStreamResponseSchema,
})

export const get2TweetsCountsAllHandler = defineHandler({
  query: z.object({
    query: z
      .string()
      .min(1)
      .max(4096)
      .meta({ examples: ['(from:TwitterDev OR from:TwitterAPI) has:media -is:retweet'] }),
    start_time: z.iso.datetime({ offset: true }).exactOptional(),
    end_time: z.iso.datetime({ offset: true }).exactOptional(),
    since_id: TweetIdSchema.exactOptional(),
    until_id: TweetIdSchema.exactOptional(),
    next_token: PaginationToken36Schema.exactOptional(),
    pagination_token: PaginationToken36Schema.exactOptional(),
    granularity: z.enum(['minute', 'hour', 'day']).default('hour').exactOptional(),
    'search_count.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.enum(['end', 'start', 'tweet_count']))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a SearchCount object.',
        examples: [['end', 'start', 'tweet_count']],
      })
      .exactOptional(),
  }),
  response: Get2TweetsCountsAllResponseSchema,
})

export const get2TweetsCountsRecentHandler = defineHandler({
  query: z.object({
    query: z
      .string()
      .min(1)
      .max(4096)
      .meta({ examples: ['(from:TwitterDev OR from:TwitterAPI) has:media -is:retweet'] }),
    start_time: z.iso.datetime({ offset: true }).exactOptional(),
    end_time: z.iso.datetime({ offset: true }).exactOptional(),
    since_id: TweetIdSchema.exactOptional(),
    until_id: TweetIdSchema.exactOptional(),
    next_token: PaginationToken36Schema.exactOptional(),
    pagination_token: PaginationToken36Schema.exactOptional(),
    granularity: z.enum(['minute', 'hour', 'day']).default('hour').exactOptional(),
    'search_count.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.enum(['end', 'start', 'tweet_count']))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a SearchCount object.',
        examples: [['end', 'start', 'tweet_count']],
      })
      .exactOptional(),
  }),
  response: Get2TweetsCountsRecentResponseSchema,
})

export const get2TweetsFirehoseStreamHandler = defineHandler({
  query: z.object({
    backfill_minutes: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0).max(5),
      )
      .exactOptional(),
    partition: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32().min(1).max(20),
    ),
    start_time: z.iso.datetime({ offset: true }).exactOptional(),
    end_time: z.iso.datetime({ offset: true }).exactOptional(),
    'tweet.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a Tweet object.',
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
      })
      .exactOptional(),
    expansions: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description:
          'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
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
      })
      .exactOptional(),
    'media.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a Media object.',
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
      })
      .exactOptional(),
    'poll.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.enum(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a Poll object.',
        examples: [['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']],
      })
      .exactOptional(),
    'user.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a User object.',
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
      })
      .exactOptional(),
    'place.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
              'contained_within',
              'country',
              'country_code',
              'full_name',
              'geo',
              'id',
              'name',
              'place_type',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a Place object.',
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
      })
      .exactOptional(),
  }),
  response: StreamingTweetResponseSchema,
})

export const get2TweetsLabelStreamHandler = defineHandler({
  query: z.object({
    backfill_minutes: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0).max(5),
      )
      .exactOptional(),
    start_time: z.iso.datetime({ offset: true }).exactOptional(),
    end_time: z.iso.datetime({ offset: true }).exactOptional(),
  }),
  response: TweetLabelStreamResponseSchema,
})

export const get2TweetsSampleStreamHandler = defineHandler({
  query: z.object({
    backfill_minutes: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0).max(5),
      )
      .exactOptional(),
    'tweet.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a Tweet object.',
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
      })
      .exactOptional(),
    expansions: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description:
          'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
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
      })
      .exactOptional(),
    'media.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a Media object.',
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
      })
      .exactOptional(),
    'poll.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.enum(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a Poll object.',
        examples: [['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']],
      })
      .exactOptional(),
    'user.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a User object.',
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
      })
      .exactOptional(),
    'place.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
              'contained_within',
              'country',
              'country_code',
              'full_name',
              'geo',
              'id',
              'name',
              'place_type',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a Place object.',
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
      })
      .exactOptional(),
  }),
  response: StreamingTweetResponseSchema,
})

export const get2TweetsSample10StreamHandler = defineHandler({
  query: z.object({
    backfill_minutes: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0).max(5),
      )
      .exactOptional(),
    partition: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32().min(1).max(2),
    ),
    start_time: z.iso.datetime({ offset: true }).exactOptional(),
    end_time: z.iso.datetime({ offset: true }).exactOptional(),
    'tweet.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a Tweet object.',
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
      })
      .exactOptional(),
    expansions: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description:
          'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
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
      })
      .exactOptional(),
    'media.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a Media object.',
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
      })
      .exactOptional(),
    'poll.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.enum(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a Poll object.',
        examples: [['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']],
      })
      .exactOptional(),
    'user.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a User object.',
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
      })
      .exactOptional(),
    'place.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
              'contained_within',
              'country',
              'country_code',
              'full_name',
              'geo',
              'id',
              'name',
              'place_type',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a Place object.',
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
      })
      .exactOptional(),
  }),
  response: Get2TweetsSample10StreamResponseSchema,
})

export const get2TweetsSearchAllHandler = defineHandler({
  query: z.object({
    query: z
      .string()
      .min(1)
      .max(4096)
      .meta({ examples: ['(from:TwitterDev OR from:TwitterAPI) has:media -is:retweet'] }),
    start_time: z.iso.datetime({ offset: true }).exactOptional(),
    end_time: z.iso.datetime({ offset: true }).exactOptional(),
    since_id: TweetIdSchema.exactOptional(),
    until_id: TweetIdSchema.exactOptional(),
    max_results: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(10).max(500),
      )
      .default(10)
      .exactOptional(),
    next_token: PaginationToken36Schema.exactOptional(),
    pagination_token: PaginationToken36Schema.exactOptional(),
    sort_order: z.enum(['recency', 'relevancy']).exactOptional(),
    'tweet.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a Tweet object.',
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
      })
      .exactOptional(),
    expansions: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description:
          'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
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
      })
      .exactOptional(),
    'media.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a Media object.',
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
      })
      .exactOptional(),
    'poll.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.enum(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a Poll object.',
        examples: [['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']],
      })
      .exactOptional(),
    'user.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a User object.',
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
      })
      .exactOptional(),
    'place.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
              'contained_within',
              'country',
              'country_code',
              'full_name',
              'geo',
              'id',
              'name',
              'place_type',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a Place object.',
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
      })
      .exactOptional(),
  }),
  response: Get2TweetsSearchAllResponseSchema,
})

export const get2TweetsSearchRecentHandler = defineHandler({
  query: z.object({
    query: z
      .string()
      .min(1)
      .max(4096)
      .meta({ examples: ['(from:TwitterDev OR from:TwitterAPI) has:media -is:retweet'] }),
    start_time: z.iso.datetime({ offset: true }).exactOptional(),
    end_time: z.iso.datetime({ offset: true }).exactOptional(),
    since_id: TweetIdSchema.exactOptional(),
    until_id: TweetIdSchema.exactOptional(),
    max_results: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(10).max(100),
      )
      .default(10)
      .exactOptional(),
    next_token: PaginationToken36Schema.exactOptional(),
    pagination_token: PaginationToken36Schema.exactOptional(),
    sort_order: z.enum(['recency', 'relevancy']).exactOptional(),
    'tweet.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a Tweet object.',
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
      })
      .exactOptional(),
    expansions: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description:
          'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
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
      })
      .exactOptional(),
    'media.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a Media object.',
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
      })
      .exactOptional(),
    'poll.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.enum(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a Poll object.',
        examples: [['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']],
      })
      .exactOptional(),
    'user.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a User object.',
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
      })
      .exactOptional(),
    'place.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
              'contained_within',
              'country',
              'country_code',
              'full_name',
              'geo',
              'id',
              'name',
              'place_type',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a Place object.',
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
      })
      .exactOptional(),
  }),
  response: Get2TweetsSearchRecentResponseSchema,
})

export const get2TweetsSearchStreamHandler = defineHandler({
  query: z.object({
    backfill_minutes: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0).max(5),
      )
      .exactOptional(),
    start_time: z.iso.datetime({ offset: true }).exactOptional(),
    end_time: z.iso.datetime({ offset: true }).exactOptional(),
    'tweet.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a Tweet object.',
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
      })
      .exactOptional(),
    expansions: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description:
          'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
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
      })
      .exactOptional(),
    'media.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a Media object.',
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
      })
      .exactOptional(),
    'poll.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.enum(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a Poll object.',
        examples: [['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']],
      })
      .exactOptional(),
    'user.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a User object.',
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
      })
      .exactOptional(),
    'place.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
              'contained_within',
              'country',
              'country_code',
              'full_name',
              'geo',
              'id',
              'name',
              'place_type',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a Place object.',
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
      })
      .exactOptional(),
  }),
  response: FilteredStreamingTweetResponseSchema,
})

export const get2TweetsSearchStreamRulesHandler = defineHandler({
  query: z.object({
    ids: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(RuleIdSchema),
      )
      .exactOptional(),
    max_results: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(1000),
      )
      .default(1000)
      .exactOptional(),
    pagination_token: z.string().length(16).exactOptional(),
  }),
  response: RulesLookupResponseSchema,
})

export const post2TweetsSearchStreamRulesHandler = defineHandler({
  query: z.object({ dry_run: z.stringbool().exactOptional() }),
  json: AddOrDeleteRulesRequestSchema,
  response: AddOrDeleteRulesResponseSchema,
})

export const get2TweetsIdHandler = defineHandler({
  param: z.object({ id: TweetIdSchema }),
  query: z.object({
    'tweet.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a Tweet object.',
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
      })
      .exactOptional(),
    expansions: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description:
          'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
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
      })
      .exactOptional(),
    'media.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a Media object.',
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
      })
      .exactOptional(),
    'poll.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.enum(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a Poll object.',
        examples: [['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']],
      })
      .exactOptional(),
    'user.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a User object.',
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
      })
      .exactOptional(),
    'place.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
              'contained_within',
              'country',
              'country_code',
              'full_name',
              'geo',
              'id',
              'name',
              'place_type',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a Place object.',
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
      })
      .exactOptional(),
  }),
  response: Get2TweetsIdResponseSchema,
})

export const delete2TweetsIdHandler = defineHandler({
  param: z.object({ id: TweetIdSchema }),
  response: TweetDeleteResponseSchema,
})

export const get2TweetsIdLikingUsersHandler = defineHandler({
  param: z.object({ id: TweetIdSchema }),
  query: z.object({
    max_results: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .default(100)
      .exactOptional(),
    pagination_token: PaginationToken36Schema.exactOptional(),
    'user.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a User object.',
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
      })
      .exactOptional(),
    expansions: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.literal('pinned_tweet_id'))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description:
          'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
        examples: [['pinned_tweet_id']],
      })
      .exactOptional(),
    'tweet.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a Tweet object.',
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
      })
      .exactOptional(),
  }),
  response: Get2TweetsIdLikingUsersResponseSchema,
})

export const get2TweetsIdQuoteTweetsHandler = defineHandler({
  param: z.object({ id: TweetIdSchema }),
  query: z.object({
    max_results: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(10).max(100),
      )
      .default(10)
      .exactOptional(),
    pagination_token: PaginationToken36Schema.exactOptional(),
    exclude: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.enum(['replies', 'retweets']))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ examples: [['replies', 'retweets']] })
      .exactOptional(),
    'tweet.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a Tweet object.',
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
      })
      .exactOptional(),
    expansions: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description:
          'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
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
      })
      .exactOptional(),
    'media.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a Media object.',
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
      })
      .exactOptional(),
    'poll.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.enum(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a Poll object.',
        examples: [['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']],
      })
      .exactOptional(),
    'user.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a User object.',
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
      })
      .exactOptional(),
    'place.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
              'contained_within',
              'country',
              'country_code',
              'full_name',
              'geo',
              'id',
              'name',
              'place_type',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a Place object.',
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
      })
      .exactOptional(),
  }),
  response: Get2TweetsIdQuoteTweetsResponseSchema,
})

export const get2TweetsIdRetweetedByHandler = defineHandler({
  param: z.object({ id: TweetIdSchema }),
  query: z.object({
    max_results: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .default(100)
      .exactOptional(),
    pagination_token: PaginationToken36Schema.exactOptional(),
    'user.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a User object.',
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
      })
      .exactOptional(),
    expansions: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.literal('pinned_tweet_id'))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description:
          'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
        examples: [['pinned_tweet_id']],
      })
      .exactOptional(),
    'tweet.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a Tweet object.',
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
      })
      .exactOptional(),
  }),
  response: Get2TweetsIdRetweetedByResponseSchema,
})

export const put2TweetsTweetIdHiddenHandler = defineHandler({
  param: z.object({ tweet_id: TweetIdSchema }),
  json: TweetHideRequestSchema,
  response: TweetHideResponseSchema,
})

export const get2UsersHandler = defineHandler({
  query: z.object({
    ids: z.preprocess(
      (val) => (val === undefined || Array.isArray(val) ? val : [val]),
      z.array(UserIdSchema).min(1).max(100),
    ),
    'user.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a User object.',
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
      })
      .exactOptional(),
    expansions: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.literal('pinned_tweet_id'))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description:
          'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
        examples: [['pinned_tweet_id']],
      })
      .exactOptional(),
    'tweet.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a Tweet object.',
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
      })
      .exactOptional(),
  }),
  response: Get2UsersResponseSchema,
})

export const get2UsersByHandler = defineHandler({
  query: z.object({
    usernames: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z
              .string()
              .regex(/^[A-Za-z0-9_]{1,15}$/)
              .meta({ description: 'The Twitter handle (screen name) of this User.' }),
          )
          .min(1)
          .max(100),
      )
      .meta({ examples: ['TwitterDev,TwitterAPI'] }),
    'user.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a User object.',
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
      })
      .exactOptional(),
    expansions: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.literal('pinned_tweet_id'))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description:
          'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
        examples: [['pinned_tweet_id']],
      })
      .exactOptional(),
    'tweet.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a Tweet object.',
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
      })
      .exactOptional(),
  }),
  response: Get2UsersByResponseSchema,
})

export const get2UsersByUsernameUsernameHandler = defineHandler({
  param: z.object({ username: z.string().regex(/^[A-Za-z0-9_]{1,15}$/) }),
  query: z.object({
    'user.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a User object.',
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
      })
      .exactOptional(),
    expansions: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.literal('pinned_tweet_id'))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description:
          'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
        examples: [['pinned_tweet_id']],
      })
      .exactOptional(),
    'tweet.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a Tweet object.',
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
      })
      .exactOptional(),
  }),
  response: Get2UsersByUsernameUsernameResponseSchema,
})

export const get2UsersComplianceStreamHandler = defineHandler({
  query: z.object({
    backfill_minutes: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(0).max(5),
      )
      .exactOptional(),
    partition: z.preprocess(
      (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
      z.int32().min(1).max(4),
    ),
    start_time: z.iso.datetime({ offset: true }).exactOptional(),
    end_time: z.iso.datetime({ offset: true }).exactOptional(),
  }),
  response: UserComplianceStreamResponseSchema,
})

export const get2UsersMeHandler = defineHandler({
  query: z.object({
    'user.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a User object.',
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
      })
      .exactOptional(),
    expansions: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.literal('pinned_tweet_id'))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description:
          'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
        examples: [['pinned_tweet_id']],
      })
      .exactOptional(),
    'tweet.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a Tweet object.',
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
      })
      .exactOptional(),
  }),
  response: Get2UsersMeResponseSchema,
})

export const get2UsersIdHandler = defineHandler({
  param: z.object({ id: UserIdSchema }),
  query: z.object({
    'user.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a User object.',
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
      })
      .exactOptional(),
    expansions: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.literal('pinned_tweet_id'))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description:
          'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
        examples: [['pinned_tweet_id']],
      })
      .exactOptional(),
    'tweet.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a Tweet object.',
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
      })
      .exactOptional(),
  }),
  response: Get2UsersIdResponseSchema,
})

export const get2UsersIdBlockingHandler = defineHandler({
  param: z.object({ id: UserIdMatchesAuthenticatedUserSchema }),
  query: z.object({
    max_results: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(1000),
      )
      .exactOptional(),
    pagination_token: PaginationToken32Schema.exactOptional(),
    'user.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a User object.',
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
      })
      .exactOptional(),
    expansions: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.literal('pinned_tweet_id'))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description:
          'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
        examples: [['pinned_tweet_id']],
      })
      .exactOptional(),
    'tweet.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a Tweet object.',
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
      })
      .exactOptional(),
  }),
  response: Get2UsersIdBlockingResponseSchema,
})

export const post2UsersIdBlockingHandler = defineHandler({
  param: z.object({ id: UserIdMatchesAuthenticatedUserSchema }),
  json: BlockUserRequestSchema,
  response: BlockUserMutationResponseSchema,
})

export const get2UsersIdBookmarksHandler = defineHandler({
  param: z.object({ id: UserIdMatchesAuthenticatedUserSchema }),
  query: z.object({
    max_results: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .exactOptional(),
    pagination_token: PaginationToken36Schema.exactOptional(),
    'tweet.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a Tweet object.',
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
      })
      .exactOptional(),
    expansions: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description:
          'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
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
      })
      .exactOptional(),
    'media.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a Media object.',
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
      })
      .exactOptional(),
    'poll.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.enum(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a Poll object.',
        examples: [['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']],
      })
      .exactOptional(),
    'user.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a User object.',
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
      })
      .exactOptional(),
    'place.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
              'contained_within',
              'country',
              'country_code',
              'full_name',
              'geo',
              'id',
              'name',
              'place_type',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a Place object.',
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
      })
      .exactOptional(),
  }),
  response: Get2UsersIdBookmarksResponseSchema,
})

export const post2UsersIdBookmarksHandler = defineHandler({
  param: z.object({ id: UserIdMatchesAuthenticatedUserSchema }),
  json: BookmarkAddRequestSchema,
  response: BookmarkMutationResponseSchema,
})

export const delete2UsersIdBookmarksTweetIdHandler = defineHandler({
  param: z.object({ id: UserIdMatchesAuthenticatedUserSchema, tweet_id: TweetIdSchema }),
  response: BookmarkMutationResponseSchema,
})

export const get2UsersIdFollowedListsHandler = defineHandler({
  param: z.object({ id: UserIdSchema }),
  query: z.object({
    max_results: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .default(100)
      .exactOptional(),
    pagination_token: PaginationTokenLongSchema.exactOptional(),
    'list.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
              'created_at',
              'description',
              'follower_count',
              'id',
              'member_count',
              'name',
              'owner_id',
              'private',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a List object.',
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
      })
      .exactOptional(),
    expansions: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.literal('owner_id'))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description:
          'The list of fields you can expand for a [List](#List) object. If the field has an ID, it can be expanded into a full object.',
        examples: [['owner_id']],
      })
      .exactOptional(),
    'user.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a User object.',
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
      })
      .exactOptional(),
  }),
  response: Get2UsersIdFollowedListsResponseSchema,
})

export const post2UsersIdFollowedListsHandler = defineHandler({
  param: z.object({ id: UserIdMatchesAuthenticatedUserSchema }),
  json: ListFollowedRequestSchema,
  response: ListFollowedResponseSchema,
})

export const delete2UsersIdFollowedListsListIdHandler = defineHandler({
  param: z.object({ id: UserIdMatchesAuthenticatedUserSchema, list_id: ListIdSchema }),
  response: ListFollowedResponseSchema,
})

export const get2UsersIdFollowersHandler = defineHandler({
  param: z.object({ id: UserIdSchema }),
  query: z.object({
    max_results: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(1000),
      )
      .exactOptional(),
    pagination_token: PaginationToken32Schema.exactOptional(),
    'user.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a User object.',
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
      })
      .exactOptional(),
    expansions: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.literal('pinned_tweet_id'))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description:
          'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
        examples: [['pinned_tweet_id']],
      })
      .exactOptional(),
    'tweet.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a Tweet object.',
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
      })
      .exactOptional(),
  }),
  response: Get2UsersIdFollowersResponseSchema,
})

export const get2UsersIdFollowingHandler = defineHandler({
  param: z.object({ id: UserIdSchema }),
  query: z.object({
    max_results: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(1000),
      )
      .exactOptional(),
    pagination_token: PaginationToken32Schema.exactOptional(),
    'user.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a User object.',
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
      })
      .exactOptional(),
    expansions: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.literal('pinned_tweet_id'))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description:
          'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
        examples: [['pinned_tweet_id']],
      })
      .exactOptional(),
    'tweet.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a Tweet object.',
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
      })
      .exactOptional(),
  }),
  response: Get2UsersIdFollowingResponseSchema,
})

export const post2UsersIdFollowingHandler = defineHandler({
  param: z.object({ id: UserIdMatchesAuthenticatedUserSchema }),
  json: UsersFollowingCreateRequestSchema,
  response: UsersFollowingCreateResponseSchema,
})

export const get2UsersIdLikedTweetsHandler = defineHandler({
  param: z.object({ id: UserIdSchema }),
  query: z.object({
    max_results: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(5).max(100),
      )
      .exactOptional(),
    pagination_token: PaginationToken36Schema.exactOptional(),
    'tweet.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a Tweet object.',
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
      })
      .exactOptional(),
    expansions: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description:
          'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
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
      })
      .exactOptional(),
    'media.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a Media object.',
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
      })
      .exactOptional(),
    'poll.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.enum(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a Poll object.',
        examples: [['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']],
      })
      .exactOptional(),
    'user.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a User object.',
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
      })
      .exactOptional(),
    'place.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
              'contained_within',
              'country',
              'country_code',
              'full_name',
              'geo',
              'id',
              'name',
              'place_type',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a Place object.',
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
      })
      .exactOptional(),
  }),
  response: Get2UsersIdLikedTweetsResponseSchema,
})

export const post2UsersIdLikesHandler = defineHandler({
  param: z.object({ id: UserIdMatchesAuthenticatedUserSchema }),
  json: UsersLikesCreateRequestSchema,
  response: UsersLikesCreateResponseSchema,
})

export const delete2UsersIdLikesTweetIdHandler = defineHandler({
  param: z.object({ id: UserIdMatchesAuthenticatedUserSchema, tweet_id: TweetIdSchema }),
  response: UsersLikesDeleteResponseSchema,
})

export const get2UsersIdListMembershipsHandler = defineHandler({
  param: z.object({ id: UserIdSchema }),
  query: z.object({
    max_results: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .default(100)
      .exactOptional(),
    pagination_token: PaginationTokenLongSchema.exactOptional(),
    'list.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
              'created_at',
              'description',
              'follower_count',
              'id',
              'member_count',
              'name',
              'owner_id',
              'private',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a List object.',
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
      })
      .exactOptional(),
    expansions: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.literal('owner_id'))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description:
          'The list of fields you can expand for a [List](#List) object. If the field has an ID, it can be expanded into a full object.',
        examples: [['owner_id']],
      })
      .exactOptional(),
    'user.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a User object.',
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
      })
      .exactOptional(),
  }),
  response: Get2UsersIdListMembershipsResponseSchema,
})

export const get2UsersIdMentionsHandler = defineHandler({
  param: z.object({ id: UserIdSchema }),
  query: z.object({
    since_id: TweetIdSchema.exactOptional(),
    until_id: TweetIdSchema.exactOptional(),
    max_results: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(5).max(100),
      )
      .exactOptional(),
    pagination_token: PaginationToken36Schema.exactOptional(),
    start_time: z.iso.datetime({ offset: true }).exactOptional(),
    end_time: z.iso.datetime({ offset: true }).exactOptional(),
    'tweet.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a Tweet object.',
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
      })
      .exactOptional(),
    expansions: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description:
          'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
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
      })
      .exactOptional(),
    'media.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a Media object.',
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
      })
      .exactOptional(),
    'poll.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.enum(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a Poll object.',
        examples: [['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']],
      })
      .exactOptional(),
    'user.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a User object.',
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
      })
      .exactOptional(),
    'place.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
              'contained_within',
              'country',
              'country_code',
              'full_name',
              'geo',
              'id',
              'name',
              'place_type',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a Place object.',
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
      })
      .exactOptional(),
  }),
  response: Get2UsersIdMentionsResponseSchema,
})

export const get2UsersIdMutingHandler = defineHandler({
  param: z.object({ id: UserIdMatchesAuthenticatedUserSchema }),
  query: z.object({
    max_results: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(1000),
      )
      .default(100)
      .exactOptional(),
    pagination_token: PaginationTokenLongSchema.exactOptional(),
    'user.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a User object.',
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
      })
      .exactOptional(),
    expansions: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.literal('pinned_tweet_id'))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description:
          'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
        examples: [['pinned_tweet_id']],
      })
      .exactOptional(),
    'tweet.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a Tweet object.',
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
      })
      .exactOptional(),
  }),
  response: Get2UsersIdMutingResponseSchema,
})

export const post2UsersIdMutingHandler = defineHandler({
  param: z.object({ id: UserIdMatchesAuthenticatedUserSchema }),
  json: MuteUserRequestSchema,
  response: MuteUserMutationResponseSchema,
})

export const get2UsersIdOwnedListsHandler = defineHandler({
  param: z.object({ id: UserIdSchema }),
  query: z.object({
    max_results: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .default(100)
      .exactOptional(),
    pagination_token: PaginationTokenLongSchema.exactOptional(),
    'list.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
              'created_at',
              'description',
              'follower_count',
              'id',
              'member_count',
              'name',
              'owner_id',
              'private',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a List object.',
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
      })
      .exactOptional(),
    expansions: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.literal('owner_id'))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description:
          'The list of fields you can expand for a [List](#List) object. If the field has an ID, it can be expanded into a full object.',
        examples: [['owner_id']],
      })
      .exactOptional(),
    'user.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a User object.',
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
      })
      .exactOptional(),
  }),
  response: Get2UsersIdOwnedListsResponseSchema,
})

export const get2UsersIdPinnedListsHandler = defineHandler({
  param: z.object({ id: UserIdMatchesAuthenticatedUserSchema }),
  query: z.object({
    'list.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
              'created_at',
              'description',
              'follower_count',
              'id',
              'member_count',
              'name',
              'owner_id',
              'private',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a List object.',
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
      })
      .exactOptional(),
    expansions: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.literal('owner_id'))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description:
          'The list of fields you can expand for a [List](#List) object. If the field has an ID, it can be expanded into a full object.',
        examples: [['owner_id']],
      })
      .exactOptional(),
    'user.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a User object.',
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
      })
      .exactOptional(),
  }),
  response: Get2UsersIdPinnedListsResponseSchema,
})

export const post2UsersIdPinnedListsHandler = defineHandler({
  param: z.object({ id: UserIdMatchesAuthenticatedUserSchema }),
  json: ListPinnedRequestSchema,
  response: ListPinnedResponseSchema,
})

export const delete2UsersIdPinnedListsListIdHandler = defineHandler({
  param: z.object({ id: UserIdMatchesAuthenticatedUserSchema, list_id: ListIdSchema }),
  response: ListUnpinResponseSchema,
})

export const post2UsersIdRetweetsHandler = defineHandler({
  param: z.object({ id: UserIdMatchesAuthenticatedUserSchema }),
  json: UsersRetweetsCreateRequestSchema,
  response: UsersRetweetsCreateResponseSchema,
})

export const delete2UsersIdRetweetsSourceTweetIdHandler = defineHandler({
  param: z.object({ id: UserIdMatchesAuthenticatedUserSchema, source_tweet_id: TweetIdSchema }),
  response: UsersRetweetsDeleteResponseSchema,
})

export const get2UsersIdTimelinesReverseChronologicalHandler = defineHandler({
  param: z.object({ id: UserIdMatchesAuthenticatedUserSchema }),
  query: z.object({
    since_id: TweetIdSchema.exactOptional(),
    until_id: TweetIdSchema.exactOptional(),
    max_results: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(1).max(100),
      )
      .exactOptional(),
    pagination_token: PaginationToken36Schema.exactOptional(),
    exclude: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z.array(z.enum(['replies', 'retweets'])).refine((val) => new Set(val).size === val.length),
      )
      .meta({ examples: [['replies', 'retweets']] })
      .exactOptional(),
    start_time: z.iso.datetime({ offset: true }).exactOptional(),
    end_time: z.iso.datetime({ offset: true }).exactOptional(),
    'tweet.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a Tweet object.',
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
      })
      .exactOptional(),
    expansions: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description:
          'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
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
      })
      .exactOptional(),
    'media.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a Media object.',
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
      })
      .exactOptional(),
    'poll.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.enum(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a Poll object.',
        examples: [['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']],
      })
      .exactOptional(),
    'user.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a User object.',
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
      })
      .exactOptional(),
    'place.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
              'contained_within',
              'country',
              'country_code',
              'full_name',
              'geo',
              'id',
              'name',
              'place_type',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a Place object.',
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
      })
      .exactOptional(),
  }),
  response: Get2UsersIdTimelinesReverseChronologicalResponseSchema,
})

export const get2UsersIdTweetsHandler = defineHandler({
  param: z.object({ id: UserIdSchema }),
  query: z.object({
    since_id: TweetIdSchema.exactOptional(),
    until_id: TweetIdSchema.exactOptional(),
    max_results: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32().min(5).max(100),
      )
      .exactOptional(),
    pagination_token: PaginationToken36Schema.exactOptional(),
    exclude: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.enum(['replies', 'retweets']))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({ examples: [['replies', 'retweets']] })
      .exactOptional(),
    start_time: z.iso.datetime({ offset: true }).exactOptional(),
    end_time: z.iso.datetime({ offset: true }).exactOptional(),
    'tweet.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a Tweet object.',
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
      })
      .exactOptional(),
    expansions: z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description:
          'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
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
      })
      .exactOptional(),
    'media.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a Media object.',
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
      })
      .exactOptional(),
    'poll.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(z.enum(['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']))
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a Poll object.',
        examples: [['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']],
      })
      .exactOptional(),
    'user.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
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
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a User object.',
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
      })
      .exactOptional(),
    'place.fields': z
      .preprocess(
        (val) => (val === undefined || Array.isArray(val) ? val : [val]),
        z
          .array(
            z.enum([
              'contained_within',
              'country',
              'country_code',
              'full_name',
              'geo',
              'id',
              'name',
              'place_type',
            ]),
          )
          .min(1)
          .refine((val) => new Set(val).size === val.length),
      )
      .meta({
        description: 'The fields available for a Place object.',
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
      })
      .exactOptional(),
  }),
  response: Get2UsersIdTweetsResponseSchema,
})

export const delete2UsersSourceUserIdBlockingTargetUserIdHandler = defineHandler({
  param: z.object({
    source_user_id: UserIdMatchesAuthenticatedUserSchema,
    target_user_id: UserIdSchema,
  }),
  response: BlockUserMutationResponseSchema,
})

export const delete2UsersSourceUserIdFollowingTargetUserIdHandler = defineHandler({
  param: z.object({
    source_user_id: UserIdMatchesAuthenticatedUserSchema,
    target_user_id: UserIdSchema,
  }),
  response: UsersFollowingDeleteResponseSchema,
})

export const delete2UsersSourceUserIdMutingTargetUserIdHandler = defineHandler({
  param: z.object({
    source_user_id: UserIdMatchesAuthenticatedUserSchema,
    target_user_id: UserIdSchema,
  }),
  response: MuteUserMutationResponseSchema,
})
