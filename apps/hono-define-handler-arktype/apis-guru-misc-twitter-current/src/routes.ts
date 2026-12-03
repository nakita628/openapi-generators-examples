import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const RuleTagSchema = type('string').describe(
  'A tag meant for the labeling of user provided rules.',
)

export type RuleTag = typeof RuleTagSchema.infer

export const RuleValueSchema = type('string').describe('The filterlang value of the rule.')

export type RuleValue = typeof RuleValueSchema.infer

export const RuleNoIdSchema = type({ 'tag?': RuleTagSchema, value: RuleValueSchema }).describe(
  'A user-provided stream filtering rule.',
)

export type RuleNoId = typeof RuleNoIdSchema.infer

export const AddRulesRequestSchema = type({ add: type(RuleNoIdSchema).array() }).describe(
  'A request to add a user-specified stream filtering rule.',
)

export type AddRulesRequest = typeof AddRulesRequestSchema.infer

export const RuleIdSchema = type('string')
  .and(/^[0-9]{1,19}$/)
  .describe('Unique identifier of this rule.')

export type RuleId = typeof RuleIdSchema.infer

export const DeleteRulesRequestSchema = type({
  delete: type({
    'ids?': type(RuleIdSchema)
      .array()
      .describe('IDs of all deleted user-specified stream filtering rules.'),
    'values?': type(RuleValueSchema)
      .array()
      .describe('Values of all deleted user-specified stream filtering rules.'),
  }).describe('IDs and values of all deleted user-specified stream filtering rules.'),
}).describe('A response from deleting user-specified stream filtering rules.')

export type DeleteRulesRequest = typeof DeleteRulesRequestSchema.infer

export const AddOrDeleteRulesRequestSchema =
  type(AddRulesRequestSchema).or(DeleteRulesRequestSchema)

export type AddOrDeleteRulesRequest = typeof AddOrDeleteRulesRequestSchema.infer

export const RuleSchema = type({
  'id?': RuleIdSchema,
  'tag?': RuleTagSchema,
  value: RuleValueSchema,
}).describe('A user-provided stream filtering rule.')

export type Rule = typeof RuleSchema.infer

export const ProblemSchema = type({
  'detail?': 'string',
  'status?': 'number.integer',
  title: 'string',
  type: 'string',
}).describe(
  'An HTTP Problem Details object, as defined in IETF RFC 7807 (https://tools.ietf.org/html/rfc7807).',
)

export type Problem = typeof ProblemSchema.infer

export const NextTokenSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .describe('The next token.')

export type NextToken = typeof NextTokenSchema.infer

export const RulesRequestSummarySchema = type(
  type({
    created: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'Number of user-specified stream filtering rules that were created.',
    ),
    invalid: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'Number of invalid user-specified stream filtering rules.',
    ),
    not_created: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'Number of user-specified stream filtering rules that were not created.',
    ),
    valid: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'Number of valid user-specified stream filtering rules.',
    ),
  }).describe('A summary of the results of the addition of user-specified stream filtering rules.'),
).or(
  type({
    deleted: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'Number of user-specified stream filtering rules that were deleted.',
    ),
    not_deleted: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'Number of user-specified stream filtering rules that were not deleted.',
    ),
  }),
)

export type RulesRequestSummary = typeof RulesRequestSummarySchema.infer

export const RulesResponseMetadataSchema = type({
  'next_token?': NextTokenSchema,
  'result_count?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'Number of Rules in result set.',
  ),
  sent: 'string',
  'summary?': RulesRequestSummarySchema,
})

export type RulesResponseMetadata = typeof RulesResponseMetadataSchema.infer

export const AddOrDeleteRulesResponseSchema = type({
  'data?': type(RuleSchema)
    .array()
    .describe('All user-specified stream filtering rules that were created.'),
  'errors?': type(type(ProblemSchema).array()).and(type('unknown[] >= 1')),
  meta: RulesResponseMetadataSchema,
}).describe('A response from modifying user-specified stream filtering rules.')

export type AddOrDeleteRulesResponse = typeof AddOrDeleteRulesResponseSchema.infer

export const AggregateSchema = type(
  'number.integer >= -2147483648 & number.integer <= 2147483647',
).describe('The sum of results returned in this response.')

export type Aggregate = typeof AggregateSchema.infer

export const MediaHeightSchema = type('number.integer >= 0').describe(
  'The height of the media in pixels.',
)

export type MediaHeight = typeof MediaHeightSchema.infer

export const MediaKeySchema = type('string')
  .and(/^([0-9]+)_([0-9]+)$/)
  .describe('The Media Key identifier for this attachment.')

export type MediaKey = typeof MediaKeySchema.infer

export const MediaWidthSchema = type('number.integer >= 0').describe(
  'The width of the media in pixels.',
)

export type MediaWidth = typeof MediaWidthSchema.infer

export const MediaSchema = type({
  'height?': MediaHeightSchema,
  'media_key?': MediaKeySchema,
  type: 'string',
  'width?': MediaWidthSchema,
})

export type Media = typeof MediaSchema.infer

export const VariantSchema = type({
  'bit_rate?': type('number.integer').describe('The bit rate of the media.'),
  'content_type?': type('string').describe('The content type of the media.'),
  'url?': type('string.url').describe('The url to the media.'),
})

export type Variant = typeof VariantSchema.infer

export const VariantsSchema = type(VariantSchema)
  .array()
  .describe('An array of all available variants of the media.')

export type Variants = typeof VariantsSchema.infer

export const AnimatedGifSchema = type(MediaSchema).and(
  type({ 'preview_image_url?': 'string.url', 'variants?': VariantsSchema }),
)

export type AnimatedGif = typeof AnimatedGifSchema.infer

export const BlockUserMutationResponseSchema = type({
  'data?': type({ 'blocking?': 'boolean' }),
  'errors?': type(type(ProblemSchema).array()).and(type('unknown[] >= 1')),
})

export type BlockUserMutationResponse = typeof BlockUserMutationResponseSchema.infer

export const UserIdSchema = type('string')
  .and(/^[0-9]{1,19}$/)
  .describe(
    'Unique identifier of this User. This is returned as a string in order to avoid complications with languages and tools that cannot handle large integers.',
  )

export type UserId = typeof UserIdSchema.infer

export const BlockUserRequestSchema = type({ target_user_id: UserIdSchema })

export type BlockUserRequest = typeof BlockUserRequestSchema.infer

export const TweetIdSchema = type('string')
  .and(/^[0-9]{1,19}$/)
  .describe(
    'Unique identifier of this Tweet. This is returned as a string in order to avoid complications with languages and tools that cannot handle large integers.',
  )

export type TweetId = typeof TweetIdSchema.infer

export const BookmarkAddRequestSchema = type({ tweet_id: TweetIdSchema })

export type BookmarkAddRequest = typeof BookmarkAddRequestSchema.infer

export const BookmarkMutationResponseSchema = type({
  'data?': type({ 'bookmarked?': 'boolean' }),
  'errors?': type(type(ProblemSchema).array()).and(type('unknown[] >= 1')),
})

export type BookmarkMutationResponse = typeof BookmarkMutationResponseSchema.infer

export const EntityIndicesInclusiveExclusiveSchema = type({
  end: type('number.integer >= 0').describe(
    'Index (zero-based) at which position this entity ends.  The index is exclusive.',
  ),
  start: type('number.integer >= 0').describe(
    'Index (zero-based) at which position this entity starts.  The index is inclusive.',
  ),
}).describe(
  'Represent a boundary range (start and end index) for a recognized entity (for example a hashtag or a mention). `start` must be smaller than `end`.  The start index is inclusive, the end index is exclusive.',
)

export type EntityIndicesInclusiveExclusive = typeof EntityIndicesInclusiveExclusiveSchema.infer

export const CashtagFieldsSchema = type({ tag: 'string' }).describe(
  'Represent the portion of text recognized as a Cashtag, and its start and end position within the text.',
)

export type CashtagFields = typeof CashtagFieldsSchema.infer

export const CashtagEntitySchema = type(EntityIndicesInclusiveExclusiveSchema).and(
  CashtagFieldsSchema,
)

export type CashtagEntity = typeof CashtagEntitySchema.infer

export const ClientDisconnectedProblemSchema = ProblemSchema.describe('Your client has gone away.')

export type ClientDisconnectedProblem = typeof ClientDisconnectedProblemSchema.infer

export const ClientForbiddenProblemSchema = type(ProblemSchema)
  .and(
    type({
      'reason?': "'official-client-forbidden' | 'client-not-enrolled'",
      'registration_url?': 'string.url',
    }),
  )
  .describe('A problem that indicates your client is forbidden from making this request.')

export type ClientForbiddenProblem = typeof ClientForbiddenProblemSchema.infer

export const CreatedAtSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).describe('Creation time of the compliance job.')

export type CreatedAt = typeof CreatedAtSchema.infer

export const DownloadExpirationSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).describe('Expiration time of the download URL.')

export type DownloadExpiration = typeof DownloadExpirationSchema.infer

export const DownloadUrlSchema = type('string.url').describe(
  'URL from which the user will retrieve their compliance results.',
)

export type DownloadUrl = typeof DownloadUrlSchema.infer

export const JobIdSchema = type('string')
  .and(/^[0-9]{1,19}$/)
  .describe('Compliance Job ID.')

export type JobId = typeof JobIdSchema.infer

export const ComplianceJobNameSchema = type('string')
  .narrow((data, ctx) => [...data].length <= 64 || ctx.mustBe('at most 64 characters'))
  .describe('User-provided name for a compliance job.')

export type ComplianceJobName = typeof ComplianceJobNameSchema.infer

export const ComplianceJobStatusSchema = type(
  "'created' | 'in_progress' | 'failed' | 'complete' | 'expired'",
).describe('Status of a compliance job.')

export type ComplianceJobStatus = typeof ComplianceJobStatusSchema.infer

export const ComplianceJobTypeSchema = type("'tweets' | 'users'").describe(
  'Type of compliance job to list.',
)

export type ComplianceJobType = typeof ComplianceJobTypeSchema.infer

export const UploadExpirationSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).describe('Expiration time of the upload URL.')

export type UploadExpiration = typeof UploadExpirationSchema.infer

export const UploadUrlSchema = type('string.url').describe(
  'URL to which the user will upload their Tweet or user IDs.',
)

export type UploadUrl = typeof UploadUrlSchema.infer

export const ComplianceJobSchema = type({
  created_at: CreatedAtSchema,
  download_expires_at: DownloadExpirationSchema,
  download_url: DownloadUrlSchema,
  id: JobIdSchema,
  'name?': ComplianceJobNameSchema,
  status: ComplianceJobStatusSchema,
  type: ComplianceJobTypeSchema,
  upload_expires_at: UploadExpirationSchema,
  upload_url: UploadUrlSchema,
})

export type ComplianceJob = typeof ComplianceJobSchema.infer

export const ConflictProblemSchema = ProblemSchema.describe(
  'You cannot create a new job if one is already in progress.',
)

export type ConflictProblem = typeof ConflictProblemSchema.infer

export const ConnectionExceptionProblemSchema = type(ProblemSchema)
  .and(
    type({
      'connection_issue?':
        "'TooManyConnections' | 'ProvisioningSubscription' | 'RuleConfigurationIssue' | 'RulesInvalidIssue'",
    }),
  )
  .describe('A problem that indicates something is wrong with the connection.')

export type ConnectionExceptionProblem = typeof ConnectionExceptionProblemSchema.infer

export const ContextAnnotationDomainFieldsSchema = type({
  'description?': type('string').describe('Description of the context annotation domain.'),
  id: type('string')
    .and(/^[0-9]{1,19}$/)
    .describe('The unique id for a context annotation domain.'),
  'name?': type('string').describe('Name of the context annotation domain.'),
}).describe('Represents the data for the context annotation domain.')

export type ContextAnnotationDomainFields = typeof ContextAnnotationDomainFieldsSchema.infer

export const ContextAnnotationEntityFieldsSchema = type({
  'description?': type('string').describe('Description of the context annotation entity.'),
  id: type('string')
    .and(/^[0-9]{1,19}$/)
    .describe('The unique id for a context annotation entity.'),
  'name?': type('string').describe('Name of the context annotation entity.'),
}).describe('Represents the data for the context annotation entity.')

export type ContextAnnotationEntityFields = typeof ContextAnnotationEntityFieldsSchema.infer

export const ContextAnnotationSchema = type({
  domain: ContextAnnotationDomainFieldsSchema,
  entity: ContextAnnotationEntityFieldsSchema,
}).describe('Annotation inferred from the Tweet text.')

export type ContextAnnotation = typeof ContextAnnotationSchema.infer

export const CountryCodeSchema = type('string')
  .and(/^[A-Z]{2}$/)
  .describe('A two-letter ISO 3166-1 alpha-2 country code.')

export type CountryCode = typeof CountryCodeSchema.infer

export const MediaIdSchema = type('string')
  .and(/^[0-9]{1,19}$/)
  .describe('The unique identifier of this Media.')

export type MediaId = typeof MediaIdSchema.infer

export const DmMediaAttachmentSchema = type({ media_id: MediaIdSchema })

export type DmMediaAttachment = typeof DmMediaAttachmentSchema.infer

export const DmAttachmentsSchema = type(DmMediaAttachmentSchema)
  .array()
  .describe('Attachments to a DM Event.')

export type DmAttachments = typeof DmAttachmentsSchema.infer

export const CreateAttachmentsMessageRequestSchema = type({
  attachments: DmAttachmentsSchema,
  'text?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Text of the message.'),
})

export type CreateAttachmentsMessageRequest = typeof CreateAttachmentsMessageRequestSchema.infer

export const CreateComplianceJobRequestSchema = type({
  'name?': ComplianceJobNameSchema,
  'resumable?': type('boolean').describe(
    'If true, this endpoint will return a pre-signed URL with resumable uploads enabled.',
  ),
  type: type("'tweets' | 'users'").describe('Type of compliance job to list.'),
}).describe('A request to create a new batch compliance job.')

export type CreateComplianceJobRequest = typeof CreateComplianceJobRequestSchema.infer

export const CreateComplianceJobResponseSchema = type({
  'data?': ComplianceJobSchema,
  'errors?': type(type(ProblemSchema).array()).and(type('unknown[] >= 1')),
})

export type CreateComplianceJobResponse = typeof CreateComplianceJobResponseSchema.infer

export const CreateTextMessageRequestSchema = type({
  'attachments?': DmAttachmentsSchema,
  text: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .describe('Text of the message.'),
})

export type CreateTextMessageRequest = typeof CreateTextMessageRequestSchema.infer

export const CreateMessageRequestSchema = type(CreateTextMessageRequestSchema).or(
  CreateAttachmentsMessageRequestSchema,
)

export type CreateMessageRequest = typeof CreateMessageRequestSchema.infer

export const DmParticipantsSchema = type(type(UserIdSchema).array())
  .and(type('2 <= unknown[] <= 49'))
  .describe('Participants for the DM Conversation.')

export type DmParticipants = typeof DmParticipantsSchema.infer

export const CreateDmConversationRequestSchema = type({
  conversation_type: type("'Group'").describe('The conversation type that is being created.'),
  message: CreateMessageRequestSchema,
  participant_ids: DmParticipantsSchema,
  '+': 'reject',
})

export type CreateDmConversationRequest = typeof CreateDmConversationRequestSchema.infer

export const DmConversationIdSchema = type('string')
  .and(/^([0-9]{1,19}-[0-9]{1,19}|[0-9]{15,19})$/)
  .describe(
    "Unique identifier of a DM conversation. This can either be a numeric string, or a pair of numeric strings separated by a '-' character in the case of one-on-one DM Conversations.",
  )

export type DmConversationId = typeof DmConversationIdSchema.infer

export const DmEventIdSchema = type('string')
  .and(/^[0-9]{1,19}$/)
  .describe('Unique identifier of a DM Event.')

export type DmEventId = typeof DmEventIdSchema.infer

export const CreateDmEventResponseSchema = type({
  'data?': type({ dm_conversation_id: DmConversationIdSchema, dm_event_id: DmEventIdSchema }),
  'errors?': type(type(ProblemSchema).array()).and(type('unknown[] >= 1')),
})

export type CreateDmEventResponse = typeof CreateDmEventResponseSchema.infer

export const DisallowedResourceProblemSchema = type(ProblemSchema)
  .and(
    type({
      resource_id: 'string',
      resource_type: "'user' | 'tweet' | 'media' | 'list' | 'space'",
      section: "'data' | 'includes'",
    }),
  )
  .describe(
    'A problem that indicates that the resource requested violates the precepts of this API.',
  )

export type DisallowedResourceProblem = typeof DisallowedResourceProblemSchema.infer

export const DmEventSchema = type({
  'attachments?': type({
    'card_ids?': type('string[]')
      .and(type('unknown[] >= 1'))
      .describe('A list of card IDs (if cards are attached).'),
    'media_keys?': type(type(MediaKeySchema).array())
      .and(type('unknown[] >= 1'))
      .describe(
        'A list of Media Keys for each one of the media attachments (if media are attached).',
      ),
  }).describe('Specifies the type of attachments (if any) present in this DM.'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'dm_conversation_id?': DmConversationIdSchema,
  event_type: 'string',
  id: DmEventIdSchema,
  'participant_ids?': type(type(UserIdSchema).array())
    .and(type('unknown[] >= 1'))
    .describe('A list of participants for a ParticipantsJoin or ParticipantsLeave event_type.'),
  'referenced_tweets?': type(type(type({ id: TweetIdSchema })).array())
    .and(type('unknown[] >= 1'))
    .describe('A list of Tweets this DM refers to.'),
  'sender_id?': UserIdSchema,
  'text?': 'string',
})

export type DmEvent = typeof DmEventSchema.infer

export const DuplicateRuleProblemSchema = type(ProblemSchema)
  .and(type({ 'id?': 'string', 'value?': 'string' }))
  .describe('The rule you have submitted is a duplicate.')

export type DuplicateRuleProblem = typeof DuplicateRuleProblemSchema.infer

export const EndSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).describe('The end time of the bucket.')

export type End = typeof EndSchema.infer

export const EntityIndicesInclusiveInclusiveSchema = type({
  end: type('number.integer >= 0').describe(
    'Index (zero-based) at which position this entity ends.  The index is inclusive.',
  ),
  start: type('number.integer >= 0').describe(
    'Index (zero-based) at which position this entity starts.  The index is inclusive.',
  ),
}).describe(
  'Represent a boundary range (start and end index) for a recognized entity (for example a hashtag or a mention). `start` must be smaller than `end`.  The start index is inclusive, the end index is inclusive.',
)

export type EntityIndicesInclusiveInclusive = typeof EntityIndicesInclusiveInclusiveSchema.infer

export const ErrorSchema = type({
  code: 'number.integer >= -2147483648 & number.integer <= 2147483647',
  message: 'string',
})

export type Error = typeof ErrorSchema.infer

export const PlaceIdSchema = type('string').describe('The identifier for this place.')

export type PlaceId = typeof PlaceIdSchema.infer

export const PositionSchema = type('number[]')
  .and(type('unknown[] == 2'))
  .describe(
    'A [GeoJson Position](https://tools.ietf.org/html/rfc7946#section-3.1.1) in the format `[longitude,latitude]`.',
  )

export type Position = typeof PositionSchema.infer

export const PointSchema = type({ coordinates: PositionSchema, type: "'Point'" }).describe(
  'A [GeoJson Point](https://tools.ietf.org/html/rfc7946#section-3.1.2) geometry object.',
)

export type Point = typeof PointSchema.infer

export const GeoSchema = type({
  bbox: type(type('number >= -180 & number <= 180').array()).and(type('unknown[] == 4')),
  'geometry?': PointSchema,
  properties: type({}),
  type: "'Feature'",
})

export type Geo = typeof GeoSchema.infer

export const PlaceTypeSchema = type(
  "'poi' | 'neighborhood' | 'city' | 'admin' | 'country' | 'unknown'",
)

export type PlaceType = typeof PlaceTypeSchema.infer

export const PlaceSchema = type({
  'contained_within?': type(type(PlaceIdSchema).array()).and(type('unknown[] >= 1')),
  'country?': type('string').describe('The full name of the county in which this place exists.'),
  'country_code?': CountryCodeSchema,
  full_name: type('string').describe('The full name of this place.'),
  'geo?': GeoSchema,
  id: PlaceIdSchema,
  'name?': type('string').describe('The human readable name of this place.'),
  'place_type?': PlaceTypeSchema,
})

export type Place = typeof PlaceSchema.infer

export const PollIdSchema = type('string')
  .and(/^[0-9]{1,19}$/)
  .describe('Unique identifier of this poll.')

export type PollId = typeof PollIdSchema.infer

export const PollOptionLabelSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters'))
  .describe('The text of a poll choice.')

export type PollOptionLabel = typeof PollOptionLabelSchema.infer

export const PollOptionSchema = type({
  label: PollOptionLabelSchema,
  position: type('number.integer').describe('Position of this choice in the poll.'),
  votes: type('number.integer').describe('Number of users who voted for this choice.'),
}).describe('Describes a choice in a Poll object.')

export type PollOption = typeof PollOptionSchema.infer

export const PollSchema = type({
  'duration_minutes?':
    'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 5 & number.integer <= 10080',
  'end_datetime?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  id: PollIdSchema,
  options: type(type(PollOptionSchema).array()).and(type('2 <= unknown[] <= 4')),
  'voting_status?': "'open' | 'closed'",
}).describe('Represent a Poll attached to a Tweet.')

export type Poll = typeof PollSchema.infer

export const TopicIdSchema = type('string').describe('Unique identifier of this Topic.')

export type TopicId = typeof TopicIdSchema.infer

export const TopicSchema = type({
  'description?': type('string').describe('The description of the given topic.'),
  id: TopicIdSchema,
  name: type('string').describe('The name of the given topic.'),
}).describe('The topic of a Space, as selected by its creator.')

export type Topic = typeof TopicSchema.infer

export const HashtagFieldsSchema = type({
  tag: type('string').describe('The text of the Hashtag.'),
}).describe(
  'Represent the portion of text recognized as a Hashtag, and its start and end position within the text.',
)

export type HashtagFields = typeof HashtagFieldsSchema.infer

export const HashtagEntitySchema = type(EntityIndicesInclusiveExclusiveSchema).and(
  HashtagFieldsSchema,
)

export type HashtagEntity = typeof HashtagEntitySchema.infer

export const UserNameSchema = type('string')
  .and(/^[A-Za-z0-9_]{1,15}$/)
  .describe('The Twitter handle (screen name) of this user.')

export type UserName = typeof UserNameSchema.infer

export const MentionFieldsSchema = type({ 'id?': UserIdSchema, username: UserNameSchema }).describe(
  'Represent the portion of text recognized as a User mention, and its start and end position within the text.',
)

export type MentionFields = typeof MentionFieldsSchema.infer

export const MentionEntitySchema = type(EntityIndicesInclusiveExclusiveSchema).and(
  MentionFieldsSchema,
)

export type MentionEntity = typeof MentionEntitySchema.infer

export const UrlSchema = type('string.url').describe('A validly formatted URL.')

export type Url = typeof UrlSchema.infer

export const UrlImageSchema = type({
  'height?': MediaHeightSchema,
  'url?': UrlSchema,
  'width?': MediaWidthSchema,
}).describe('Represent the information for the URL image.')

export type UrlImage = typeof UrlImageSchema.infer

export const HttpStatusCodeSchema = type('number.integer >= 100 & number.integer <= 599').describe(
  'HTTP Status Code.',
)

export type HttpStatusCode = typeof HttpStatusCodeSchema.infer

export const UrlFieldsSchema = type({
  'description?': type('string').describe('Description of the URL landing page.'),
  'display_url?': type('string').describe('The URL as displayed in the Twitter client.'),
  'expanded_url?': UrlSchema,
  'images?': type(type(UrlImageSchema).array()).and(type('unknown[] >= 1')),
  'media_key?': MediaKeySchema,
  'status?': HttpStatusCodeSchema,
  'title?': type('string').describe('Title of the page the URL points to.'),
  'unwound_url?': type('string.url').describe('Fully resolved url.'),
  url: UrlSchema,
}).describe('Represent the portion of text recognized as a URL.')

export type UrlFields = typeof UrlFieldsSchema.infer

export const UrlEntitySchema = type(EntityIndicesInclusiveExclusiveSchema)
  .and(UrlFieldsSchema)
  .describe(
    'Represent the portion of text recognized as a URL, and its start and end position within the text.',
  )

export type UrlEntity = typeof UrlEntitySchema.infer

export const FullTextEntitiesSchema = type({
  'annotations?': type(
    type(
      type(EntityIndicesInclusiveInclusiveSchema)
        .and(
          type({
            'normalized_text?': type('string').describe('Text used to determine annotation.'),
            'probability?': type('number >= 0 & number <= 1').describe(
              'Confidence factor for annotation type.',
            ),
            'type?': type('string').describe('Annotation type.'),
          }).describe('Represents the data for the annotation.'),
        )
        .describe('Annotation for entities based on the Tweet text.'),
    ).array(),
  ).and(type('unknown[] >= 1')),
  'cashtags?': type(type(CashtagEntitySchema).array()).and(type('unknown[] >= 1')),
  'hashtags?': type(type(HashtagEntitySchema).array()).and(type('unknown[] >= 1')),
  'mentions?': type(type(MentionEntitySchema).array()).and(type('unknown[] >= 1')),
  'urls?': type(type(UrlEntitySchema).array()).and(type('unknown[] >= 1')),
})

export type FullTextEntities = typeof FullTextEntitiesSchema.infer

export const ReplySettingsSchema = type(
  "'everyone' | 'mentionedUsers' | 'following' | 'other'",
).describe(
  'Shows who can reply a Tweet. Fields returned are everyone, mentioned_users, and following.',
)

export type ReplySettings = typeof ReplySettingsSchema.infer

export const TweetTextSchema = type('string').describe('The content of the Tweet.')

export type TweetText = typeof TweetTextSchema.infer

export const TweetWithheldSchema = type({
  copyright: type('boolean').describe(
    'Indicates if the content is being withheld for on the basis of copyright infringement.',
  ),
  country_codes: type(type(CountryCodeSchema).array())
    .and(type('unknown[] >= 1'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('Provides a list of countries where this content is not available.'),
  'scope?': type("'tweet' | 'user'").describe(
    'Indicates whether the content being withheld is the `tweet` or a `user`.',
  ),
}).describe(
  'Indicates withholding details for [withheld content](https://help.twitter.com/en/rules-and-policies/tweet-withheld-by-country).',
)

export type TweetWithheld = typeof TweetWithheldSchema.infer

export const TweetSchema = type({
  'attachments?': type({
    'media_keys?': type(type(MediaKeySchema).array())
      .and(type('unknown[] >= 1'))
      .describe(
        'A list of Media Keys for each one of the media attachments (if media are attached).',
      ),
    'poll_ids?': type(type(PollIdSchema).array())
      .and(type('unknown[] >= 1'))
      .describe('A list of poll IDs (if polls are attached).'),
  }).describe('Specifies the type of attachments (if any) present in this Tweet.'),
  'author_id?': UserIdSchema,
  'context_annotations?': type(type(ContextAnnotationSchema).array()).and(type('unknown[] >= 1')),
  'conversation_id?': TweetIdSchema,
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Creation time of the Tweet.'),
  'edit_controls?': type({
    editable_until: type(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ).describe('Time when Tweet is no longer editable.'),
    edits_remaining: type('number.integer').describe('Number of times this Tweet can be edited.'),
    is_edit_eligible: type('boolean').describe('Indicates if this Tweet is eligible to be edited.'),
  }),
  edit_history_tweet_ids: type(type(TweetIdSchema).array())
    .and(type('unknown[] >= 1'))
    .describe('A list of Tweet Ids in this Tweet chain.'),
  'entities?': FullTextEntitiesSchema,
  'geo?': type({ 'coordinates?': PointSchema, 'place_id?': PlaceIdSchema }).describe(
    'The location tagged on the Tweet, if the user provided one.',
  ),
  id: TweetIdSchema,
  'in_reply_to_user_id?': UserIdSchema,
  'lang?': type('string').describe(
    'Language of the Tweet, if detected by Twitter. Returned as a BCP47 language tag.',
  ),
  'non_public_metrics?': type({
    'impression_count?': type(
      'number.integer >= -2147483648 & number.integer <= 2147483647',
    ).describe('Number of times this Tweet has been viewed.'),
  }).describe('Nonpublic engagement metrics for the Tweet at the time of the request.'),
  'organic_metrics?': type({
    impression_count: type('number.integer').describe(
      'Number of times this Tweet has been viewed.',
    ),
    like_count: type('number.integer').describe('Number of times this Tweet has been liked.'),
    reply_count: type('number.integer').describe('Number of times this Tweet has been replied to.'),
    retweet_count: type('number.integer').describe(
      'Number of times this Tweet has been Retweeted.',
    ),
  }).describe('Organic nonpublic engagement metrics for the Tweet at the time of the request.'),
  'possibly_sensitive?': type('boolean').describe(
    'Indicates if this Tweet contains URLs marked as sensitive, for example content suitable for mature audiences.',
  ),
  'promoted_metrics?': type({
    'impression_count?': type(
      'number.integer >= -2147483648 & number.integer <= 2147483647',
    ).describe('Number of times this Tweet has been viewed.'),
    'like_count?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'Number of times this Tweet has been liked.',
    ),
    'reply_count?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'Number of times this Tweet has been replied to.',
    ),
    'retweet_count?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'Number of times this Tweet has been Retweeted.',
    ),
  }).describe('Promoted nonpublic engagement metrics for the Tweet at the time of the request.'),
  'public_metrics?': type({
    impression_count: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
      'Number of times this Tweet has been viewed.',
    ),
    like_count: type('number.integer').describe('Number of times this Tweet has been liked.'),
    'quote_count?': type('number.integer').describe('Number of times this Tweet has been quoted.'),
    reply_count: type('number.integer').describe('Number of times this Tweet has been replied to.'),
    retweet_count: type('number.integer').describe(
      'Number of times this Tweet has been Retweeted.',
    ),
  }).describe('Engagement metrics for the Tweet at the time of the request.'),
  'referenced_tweets?': type(
    type(type({ id: TweetIdSchema, type: "'retweeted' | 'quoted' | 'replied_to'" })).array(),
  )
    .and(type('unknown[] >= 1'))
    .describe(
      'A list of Tweets this Tweet refers to. For example, if the parent Tweet is a Retweet, a Quoted Tweet or a Reply, it will include the related Tweet referenced to by its parent.',
    ),
  'reply_settings?': ReplySettingsSchema,
  'source?': type('string').describe('This is deprecated.'),
  text: TweetTextSchema,
  'withheld?': TweetWithheldSchema,
})

export type Tweet = typeof TweetSchema.infer

export const UserWithheldSchema = type({
  country_codes: type(type(CountryCodeSchema).array())
    .and(type('unknown[] >= 1'))
    .narrow((data: unknown[], ctx) => new Set(data).size === data.length)
    .describe('Provides a list of countries where this content is not available.'),
  'scope?': type("'user'").describe('Indicates that the content being withheld is a `user`.'),
}).describe(
  'Indicates withholding details for [withheld content](https://help.twitter.com/en/rules-and-policies/tweet-withheld-by-country).',
)

export type UserWithheld = typeof UserWithheldSchema.infer

export const UserSchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Creation time of this User.'),
  'description?': type('string').describe(
    "The text of this User's profile description (also known as bio), if the User provided one.",
  ),
  'entities?': type({
    'description?': FullTextEntitiesSchema,
    'url?': type({
      'urls?': type(type(UrlEntitySchema).array()).and(type('unknown[] >= 1')),
    }).describe(
      "Expanded details for the URL specified in the User's profile, with start and end indices.",
    ),
  }).describe("A list of metadata found in the User's profile description."),
  id: UserIdSchema,
  'location?': type('string').describe(
    "The location specified in the User's profile, if the User provided one. As this is a freeform value, it may not indicate a valid location, but it may be fuzzily evaluated when performing searches with location queries.",
  ),
  name: type('string').describe('The friendly name of this User, as shown on their profile.'),
  'pinned_tweet_id?': TweetIdSchema,
  'profile_image_url?': type('string.url').describe('The URL to the profile image for this User.'),
  'protected?': type('boolean').describe(
    "Indicates if this User has chosen to protect their Tweets (in other words, if this User's Tweets are private).",
  ),
  'public_metrics?': type({
    followers_count: type('number.integer').describe(
      'Number of Users who are following this User.',
    ),
    following_count: type('number.integer').describe('Number of Users this User is following.'),
    listed_count: type('number.integer').describe('The number of lists that include this User.'),
    tweet_count: type('number.integer').describe(
      'The number of Tweets (including Retweets) posted by this User.',
    ),
  }).describe('A list of metrics for this User.'),
  'url?': type('string').describe("The URL specified in the User's profile."),
  username: UserNameSchema,
  'verified?': type('boolean').describe('Indicate if this User is a verified Twitter User.'),
  'verified_type?': type('string').describe(
    'The Twitter Blue verified type of the user, eg: blue, government, business or none.',
  ),
  'withheld?': UserWithheldSchema,
}).describe('The Twitter User object.')

export type User = typeof UserSchema.infer

export const ExpansionsSchema = type({
  'media?': type(type(MediaSchema).array()).and(type('unknown[] >= 1')),
  'places?': type(type(PlaceSchema).array()).and(type('unknown[] >= 1')),
  'polls?': type(type(PollSchema).array()).and(type('unknown[] >= 1')),
  'topics?': type(type(TopicSchema).array()).and(type('unknown[] >= 1')),
  'tweets?': type(type(TweetSchema).array()).and(type('unknown[] >= 1')),
  'users?': type(type(UserSchema).array()).and(type('unknown[] >= 1')),
})

export type Expansions = typeof ExpansionsSchema.infer

export const FieldUnauthorizedProblemSchema = type(ProblemSchema)
  .and(
    type({
      field: 'string',
      resource_type: "'user' | 'tweet' | 'media' | 'list' | 'space'",
      section: "'data' | 'includes'",
    }),
  )
  .describe(
    'A problem that indicates that you are not allowed to see a particular field on a Tweet, User, etc.',
  )

export type FieldUnauthorizedProblem = typeof FieldUnauthorizedProblemSchema.infer

export const FilteredStreamingTweetResponseSchema = type({
  'data?': TweetSchema,
  'errors?': type(type(ProblemSchema).array()).and(type('unknown[] >= 1')),
  'includes?': ExpansionsSchema,
  'matching_rules?': type(type({ id: RuleIdSchema, 'tag?': RuleTagSchema }))
    .array()
    .describe('The list of rules which matched the Tweet'),
}).describe(
  'A Tweet or error that can be returned by the streaming Tweet API. The values returned with a successful streamed Tweet includes the user provided rules that the Tweet matched.',
)

export type FilteredStreamingTweetResponse = typeof FilteredStreamingTweetResponseSchema.infer

export const GenericProblemSchema = ProblemSchema.describe(
  'A generic problem with no additional information beyond that provided by the HTTP status code.',
)

export type GenericProblem = typeof GenericProblemSchema.infer

export const Get2ComplianceJobsIdResponseSchema = type({
  'data?': ComplianceJobSchema,
  'errors?': type(type(ProblemSchema).array()).and(type('unknown[] >= 1')),
})

export type Get2ComplianceJobsIdResponse = typeof Get2ComplianceJobsIdResponseSchema.infer

export const ResultCountSchema = type(
  'number.integer >= -2147483648 & number.integer <= 2147483647',
).describe('The number of results returned in this response.')

export type ResultCount = typeof ResultCountSchema.infer

export const Get2ComplianceJobsResponseSchema = type({
  'data?': type(type(ComplianceJobSchema).array()).and(type('unknown[] >= 1')),
  'errors?': type(type(ProblemSchema).array()).and(type('unknown[] >= 1')),
  'meta?': type({ 'result_count?': ResultCountSchema }),
})

export type Get2ComplianceJobsResponse = typeof Get2ComplianceJobsResponseSchema.infer

export const PreviousTokenSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .describe('The previous token.')

export type PreviousToken = typeof PreviousTokenSchema.infer

export const Get2DmConversationsIdDmEventsResponseSchema = type({
  'data?': type(type(DmEventSchema).array()).and(type('unknown[] >= 1')),
  'errors?': type(type(ProblemSchema).array()).and(type('unknown[] >= 1')),
  'includes?': ExpansionsSchema,
  'meta?': type({
    'next_token?': NextTokenSchema,
    'previous_token?': PreviousTokenSchema,
    'result_count?': ResultCountSchema,
  }),
})

export type Get2DmConversationsIdDmEventsResponse =
  typeof Get2DmConversationsIdDmEventsResponseSchema.infer

export const Get2DmConversationsWithParticipantIdDmEventsResponseSchema = type({
  'data?': type(type(DmEventSchema).array()).and(type('unknown[] >= 1')),
  'errors?': type(type(ProblemSchema).array()).and(type('unknown[] >= 1')),
  'includes?': ExpansionsSchema,
  'meta?': type({
    'next_token?': NextTokenSchema,
    'previous_token?': PreviousTokenSchema,
    'result_count?': ResultCountSchema,
  }),
})

export type Get2DmConversationsWithParticipantIdDmEventsResponse =
  typeof Get2DmConversationsWithParticipantIdDmEventsResponseSchema.infer

export const Get2DmEventsResponseSchema = type({
  'data?': type(type(DmEventSchema).array()).and(type('unknown[] >= 1')),
  'errors?': type(type(ProblemSchema).array()).and(type('unknown[] >= 1')),
  'includes?': ExpansionsSchema,
  'meta?': type({
    'next_token?': NextTokenSchema,
    'previous_token?': PreviousTokenSchema,
    'result_count?': ResultCountSchema,
  }),
})

export type Get2DmEventsResponse = typeof Get2DmEventsResponseSchema.infer

export const Get2ListsIdFollowersResponseSchema = type({
  'data?': type(type(UserSchema).array()).and(type('unknown[] >= 1')),
  'errors?': type(type(ProblemSchema).array()).and(type('unknown[] >= 1')),
  'includes?': ExpansionsSchema,
  'meta?': type({
    'next_token?': NextTokenSchema,
    'previous_token?': PreviousTokenSchema,
    'result_count?': ResultCountSchema,
  }),
})

export type Get2ListsIdFollowersResponse = typeof Get2ListsIdFollowersResponseSchema.infer

export const Get2ListsIdMembersResponseSchema = type({
  'data?': type(type(UserSchema).array()).and(type('unknown[] >= 1')),
  'errors?': type(type(ProblemSchema).array()).and(type('unknown[] >= 1')),
  'includes?': ExpansionsSchema,
  'meta?': type({
    'next_token?': NextTokenSchema,
    'previous_token?': PreviousTokenSchema,
    'result_count?': ResultCountSchema,
  }),
})

export type Get2ListsIdMembersResponse = typeof Get2ListsIdMembersResponseSchema.infer

export const ListIdSchema = type('string')
  .and(/^[0-9]{1,19}$/)
  .describe('The unique identifier of this List.')

export type ListId = typeof ListIdSchema.infer

export const ListSchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
  'description?': 'string',
  'follower_count?': 'number.integer',
  id: ListIdSchema,
  'member_count?': 'number.integer',
  name: type('string').describe('The name of this List.'),
  'owner_id?': UserIdSchema,
  'private?': 'boolean',
}).describe('A Twitter List is a curated group of accounts.')

export type List = typeof ListSchema.infer

export const Get2ListsIdResponseSchema = type({
  'data?': ListSchema,
  'errors?': type(type(ProblemSchema).array()).and(type('unknown[] >= 1')),
  'includes?': ExpansionsSchema,
})

export type Get2ListsIdResponse = typeof Get2ListsIdResponseSchema.infer

export const Get2ListsIdTweetsResponseSchema = type({
  'data?': type(type(TweetSchema).array()).and(type('unknown[] >= 1')),
  'errors?': type(type(ProblemSchema).array()).and(type('unknown[] >= 1')),
  'includes?': ExpansionsSchema,
  'meta?': type({
    'next_token?': NextTokenSchema,
    'previous_token?': PreviousTokenSchema,
    'result_count?': ResultCountSchema,
  }),
})

export type Get2ListsIdTweetsResponse = typeof Get2ListsIdTweetsResponseSchema.infer

export const SpaceIdSchema = type('string')
  .and(/^[a-zA-Z0-9]{1,13}$/)
  .describe('The unique identifier of this Space.')

export type SpaceId = typeof SpaceIdSchema.infer

export const SpaceSchema = type({
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Creation time of the Space.'),
  'creator_id?': UserIdSchema,
  'ended_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('End time of the Space.'),
  'host_ids?': type(UserIdSchema).array().describe('The user ids for the hosts of the Space.'),
  id: SpaceIdSchema,
  'invited_user_ids?': type(UserIdSchema)
    .array()
    .describe('An array of user ids for people who were invited to a Space.'),
  'is_ticketed?': type('boolean').describe('Denotes if the Space is a ticketed Space.'),
  'lang?': type('string').describe('The language of the Space.'),
  'participant_count?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe('The number of participants in a Space.'),
  'scheduled_start?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('A date time stamp for when a Space is scheduled to begin.'),
  'speaker_ids?': type(UserIdSchema)
    .array()
    .describe('An array of user ids for people who were speakers in a Space.'),
  'started_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the Space was started as a date string.'),
  state: type("'live' | 'scheduled' | 'ended'").describe('The current state of the Space.'),
  'subscriber_count?': type(
    'number.integer >= -2147483648 & number.integer <= 2147483647',
  ).describe(
    'The number of people who have either purchased a ticket or set a reminder for this Space.',
  ),
  'title?': type('string').describe('The title of the Space.'),
  'topics?': type(
    type({
      'description?': type('string').describe('The description of the given topic.'),
      id: type('string').describe('An ID suitable for use in the REST API.'),
      name: type('string').describe('The name of the given topic.'),
    }).describe('The Twitter Topic object.'),
  )
    .array()
    .describe('The topics of a Space, as selected by its creator.'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('When the Space was last updated.'),
}).describe('')

export type Space = typeof SpaceSchema.infer

export const Get2SpacesByCreatorIdsResponseSchema = type({
  'data?': type(type(SpaceSchema).array()).and(type('unknown[] >= 1')),
  'errors?': type(type(ProblemSchema).array()).and(type('unknown[] >= 1')),
  'includes?': ExpansionsSchema,
  'meta?': type({ 'result_count?': ResultCountSchema }),
})

export type Get2SpacesByCreatorIdsResponse = typeof Get2SpacesByCreatorIdsResponseSchema.infer

export const Get2SpacesIdBuyersResponseSchema = type({
  'data?': type(type(UserSchema).array()).and(type('unknown[] >= 1')),
  'errors?': type(type(ProblemSchema).array()).and(type('unknown[] >= 1')),
  'includes?': ExpansionsSchema,
  'meta?': type({
    'next_token?': NextTokenSchema,
    'previous_token?': PreviousTokenSchema,
    'result_count?': ResultCountSchema,
  }),
})

export type Get2SpacesIdBuyersResponse = typeof Get2SpacesIdBuyersResponseSchema.infer

export const Get2SpacesIdResponseSchema = type({
  'data?': SpaceSchema,
  'errors?': type(type(ProblemSchema).array()).and(type('unknown[] >= 1')),
  'includes?': ExpansionsSchema,
})

export type Get2SpacesIdResponse = typeof Get2SpacesIdResponseSchema.infer

export const Get2SpacesIdTweetsResponseSchema = type({
  'data?': type(type(TweetSchema).array()).and(type('unknown[] >= 1')),
  'errors?': type(type(ProblemSchema).array()).and(type('unknown[] >= 1')),
  'includes?': ExpansionsSchema,
  'meta?': type({
    'next_token?': NextTokenSchema,
    'previous_token?': PreviousTokenSchema,
    'result_count?': ResultCountSchema,
  }),
})

export type Get2SpacesIdTweetsResponse = typeof Get2SpacesIdTweetsResponseSchema.infer

export const Get2SpacesResponseSchema = type({
  'data?': type(type(SpaceSchema).array()).and(type('unknown[] >= 1')),
  'errors?': type(type(ProblemSchema).array()).and(type('unknown[] >= 1')),
  'includes?': ExpansionsSchema,
})

export type Get2SpacesResponse = typeof Get2SpacesResponseSchema.infer

export const Get2SpacesSearchResponseSchema = type({
  'data?': type(type(SpaceSchema).array()).and(type('unknown[] >= 1')),
  'errors?': type(type(ProblemSchema).array()).and(type('unknown[] >= 1')),
  'includes?': ExpansionsSchema,
  'meta?': type({ 'result_count?': ResultCountSchema }),
})

export type Get2SpacesSearchResponse = typeof Get2SpacesSearchResponseSchema.infer

export const StartSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
).describe('The start time of the bucket.')

export type Start = typeof StartSchema.infer

export const TweetCountSchema = type('number.integer').describe('The count for the bucket.')

export type TweetCount = typeof TweetCountSchema.infer

export const SearchCountSchema = type({
  end: EndSchema,
  start: StartSchema,
  tweet_count: TweetCountSchema,
}).describe('Represent a Search Count Result.')

export type SearchCount = typeof SearchCountSchema.infer

export const NewestIdSchema = type('string').describe('The newest id in this response.')

export type NewestId = typeof NewestIdSchema.infer

export const OldestIdSchema = type('string').describe('The oldest id in this response.')

export type OldestId = typeof OldestIdSchema.infer

export const Get2TweetsCountsAllResponseSchema = type({
  'data?': type(type(SearchCountSchema).array()).and(type('unknown[] >= 1')),
  'errors?': type(type(ProblemSchema).array()).and(type('unknown[] >= 1')),
  'meta?': type({
    'newest_id?': NewestIdSchema,
    'next_token?': NextTokenSchema,
    'oldest_id?': OldestIdSchema,
    'total_tweet_count?': AggregateSchema,
  }),
})

export type Get2TweetsCountsAllResponse = typeof Get2TweetsCountsAllResponseSchema.infer

export const Get2TweetsCountsRecentResponseSchema = type({
  'data?': type(type(SearchCountSchema).array()).and(type('unknown[] >= 1')),
  'errors?': type(type(ProblemSchema).array()).and(type('unknown[] >= 1')),
  'meta?': type({
    'newest_id?': NewestIdSchema,
    'next_token?': NextTokenSchema,
    'oldest_id?': OldestIdSchema,
    'total_tweet_count?': AggregateSchema,
  }),
})

export type Get2TweetsCountsRecentResponse = typeof Get2TweetsCountsRecentResponseSchema.infer

export const Get2TweetsFirehoseStreamResponseSchema = type({
  'data?': TweetSchema,
  'errors?': type(type(ProblemSchema).array()).and(type('unknown[] >= 1')),
  'includes?': ExpansionsSchema,
})

export type Get2TweetsFirehoseStreamResponse = typeof Get2TweetsFirehoseStreamResponseSchema.infer

export const Get2TweetsIdLikingUsersResponseSchema = type({
  'data?': type(type(UserSchema).array()).and(type('unknown[] >= 1')),
  'errors?': type(type(ProblemSchema).array()).and(type('unknown[] >= 1')),
  'includes?': ExpansionsSchema,
  'meta?': type({
    'next_token?': NextTokenSchema,
    'previous_token?': PreviousTokenSchema,
    'result_count?': ResultCountSchema,
  }),
})

export type Get2TweetsIdLikingUsersResponse = typeof Get2TweetsIdLikingUsersResponseSchema.infer

export const Get2TweetsIdQuoteTweetsResponseSchema = type({
  'data?': type(type(TweetSchema).array()).and(type('unknown[] >= 1')),
  'errors?': type(type(ProblemSchema).array()).and(type('unknown[] >= 1')),
  'includes?': ExpansionsSchema,
  'meta?': type({ 'next_token?': NextTokenSchema, 'result_count?': ResultCountSchema }),
})

export type Get2TweetsIdQuoteTweetsResponse = typeof Get2TweetsIdQuoteTweetsResponseSchema.infer

export const Get2TweetsIdResponseSchema = type({
  'data?': TweetSchema,
  'errors?': type(type(ProblemSchema).array()).and(type('unknown[] >= 1')),
  'includes?': ExpansionsSchema,
})

export type Get2TweetsIdResponse = typeof Get2TweetsIdResponseSchema.infer

export const Get2TweetsIdRetweetedByResponseSchema = type({
  'data?': type(type(UserSchema).array()).and(type('unknown[] >= 1')),
  'errors?': type(type(ProblemSchema).array()).and(type('unknown[] >= 1')),
  'includes?': ExpansionsSchema,
  'meta?': type({
    'next_token?': NextTokenSchema,
    'previous_token?': PreviousTokenSchema,
    'result_count?': ResultCountSchema,
  }),
})

export type Get2TweetsIdRetweetedByResponse = typeof Get2TweetsIdRetweetedByResponseSchema.infer

export const Get2TweetsResponseSchema = type({
  'data?': type(type(TweetSchema).array()).and(type('unknown[] >= 1')),
  'errors?': type(type(ProblemSchema).array()).and(type('unknown[] >= 1')),
  'includes?': ExpansionsSchema,
})

export type Get2TweetsResponse = typeof Get2TweetsResponseSchema.infer

export const Get2TweetsSample10StreamResponseSchema = type({
  'data?': TweetSchema,
  'errors?': type(type(ProblemSchema).array()).and(type('unknown[] >= 1')),
  'includes?': ExpansionsSchema,
})

export type Get2TweetsSample10StreamResponse = typeof Get2TweetsSample10StreamResponseSchema.infer

export const Get2TweetsSampleStreamResponseSchema = type({
  'data?': TweetSchema,
  'errors?': type(type(ProblemSchema).array()).and(type('unknown[] >= 1')),
  'includes?': ExpansionsSchema,
})

export type Get2TweetsSampleStreamResponse = typeof Get2TweetsSampleStreamResponseSchema.infer

export const Get2TweetsSearchAllResponseSchema = type({
  'data?': type(type(TweetSchema).array()).and(type('unknown[] >= 1')),
  'errors?': type(type(ProblemSchema).array()).and(type('unknown[] >= 1')),
  'includes?': ExpansionsSchema,
  'meta?': type({
    'newest_id?': NewestIdSchema,
    'next_token?': NextTokenSchema,
    'oldest_id?': OldestIdSchema,
    'result_count?': ResultCountSchema,
  }),
})

export type Get2TweetsSearchAllResponse = typeof Get2TweetsSearchAllResponseSchema.infer

export const Get2TweetsSearchRecentResponseSchema = type({
  'data?': type(type(TweetSchema).array()).and(type('unknown[] >= 1')),
  'errors?': type(type(ProblemSchema).array()).and(type('unknown[] >= 1')),
  'includes?': ExpansionsSchema,
  'meta?': type({
    'newest_id?': NewestIdSchema,
    'next_token?': NextTokenSchema,
    'oldest_id?': OldestIdSchema,
    'result_count?': ResultCountSchema,
  }),
})

export type Get2TweetsSearchRecentResponse = typeof Get2TweetsSearchRecentResponseSchema.infer

export const Get2TweetsSearchStreamResponseSchema = type({
  'data?': TweetSchema,
  'errors?': type(type(ProblemSchema).array()).and(type('unknown[] >= 1')),
  'includes?': ExpansionsSchema,
})

export type Get2TweetsSearchStreamResponse = typeof Get2TweetsSearchStreamResponseSchema.infer

export const Get2UsersByResponseSchema = type({
  'data?': type(type(UserSchema).array()).and(type('unknown[] >= 1')),
  'errors?': type(type(ProblemSchema).array()).and(type('unknown[] >= 1')),
  'includes?': ExpansionsSchema,
})

export type Get2UsersByResponse = typeof Get2UsersByResponseSchema.infer

export const Get2UsersByUsernameUsernameResponseSchema = type({
  'data?': UserSchema,
  'errors?': type(type(ProblemSchema).array()).and(type('unknown[] >= 1')),
  'includes?': ExpansionsSchema,
})

export type Get2UsersByUsernameUsernameResponse =
  typeof Get2UsersByUsernameUsernameResponseSchema.infer

export const Get2UsersIdBlockingResponseSchema = type({
  'data?': type(type(UserSchema).array()).and(type('unknown[] >= 1')),
  'errors?': type(type(ProblemSchema).array()).and(type('unknown[] >= 1')),
  'includes?': ExpansionsSchema,
  'meta?': type({
    'next_token?': NextTokenSchema,
    'previous_token?': PreviousTokenSchema,
    'result_count?': ResultCountSchema,
  }),
})

export type Get2UsersIdBlockingResponse = typeof Get2UsersIdBlockingResponseSchema.infer

export const Get2UsersIdBookmarksResponseSchema = type({
  'data?': type(type(TweetSchema).array()).and(type('unknown[] >= 1')),
  'errors?': type(type(ProblemSchema).array()).and(type('unknown[] >= 1')),
  'includes?': ExpansionsSchema,
  'meta?': type({
    'next_token?': NextTokenSchema,
    'previous_token?': PreviousTokenSchema,
    'result_count?': ResultCountSchema,
  }),
})

export type Get2UsersIdBookmarksResponse = typeof Get2UsersIdBookmarksResponseSchema.infer

export const Get2UsersIdFollowedListsResponseSchema = type({
  'data?': type(type(ListSchema).array()).and(type('unknown[] >= 1')),
  'errors?': type(type(ProblemSchema).array()).and(type('unknown[] >= 1')),
  'includes?': ExpansionsSchema,
  'meta?': type({
    'next_token?': NextTokenSchema,
    'previous_token?': PreviousTokenSchema,
    'result_count?': ResultCountSchema,
  }),
})

export type Get2UsersIdFollowedListsResponse = typeof Get2UsersIdFollowedListsResponseSchema.infer

export const Get2UsersIdFollowersResponseSchema = type({
  'data?': type(type(UserSchema).array()).and(type('unknown[] >= 1')),
  'errors?': type(type(ProblemSchema).array()).and(type('unknown[] >= 1')),
  'includes?': ExpansionsSchema,
  'meta?': type({
    'next_token?': NextTokenSchema,
    'previous_token?': PreviousTokenSchema,
    'result_count?': ResultCountSchema,
  }),
})

export type Get2UsersIdFollowersResponse = typeof Get2UsersIdFollowersResponseSchema.infer

export const Get2UsersIdFollowingResponseSchema = type({
  'data?': type(type(UserSchema).array()).and(type('unknown[] >= 1')),
  'errors?': type(type(ProblemSchema).array()).and(type('unknown[] >= 1')),
  'includes?': ExpansionsSchema,
  'meta?': type({
    'next_token?': NextTokenSchema,
    'previous_token?': PreviousTokenSchema,
    'result_count?': ResultCountSchema,
  }),
})

export type Get2UsersIdFollowingResponse = typeof Get2UsersIdFollowingResponseSchema.infer

export const Get2UsersIdLikedTweetsResponseSchema = type({
  'data?': type(type(TweetSchema).array()).and(type('unknown[] >= 1')),
  'errors?': type(type(ProblemSchema).array()).and(type('unknown[] >= 1')),
  'includes?': ExpansionsSchema,
  'meta?': type({
    'next_token?': NextTokenSchema,
    'previous_token?': PreviousTokenSchema,
    'result_count?': ResultCountSchema,
  }),
})

export type Get2UsersIdLikedTweetsResponse = typeof Get2UsersIdLikedTweetsResponseSchema.infer

export const Get2UsersIdListMembershipsResponseSchema = type({
  'data?': type(type(ListSchema).array()).and(type('unknown[] >= 1')),
  'errors?': type(type(ProblemSchema).array()).and(type('unknown[] >= 1')),
  'includes?': ExpansionsSchema,
  'meta?': type({
    'next_token?': NextTokenSchema,
    'previous_token?': PreviousTokenSchema,
    'result_count?': ResultCountSchema,
  }),
})

export type Get2UsersIdListMembershipsResponse =
  typeof Get2UsersIdListMembershipsResponseSchema.infer

export const Get2UsersIdMentionsResponseSchema = type({
  'data?': type(type(TweetSchema).array()).and(type('unknown[] >= 1')),
  'errors?': type(type(ProblemSchema).array()).and(type('unknown[] >= 1')),
  'includes?': ExpansionsSchema,
  'meta?': type({
    'newest_id?': NewestIdSchema,
    'next_token?': NextTokenSchema,
    'oldest_id?': OldestIdSchema,
    'previous_token?': PreviousTokenSchema,
    'result_count?': ResultCountSchema,
  }),
})

export type Get2UsersIdMentionsResponse = typeof Get2UsersIdMentionsResponseSchema.infer

export const Get2UsersIdMutingResponseSchema = type({
  'data?': type(type(UserSchema).array()).and(type('unknown[] >= 1')),
  'errors?': type(type(ProblemSchema).array()).and(type('unknown[] >= 1')),
  'includes?': ExpansionsSchema,
  'meta?': type({
    'next_token?': NextTokenSchema,
    'previous_token?': PreviousTokenSchema,
    'result_count?': ResultCountSchema,
  }),
})

export type Get2UsersIdMutingResponse = typeof Get2UsersIdMutingResponseSchema.infer

export const Get2UsersIdOwnedListsResponseSchema = type({
  'data?': type(type(ListSchema).array()).and(type('unknown[] >= 1')),
  'errors?': type(type(ProblemSchema).array()).and(type('unknown[] >= 1')),
  'includes?': ExpansionsSchema,
  'meta?': type({
    'next_token?': NextTokenSchema,
    'previous_token?': PreviousTokenSchema,
    'result_count?': ResultCountSchema,
  }),
})

export type Get2UsersIdOwnedListsResponse = typeof Get2UsersIdOwnedListsResponseSchema.infer

export const Get2UsersIdPinnedListsResponseSchema = type({
  'data?': type(type(ListSchema).array()).and(type('unknown[] >= 1')),
  'errors?': type(type(ProblemSchema).array()).and(type('unknown[] >= 1')),
  'includes?': ExpansionsSchema,
  'meta?': type({ 'result_count?': ResultCountSchema }),
})

export type Get2UsersIdPinnedListsResponse = typeof Get2UsersIdPinnedListsResponseSchema.infer

export const Get2UsersIdResponseSchema = type({
  'data?': UserSchema,
  'errors?': type(type(ProblemSchema).array()).and(type('unknown[] >= 1')),
  'includes?': ExpansionsSchema,
})

export type Get2UsersIdResponse = typeof Get2UsersIdResponseSchema.infer

export const Get2UsersIdTimelinesReverseChronologicalResponseSchema = type({
  'data?': type(type(TweetSchema).array()).and(type('unknown[] >= 1')),
  'errors?': type(type(ProblemSchema).array()).and(type('unknown[] >= 1')),
  'includes?': ExpansionsSchema,
  'meta?': type({
    'newest_id?': NewestIdSchema,
    'next_token?': NextTokenSchema,
    'oldest_id?': OldestIdSchema,
    'previous_token?': PreviousTokenSchema,
    'result_count?': ResultCountSchema,
  }),
})

export type Get2UsersIdTimelinesReverseChronologicalResponse =
  typeof Get2UsersIdTimelinesReverseChronologicalResponseSchema.infer

export const Get2UsersIdTweetsResponseSchema = type({
  'data?': type(type(TweetSchema).array()).and(type('unknown[] >= 1')),
  'errors?': type(type(ProblemSchema).array()).and(type('unknown[] >= 1')),
  'includes?': ExpansionsSchema,
  'meta?': type({
    'newest_id?': NewestIdSchema,
    'next_token?': NextTokenSchema,
    'oldest_id?': OldestIdSchema,
    'previous_token?': PreviousTokenSchema,
    'result_count?': ResultCountSchema,
  }),
})

export type Get2UsersIdTweetsResponse = typeof Get2UsersIdTweetsResponseSchema.infer

export const Get2UsersMeResponseSchema = type({
  'data?': UserSchema,
  'errors?': type(type(ProblemSchema).array()).and(type('unknown[] >= 1')),
  'includes?': ExpansionsSchema,
})

export type Get2UsersMeResponse = typeof Get2UsersMeResponseSchema.infer

export const Get2UsersResponseSchema = type({
  'data?': type(type(UserSchema).array()).and(type('unknown[] >= 1')),
  'errors?': type(type(ProblemSchema).array()).and(type('unknown[] >= 1')),
  'includes?': ExpansionsSchema,
})

export type Get2UsersResponse = typeof Get2UsersResponseSchema.infer

export const InvalidRequestProblemSchema = type(ProblemSchema)
  .and(
    type({
      'errors?': type(
        type(
          type({ 'message?': 'string', 'parameters?': type({ '[string]': 'string[]' }) }),
        ).array(),
      ).and(type('unknown[] >= 1')),
    }),
  )
  .describe('A problem that indicates this request is invalid.')

export type InvalidRequestProblem = typeof InvalidRequestProblemSchema.infer

export const InvalidRuleProblemSchema = ProblemSchema.describe(
  'The rule you have submitted is invalid.',
)

export type InvalidRuleProblem = typeof InvalidRuleProblemSchema.infer

export const ListAddUserRequestSchema = type({ user_id: UserIdSchema })

export type ListAddUserRequest = typeof ListAddUserRequestSchema.infer

export const ListCreateRequestSchema = type({
  'description?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  name: type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters')),
  'private?': 'boolean',
})

export type ListCreateRequest = typeof ListCreateRequestSchema.infer

export const ListCreateResponseSchema = type({
  'data?': type({
    id: ListIdSchema,
    name: type('string').describe('The name of this List.'),
  }).describe('A Twitter List is a curated group of accounts.'),
  'errors?': type(type(ProblemSchema).array()).and(type('unknown[] >= 1')),
})

export type ListCreateResponse = typeof ListCreateResponseSchema.infer

export const ListDeleteResponseSchema = type({
  'data?': type({ 'deleted?': 'boolean' }),
  'errors?': type(type(ProblemSchema).array()).and(type('unknown[] >= 1')),
})

export type ListDeleteResponse = typeof ListDeleteResponseSchema.infer

export const ListFollowedRequestSchema = type({ list_id: ListIdSchema })

export type ListFollowedRequest = typeof ListFollowedRequestSchema.infer

export const ListFollowedResponseSchema = type({
  'data?': type({ 'following?': 'boolean' }),
  'errors?': type(type(ProblemSchema).array()).and(type('unknown[] >= 1')),
})

export type ListFollowedResponse = typeof ListFollowedResponseSchema.infer

export const ListMutateResponseSchema = type({
  'data?': type({ 'is_member?': 'boolean' }),
  'errors?': type(type(ProblemSchema).array()).and(type('unknown[] >= 1')),
})

export type ListMutateResponse = typeof ListMutateResponseSchema.infer

export const ListPinnedRequestSchema = type({ list_id: ListIdSchema })

export type ListPinnedRequest = typeof ListPinnedRequestSchema.infer

export const ListPinnedResponseSchema = type({
  'data?': type({ 'pinned?': 'boolean' }),
  'errors?': type(type(ProblemSchema).array()).and(type('unknown[] >= 1')),
})

export type ListPinnedResponse = typeof ListPinnedResponseSchema.infer

export const ListUnpinResponseSchema = type({
  'data?': type({ 'pinned?': 'boolean' }),
  'errors?': type(type(ProblemSchema).array()).and(type('unknown[] >= 1')),
})

export type ListUnpinResponse = typeof ListUnpinResponseSchema.infer

export const ListUpdateRequestSchema = type({
  'description?': type('string')
    .narrow((data, ctx) => [...data].length >= 0 || ctx.mustBe('at least 0 characters'))
    .narrow((data, ctx) => [...data].length <= 100 || ctx.mustBe('at most 100 characters')),
  'name?': type('string')
    .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
    .narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters')),
  'private?': 'boolean',
})

export type ListUpdateRequest = typeof ListUpdateRequestSchema.infer

export const ListUpdateResponseSchema = type({
  'data?': type({ 'updated?': 'boolean' }),
  'errors?': type(type(ProblemSchema).array()).and(type('unknown[] >= 1')),
})

export type ListUpdateResponse = typeof ListUpdateResponseSchema.infer

export const MuteUserMutationResponseSchema = type({
  'data?': type({ 'muting?': 'boolean' }),
  'errors?': type(type(ProblemSchema).array()).and(type('unknown[] >= 1')),
})

export type MuteUserMutationResponse = typeof MuteUserMutationResponseSchema.infer

export const MuteUserRequestSchema = type({ target_user_id: UserIdSchema })

export type MuteUserRequest = typeof MuteUserRequestSchema.infer

export const NonCompliantRulesProblemSchema = ProblemSchema.describe(
  "A problem that indicates the user's rule set is not compliant.",
)

export type NonCompliantRulesProblem = typeof NonCompliantRulesProblemSchema.infer

export const Oauth1PermissionsProblemSchema = ProblemSchema.describe(
  'A problem that indicates your client application does not have the required OAuth1 permissions for the requested endpoint.',
)

export type Oauth1PermissionsProblem = typeof Oauth1PermissionsProblemSchema.infer

export const OperationalDisconnectProblemSchema = type(ProblemSchema)
  .and(
    type({
      'disconnect_type?':
        "'OperationalDisconnect' | 'UpstreamOperationalDisconnect' | 'ForceDisconnect' | 'UpstreamUncleanDisconnect' | 'SlowReader' | 'InternalError' | 'ClientApplicationStateDegraded' | 'InvalidRules'",
    }),
  )
  .describe('You have been disconnected for operational reasons.')

export type OperationalDisconnectProblem = typeof OperationalDisconnectProblemSchema.infer

export const PaginationToken32Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 16 || ctx.mustBe('at least 16 characters'))
  .describe('A base32 pagination token.')

export type PaginationToken32 = typeof PaginationToken32Schema.infer

export const PaginationToken36Schema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .describe('A base36 pagination token.')

export type PaginationToken36 = typeof PaginationToken36Schema.infer

export const PaginationTokenLongSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 19 || ctx.mustBe('at most 19 characters'))
  .describe("A 'long' pagination token.")

export type PaginationTokenLong = typeof PaginationTokenLongSchema.infer

export const PhotoSchema = type(MediaSchema).and(
  type({ 'alt_text?': 'string', 'url?': 'string.url' }),
)

export type Photo = typeof PhotoSchema.infer

export const ResourceNotFoundProblemSchema = type(ProblemSchema)
  .and(
    type({
      parameter: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      resource_id: 'string',
      resource_type: "'user' | 'tweet' | 'media' | 'list' | 'space'",
      value: type('string').describe('Value will match the schema of the field.'),
    }),
  )
  .describe('A problem that indicates that a given Tweet, User, etc. does not exist.')

export type ResourceNotFoundProblem = typeof ResourceNotFoundProblemSchema.infer

export const ResourceUnauthorizedProblemSchema = type(ProblemSchema)
  .and(
    type({
      parameter: 'string',
      resource_id: 'string',
      resource_type: "'user' | 'tweet' | 'media' | 'list' | 'space'",
      section: "'data' | 'includes'",
      value: 'string',
    }),
  )
  .describe('A problem that indicates you are not allowed to see a particular Tweet, User, etc.')

export type ResourceUnauthorizedProblem = typeof ResourceUnauthorizedProblemSchema.infer

export const ResourceUnavailableProblemSchema = type(ProblemSchema)
  .and(
    type({
      parameter: type('string').narrow(
        (data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'),
      ),
      resource_id: 'string',
      resource_type: "'user' | 'tweet' | 'media' | 'list' | 'space'",
    }),
  )
  .describe('A problem that indicates a particular Tweet, User, etc. is not available to you.')

export type ResourceUnavailableProblem = typeof ResourceUnavailableProblemSchema.infer

export const RulesCapProblemSchema = ProblemSchema.describe(
  'You have exceeded the maximum number of rules.',
)

export type RulesCapProblem = typeof RulesCapProblemSchema.infer

export const RulesLookupResponseSchema = type({
  'data?': type(RuleSchema).array(),
  meta: RulesResponseMetadataSchema,
})

export type RulesLookupResponse = typeof RulesLookupResponseSchema.infer

export const StreamingTweetResponseSchema = type({
  'data?': TweetSchema,
  'errors?': type(type(ProblemSchema).array()).and(type('unknown[] >= 1')),
  'includes?': ExpansionsSchema,
})

export type StreamingTweetResponse = typeof StreamingTweetResponseSchema.infer

export const TweetComplianceSchemaSchema = type({
  event_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Event time.'),
  'quote_tweet_id?': TweetIdSchema,
  tweet: type({ author_id: UserIdSchema, id: TweetIdSchema }),
})

export type TweetComplianceSchema = typeof TweetComplianceSchemaSchema.infer

export const TweetDeleteComplianceSchemaSchema = type({ delete: TweetComplianceSchemaSchema })

export type TweetDeleteComplianceSchema = typeof TweetDeleteComplianceSchemaSchema.infer

export const TweetTakedownComplianceSchemaSchema = type({
  event_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Event time.'),
  'quote_tweet_id?': TweetIdSchema,
  tweet: type({ author_id: UserIdSchema, id: TweetIdSchema }),
  withheld_in_countries: type(type(CountryCodeSchema).array()).and(type('unknown[] >= 1')),
})

export type TweetTakedownComplianceSchema = typeof TweetTakedownComplianceSchemaSchema.infer

export const TweetWithheldComplianceSchemaSchema = type({
  withheld: TweetTakedownComplianceSchemaSchema,
})

export type TweetWithheldComplianceSchema = typeof TweetWithheldComplianceSchemaSchema.infer

export const TweetDropComplianceSchemaSchema = type({ drop: TweetComplianceSchemaSchema })

export type TweetDropComplianceSchema = typeof TweetDropComplianceSchemaSchema.infer

export const TweetUndropComplianceSchemaSchema = type({ undrop: TweetComplianceSchemaSchema })

export type TweetUndropComplianceSchema = typeof TweetUndropComplianceSchemaSchema.infer

export const TweetEditComplianceObjectSchemaSchema = type({
  edit_tweet_ids: type(type(TweetIdSchema).array()).and(type('unknown[] >= 1')),
  event_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Event time.'),
  initial_tweet_id: TweetIdSchema,
  tweet: type({ id: TweetIdSchema }),
})

export type TweetEditComplianceObjectSchema = typeof TweetEditComplianceObjectSchemaSchema.infer

export const TweetEditComplianceSchemaSchema = type({
  tweet_edit: TweetEditComplianceObjectSchemaSchema,
})

export type TweetEditComplianceSchema = typeof TweetEditComplianceSchemaSchema.infer

export const TweetComplianceDataSchema = type(
  type(
    type(type(TweetDeleteComplianceSchemaSchema).or(TweetWithheldComplianceSchemaSchema)).or(
      TweetDropComplianceSchemaSchema,
    ),
  ).or(TweetUndropComplianceSchemaSchema),
)
  .or(TweetEditComplianceSchemaSchema)
  .describe('Tweet compliance data.')

export type TweetComplianceData = typeof TweetComplianceDataSchema.infer

export const TweetComplianceStreamResponseSchema = type(
  type({ data: TweetComplianceDataSchema }).describe('Compliance event.'),
)
  .or(type({ errors: type(type(ProblemSchema).array()).and(type('unknown[] >= 1')) }))
  .describe('Tweet compliance stream events.')

export type TweetComplianceStreamResponse = typeof TweetComplianceStreamResponseSchema.infer

export const TweetCreateRequestSchema = type({
  'card_uri?': type('string').describe(
    'Card Uri Parameter. This is mutually exclusive from Quote Tweet Id, Poll, Media, and Direct Message Deep Link.',
  ),
  'direct_message_deep_link?': type('string').describe(
    'Link to take the conversation from the public timeline to a private Direct Message.',
  ),
  'for_super_followers_only?': type('boolean').describe('Exclusive Tweet for super followers.'),
  'geo?': type({ 'place_id?': 'string', '+': 'reject' }).describe(
    'Place ID being attached to the Tweet for geo location.',
  ),
  'media?': type({
    media_ids: type(type(MediaIdSchema).array())
      .and(type('1 <= unknown[] <= 4'))
      .describe('A list of Media Ids to be attached to a created Tweet.'),
    'tagged_user_ids?': type(type(UserIdSchema).array())
      .and(type('0 <= unknown[] <= 10'))
      .describe('A list of User Ids to be tagged in the media for created Tweet.'),
    '+': 'reject',
  }).describe(
    'Media information being attached to created Tweet. This is mutually exclusive from Quote Tweet Id, Poll, and Card URI.',
  ),
  'nullcast?': type('boolean').describe(
    'Nullcasted (promoted-only) Tweets do not appear in the public timeline and are not served to followers.',
  ),
  'poll?': type({
    duration_minutes: type(
      'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 5 & number.integer <= 10080',
    ).describe('Duration of the poll in minutes.'),
    options: type(
      type(
        type('string')
          .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
          .narrow((data, ctx) => [...data].length <= 25 || ctx.mustBe('at most 25 characters'))
          .describe('The text of a poll choice.'),
      ).array(),
    ).and(type('2 <= unknown[] <= 4')),
    'reply_settings?': type("'following' | 'mentionedUsers'").describe(
      'Settings to indicate who can reply to the Tweet.',
    ),
    '+': 'reject',
  }).describe(
    'Poll options for a Tweet with a poll. This is mutually exclusive from Media, Quote Tweet Id, and Card URI.',
  ),
  'quote_tweet_id?': TweetIdSchema,
  'reply?': type({
    'exclude_reply_user_ids?': type(UserIdSchema)
      .array()
      .describe('A list of User Ids to be excluded from the reply Tweet.'),
    in_reply_to_tweet_id: TweetIdSchema,
    '+': 'reject',
  }).describe('Tweet information of the Tweet being replied to.'),
  'reply_settings?': type("'following' | 'mentionedUsers'").describe(
    'Settings to indicate who can reply to the Tweet.',
  ),
  'text?': TweetTextSchema,
  '+': 'reject',
})

export type TweetCreateRequest = typeof TweetCreateRequestSchema.infer

export const TweetCreateResponseSchema = type({
  'data?': type({ id: TweetIdSchema, text: TweetTextSchema }),
  'errors?': type(type(ProblemSchema).array()).and(type('unknown[] >= 1')),
})

export type TweetCreateResponse = typeof TweetCreateResponseSchema.infer

export const TweetDeleteResponseSchema = type({
  'data?': type({ deleted: 'boolean' }),
  'errors?': type(type(ProblemSchema).array()).and(type('unknown[] >= 1')),
})

export type TweetDeleteResponse = typeof TweetDeleteResponseSchema.infer

export const TweetHideRequestSchema = type({ hidden: 'boolean' })

export type TweetHideRequest = typeof TweetHideRequestSchema.infer

export const TweetHideResponseSchema = type({ 'data?': type({ 'hidden?': 'boolean' }) })

export type TweetHideResponse = typeof TweetHideResponseSchema.infer

export const TweetNoticeSchema = type({
  application: type('string').describe(
    'If the label is being applied or removed. Possible values are ‘apply’ or ‘remove’.',
  ),
  'details?': type('string').describe('Information shown on the Tweet label'),
  event_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Event time.'),
  event_type: type('string').describe('The type of label on the Tweet'),
  'extended_details_url?': type('string').describe(
    'Link to more information about this kind of label',
  ),
  'label_title?': type('string').describe('Title/header of the Tweet label'),
  tweet: type({ author_id: UserIdSchema, id: TweetIdSchema }),
})

export type TweetNotice = typeof TweetNoticeSchema.infer

export const TweetNoticeSchemaSchema = type({ public_tweet_notice: TweetNoticeSchema })

export type TweetNoticeSchema = typeof TweetNoticeSchemaSchema.infer

export const TweetUnviewableSchema = type({
  application: type('string').describe(
    'If the label is being applied or removed. Possible values are ‘apply’ or ‘remove’.',
  ),
  event_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Event time.'),
  tweet: type({ author_id: UserIdSchema, id: TweetIdSchema }),
})

export type TweetUnviewable = typeof TweetUnviewableSchema.infer

export const TweetUnviewableSchemaSchema = type({ public_tweet_unviewable: TweetUnviewableSchema })

export type TweetUnviewableSchema = typeof TweetUnviewableSchemaSchema.infer

export const TweetLabelDataSchema = type(TweetNoticeSchemaSchema)
  .or(TweetUnviewableSchemaSchema)
  .describe('Tweet label data.')

export type TweetLabelData = typeof TweetLabelDataSchema.infer

export const TweetLabelStreamResponseSchema = type(
  type({ data: TweetLabelDataSchema }).describe('Tweet Label event.'),
)
  .or(type({ errors: type(type(ProblemSchema).array()).and(type('unknown[] >= 1')) }))
  .describe('Tweet label stream events.')

export type TweetLabelStreamResponse = typeof TweetLabelStreamResponseSchema.infer

export const UnsupportedAuthenticationProblemSchema = ProblemSchema.describe(
  'A problem that indicates that the authentication used is not supported.',
)

export type UnsupportedAuthenticationProblem = typeof UnsupportedAuthenticationProblemSchema.infer

export const UsageCapExceededProblemSchema = type(ProblemSchema)
  .and(type({ 'period?': "'Daily' | 'Monthly'", 'scope?': "'Account' | 'Product'" }))
  .describe('A problem that indicates that a usage cap has been exceeded.')

export type UsageCapExceededProblem = typeof UsageCapExceededProblemSchema.infer

export const UserComplianceSchemaSchema = type({
  event_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Event time.'),
  user: type({ id: UserIdSchema }),
})

export type UserComplianceSchema = typeof UserComplianceSchemaSchema.infer

export const UserProtectComplianceSchemaSchema = type({ user_protect: UserComplianceSchemaSchema })

export type UserProtectComplianceSchema = typeof UserProtectComplianceSchemaSchema.infer

export const UserUnprotectComplianceSchemaSchema = type({
  user_unprotect: UserComplianceSchemaSchema,
})

export type UserUnprotectComplianceSchema = typeof UserUnprotectComplianceSchemaSchema.infer

export const UserDeleteComplianceSchemaSchema = type({ user_delete: UserComplianceSchemaSchema })

export type UserDeleteComplianceSchema = typeof UserDeleteComplianceSchemaSchema.infer

export const UserUndeleteComplianceSchemaSchema = type({
  user_undelete: UserComplianceSchemaSchema,
})

export type UserUndeleteComplianceSchema = typeof UserUndeleteComplianceSchemaSchema.infer

export const UserSuspendComplianceSchemaSchema = type({ user_suspend: UserComplianceSchemaSchema })

export type UserSuspendComplianceSchema = typeof UserSuspendComplianceSchemaSchema.infer

export const UserUnsuspendComplianceSchemaSchema = type({
  user_unsuspend: UserComplianceSchemaSchema,
})

export type UserUnsuspendComplianceSchema = typeof UserUnsuspendComplianceSchemaSchema.infer

export const UserTakedownComplianceSchemaSchema = type({
  event_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Event time.'),
  user: type({ id: UserIdSchema }),
  withheld_in_countries: type(type(CountryCodeSchema).array()).and(type('unknown[] >= 1')),
})

export type UserTakedownComplianceSchema = typeof UserTakedownComplianceSchemaSchema.infer

export const UserWithheldComplianceSchemaSchema = type({
  user_withheld: UserTakedownComplianceSchemaSchema,
})

export type UserWithheldComplianceSchema = typeof UserWithheldComplianceSchemaSchema.infer

export const UserScrubGeoObjectSchemaSchema = type({
  event_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Event time.'),
  up_to_tweet_id: TweetIdSchema,
  user: type({ id: UserIdSchema }),
})

export type UserScrubGeoObjectSchema = typeof UserScrubGeoObjectSchemaSchema.infer

export const UserScrubGeoSchemaSchema = type({ scrub_geo: UserScrubGeoObjectSchemaSchema })

export type UserScrubGeoSchema = typeof UserScrubGeoSchemaSchema.infer

export const UserProfileModificationObjectSchemaSchema = type({
  event_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('Event time.'),
  new_value: 'string',
  profile_field: 'string',
  user: type({ id: UserIdSchema }),
})

export type UserProfileModificationObjectSchema =
  typeof UserProfileModificationObjectSchemaSchema.infer

export const UserProfileModificationComplianceSchemaSchema = type({
  user_profile_modification: UserProfileModificationObjectSchemaSchema,
})

export type UserProfileModificationComplianceSchema =
  typeof UserProfileModificationComplianceSchemaSchema.infer

export const UserComplianceDataSchema = type(
  type(
    type(
      type(
        type(
          type(
            type(
              type(UserProtectComplianceSchemaSchema).or(UserUnprotectComplianceSchemaSchema),
            ).or(UserDeleteComplianceSchemaSchema),
          ).or(UserUndeleteComplianceSchemaSchema),
        ).or(UserSuspendComplianceSchemaSchema),
      ).or(UserUnsuspendComplianceSchemaSchema),
    ).or(UserWithheldComplianceSchemaSchema),
  ).or(UserScrubGeoSchemaSchema),
)
  .or(UserProfileModificationComplianceSchemaSchema)
  .describe('User compliance data.')

export type UserComplianceData = typeof UserComplianceDataSchema.infer

export const UserComplianceStreamResponseSchema = type(
  type({ data: UserComplianceDataSchema }).describe('User compliance event.'),
)
  .or(type({ errors: type(type(ProblemSchema).array()).and(type('unknown[] >= 1')) }))
  .describe('User compliance stream events.')

export type UserComplianceStreamResponse = typeof UserComplianceStreamResponseSchema.infer

export const UserIdMatchesAuthenticatedUserSchema = type('string').describe(
  'Unique identifier of this User. The value must be the same as the authenticated user.',
)

export type UserIdMatchesAuthenticatedUser = typeof UserIdMatchesAuthenticatedUserSchema.infer

export const UsersFollowingCreateRequestSchema = type({ target_user_id: UserIdSchema })

export type UsersFollowingCreateRequest = typeof UsersFollowingCreateRequestSchema.infer

export const UsersFollowingCreateResponseSchema = type({
  'data?': type({ 'following?': 'boolean', 'pending_follow?': 'boolean' }),
  'errors?': type(type(ProblemSchema).array()).and(type('unknown[] >= 1')),
})

export type UsersFollowingCreateResponse = typeof UsersFollowingCreateResponseSchema.infer

export const UsersFollowingDeleteResponseSchema = type({
  'data?': type({ 'following?': 'boolean' }),
  'errors?': type(type(ProblemSchema).array()).and(type('unknown[] >= 1')),
})

export type UsersFollowingDeleteResponse = typeof UsersFollowingDeleteResponseSchema.infer

export const UsersLikesCreateRequestSchema = type({ tweet_id: TweetIdSchema })

export type UsersLikesCreateRequest = typeof UsersLikesCreateRequestSchema.infer

export const UsersLikesCreateResponseSchema = type({
  'data?': type({ 'liked?': 'boolean' }),
  'errors?': type(type(ProblemSchema).array()).and(type('unknown[] >= 1')),
})

export type UsersLikesCreateResponse = typeof UsersLikesCreateResponseSchema.infer

export const UsersLikesDeleteResponseSchema = type({
  'data?': type({ 'liked?': 'boolean' }),
  'errors?': type(type(ProblemSchema).array()).and(type('unknown[] >= 1')),
})

export type UsersLikesDeleteResponse = typeof UsersLikesDeleteResponseSchema.infer

export const UsersRetweetsCreateRequestSchema = type({ tweet_id: TweetIdSchema })

export type UsersRetweetsCreateRequest = typeof UsersRetweetsCreateRequestSchema.infer

export const UsersRetweetsCreateResponseSchema = type({
  'data?': type({ 'retweeted?': 'boolean' }),
  'errors?': type(type(ProblemSchema).array()).and(type('unknown[] >= 1')),
})

export type UsersRetweetsCreateResponse = typeof UsersRetweetsCreateResponseSchema.infer

export const UsersRetweetsDeleteResponseSchema = type({
  'data?': type({ 'retweeted?': 'boolean' }),
  'errors?': type(type(ProblemSchema).array()).and(type('unknown[] >= 1')),
})

export type UsersRetweetsDeleteResponse = typeof UsersRetweetsDeleteResponseSchema.infer

export const VideoSchema = type(MediaSchema).and(
  type({
    'duration_ms?': 'number.integer',
    'non_public_metrics?': type({
      'playback_0_count?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe('Number of users who made it through 0% of the video.'),
      'playback_100_count?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe('Number of users who made it through 100% of the video.'),
      'playback_25_count?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe('Number of users who made it through 25% of the video.'),
      'playback_50_count?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe('Number of users who made it through 50% of the video.'),
      'playback_75_count?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe('Number of users who made it through 75% of the video.'),
    }).describe('Nonpublic engagement metrics for the Media at the time of the request.'),
    'organic_metrics?': type({
      'playback_0_count?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe('Number of users who made it through 0% of the video.'),
      'playback_100_count?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe('Number of users who made it through 100% of the video.'),
      'playback_25_count?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe('Number of users who made it through 25% of the video.'),
      'playback_50_count?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe('Number of users who made it through 50% of the video.'),
      'playback_75_count?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe('Number of users who made it through 75% of the video.'),
      'view_count?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'Number of times this video has been viewed.',
      ),
    }).describe('Organic nonpublic engagement metrics for the Media at the time of the request.'),
    'preview_image_url?': 'string.url',
    'promoted_metrics?': type({
      'playback_0_count?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe('Number of users who made it through 0% of the video.'),
      'playback_100_count?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe('Number of users who made it through 100% of the video.'),
      'playback_25_count?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe('Number of users who made it through 25% of the video.'),
      'playback_50_count?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe('Number of users who made it through 50% of the video.'),
      'playback_75_count?': type(
        'number.integer >= -2147483648 & number.integer <= 2147483647',
      ).describe('Number of users who made it through 75% of the video.'),
      'view_count?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'Number of times this video has been viewed.',
      ),
    }).describe('Promoted nonpublic engagement metrics for the Media at the time of the request.'),
    'public_metrics?': type({
      'view_count?': type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
        'Number of times this video has been viewed.',
      ),
    }).describe('Engagement metrics for the Media at the time of the request.'),
    'variants?': VariantsSchema,
  }),
)

export type Video = typeof VideoSchema.infer

export const ComplianceJobFieldsParameterParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown')
    .pipe(
      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
      type(
        type(
          "'created_at' | 'download_expires_at' | 'download_url' | 'id' | 'name' | 'resumable' | 'status' | 'type' | 'upload_expires_at' | 'upload_url'",
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    )
    .describe('The fields available for a ComplianceJob object.'),
)
export const DmConversationFieldsParameterParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown')
    .pipe(
      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
      type("'id'[]")
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    )
    .describe('The fields available for a DmConversation object.'),
)
export const DmEventExpansionsParameterParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown')
    .pipe(
      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
      type(
        type(
          "'attachments.media_keys' | 'participant_ids' | 'referenced_tweets.id' | 'sender_id'",
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    )
    .describe(
      'The list of fields you can expand for a [DmEvent](#DmEvent) object. If the field has an ID, it can be expanded into a full object.',
    ),
)
export const DmEventFieldsParameterParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown')
    .pipe(
      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
      type(
        type(
          "'attachments' | 'created_at' | 'dm_conversation_id' | 'event_type' | 'id' | 'participant_ids' | 'referenced_tweets' | 'sender_id' | 'text'",
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    )
    .describe('The fields available for a DmEvent object.'),
)
export const ListExpansionsParameterParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown')
    .pipe(
      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
      type("'owner_id'[]")
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    )
    .describe(
      'The list of fields you can expand for a [List](#List) object. If the field has an ID, it can be expanded into a full object.',
    ),
)
export const ListFieldsParameterParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown')
    .pipe(
      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
      type(
        type(
          "'created_at' | 'description' | 'follower_count' | 'id' | 'member_count' | 'name' | 'owner_id' | 'private'",
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    )
    .describe('The fields available for a List object.'),
)
export const MediaFieldsParameterParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown')
    .pipe(
      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
      type(
        type(
          "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'type' | 'url' | 'variants' | 'width'",
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    )
    .describe('The fields available for a Media object.'),
)
export const PlaceFieldsParameterParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown')
    .pipe(
      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
      type(
        type(
          "'contained_within' | 'country' | 'country_code' | 'full_name' | 'geo' | 'id' | 'name' | 'place_type'",
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    )
    .describe('The fields available for a Place object.'),
)
export const PollFieldsParameterParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown')
    .pipe(
      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
      type(type("'duration_minutes' | 'end_datetime' | 'id' | 'options' | 'voting_status'").array())
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    )
    .describe('The fields available for a Poll object.'),
)
export const SearchCountFieldsParameterParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown')
    .pipe(
      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
      type(type("'end' | 'start' | 'tweet_count'").array())
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    )
    .describe('The fields available for a SearchCount object.'),
)
export const SpaceExpansionsParameterParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown')
    .pipe(
      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
      type(
        type(
          "'creator_id' | 'host_ids' | 'invited_user_ids' | 'speaker_ids' | 'topic_ids'",
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    )
    .describe(
      'The list of fields you can expand for a [Space](#Space) object. If the field has an ID, it can be expanded into a full object.',
    ),
)
export const SpaceFieldsParameterParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown')
    .pipe(
      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
      type(
        type(
          type.enumerated(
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
          ),
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    )
    .describe('The fields available for a Space object.'),
)
export const TopicFieldsParameterParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown')
    .pipe(
      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
      type(type("'description' | 'id' | 'name'").array())
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    )
    .describe('The fields available for a Topic object.'),
)
export const TweetExpansionsParameterParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown')
    .pipe(
      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
      type(
        type(
          "'attachments.media_keys' | 'attachments.poll_ids' | 'author_id' | 'edit_history_tweet_ids' | 'entities.mentions.username' | 'geo.place_id' | 'in_reply_to_user_id' | 'referenced_tweets.id' | 'referenced_tweets.id.author_id'",
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    )
    .describe(
      'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
    ),
)
export const TweetFieldsParameterParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown')
    .pipe(
      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
      type(
        type(
          type.enumerated(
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
          ),
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    )
    .describe('The fields available for a Tweet object.'),
)
export const UserExpansionsParameterParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown')
    .pipe(
      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
      type("'pinned_tweet_id'[]")
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    )
    .describe(
      'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
    ),
)
export const UserFieldsParameterParamsSchema = type('unknown').pipe(
  (data) => {
    if (typeof data !== 'string') return data
    const text = data
    return text === '' ? [] : text.split(',')
  },
  type('unknown')
    .pipe(
      (data) => (data === undefined || Array.isArray(data) ? data : [data]),
      type(
        type(
          "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
        ).array(),
      )
        .and(type('unknown[] >= 1'))
        .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
    )
    .describe('The fields available for a User object.'),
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
  query: {
    '~standard': type({
      type: "'tweets' | 'users'",
      'status?': "'created' | 'in_progress' | 'failed' | 'complete'",
      'compliance_job.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'created_at' | 'download_expires_at' | 'download_url' | 'id' | 'name' | 'resumable' | 'status' | 'type' | 'upload_expires_at' | 'upload_url'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a ComplianceJob object.'),
    })['~standard'],
  },
  response: { '~standard': Get2ComplianceJobsResponseSchema['~standard'] },
})

export const post2ComplianceJobsHandler = defineHandler({
  json: { '~standard': CreateComplianceJobRequestSchema['~standard'] },
  response: { '~standard': CreateComplianceJobResponseSchema['~standard'] },
})

export const get2ComplianceJobsIdHandler = defineHandler({
  param: { '~standard': type({ id: JobIdSchema })['~standard'] },
  query: {
    '~standard': type({
      'compliance_job.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'created_at' | 'download_expires_at' | 'download_url' | 'id' | 'name' | 'resumable' | 'status' | 'type' | 'upload_expires_at' | 'upload_url'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a ComplianceJob object.'),
    })['~standard'],
  },
  response: { '~standard': Get2ComplianceJobsIdResponseSchema['~standard'] },
})

export const post2DmConversationsHandler = defineHandler({
  json: { '~standard': CreateDmConversationRequestSchema['~standard'] },
  response: { '~standard': CreateDmEventResponseSchema['~standard'] },
})

export const get2DmConversationsWithParticipantIdDmEventsHandler = defineHandler({
  param: { '~standard': type({ participant_id: UserIdSchema })['~standard'] },
  query: {
    '~standard': type({
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'pagination_token?': PaginationToken32Schema,
      'event_types?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type("'MessageCreate' | 'ParticipantsJoin' | 'ParticipantsLeave'").array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'dm_event.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'attachments' | 'created_at' | 'dm_conversation_id' | 'event_type' | 'id' | 'participant_ids' | 'referenced_tweets' | 'sender_id' | 'text'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a DmEvent object.'),
      'expansions?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'attachments.media_keys' | 'participant_ids' | 'referenced_tweets.id' | 'sender_id'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe(
          'The list of fields you can expand for a [DmEvent](#DmEvent) object. If the field has an ID, it can be expanded into a full object.',
        ),
      'media.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'type' | 'url' | 'variants' | 'width'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a Media object.'),
      'user.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a User object.'),
      'tweet.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type.enumerated(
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
              ),
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a Tweet object.'),
    })['~standard'],
  },
  response: {
    '~standard': Get2DmConversationsWithParticipantIdDmEventsResponseSchema['~standard'],
  },
})

export const post2DmConversationsWithParticipantIdMessagesHandler = defineHandler({
  param: { '~standard': type({ participant_id: UserIdSchema })['~standard'] },
  json: { '~standard': CreateMessageRequestSchema['~standard'] },
  response: { '~standard': CreateDmEventResponseSchema['~standard'] },
})

export const post2DmConversationsDmConversationIdMessagesHandler = defineHandler({
  param: { '~standard': type({ dm_conversation_id: 'string' })['~standard'] },
  json: { '~standard': CreateMessageRequestSchema['~standard'] },
  response: { '~standard': CreateDmEventResponseSchema['~standard'] },
})

export const get2DmConversationsIdDmEventsHandler = defineHandler({
  param: { '~standard': type({ id: DmConversationIdSchema })['~standard'] },
  query: {
    '~standard': type({
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'pagination_token?': PaginationToken32Schema,
      'event_types?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type("'MessageCreate' | 'ParticipantsJoin' | 'ParticipantsLeave'").array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'dm_event.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'attachments' | 'created_at' | 'dm_conversation_id' | 'event_type' | 'id' | 'participant_ids' | 'referenced_tweets' | 'sender_id' | 'text'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a DmEvent object.'),
      'expansions?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'attachments.media_keys' | 'participant_ids' | 'referenced_tweets.id' | 'sender_id'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe(
          'The list of fields you can expand for a [DmEvent](#DmEvent) object. If the field has an ID, it can be expanded into a full object.',
        ),
      'media.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'type' | 'url' | 'variants' | 'width'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a Media object.'),
      'user.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a User object.'),
      'tweet.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type.enumerated(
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
              ),
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a Tweet object.'),
    })['~standard'],
  },
  response: { '~standard': Get2DmConversationsIdDmEventsResponseSchema['~standard'] },
})

export const get2DmEventsHandler = defineHandler({
  query: {
    '~standard': type({
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'pagination_token?': PaginationToken32Schema,
      'event_types?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type("'MessageCreate' | 'ParticipantsJoin' | 'ParticipantsLeave'").array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'dm_event.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'attachments' | 'created_at' | 'dm_conversation_id' | 'event_type' | 'id' | 'participant_ids' | 'referenced_tweets' | 'sender_id' | 'text'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a DmEvent object.'),
      'expansions?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'attachments.media_keys' | 'participant_ids' | 'referenced_tweets.id' | 'sender_id'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe(
          'The list of fields you can expand for a [DmEvent](#DmEvent) object. If the field has an ID, it can be expanded into a full object.',
        ),
      'media.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'type' | 'url' | 'variants' | 'width'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a Media object.'),
      'user.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a User object.'),
      'tweet.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type.enumerated(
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
              ),
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a Tweet object.'),
    })['~standard'],
  },
  response: { '~standard': Get2DmEventsResponseSchema['~standard'] },
})

export const post2ListsHandler = defineHandler({
  json: { '~standard': ListCreateRequestSchema['~standard'] },
  response: { '~standard': ListCreateResponseSchema['~standard'] },
})

export const get2ListsIdHandler = defineHandler({
  param: { '~standard': type({ id: ListIdSchema })['~standard'] },
  query: {
    '~standard': type({
      'list.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'created_at' | 'description' | 'follower_count' | 'id' | 'member_count' | 'name' | 'owner_id' | 'private'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a List object.'),
      'expansions?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'owner_id'[]")
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe(
          'The list of fields you can expand for a [List](#List) object. If the field has an ID, it can be expanded into a full object.',
        ),
      'user.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a User object.'),
    })['~standard'],
  },
  response: { '~standard': Get2ListsIdResponseSchema['~standard'] },
})

export const put2ListsIdHandler = defineHandler({
  param: { '~standard': type({ id: ListIdSchema })['~standard'] },
  json: { '~standard': ListUpdateRequestSchema['~standard'] },
  response: { '~standard': ListUpdateResponseSchema['~standard'] },
})

export const delete2ListsIdHandler = defineHandler({
  param: { '~standard': type({ id: ListIdSchema })['~standard'] },
  response: { '~standard': ListDeleteResponseSchema['~standard'] },
})

export const get2ListsIdFollowersHandler = defineHandler({
  param: { '~standard': type({ id: ListIdSchema })['~standard'] },
  query: {
    '~standard': type({
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'pagination_token?': PaginationTokenLongSchema,
      'user.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a User object.'),
      'expansions?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'pinned_tweet_id'[]")
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe(
          'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
        ),
      'tweet.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type.enumerated(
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
              ),
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a Tweet object.'),
    })['~standard'],
  },
  response: { '~standard': Get2ListsIdFollowersResponseSchema['~standard'] },
})

export const get2ListsIdMembersHandler = defineHandler({
  param: { '~standard': type({ id: ListIdSchema })['~standard'] },
  query: {
    '~standard': type({
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'pagination_token?': PaginationTokenLongSchema,
      'user.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a User object.'),
      'expansions?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'pinned_tweet_id'[]")
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe(
          'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
        ),
      'tweet.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type.enumerated(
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
              ),
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a Tweet object.'),
    })['~standard'],
  },
  response: { '~standard': Get2ListsIdMembersResponseSchema['~standard'] },
})

export const post2ListsIdMembersHandler = defineHandler({
  param: { '~standard': type({ id: ListIdSchema })['~standard'] },
  json: { '~standard': ListAddUserRequestSchema['~standard'] },
  response: { '~standard': ListMutateResponseSchema['~standard'] },
})

export const delete2ListsIdMembersUserIdHandler = defineHandler({
  param: { '~standard': type({ id: ListIdSchema, user_id: UserIdSchema })['~standard'] },
  response: { '~standard': ListMutateResponseSchema['~standard'] },
})

export const get2ListsIdTweetsHandler = defineHandler({
  param: { '~standard': type({ id: ListIdSchema })['~standard'] },
  query: {
    '~standard': type({
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'pagination_token?': PaginationToken36Schema,
      'tweet.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type.enumerated(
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
              ),
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a Tweet object.'),
      'expansions?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'attachments.media_keys' | 'attachments.poll_ids' | 'author_id' | 'edit_history_tweet_ids' | 'entities.mentions.username' | 'geo.place_id' | 'in_reply_to_user_id' | 'referenced_tweets.id' | 'referenced_tweets.id.author_id'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe(
          'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
        ),
      'media.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'type' | 'url' | 'variants' | 'width'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a Media object.'),
      'poll.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'duration_minutes' | 'end_datetime' | 'id' | 'options' | 'voting_status'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a Poll object.'),
      'user.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a User object.'),
      'place.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'contained_within' | 'country' | 'country_code' | 'full_name' | 'geo' | 'id' | 'name' | 'place_type'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a Place object.'),
    })['~standard'],
  },
  response: { '~standard': Get2ListsIdTweetsResponseSchema['~standard'] },
})

export const get2OpenapiJsonHandler = defineHandler({
  response: { '~standard': type({})['~standard'] },
})

export const get2SpacesHandler = defineHandler({
  query: {
    '~standard': type({
      ids: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            type('string')
              .and(/^[a-zA-Z0-9]{1,13}$/)
              .describe('The unique identifier of this Space.'),
          ).array(),
        ).and(type('1 <= unknown[] <= 100')),
      ),
      'space.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type.enumerated(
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
              ),
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a Space object.'),
      'expansions?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'creator_id' | 'host_ids' | 'invited_user_ids' | 'speaker_ids' | 'topic_ids'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe(
          'The list of fields you can expand for a [Space](#Space) object. If the field has an ID, it can be expanded into a full object.',
        ),
      'user.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a User object.'),
      'topic.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type("'description' | 'id' | 'name'").array())
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a Topic object.'),
    })['~standard'],
  },
  response: { '~standard': Get2SpacesResponseSchema['~standard'] },
})

export const get2SpacesByCreatorIdsHandler = defineHandler({
  query: {
    '~standard': type({
      user_ids: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(UserIdSchema).array()).and(type('1 <= unknown[] <= 100')),
      ),
      'space.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type.enumerated(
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
              ),
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a Space object.'),
      'expansions?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'creator_id' | 'host_ids' | 'invited_user_ids' | 'speaker_ids' | 'topic_ids'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe(
          'The list of fields you can expand for a [Space](#Space) object. If the field has an ID, it can be expanded into a full object.',
        ),
      'user.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a User object.'),
      'topic.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type("'description' | 'id' | 'name'").array())
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a Topic object.'),
    })['~standard'],
  },
  response: { '~standard': Get2SpacesByCreatorIdsResponseSchema['~standard'] },
})

export const get2SpacesSearchHandler = defineHandler({
  query: {
    '~standard': type({
      query: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 2048 || ctx.mustBe('at most 2048 characters')),
      'state?': "'live' | 'scheduled' | 'all'",
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'space.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type.enumerated(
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
              ),
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a Space object.'),
      'expansions?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'creator_id' | 'host_ids' | 'invited_user_ids' | 'speaker_ids' | 'topic_ids'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe(
          'The list of fields you can expand for a [Space](#Space) object. If the field has an ID, it can be expanded into a full object.',
        ),
      'user.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a User object.'),
      'topic.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type("'description' | 'id' | 'name'").array())
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a Topic object.'),
    })['~standard'],
  },
  response: { '~standard': Get2SpacesSearchResponseSchema['~standard'] },
})

export const get2SpacesIdHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[a-zA-Z0-9]{1,13}$/)
        .describe('The unique identifier of this Space.'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'space.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type.enumerated(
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
              ),
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a Space object.'),
      'expansions?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'creator_id' | 'host_ids' | 'invited_user_ids' | 'speaker_ids' | 'topic_ids'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe(
          'The list of fields you can expand for a [Space](#Space) object. If the field has an ID, it can be expanded into a full object.',
        ),
      'user.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a User object.'),
      'topic.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type("'description' | 'id' | 'name'").array())
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a Topic object.'),
    })['~standard'],
  },
  response: { '~standard': Get2SpacesIdResponseSchema['~standard'] },
})

export const get2SpacesIdBuyersHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[a-zA-Z0-9]{1,13}$/)
        .describe('The unique identifier of this Space.'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'pagination_token?': PaginationToken32Schema,
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'user.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a User object.'),
      'expansions?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'pinned_tweet_id'[]")
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe(
          'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
        ),
      'tweet.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type.enumerated(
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
              ),
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a Tweet object.'),
    })['~standard'],
  },
  response: { '~standard': Get2SpacesIdBuyersResponseSchema['~standard'] },
})

export const get2SpacesIdTweetsHandler = defineHandler({
  param: {
    '~standard': type({
      id: type('string')
        .and(/^[a-zA-Z0-9]{1,13}$/)
        .describe('The unique identifier of this Space.'),
    })['~standard'],
  },
  query: {
    '~standard': type({
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'tweet.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type.enumerated(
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
              ),
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a Tweet object.'),
      'expansions?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'attachments.media_keys' | 'attachments.poll_ids' | 'author_id' | 'edit_history_tweet_ids' | 'entities.mentions.username' | 'geo.place_id' | 'in_reply_to_user_id' | 'referenced_tweets.id' | 'referenced_tweets.id.author_id'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe(
          'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
        ),
      'media.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'type' | 'url' | 'variants' | 'width'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a Media object.'),
      'poll.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'duration_minutes' | 'end_datetime' | 'id' | 'options' | 'voting_status'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a Poll object.'),
      'user.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a User object.'),
      'place.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'contained_within' | 'country' | 'country_code' | 'full_name' | 'geo' | 'id' | 'name' | 'place_type'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a Place object.'),
    })['~standard'],
  },
  response: { '~standard': Get2SpacesIdTweetsResponseSchema['~standard'] },
})

export const get2TweetsHandler = defineHandler({
  query: {
    '~standard': type({
      ids: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(TweetIdSchema).array()).and(type('1 <= unknown[] <= 100')),
      ),
      'tweet.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type.enumerated(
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
              ),
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a Tweet object.'),
      'expansions?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'attachments.media_keys' | 'attachments.poll_ids' | 'author_id' | 'edit_history_tweet_ids' | 'entities.mentions.username' | 'geo.place_id' | 'in_reply_to_user_id' | 'referenced_tweets.id' | 'referenced_tweets.id.author_id'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe(
          'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
        ),
      'media.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'type' | 'url' | 'variants' | 'width'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a Media object.'),
      'poll.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'duration_minutes' | 'end_datetime' | 'id' | 'options' | 'voting_status'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a Poll object.'),
      'user.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a User object.'),
      'place.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'contained_within' | 'country' | 'country_code' | 'full_name' | 'geo' | 'id' | 'name' | 'place_type'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a Place object.'),
    })['~standard'],
  },
  response: { '~standard': Get2TweetsResponseSchema['~standard'] },
})

export const post2TweetsHandler = defineHandler({
  json: { '~standard': TweetCreateRequestSchema['~standard'] },
  response: { '~standard': TweetCreateResponseSchema['~standard'] },
})

export const get2TweetsComplianceStreamHandler = defineHandler({
  query: {
    '~standard': type({
      'backfill_minutes?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 5',
        ),
      partition: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 4',
        ),
      'start_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
  response: { '~standard': TweetComplianceStreamResponseSchema['~standard'] },
})

export const get2TweetsCountsAllHandler = defineHandler({
  query: {
    '~standard': type({
      query: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters')),
      'start_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'since_id?': TweetIdSchema,
      'until_id?': TweetIdSchema,
      'next_token?': PaginationToken36Schema,
      'pagination_token?': PaginationToken36Schema,
      'granularity?': "'minute' | 'hour' | 'day'",
      'search_count.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type("'end' | 'start' | 'tweet_count'").array())
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a SearchCount object.'),
    })['~standard'],
  },
  response: { '~standard': Get2TweetsCountsAllResponseSchema['~standard'] },
})

export const get2TweetsCountsRecentHandler = defineHandler({
  query: {
    '~standard': type({
      query: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters')),
      'start_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'since_id?': TweetIdSchema,
      'until_id?': TweetIdSchema,
      'next_token?': PaginationToken36Schema,
      'pagination_token?': PaginationToken36Schema,
      'granularity?': "'minute' | 'hour' | 'day'",
      'search_count.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(type("'end' | 'start' | 'tweet_count'").array())
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a SearchCount object.'),
    })['~standard'],
  },
  response: { '~standard': Get2TweetsCountsRecentResponseSchema['~standard'] },
})

export const get2TweetsFirehoseStreamHandler = defineHandler({
  query: {
    '~standard': type({
      'backfill_minutes?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 5',
        ),
      partition: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 20',
        ),
      'start_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'tweet.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type.enumerated(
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
              ),
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a Tweet object.'),
      'expansions?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'attachments.media_keys' | 'attachments.poll_ids' | 'author_id' | 'edit_history_tweet_ids' | 'entities.mentions.username' | 'geo.place_id' | 'in_reply_to_user_id' | 'referenced_tweets.id' | 'referenced_tweets.id.author_id'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe(
          'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
        ),
      'media.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'type' | 'url' | 'variants' | 'width'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a Media object.'),
      'poll.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'duration_minutes' | 'end_datetime' | 'id' | 'options' | 'voting_status'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a Poll object.'),
      'user.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a User object.'),
      'place.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'contained_within' | 'country' | 'country_code' | 'full_name' | 'geo' | 'id' | 'name' | 'place_type'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a Place object.'),
    })['~standard'],
  },
  response: { '~standard': StreamingTweetResponseSchema['~standard'] },
})

export const get2TweetsLabelStreamHandler = defineHandler({
  query: {
    '~standard': type({
      'backfill_minutes?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 5',
        ),
      'start_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
  response: { '~standard': TweetLabelStreamResponseSchema['~standard'] },
})

export const get2TweetsSampleStreamHandler = defineHandler({
  query: {
    '~standard': type({
      'backfill_minutes?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 5',
        ),
      'tweet.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type.enumerated(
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
              ),
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a Tweet object.'),
      'expansions?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'attachments.media_keys' | 'attachments.poll_ids' | 'author_id' | 'edit_history_tweet_ids' | 'entities.mentions.username' | 'geo.place_id' | 'in_reply_to_user_id' | 'referenced_tweets.id' | 'referenced_tweets.id.author_id'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe(
          'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
        ),
      'media.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'type' | 'url' | 'variants' | 'width'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a Media object.'),
      'poll.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'duration_minutes' | 'end_datetime' | 'id' | 'options' | 'voting_status'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a Poll object.'),
      'user.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a User object.'),
      'place.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'contained_within' | 'country' | 'country_code' | 'full_name' | 'geo' | 'id' | 'name' | 'place_type'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a Place object.'),
    })['~standard'],
  },
  response: { '~standard': StreamingTweetResponseSchema['~standard'] },
})

export const get2TweetsSample10StreamHandler = defineHandler({
  query: {
    '~standard': type({
      'backfill_minutes?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 5',
        ),
      partition: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 2',
        ),
      'start_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'tweet.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type.enumerated(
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
              ),
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a Tweet object.'),
      'expansions?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'attachments.media_keys' | 'attachments.poll_ids' | 'author_id' | 'edit_history_tweet_ids' | 'entities.mentions.username' | 'geo.place_id' | 'in_reply_to_user_id' | 'referenced_tweets.id' | 'referenced_tweets.id.author_id'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe(
          'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
        ),
      'media.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'type' | 'url' | 'variants' | 'width'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a Media object.'),
      'poll.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'duration_minutes' | 'end_datetime' | 'id' | 'options' | 'voting_status'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a Poll object.'),
      'user.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a User object.'),
      'place.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'contained_within' | 'country' | 'country_code' | 'full_name' | 'geo' | 'id' | 'name' | 'place_type'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a Place object.'),
    })['~standard'],
  },
  response: { '~standard': Get2TweetsSample10StreamResponseSchema['~standard'] },
})

export const get2TweetsSearchAllHandler = defineHandler({
  query: {
    '~standard': type({
      query: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters')),
      'start_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'since_id?': TweetIdSchema,
      'until_id?': TweetIdSchema,
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 10 & number.integer <= 500',
        ),
      'next_token?': PaginationToken36Schema,
      'pagination_token?': PaginationToken36Schema,
      'sort_order?': "'recency' | 'relevancy'",
      'tweet.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type.enumerated(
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
              ),
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a Tweet object.'),
      'expansions?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'attachments.media_keys' | 'attachments.poll_ids' | 'author_id' | 'edit_history_tweet_ids' | 'entities.mentions.username' | 'geo.place_id' | 'in_reply_to_user_id' | 'referenced_tweets.id' | 'referenced_tweets.id.author_id'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe(
          'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
        ),
      'media.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'type' | 'url' | 'variants' | 'width'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a Media object.'),
      'poll.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'duration_minutes' | 'end_datetime' | 'id' | 'options' | 'voting_status'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a Poll object.'),
      'user.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a User object.'),
      'place.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'contained_within' | 'country' | 'country_code' | 'full_name' | 'geo' | 'id' | 'name' | 'place_type'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a Place object.'),
    })['~standard'],
  },
  response: { '~standard': Get2TweetsSearchAllResponseSchema['~standard'] },
})

export const get2TweetsSearchRecentHandler = defineHandler({
  query: {
    '~standard': type({
      query: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters')),
      'start_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'since_id?': TweetIdSchema,
      'until_id?': TweetIdSchema,
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 10 & number.integer <= 100',
        ),
      'next_token?': PaginationToken36Schema,
      'pagination_token?': PaginationToken36Schema,
      'sort_order?': "'recency' | 'relevancy'",
      'tweet.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type.enumerated(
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
              ),
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a Tweet object.'),
      'expansions?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'attachments.media_keys' | 'attachments.poll_ids' | 'author_id' | 'edit_history_tweet_ids' | 'entities.mentions.username' | 'geo.place_id' | 'in_reply_to_user_id' | 'referenced_tweets.id' | 'referenced_tweets.id.author_id'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe(
          'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
        ),
      'media.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'type' | 'url' | 'variants' | 'width'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a Media object.'),
      'poll.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'duration_minutes' | 'end_datetime' | 'id' | 'options' | 'voting_status'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a Poll object.'),
      'user.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a User object.'),
      'place.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'contained_within' | 'country' | 'country_code' | 'full_name' | 'geo' | 'id' | 'name' | 'place_type'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a Place object.'),
    })['~standard'],
  },
  response: { '~standard': Get2TweetsSearchRecentResponseSchema['~standard'] },
})

export const get2TweetsSearchStreamHandler = defineHandler({
  query: {
    '~standard': type({
      'backfill_minutes?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 5',
        ),
      'start_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'tweet.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type.enumerated(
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
              ),
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a Tweet object.'),
      'expansions?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'attachments.media_keys' | 'attachments.poll_ids' | 'author_id' | 'edit_history_tweet_ids' | 'entities.mentions.username' | 'geo.place_id' | 'in_reply_to_user_id' | 'referenced_tweets.id' | 'referenced_tweets.id.author_id'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe(
          'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
        ),
      'media.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'type' | 'url' | 'variants' | 'width'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a Media object.'),
      'poll.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'duration_minutes' | 'end_datetime' | 'id' | 'options' | 'voting_status'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a Poll object.'),
      'user.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a User object.'),
      'place.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'contained_within' | 'country' | 'country_code' | 'full_name' | 'geo' | 'id' | 'name' | 'place_type'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a Place object.'),
    })['~standard'],
  },
  response: { '~standard': FilteredStreamingTweetResponseSchema['~standard'] },
})

export const get2TweetsSearchStreamRulesHandler = defineHandler({
  query: {
    '~standard': type({
      'ids?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(RuleIdSchema).array(),
      ),
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
        ),
      'pagination_token?': type('string').narrow(
        (data, ctx) => [...data].length === 16 || ctx.mustBe('exactly 16 characters'),
      ),
    })['~standard'],
  },
  response: { '~standard': RulesLookupResponseSchema['~standard'] },
})

export const post2TweetsSearchStreamRulesHandler = defineHandler({
  query: {
    '~standard': type({
      'dry_run?': type(/^(?:true|1|yes|on|y|enabled|false|0|no|off|n|disabled)$/i).pipe((data) =>
        /^(?:true|1|yes|on|y|enabled)$/i.test(data),
      ),
    })['~standard'],
  },
  json: { '~standard': AddOrDeleteRulesRequestSchema['~standard'] },
  response: { '~standard': AddOrDeleteRulesResponseSchema['~standard'] },
})

export const get2TweetsIdHandler = defineHandler({
  param: { '~standard': type({ id: TweetIdSchema })['~standard'] },
  query: {
    '~standard': type({
      'tweet.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type.enumerated(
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
              ),
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a Tweet object.'),
      'expansions?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'attachments.media_keys' | 'attachments.poll_ids' | 'author_id' | 'edit_history_tweet_ids' | 'entities.mentions.username' | 'geo.place_id' | 'in_reply_to_user_id' | 'referenced_tweets.id' | 'referenced_tweets.id.author_id'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe(
          'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
        ),
      'media.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'type' | 'url' | 'variants' | 'width'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a Media object.'),
      'poll.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'duration_minutes' | 'end_datetime' | 'id' | 'options' | 'voting_status'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a Poll object.'),
      'user.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a User object.'),
      'place.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'contained_within' | 'country' | 'country_code' | 'full_name' | 'geo' | 'id' | 'name' | 'place_type'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a Place object.'),
    })['~standard'],
  },
  response: { '~standard': Get2TweetsIdResponseSchema['~standard'] },
})

export const delete2TweetsIdHandler = defineHandler({
  param: { '~standard': type({ id: TweetIdSchema })['~standard'] },
  response: { '~standard': TweetDeleteResponseSchema['~standard'] },
})

export const get2TweetsIdLikingUsersHandler = defineHandler({
  param: { '~standard': type({ id: TweetIdSchema })['~standard'] },
  query: {
    '~standard': type({
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'pagination_token?': PaginationToken36Schema,
      'user.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a User object.'),
      'expansions?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'pinned_tweet_id'[]")
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe(
          'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
        ),
      'tweet.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type.enumerated(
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
              ),
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a Tweet object.'),
    })['~standard'],
  },
  response: { '~standard': Get2TweetsIdLikingUsersResponseSchema['~standard'] },
})

export const get2TweetsIdQuoteTweetsHandler = defineHandler({
  param: { '~standard': type({ id: TweetIdSchema })['~standard'] },
  query: {
    '~standard': type({
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 10 & number.integer <= 100',
        ),
      'pagination_token?': PaginationToken36Schema,
      'exclude?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type("'replies' | 'retweets'").array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'tweet.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type.enumerated(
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
              ),
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a Tweet object.'),
      'expansions?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'attachments.media_keys' | 'attachments.poll_ids' | 'author_id' | 'edit_history_tweet_ids' | 'entities.mentions.username' | 'geo.place_id' | 'in_reply_to_user_id' | 'referenced_tweets.id' | 'referenced_tweets.id.author_id'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe(
          'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
        ),
      'media.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'type' | 'url' | 'variants' | 'width'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a Media object.'),
      'poll.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'duration_minutes' | 'end_datetime' | 'id' | 'options' | 'voting_status'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a Poll object.'),
      'user.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a User object.'),
      'place.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'contained_within' | 'country' | 'country_code' | 'full_name' | 'geo' | 'id' | 'name' | 'place_type'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a Place object.'),
    })['~standard'],
  },
  response: { '~standard': Get2TweetsIdQuoteTweetsResponseSchema['~standard'] },
})

export const get2TweetsIdRetweetedByHandler = defineHandler({
  param: { '~standard': type({ id: TweetIdSchema })['~standard'] },
  query: {
    '~standard': type({
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'pagination_token?': PaginationToken36Schema,
      'user.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a User object.'),
      'expansions?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'pinned_tweet_id'[]")
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe(
          'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
        ),
      'tweet.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type.enumerated(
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
              ),
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a Tweet object.'),
    })['~standard'],
  },
  response: { '~standard': Get2TweetsIdRetweetedByResponseSchema['~standard'] },
})

export const put2TweetsTweetIdHiddenHandler = defineHandler({
  param: { '~standard': type({ tweet_id: TweetIdSchema })['~standard'] },
  json: { '~standard': TweetHideRequestSchema['~standard'] },
  response: { '~standard': TweetHideResponseSchema['~standard'] },
})

export const get2UsersHandler = defineHandler({
  query: {
    '~standard': type({
      ids: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type(UserIdSchema).array()).and(type('1 <= unknown[] <= 100')),
      ),
      'user.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a User object.'),
      'expansions?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'pinned_tweet_id'[]")
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe(
          'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
        ),
      'tweet.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type.enumerated(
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
              ),
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a Tweet object.'),
    })['~standard'],
  },
  response: { '~standard': Get2UsersResponseSchema['~standard'] },
})

export const get2UsersByHandler = defineHandler({
  query: {
    '~standard': type({
      usernames: type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(
          type(
            type('string')
              .and(/^[A-Za-z0-9_]{1,15}$/)
              .describe('The Twitter handle (screen name) of this User.'),
          ).array(),
        ).and(type('1 <= unknown[] <= 100')),
      ),
      'user.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a User object.'),
      'expansions?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'pinned_tweet_id'[]")
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe(
          'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
        ),
      'tweet.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type.enumerated(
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
              ),
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a Tweet object.'),
    })['~standard'],
  },
  response: { '~standard': Get2UsersByResponseSchema['~standard'] },
})

export const get2UsersByUsernameUsernameHandler = defineHandler({
  param: {
    '~standard': type({ username: type('string').and(/^[A-Za-z0-9_]{1,15}$/) })['~standard'],
  },
  query: {
    '~standard': type({
      'user.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a User object.'),
      'expansions?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'pinned_tweet_id'[]")
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe(
          'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
        ),
      'tweet.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type.enumerated(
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
              ),
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a Tweet object.'),
    })['~standard'],
  },
  response: { '~standard': Get2UsersByUsernameUsernameResponseSchema['~standard'] },
})

export const get2UsersComplianceStreamHandler = defineHandler({
  query: {
    '~standard': type({
      'backfill_minutes?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 0 & number.integer <= 5',
        ),
      partition: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 4',
        ),
      'start_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    })['~standard'],
  },
  response: { '~standard': UserComplianceStreamResponseSchema['~standard'] },
})

export const get2UsersMeHandler = defineHandler({
  query: {
    '~standard': type({
      'user.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a User object.'),
      'expansions?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'pinned_tweet_id'[]")
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe(
          'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
        ),
      'tweet.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type.enumerated(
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
              ),
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a Tweet object.'),
    })['~standard'],
  },
  response: { '~standard': Get2UsersMeResponseSchema['~standard'] },
})

export const get2UsersIdHandler = defineHandler({
  param: { '~standard': type({ id: UserIdSchema })['~standard'] },
  query: {
    '~standard': type({
      'user.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a User object.'),
      'expansions?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'pinned_tweet_id'[]")
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe(
          'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
        ),
      'tweet.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type.enumerated(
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
              ),
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a Tweet object.'),
    })['~standard'],
  },
  response: { '~standard': Get2UsersIdResponseSchema['~standard'] },
})

export const get2UsersIdBlockingHandler = defineHandler({
  param: { '~standard': type({ id: UserIdMatchesAuthenticatedUserSchema })['~standard'] },
  query: {
    '~standard': type({
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
        ),
      'pagination_token?': PaginationToken32Schema,
      'user.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a User object.'),
      'expansions?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'pinned_tweet_id'[]")
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe(
          'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
        ),
      'tweet.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type.enumerated(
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
              ),
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a Tweet object.'),
    })['~standard'],
  },
  response: { '~standard': Get2UsersIdBlockingResponseSchema['~standard'] },
})

export const post2UsersIdBlockingHandler = defineHandler({
  param: { '~standard': type({ id: UserIdMatchesAuthenticatedUserSchema })['~standard'] },
  json: { '~standard': BlockUserRequestSchema['~standard'] },
  response: { '~standard': BlockUserMutationResponseSchema['~standard'] },
})

export const get2UsersIdBookmarksHandler = defineHandler({
  param: { '~standard': type({ id: UserIdMatchesAuthenticatedUserSchema })['~standard'] },
  query: {
    '~standard': type({
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'pagination_token?': PaginationToken36Schema,
      'tweet.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type.enumerated(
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
              ),
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a Tweet object.'),
      'expansions?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'attachments.media_keys' | 'attachments.poll_ids' | 'author_id' | 'edit_history_tweet_ids' | 'entities.mentions.username' | 'geo.place_id' | 'in_reply_to_user_id' | 'referenced_tweets.id' | 'referenced_tweets.id.author_id'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe(
          'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
        ),
      'media.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'type' | 'url' | 'variants' | 'width'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a Media object.'),
      'poll.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'duration_minutes' | 'end_datetime' | 'id' | 'options' | 'voting_status'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a Poll object.'),
      'user.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a User object.'),
      'place.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'contained_within' | 'country' | 'country_code' | 'full_name' | 'geo' | 'id' | 'name' | 'place_type'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a Place object.'),
    })['~standard'],
  },
  response: { '~standard': Get2UsersIdBookmarksResponseSchema['~standard'] },
})

export const post2UsersIdBookmarksHandler = defineHandler({
  param: { '~standard': type({ id: UserIdMatchesAuthenticatedUserSchema })['~standard'] },
  json: { '~standard': BookmarkAddRequestSchema['~standard'] },
  response: { '~standard': BookmarkMutationResponseSchema['~standard'] },
})

export const delete2UsersIdBookmarksTweetIdHandler = defineHandler({
  param: {
    '~standard': type({ id: UserIdMatchesAuthenticatedUserSchema, tweet_id: TweetIdSchema })[
      '~standard'
    ],
  },
  response: { '~standard': BookmarkMutationResponseSchema['~standard'] },
})

export const get2UsersIdFollowedListsHandler = defineHandler({
  param: { '~standard': type({ id: UserIdSchema })['~standard'] },
  query: {
    '~standard': type({
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'pagination_token?': PaginationTokenLongSchema,
      'list.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'created_at' | 'description' | 'follower_count' | 'id' | 'member_count' | 'name' | 'owner_id' | 'private'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a List object.'),
      'expansions?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'owner_id'[]")
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe(
          'The list of fields you can expand for a [List](#List) object. If the field has an ID, it can be expanded into a full object.',
        ),
      'user.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a User object.'),
    })['~standard'],
  },
  response: { '~standard': Get2UsersIdFollowedListsResponseSchema['~standard'] },
})

export const post2UsersIdFollowedListsHandler = defineHandler({
  param: { '~standard': type({ id: UserIdMatchesAuthenticatedUserSchema })['~standard'] },
  json: { '~standard': ListFollowedRequestSchema['~standard'] },
  response: { '~standard': ListFollowedResponseSchema['~standard'] },
})

export const delete2UsersIdFollowedListsListIdHandler = defineHandler({
  param: {
    '~standard': type({ id: UserIdMatchesAuthenticatedUserSchema, list_id: ListIdSchema })[
      '~standard'
    ],
  },
  response: { '~standard': ListFollowedResponseSchema['~standard'] },
})

export const get2UsersIdFollowersHandler = defineHandler({
  param: { '~standard': type({ id: UserIdSchema })['~standard'] },
  query: {
    '~standard': type({
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
        ),
      'pagination_token?': PaginationToken32Schema,
      'user.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a User object.'),
      'expansions?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'pinned_tweet_id'[]")
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe(
          'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
        ),
      'tweet.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type.enumerated(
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
              ),
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a Tweet object.'),
    })['~standard'],
  },
  response: { '~standard': Get2UsersIdFollowersResponseSchema['~standard'] },
})

export const get2UsersIdFollowingHandler = defineHandler({
  param: { '~standard': type({ id: UserIdSchema })['~standard'] },
  query: {
    '~standard': type({
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
        ),
      'pagination_token?': PaginationToken32Schema,
      'user.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a User object.'),
      'expansions?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'pinned_tweet_id'[]")
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe(
          'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
        ),
      'tweet.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type.enumerated(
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
              ),
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a Tweet object.'),
    })['~standard'],
  },
  response: { '~standard': Get2UsersIdFollowingResponseSchema['~standard'] },
})

export const post2UsersIdFollowingHandler = defineHandler({
  param: { '~standard': type({ id: UserIdMatchesAuthenticatedUserSchema })['~standard'] },
  json: { '~standard': UsersFollowingCreateRequestSchema['~standard'] },
  response: { '~standard': UsersFollowingCreateResponseSchema['~standard'] },
})

export const get2UsersIdLikedTweetsHandler = defineHandler({
  param: { '~standard': type({ id: UserIdSchema })['~standard'] },
  query: {
    '~standard': type({
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 5 & number.integer <= 100',
        ),
      'pagination_token?': PaginationToken36Schema,
      'tweet.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type.enumerated(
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
              ),
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a Tweet object.'),
      'expansions?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'attachments.media_keys' | 'attachments.poll_ids' | 'author_id' | 'edit_history_tweet_ids' | 'entities.mentions.username' | 'geo.place_id' | 'in_reply_to_user_id' | 'referenced_tweets.id' | 'referenced_tweets.id.author_id'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe(
          'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
        ),
      'media.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'type' | 'url' | 'variants' | 'width'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a Media object.'),
      'poll.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'duration_minutes' | 'end_datetime' | 'id' | 'options' | 'voting_status'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a Poll object.'),
      'user.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a User object.'),
      'place.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'contained_within' | 'country' | 'country_code' | 'full_name' | 'geo' | 'id' | 'name' | 'place_type'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a Place object.'),
    })['~standard'],
  },
  response: { '~standard': Get2UsersIdLikedTweetsResponseSchema['~standard'] },
})

export const post2UsersIdLikesHandler = defineHandler({
  param: { '~standard': type({ id: UserIdMatchesAuthenticatedUserSchema })['~standard'] },
  json: { '~standard': UsersLikesCreateRequestSchema['~standard'] },
  response: { '~standard': UsersLikesCreateResponseSchema['~standard'] },
})

export const delete2UsersIdLikesTweetIdHandler = defineHandler({
  param: {
    '~standard': type({ id: UserIdMatchesAuthenticatedUserSchema, tweet_id: TweetIdSchema })[
      '~standard'
    ],
  },
  response: { '~standard': UsersLikesDeleteResponseSchema['~standard'] },
})

export const get2UsersIdListMembershipsHandler = defineHandler({
  param: { '~standard': type({ id: UserIdSchema })['~standard'] },
  query: {
    '~standard': type({
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'pagination_token?': PaginationTokenLongSchema,
      'list.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'created_at' | 'description' | 'follower_count' | 'id' | 'member_count' | 'name' | 'owner_id' | 'private'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a List object.'),
      'expansions?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'owner_id'[]")
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe(
          'The list of fields you can expand for a [List](#List) object. If the field has an ID, it can be expanded into a full object.',
        ),
      'user.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a User object.'),
    })['~standard'],
  },
  response: { '~standard': Get2UsersIdListMembershipsResponseSchema['~standard'] },
})

export const get2UsersIdMentionsHandler = defineHandler({
  param: { '~standard': type({ id: UserIdSchema })['~standard'] },
  query: {
    '~standard': type({
      'since_id?': TweetIdSchema,
      'until_id?': TweetIdSchema,
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 5 & number.integer <= 100',
        ),
      'pagination_token?': PaginationToken36Schema,
      'start_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'tweet.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type.enumerated(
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
              ),
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a Tweet object.'),
      'expansions?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'attachments.media_keys' | 'attachments.poll_ids' | 'author_id' | 'edit_history_tweet_ids' | 'entities.mentions.username' | 'geo.place_id' | 'in_reply_to_user_id' | 'referenced_tweets.id' | 'referenced_tweets.id.author_id'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe(
          'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
        ),
      'media.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'type' | 'url' | 'variants' | 'width'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a Media object.'),
      'poll.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'duration_minutes' | 'end_datetime' | 'id' | 'options' | 'voting_status'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a Poll object.'),
      'user.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a User object.'),
      'place.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'contained_within' | 'country' | 'country_code' | 'full_name' | 'geo' | 'id' | 'name' | 'place_type'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a Place object.'),
    })['~standard'],
  },
  response: { '~standard': Get2UsersIdMentionsResponseSchema['~standard'] },
})

export const get2UsersIdMutingHandler = defineHandler({
  param: { '~standard': type({ id: UserIdMatchesAuthenticatedUserSchema })['~standard'] },
  query: {
    '~standard': type({
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 1000',
        ),
      'pagination_token?': PaginationTokenLongSchema,
      'user.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a User object.'),
      'expansions?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'pinned_tweet_id'[]")
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe(
          'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
        ),
      'tweet.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type.enumerated(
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
              ),
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a Tweet object.'),
    })['~standard'],
  },
  response: { '~standard': Get2UsersIdMutingResponseSchema['~standard'] },
})

export const post2UsersIdMutingHandler = defineHandler({
  param: { '~standard': type({ id: UserIdMatchesAuthenticatedUserSchema })['~standard'] },
  json: { '~standard': MuteUserRequestSchema['~standard'] },
  response: { '~standard': MuteUserMutationResponseSchema['~standard'] },
})

export const get2UsersIdOwnedListsHandler = defineHandler({
  param: { '~standard': type({ id: UserIdSchema })['~standard'] },
  query: {
    '~standard': type({
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'pagination_token?': PaginationTokenLongSchema,
      'list.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'created_at' | 'description' | 'follower_count' | 'id' | 'member_count' | 'name' | 'owner_id' | 'private'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a List object.'),
      'expansions?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'owner_id'[]")
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe(
          'The list of fields you can expand for a [List](#List) object. If the field has an ID, it can be expanded into a full object.',
        ),
      'user.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a User object.'),
    })['~standard'],
  },
  response: { '~standard': Get2UsersIdOwnedListsResponseSchema['~standard'] },
})

export const get2UsersIdPinnedListsHandler = defineHandler({
  param: { '~standard': type({ id: UserIdMatchesAuthenticatedUserSchema })['~standard'] },
  query: {
    '~standard': type({
      'list.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'created_at' | 'description' | 'follower_count' | 'id' | 'member_count' | 'name' | 'owner_id' | 'private'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a List object.'),
      'expansions?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type("'owner_id'[]")
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe(
          'The list of fields you can expand for a [List](#List) object. If the field has an ID, it can be expanded into a full object.',
        ),
      'user.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a User object.'),
    })['~standard'],
  },
  response: { '~standard': Get2UsersIdPinnedListsResponseSchema['~standard'] },
})

export const post2UsersIdPinnedListsHandler = defineHandler({
  param: { '~standard': type({ id: UserIdMatchesAuthenticatedUserSchema })['~standard'] },
  json: { '~standard': ListPinnedRequestSchema['~standard'] },
  response: { '~standard': ListPinnedResponseSchema['~standard'] },
})

export const delete2UsersIdPinnedListsListIdHandler = defineHandler({
  param: {
    '~standard': type({ id: UserIdMatchesAuthenticatedUserSchema, list_id: ListIdSchema })[
      '~standard'
    ],
  },
  response: { '~standard': ListUnpinResponseSchema['~standard'] },
})

export const post2UsersIdRetweetsHandler = defineHandler({
  param: { '~standard': type({ id: UserIdMatchesAuthenticatedUserSchema })['~standard'] },
  json: { '~standard': UsersRetweetsCreateRequestSchema['~standard'] },
  response: { '~standard': UsersRetweetsCreateResponseSchema['~standard'] },
})

export const delete2UsersIdRetweetsSourceTweetIdHandler = defineHandler({
  param: {
    '~standard': type({ id: UserIdMatchesAuthenticatedUserSchema, source_tweet_id: TweetIdSchema })[
      '~standard'
    ],
  },
  response: { '~standard': UsersRetweetsDeleteResponseSchema['~standard'] },
})

export const get2UsersIdTimelinesReverseChronologicalHandler = defineHandler({
  param: { '~standard': type({ id: UserIdMatchesAuthenticatedUserSchema })['~standard'] },
  query: {
    '~standard': type({
      'since_id?': TweetIdSchema,
      'until_id?': TweetIdSchema,
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 1 & number.integer <= 100',
        ),
      'pagination_token?': PaginationToken36Schema,
      'exclude?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type("'replies' | 'retweets'")
          .array()
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'start_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'tweet.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type.enumerated(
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
              ),
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a Tweet object.'),
      'expansions?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'attachments.media_keys' | 'attachments.poll_ids' | 'author_id' | 'edit_history_tweet_ids' | 'entities.mentions.username' | 'geo.place_id' | 'in_reply_to_user_id' | 'referenced_tweets.id' | 'referenced_tweets.id.author_id'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe(
          'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
        ),
      'media.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'type' | 'url' | 'variants' | 'width'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a Media object.'),
      'poll.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'duration_minutes' | 'end_datetime' | 'id' | 'options' | 'voting_status'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a Poll object.'),
      'user.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a User object.'),
      'place.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'contained_within' | 'country' | 'country_code' | 'full_name' | 'geo' | 'id' | 'name' | 'place_type'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a Place object.'),
    })['~standard'],
  },
  response: { '~standard': Get2UsersIdTimelinesReverseChronologicalResponseSchema['~standard'] },
})

export const get2UsersIdTweetsHandler = defineHandler({
  param: { '~standard': type({ id: UserIdSchema })['~standard'] },
  query: {
    '~standard': type({
      'since_id?': TweetIdSchema,
      'until_id?': TweetIdSchema,
      'max_results?': type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to(
          'number.integer >= -2147483648 & number.integer <= 2147483647 & number.integer >= 5 & number.integer <= 100',
        ),
      'pagination_token?': PaginationToken36Schema,
      'exclude?': type('unknown').pipe(
        (data) => (data === undefined || Array.isArray(data) ? data : [data]),
        type(type("'replies' | 'retweets'").array())
          .and(type('unknown[] >= 1'))
          .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
      ),
      'start_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'end_time?': type(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
      'tweet.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              type.enumerated(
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
              ),
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a Tweet object.'),
      'expansions?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'attachments.media_keys' | 'attachments.poll_ids' | 'author_id' | 'edit_history_tweet_ids' | 'entities.mentions.username' | 'geo.place_id' | 'in_reply_to_user_id' | 'referenced_tweets.id' | 'referenced_tweets.id.author_id'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe(
          'The list of fields you can expand for a [Tweet](#Tweet) object. If the field has an ID, it can be expanded into a full object.',
        ),
      'media.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'alt_text' | 'duration_ms' | 'height' | 'media_key' | 'non_public_metrics' | 'organic_metrics' | 'preview_image_url' | 'promoted_metrics' | 'public_metrics' | 'type' | 'url' | 'variants' | 'width'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a Media object.'),
      'poll.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'duration_minutes' | 'end_datetime' | 'id' | 'options' | 'voting_status'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a Poll object.'),
      'user.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'created_at' | 'description' | 'entities' | 'id' | 'location' | 'name' | 'pinned_tweet_id' | 'profile_image_url' | 'protected' | 'public_metrics' | 'url' | 'username' | 'verified' | 'verified_type' | 'withheld'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a User object.'),
      'place.fields?': type('unknown')
        .pipe(
          (data) => (data === undefined || Array.isArray(data) ? data : [data]),
          type(
            type(
              "'contained_within' | 'country' | 'country_code' | 'full_name' | 'geo' | 'id' | 'name' | 'place_type'",
            ).array(),
          )
            .and(type('unknown[] >= 1'))
            .narrow((data: unknown[], ctx) => new Set(data).size === data.length),
        )
        .describe('The fields available for a Place object.'),
    })['~standard'],
  },
  response: { '~standard': Get2UsersIdTweetsResponseSchema['~standard'] },
})

export const delete2UsersSourceUserIdBlockingTargetUserIdHandler = defineHandler({
  param: {
    '~standard': type({
      source_user_id: UserIdMatchesAuthenticatedUserSchema,
      target_user_id: UserIdSchema,
    })['~standard'],
  },
  response: { '~standard': BlockUserMutationResponseSchema['~standard'] },
})

export const delete2UsersSourceUserIdFollowingTargetUserIdHandler = defineHandler({
  param: {
    '~standard': type({
      source_user_id: UserIdMatchesAuthenticatedUserSchema,
      target_user_id: UserIdSchema,
    })['~standard'],
  },
  response: { '~standard': UsersFollowingDeleteResponseSchema['~standard'] },
})

export const delete2UsersSourceUserIdMutingTargetUserIdHandler = defineHandler({
  param: {
    '~standard': type({
      source_user_id: UserIdMatchesAuthenticatedUserSchema,
      target_user_id: UserIdSchema,
    })['~standard'],
  },
  response: { '~standard': MuteUserMutationResponseSchema['~standard'] },
})
