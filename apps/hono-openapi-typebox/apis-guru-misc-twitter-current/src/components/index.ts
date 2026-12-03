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

export const RuleTagSchema = Type.String({
  ref: 'RuleTag',
  description: 'A tag meant for the labeling of user provided rules.',
  examples: ['Non-retweeted coffee Tweets'],
})

export type RuleTag = Static<typeof RuleTagSchema>

export const RuleValueSchema = Type.String({
  ref: 'RuleValue',
  description: 'The filterlang value of the rule.',
  examples: ['coffee -is:retweet'],
})

export type RuleValue = Static<typeof RuleValueSchema>

export const RuleNoIdSchema = Type.Object(
  { tag: Type.Optional(RuleTagSchema), value: RuleValueSchema },
  { ref: 'RuleNoId', description: 'A user-provided stream filtering rule.' },
)

export type RuleNoId = Static<typeof RuleNoIdSchema>

export const AddRulesRequestSchema = Type.Object(
  { add: Type.Array(RuleNoIdSchema) },
  {
    ref: 'AddRulesRequest',
    description: 'A request to add a user-specified stream filtering rule.',
  },
)

export type AddRulesRequest = Static<typeof AddRulesRequestSchema>

export const RuleIdSchema = Type.String({
  ref: 'RuleId',
  pattern: '^[0-9]{1,19}$',
  description: 'Unique identifier of this rule.',
  examples: ['120897978112909812'],
})

export type RuleId = Static<typeof RuleIdSchema>

export const DeleteRulesRequestSchema = Type.Object(
  {
    delete: Type.Object(
      {
        ids: Type.Optional(
          Type.Array(RuleIdSchema, {
            description: 'IDs of all deleted user-specified stream filtering rules.',
          }),
        ),
        values: Type.Optional(
          Type.Array(RuleValueSchema, {
            description: 'Values of all deleted user-specified stream filtering rules.',
          }),
        ),
      },
      { description: 'IDs and values of all deleted user-specified stream filtering rules.' },
    ),
  },
  {
    ref: 'DeleteRulesRequest',
    description: 'A response from deleting user-specified stream filtering rules.',
  },
)

export type DeleteRulesRequest = Static<typeof DeleteRulesRequestSchema>

export const AddOrDeleteRulesRequestSchema = Type.Union(
  [AddRulesRequestSchema, DeleteRulesRequestSchema],
  { ref: 'AddOrDeleteRulesRequest' },
)

export type AddOrDeleteRulesRequest = Static<typeof AddOrDeleteRulesRequestSchema>

export const RuleSchema = Type.Object(
  { id: Type.Optional(RuleIdSchema), tag: Type.Optional(RuleTagSchema), value: RuleValueSchema },
  { ref: 'Rule', description: 'A user-provided stream filtering rule.' },
)

export type Rule = Static<typeof RuleSchema>

export const ProblemSchema = Type.Object(
  {
    detail: Type.Optional(Type.String()),
    status: Type.Optional(Type.Integer()),
    title: Type.String(),
    type: Type.String(),
  },
  {
    ref: 'Problem',
    description:
      'An HTTP Problem Details object, as defined in IETF RFC 7807 (https://tools.ietf.org/html/rfc7807).',
  },
)

export type Problem = Static<typeof ProblemSchema>

export const NextTokenSchema = Type.String({
  ref: 'NextToken',
  minLength: 1,
  description: 'The next token.',
})

export type NextToken = Static<typeof NextTokenSchema>

export const RulesRequestSummarySchema = Type.Union(
  [
    Type.Object(
      {
        created: Type.Integer({
          description: 'Number of user-specified stream filtering rules that were created.',
          examples: [1],
        }),
        invalid: Type.Integer({
          description: 'Number of invalid user-specified stream filtering rules.',
          examples: [1],
        }),
        not_created: Type.Integer({
          description: 'Number of user-specified stream filtering rules that were not created.',
          examples: [1],
        }),
        valid: Type.Integer({
          description: 'Number of valid user-specified stream filtering rules.',
          examples: [1],
        }),
      },
      {
        description:
          'A summary of the results of the addition of user-specified stream filtering rules.',
      },
    ),
    Type.Object({
      deleted: Type.Integer({
        description: 'Number of user-specified stream filtering rules that were deleted.',
      }),
      not_deleted: Type.Integer({
        description: 'Number of user-specified stream filtering rules that were not deleted.',
      }),
    }),
  ],
  { ref: 'RulesRequestSummary' },
)

export type RulesRequestSummary = Static<typeof RulesRequestSummarySchema>

export const RulesResponseMetadataSchema = Type.Object(
  {
    next_token: Type.Optional(NextTokenSchema),
    result_count: Type.Optional(Type.Integer({ description: 'Number of Rules in result set.' })),
    sent: Type.String(),
    summary: Type.Optional(RulesRequestSummarySchema),
  },
  { ref: 'RulesResponseMetadata' },
)

export type RulesResponseMetadata = Static<typeof RulesResponseMetadataSchema>

export const AddOrDeleteRulesResponseSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Array(RuleSchema, {
        description: 'All user-specified stream filtering rules that were created.',
      }),
    ),
    errors: Type.Optional(Type.Array(ProblemSchema, { minItems: 1 })),
    meta: RulesResponseMetadataSchema,
  },
  {
    ref: 'AddOrDeleteRulesResponse',
    description: 'A response from modifying user-specified stream filtering rules.',
  },
)

export type AddOrDeleteRulesResponse = Static<typeof AddOrDeleteRulesResponseSchema>

export const AggregateSchema = Type.Integer({
  ref: 'Aggregate',
  description: 'The sum of results returned in this response.',
})

export type Aggregate = Static<typeof AggregateSchema>

export const MediaHeightSchema = Type.Integer({
  ref: 'MediaHeight',
  minimum: 0,
  description: 'The height of the media in pixels.',
})

export type MediaHeight = Static<typeof MediaHeightSchema>

export const MediaKeySchema = Type.String({
  ref: 'MediaKey',
  pattern: '^([0-9]+)_([0-9]+)$',
  description: 'The Media Key identifier for this attachment.',
})

export type MediaKey = Static<typeof MediaKeySchema>

export const MediaWidthSchema = Type.Integer({
  ref: 'MediaWidth',
  minimum: 0,
  description: 'The width of the media in pixels.',
})

export type MediaWidth = Static<typeof MediaWidthSchema>

export const MediaSchema = Type.Object(
  {
    height: Type.Optional(MediaHeightSchema),
    media_key: Type.Optional(MediaKeySchema),
    type: Type.String(),
    width: Type.Optional(MediaWidthSchema),
  },
  { ref: 'Media' },
)

export type Media = Static<typeof MediaSchema>

export const VariantSchema = Type.Object(
  {
    bit_rate: Type.Optional(Type.Integer({ description: 'The bit rate of the media.' })),
    content_type: Type.Optional(Type.String({ description: 'The content type of the media.' })),
    url: Type.Optional(Type.String({ format: 'uri', description: 'The url to the media.' })),
  },
  { ref: 'Variant' },
)

export type Variant = Static<typeof VariantSchema>

export const VariantsSchema = Type.Array(VariantSchema, {
  ref: 'Variants',
  description: 'An array of all available variants of the media.',
})

export type Variants = Static<typeof VariantsSchema>

export const AnimatedGifSchema = Type.Intersect(
  [
    MediaSchema,
    Type.Object({
      preview_image_url: Type.Optional(Type.String({ format: 'uri' })),
      variants: Type.Optional(VariantsSchema),
    }),
  ],
  { ref: 'AnimatedGif' },
)

export type AnimatedGif = Static<typeof AnimatedGifSchema>

export const BlockUserMutationResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Object({ blocking: Type.Optional(Type.Boolean()) })),
    errors: Type.Optional(Type.Array(ProblemSchema, { minItems: 1 })),
  },
  { ref: 'BlockUserMutationResponse' },
)

export type BlockUserMutationResponse = Static<typeof BlockUserMutationResponseSchema>

export const UserIdSchema = Type.String({
  ref: 'UserId',
  pattern: '^[0-9]{1,19}$',
  description:
    'Unique identifier of this User. This is returned as a string in order to avoid complications with languages and tools that cannot handle large integers.',
  examples: ['2244994945'],
})

export type UserId = Static<typeof UserIdSchema>

export const BlockUserRequestSchema = Type.Object(
  { target_user_id: UserIdSchema },
  { ref: 'BlockUserRequest' },
)

export type BlockUserRequest = Static<typeof BlockUserRequestSchema>

export const TweetIdSchema = Type.String({
  ref: 'TweetId',
  pattern: '^[0-9]{1,19}$',
  description:
    'Unique identifier of this Tweet. This is returned as a string in order to avoid complications with languages and tools that cannot handle large integers.',
  examples: ['1346889436626259968'],
})

export type TweetId = Static<typeof TweetIdSchema>

export const BookmarkAddRequestSchema = Type.Object(
  { tweet_id: TweetIdSchema },
  { ref: 'BookmarkAddRequest' },
)

export type BookmarkAddRequest = Static<typeof BookmarkAddRequestSchema>

export const BookmarkMutationResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Object({ bookmarked: Type.Optional(Type.Boolean()) })),
    errors: Type.Optional(Type.Array(ProblemSchema, { minItems: 1 })),
  },
  { ref: 'BookmarkMutationResponse' },
)

export type BookmarkMutationResponse = Static<typeof BookmarkMutationResponseSchema>

export const EntityIndicesInclusiveExclusiveSchema = Type.Object(
  {
    end: Type.Integer({
      minimum: 0,
      description:
        'Index (zero-based) at which position this entity ends.  The index is exclusive.',
      examples: [61],
    }),
    start: Type.Integer({
      minimum: 0,
      description:
        'Index (zero-based) at which position this entity starts.  The index is inclusive.',
      examples: [50],
    }),
  },
  {
    ref: 'EntityIndicesInclusiveExclusive',
    description:
      'Represent a boundary range (start and end index) for a recognized entity (for example a hashtag or a mention). `start` must be smaller than `end`.  The start index is inclusive, the end index is exclusive.',
  },
)

export type EntityIndicesInclusiveExclusive = Static<typeof EntityIndicesInclusiveExclusiveSchema>

export const CashtagFieldsSchema = Type.Object(
  { tag: Type.String({ examples: ['TWTR'] }) },
  {
    ref: 'CashtagFields',
    description:
      'Represent the portion of text recognized as a Cashtag, and its start and end position within the text.',
  },
)

export type CashtagFields = Static<typeof CashtagFieldsSchema>

export const CashtagEntitySchema = Type.Intersect(
  [EntityIndicesInclusiveExclusiveSchema, CashtagFieldsSchema],
  { ref: 'CashtagEntity' },
)

export type CashtagEntity = Static<typeof CashtagEntitySchema>

export const ClientDisconnectedProblemSchema = ProblemSchema

export type ClientDisconnectedProblem = Static<typeof ClientDisconnectedProblemSchema>

export const ClientForbiddenProblemSchema = Type.Intersect(
  [
    ProblemSchema,
    Type.Object({
      reason: Type.Optional(
        Type.Union([
          Type.Literal('official-client-forbidden'),
          Type.Literal('client-not-enrolled'),
        ]),
      ),
      registration_url: Type.Optional(Type.String({ format: 'uri' })),
    }),
  ],
  {
    ref: 'ClientForbiddenProblem',
    description: 'A problem that indicates your client is forbidden from making this request.',
  },
)

export type ClientForbiddenProblem = Static<typeof ClientForbiddenProblemSchema>

export const CreatedAtSchema = Type.String({
  ref: 'CreatedAt',
  format: 'date-time',
  description: 'Creation time of the compliance job.',
  examples: ['2021-01-06T18:40:40.000Z'],
})

export type CreatedAt = Static<typeof CreatedAtSchema>

export const DownloadExpirationSchema = Type.String({
  ref: 'DownloadExpiration',
  format: 'date-time',
  description: 'Expiration time of the download URL.',
  examples: ['2021-01-06T18:40:40.000Z'],
})

export type DownloadExpiration = Static<typeof DownloadExpirationSchema>

export const DownloadUrlSchema = Type.String({
  ref: 'DownloadUrl',
  format: 'uri',
  description: 'URL from which the user will retrieve their compliance results.',
})

export type DownloadUrl = Static<typeof DownloadUrlSchema>

export const JobIdSchema = Type.String({
  ref: 'JobId',
  pattern: '^[0-9]{1,19}$',
  description: 'Compliance Job ID.',
  examples: ['1372966999991541762'],
})

export type JobId = Static<typeof JobIdSchema>

export const ComplianceJobNameSchema = Type.String({
  ref: 'ComplianceJobName',
  maxLength: 64,
  description: 'User-provided name for a compliance job.',
  examples: ['my-job'],
})

export type ComplianceJobName = Static<typeof ComplianceJobNameSchema>

export const ComplianceJobStatusSchema = Type.Union(
  [
    Type.Literal('created'),
    Type.Literal('in_progress'),
    Type.Literal('failed'),
    Type.Literal('complete'),
    Type.Literal('expired'),
  ],
  { ref: 'ComplianceJobStatus', description: 'Status of a compliance job.' },
)

export type ComplianceJobStatus = Static<typeof ComplianceJobStatusSchema>

export const ComplianceJobTypeSchema = Type.Union([Type.Literal('tweets'), Type.Literal('users')], {
  ref: 'ComplianceJobType',
  description: 'Type of compliance job to list.',
})

export type ComplianceJobType = Static<typeof ComplianceJobTypeSchema>

export const UploadExpirationSchema = Type.String({
  ref: 'UploadExpiration',
  format: 'date-time',
  description: 'Expiration time of the upload URL.',
  examples: ['2021-01-06T18:40:40.000Z'],
})

export type UploadExpiration = Static<typeof UploadExpirationSchema>

export const UploadUrlSchema = Type.String({
  ref: 'UploadUrl',
  format: 'uri',
  description: 'URL to which the user will upload their Tweet or user IDs.',
})

export type UploadUrl = Static<typeof UploadUrlSchema>

export const ComplianceJobSchema = Type.Object(
  {
    created_at: CreatedAtSchema,
    download_expires_at: DownloadExpirationSchema,
    download_url: DownloadUrlSchema,
    id: JobIdSchema,
    name: Type.Optional(ComplianceJobNameSchema),
    status: ComplianceJobStatusSchema,
    type: ComplianceJobTypeSchema,
    upload_expires_at: UploadExpirationSchema,
    upload_url: UploadUrlSchema,
  },
  { ref: 'ComplianceJob' },
)

export type ComplianceJob = Static<typeof ComplianceJobSchema>

export const ConflictProblemSchema = ProblemSchema

export type ConflictProblem = Static<typeof ConflictProblemSchema>

export const ConnectionExceptionProblemSchema = Type.Intersect(
  [
    ProblemSchema,
    Type.Object({
      connection_issue: Type.Optional(
        Type.Union([
          Type.Literal('TooManyConnections'),
          Type.Literal('ProvisioningSubscription'),
          Type.Literal('RuleConfigurationIssue'),
          Type.Literal('RulesInvalidIssue'),
        ]),
      ),
    }),
  ],
  {
    ref: 'ConnectionExceptionProblem',
    description: 'A problem that indicates something is wrong with the connection.',
  },
)

export type ConnectionExceptionProblem = Static<typeof ConnectionExceptionProblemSchema>

export const ContextAnnotationDomainFieldsSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({ description: 'Description of the context annotation domain.' }),
    ),
    id: Type.String({
      pattern: '^[0-9]{1,19}$',
      description: 'The unique id for a context annotation domain.',
    }),
    name: Type.Optional(Type.String({ description: 'Name of the context annotation domain.' })),
  },
  {
    ref: 'ContextAnnotationDomainFields',
    description: 'Represents the data for the context annotation domain.',
  },
)

export type ContextAnnotationDomainFields = Static<typeof ContextAnnotationDomainFieldsSchema>

export const ContextAnnotationEntityFieldsSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({ description: 'Description of the context annotation entity.' }),
    ),
    id: Type.String({
      pattern: '^[0-9]{1,19}$',
      description: 'The unique id for a context annotation entity.',
    }),
    name: Type.Optional(Type.String({ description: 'Name of the context annotation entity.' })),
  },
  {
    ref: 'ContextAnnotationEntityFields',
    description: 'Represents the data for the context annotation entity.',
  },
)

export type ContextAnnotationEntityFields = Static<typeof ContextAnnotationEntityFieldsSchema>

export const ContextAnnotationSchema = Type.Object(
  { domain: ContextAnnotationDomainFieldsSchema, entity: ContextAnnotationEntityFieldsSchema },
  { ref: 'ContextAnnotation', description: 'Annotation inferred from the Tweet text.' },
)

export type ContextAnnotation = Static<typeof ContextAnnotationSchema>

export const CountryCodeSchema = Type.String({
  ref: 'CountryCode',
  pattern: '^[A-Z]{2}$',
  description: 'A two-letter ISO 3166-1 alpha-2 country code.',
  examples: ['US'],
})

export type CountryCode = Static<typeof CountryCodeSchema>

export const MediaIdSchema = Type.String({
  ref: 'MediaId',
  pattern: '^[0-9]{1,19}$',
  description: 'The unique identifier of this Media.',
  examples: ['1146654567674912769'],
})

export type MediaId = Static<typeof MediaIdSchema>

export const DmMediaAttachmentSchema = Type.Object(
  { media_id: MediaIdSchema },
  { ref: 'DmMediaAttachment' },
)

export type DmMediaAttachment = Static<typeof DmMediaAttachmentSchema>

export const DmAttachmentsSchema = Type.Array(DmMediaAttachmentSchema, {
  ref: 'DmAttachments',
  description: 'Attachments to a DM Event.',
})

export type DmAttachments = Static<typeof DmAttachmentsSchema>

export const CreateAttachmentsMessageRequestSchema = Type.Object(
  {
    attachments: DmAttachmentsSchema,
    text: Type.Optional(Type.String({ minLength: 1, description: 'Text of the message.' })),
  },
  { ref: 'CreateAttachmentsMessageRequest' },
)

export type CreateAttachmentsMessageRequest = Static<typeof CreateAttachmentsMessageRequestSchema>

export const CreateComplianceJobRequestSchema = Type.Object(
  {
    name: Type.Optional(ComplianceJobNameSchema),
    resumable: Type.Optional(
      Type.Boolean({
        description:
          'If true, this endpoint will return a pre-signed URL with resumable uploads enabled.',
      }),
    ),
    type: Type.Union([Type.Literal('tweets'), Type.Literal('users')], {
      description: 'Type of compliance job to list.',
    }),
  },
  {
    ref: 'CreateComplianceJobRequest',
    description: 'A request to create a new batch compliance job.',
  },
)

export type CreateComplianceJobRequest = Static<typeof CreateComplianceJobRequestSchema>

export const CreateComplianceJobResponseSchema = Type.Object(
  {
    data: Type.Optional(ComplianceJobSchema),
    errors: Type.Optional(Type.Array(ProblemSchema, { minItems: 1 })),
  },
  { ref: 'CreateComplianceJobResponse' },
)

export type CreateComplianceJobResponse = Static<typeof CreateComplianceJobResponseSchema>

export const CreateTextMessageRequestSchema = Type.Object(
  {
    attachments: Type.Optional(DmAttachmentsSchema),
    text: Type.String({ minLength: 1, description: 'Text of the message.' }),
  },
  { ref: 'CreateTextMessageRequest' },
)

export type CreateTextMessageRequest = Static<typeof CreateTextMessageRequestSchema>

export const CreateMessageRequestSchema = Type.Union(
  [CreateTextMessageRequestSchema, CreateAttachmentsMessageRequestSchema],
  { ref: 'CreateMessageRequest' },
)

export type CreateMessageRequest = Static<typeof CreateMessageRequestSchema>

export const DmParticipantsSchema = Type.Array(UserIdSchema, {
  ref: 'DmParticipants',
  minItems: 2,
  maxItems: 49,
  description: 'Participants for the DM Conversation.',
})

export type DmParticipants = Static<typeof DmParticipantsSchema>

export const CreateDmConversationRequestSchema = Type.Object(
  {
    conversation_type: Type.Literal('Group', {
      description: 'The conversation type that is being created.',
    }),
    message: CreateMessageRequestSchema,
    participant_ids: DmParticipantsSchema,
  },
  { ref: 'CreateDmConversationRequest', additionalProperties: false },
)

export type CreateDmConversationRequest = Static<typeof CreateDmConversationRequestSchema>

export const DmConversationIdSchema = Type.String({
  ref: 'DmConversationId',
  pattern: '^([0-9]{1,19}-[0-9]{1,19}|[0-9]{15,19})$',
  description:
    "Unique identifier of a DM conversation. This can either be a numeric string, or a pair of numeric strings separated by a '-' character in the case of one-on-one DM Conversations.",
  examples: ['123123123-456456456'],
})

export type DmConversationId = Static<typeof DmConversationIdSchema>

export const DmEventIdSchema = Type.String({
  ref: 'DmEventId',
  pattern: '^[0-9]{1,19}$',
  description: 'Unique identifier of a DM Event.',
  examples: ['1146654567674912769'],
})

export type DmEventId = Static<typeof DmEventIdSchema>

export const CreateDmEventResponseSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Object({ dm_conversation_id: DmConversationIdSchema, dm_event_id: DmEventIdSchema }),
    ),
    errors: Type.Optional(Type.Array(ProblemSchema, { minItems: 1 })),
  },
  { ref: 'CreateDmEventResponse' },
)

export type CreateDmEventResponse = Static<typeof CreateDmEventResponseSchema>

export const DisallowedResourceProblemSchema = Type.Intersect(
  [
    ProblemSchema,
    Type.Object({
      resource_id: Type.String(),
      resource_type: Type.Union([
        Type.Literal('user'),
        Type.Literal('tweet'),
        Type.Literal('media'),
        Type.Literal('list'),
        Type.Literal('space'),
      ]),
      section: Type.Union([Type.Literal('data'), Type.Literal('includes')]),
    }),
  ],
  {
    ref: 'DisallowedResourceProblem',
    description:
      'A problem that indicates that the resource requested violates the precepts of this API.',
  },
)

export type DisallowedResourceProblem = Static<typeof DisallowedResourceProblemSchema>

export const DmEventSchema = Type.Object(
  {
    attachments: Type.Optional(
      Type.Object(
        {
          card_ids: Type.Optional(
            Type.Array(Type.String(), {
              minItems: 1,
              description: 'A list of card IDs (if cards are attached).',
            }),
          ),
          media_keys: Type.Optional(
            Type.Array(MediaKeySchema, {
              minItems: 1,
              description:
                'A list of Media Keys for each one of the media attachments (if media are attached).',
            }),
          ),
        },
        { description: 'Specifies the type of attachments (if any) present in this DM.' },
      ),
    ),
    created_at: Type.Optional(Type.String({ format: 'date-time' })),
    dm_conversation_id: Type.Optional(DmConversationIdSchema),
    event_type: Type.String({ examples: ['MessageCreate'] }),
    id: DmEventIdSchema,
    participant_ids: Type.Optional(
      Type.Array(UserIdSchema, {
        minItems: 1,
        description:
          'A list of participants for a ParticipantsJoin or ParticipantsLeave event_type.',
      }),
    ),
    referenced_tweets: Type.Optional(
      Type.Array(Type.Object({ id: TweetIdSchema }), {
        minItems: 1,
        description: 'A list of Tweets this DM refers to.',
      }),
    ),
    sender_id: Type.Optional(UserIdSchema),
    text: Type.Optional(Type.String()),
  },
  { ref: 'DmEvent' },
)

export type DmEvent = Static<typeof DmEventSchema>

export const DuplicateRuleProblemSchema = Type.Intersect(
  [
    ProblemSchema,
    Type.Object({ id: Type.Optional(Type.String()), value: Type.Optional(Type.String()) }),
  ],
  { ref: 'DuplicateRuleProblem', description: 'The rule you have submitted is a duplicate.' },
)

export type DuplicateRuleProblem = Static<typeof DuplicateRuleProblemSchema>

export const EndSchema = Type.String({
  ref: 'End',
  format: 'date-time',
  description: 'The end time of the bucket.',
})

export type End = Static<typeof EndSchema>

export const EntityIndicesInclusiveInclusiveSchema = Type.Object(
  {
    end: Type.Integer({
      minimum: 0,
      description:
        'Index (zero-based) at which position this entity ends.  The index is inclusive.',
      examples: [61],
    }),
    start: Type.Integer({
      minimum: 0,
      description:
        'Index (zero-based) at which position this entity starts.  The index is inclusive.',
      examples: [50],
    }),
  },
  {
    ref: 'EntityIndicesInclusiveInclusive',
    description:
      'Represent a boundary range (start and end index) for a recognized entity (for example a hashtag or a mention). `start` must be smaller than `end`.  The start index is inclusive, the end index is inclusive.',
  },
)

export type EntityIndicesInclusiveInclusive = Static<typeof EntityIndicesInclusiveInclusiveSchema>

export const ErrorSchema = Type.Object(
  { code: Type.Integer(), message: Type.String() },
  { ref: 'Error' },
)

export type Error = Static<typeof ErrorSchema>

export const PlaceIdSchema = Type.String({
  ref: 'PlaceId',
  description: 'The identifier for this place.',
  examples: ['f7eb2fa2fea288b1'],
})

export type PlaceId = Static<typeof PlaceIdSchema>

export const PositionSchema = Type.Array(Type.Number(), {
  ref: 'Position',
  minItems: 2,
  maxItems: 2,
  description:
    'A [GeoJson Position](https://tools.ietf.org/html/rfc7946#section-3.1.1) in the format `[longitude,latitude]`.',
  examples: [[-105.18816086351444, 40.247749999999996]],
})

export type Position = Static<typeof PositionSchema>

export const PointSchema = Type.Object(
  { coordinates: PositionSchema, type: Type.Literal('Point', { examples: ['Point'] }) },
  {
    ref: 'Point',
    description:
      'A [GeoJson Point](https://tools.ietf.org/html/rfc7946#section-3.1.2) geometry object.',
  },
)

export type Point = Static<typeof PointSchema>

export const GeoSchema = Type.Object(
  {
    bbox: Type.Array(Type.Number({ minimum: -180, maximum: 180 }), {
      minItems: 4,
      maxItems: 4,
      examples: [[-105.193475, 39.60973, -105.053164, 39.761974]],
    }),
    geometry: Type.Optional(PointSchema),
    properties: Type.Object({}),
    type: Type.Literal('Feature'),
  },
  { ref: 'Geo' },
)

export type Geo = Static<typeof GeoSchema>

export const PlaceTypeSchema = Type.Union(
  [
    Type.Literal('poi'),
    Type.Literal('neighborhood'),
    Type.Literal('city'),
    Type.Literal('admin'),
    Type.Literal('country'),
    Type.Literal('unknown'),
  ],
  { ref: 'PlaceType', examples: ['city'] },
)

export type PlaceType = Static<typeof PlaceTypeSchema>

export const PlaceSchema = Type.Object(
  {
    contained_within: Type.Optional(Type.Array(PlaceIdSchema, { minItems: 1 })),
    country: Type.Optional(
      Type.String({
        description: 'The full name of the county in which this place exists.',
        examples: ['United States'],
      }),
    ),
    country_code: Type.Optional(CountryCodeSchema),
    full_name: Type.String({
      description: 'The full name of this place.',
      examples: ['Lakewood, CO'],
    }),
    geo: Type.Optional(GeoSchema),
    id: PlaceIdSchema,
    name: Type.Optional(
      Type.String({
        description: 'The human readable name of this place.',
        examples: ['Lakewood'],
      }),
    ),
    place_type: Type.Optional(PlaceTypeSchema),
  },
  { ref: 'Place' },
)

export type Place = Static<typeof PlaceSchema>

export const PollIdSchema = Type.String({
  ref: 'PollId',
  pattern: '^[0-9]{1,19}$',
  description: 'Unique identifier of this poll.',
  examples: ['1365059861688410112'],
})

export type PollId = Static<typeof PollIdSchema>

export const PollOptionLabelSchema = Type.String({
  ref: 'PollOptionLabel',
  minLength: 1,
  maxLength: 25,
  description: 'The text of a poll choice.',
})

export type PollOptionLabel = Static<typeof PollOptionLabelSchema>

export const PollOptionSchema = Type.Object(
  {
    label: PollOptionLabelSchema,
    position: Type.Integer({ description: 'Position of this choice in the poll.' }),
    votes: Type.Integer({ description: 'Number of users who voted for this choice.' }),
  },
  { ref: 'PollOption', description: 'Describes a choice in a Poll object.' },
)

export type PollOption = Static<typeof PollOptionSchema>

export const PollSchema = Type.Object(
  {
    duration_minutes: Type.Optional(Type.Integer({ minimum: 5, maximum: 10080 })),
    end_datetime: Type.Optional(Type.String({ format: 'date-time' })),
    id: PollIdSchema,
    options: Type.Array(PollOptionSchema, { minItems: 2, maxItems: 4 }),
    voting_status: Type.Optional(Type.Union([Type.Literal('open'), Type.Literal('closed')])),
  },
  { ref: 'Poll', description: 'Represent a Poll attached to a Tweet.' },
)

export type Poll = Static<typeof PollSchema>

export const TopicIdSchema = Type.String({
  ref: 'TopicId',
  description: 'Unique identifier of this Topic.',
})

export type TopicId = Static<typeof TopicIdSchema>

export const TopicSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description: 'The description of the given topic.',
        examples: ['All about technology'],
      }),
    ),
    id: TopicIdSchema,
    name: Type.String({ description: 'The name of the given topic.', examples: ['Technology'] }),
  },
  { ref: 'Topic', description: 'The topic of a Space, as selected by its creator.' },
)

export type Topic = Static<typeof TopicSchema>

export const HashtagFieldsSchema = Type.Object(
  { tag: Type.String({ description: 'The text of the Hashtag.', examples: ['MondayMotivation'] }) },
  {
    ref: 'HashtagFields',
    description:
      'Represent the portion of text recognized as a Hashtag, and its start and end position within the text.',
  },
)

export type HashtagFields = Static<typeof HashtagFieldsSchema>

export const HashtagEntitySchema = Type.Intersect(
  [EntityIndicesInclusiveExclusiveSchema, HashtagFieldsSchema],
  { ref: 'HashtagEntity' },
)

export type HashtagEntity = Static<typeof HashtagEntitySchema>

export const UserNameSchema = Type.String({
  ref: 'UserName',
  pattern: '^[A-Za-z0-9_]{1,15}$',
  description: 'The Twitter handle (screen name) of this user.',
})

export type UserName = Static<typeof UserNameSchema>

export const MentionFieldsSchema = Type.Object(
  { id: Type.Optional(UserIdSchema), username: UserNameSchema },
  {
    ref: 'MentionFields',
    description:
      'Represent the portion of text recognized as a User mention, and its start and end position within the text.',
  },
)

export type MentionFields = Static<typeof MentionFieldsSchema>

export const MentionEntitySchema = Type.Intersect(
  [EntityIndicesInclusiveExclusiveSchema, MentionFieldsSchema],
  { ref: 'MentionEntity' },
)

export type MentionEntity = Static<typeof MentionEntitySchema>

export const UrlSchema = Type.String({
  ref: 'Url',
  format: 'uri',
  description: 'A validly formatted URL.',
  examples: ['https://developer.twitter.com/en/docs/twitter-api'],
})

export type Url = Static<typeof UrlSchema>

export const UrlImageSchema = Type.Object(
  {
    height: Type.Optional(MediaHeightSchema),
    url: Type.Optional(UrlSchema),
    width: Type.Optional(MediaWidthSchema),
  },
  { ref: 'UrlImage', description: 'Represent the information for the URL image.' },
)

export type UrlImage = Static<typeof UrlImageSchema>

export const HttpStatusCodeSchema = Type.Integer({
  ref: 'HttpStatusCode',
  minimum: 100,
  maximum: 599,
  description: 'HTTP Status Code.',
})

export type HttpStatusCode = Static<typeof HttpStatusCodeSchema>

export const UrlFieldsSchema = Type.Object(
  {
    description: Type.Optional(
      Type.String({
        description: 'Description of the URL landing page.',
        examples: ['This is a description of the website.'],
      }),
    ),
    display_url: Type.Optional(
      Type.String({
        description: 'The URL as displayed in the Twitter client.',
        examples: ['twittercommunity.com/t/introducing-…'],
      }),
    ),
    expanded_url: Type.Optional(UrlSchema),
    images: Type.Optional(Type.Array(UrlImageSchema, { minItems: 1 })),
    media_key: Type.Optional(MediaKeySchema),
    status: Type.Optional(HttpStatusCodeSchema),
    title: Type.Optional(
      Type.String({
        description: 'Title of the page the URL points to.',
        examples: ['Introducing the v2 follow lookup endpoints'],
      }),
    ),
    unwound_url: Type.Optional(
      Type.String({
        format: 'uri',
        description: 'Fully resolved url.',
        examples: [
          'https://twittercommunity.com/t/introducing-the-v2-follow-lookup-endpoints/147118',
        ],
      }),
    ),
    url: UrlSchema,
  },
  { ref: 'UrlFields', description: 'Represent the portion of text recognized as a URL.' },
)

export type UrlFields = Static<typeof UrlFieldsSchema>

export const UrlEntitySchema = Type.Intersect(
  [EntityIndicesInclusiveExclusiveSchema, UrlFieldsSchema],
  {
    ref: 'UrlEntity',
    description:
      'Represent the portion of text recognized as a URL, and its start and end position within the text.',
  },
)

export type UrlEntity = Static<typeof UrlEntitySchema>

export const FullTextEntitiesSchema = Type.Object(
  {
    annotations: Type.Optional(
      Type.Array(
        Type.Intersect(
          [
            EntityIndicesInclusiveInclusiveSchema,
            Type.Object(
              {
                normalized_text: Type.Optional(
                  Type.String({
                    description: 'Text used to determine annotation.',
                    examples: ['Barack Obama'],
                  }),
                ),
                probability: Type.Optional(
                  Type.Number({
                    minimum: 0,
                    maximum: 1,
                    description: 'Confidence factor for annotation type.',
                  }),
                ),
                type: Type.Optional(
                  Type.String({ description: 'Annotation type.', examples: ['Person'] }),
                ),
              },
              { description: 'Represents the data for the annotation.' },
            ),
          ],
          { description: 'Annotation for entities based on the Tweet text.' },
        ),
        { minItems: 1 },
      ),
    ),
    cashtags: Type.Optional(Type.Array(CashtagEntitySchema, { minItems: 1 })),
    hashtags: Type.Optional(Type.Array(HashtagEntitySchema, { minItems: 1 })),
    mentions: Type.Optional(Type.Array(MentionEntitySchema, { minItems: 1 })),
    urls: Type.Optional(Type.Array(UrlEntitySchema, { minItems: 1 })),
  },
  { ref: 'FullTextEntities' },
)

export type FullTextEntities = Static<typeof FullTextEntitiesSchema>

export const ReplySettingsSchema = Type.Union(
  [
    Type.Literal('everyone'),
    Type.Literal('mentionedUsers'),
    Type.Literal('following'),
    Type.Literal('other'),
  ],
  {
    ref: 'ReplySettings',
    description:
      'Shows who can reply a Tweet. Fields returned are everyone, mentioned_users, and following.',
  },
)

export type ReplySettings = Static<typeof ReplySettingsSchema>

export const TweetTextSchema = Type.String({
  ref: 'TweetText',
  description: 'The content of the Tweet.',
  examples: [
    'Learn how to use the user Tweet timeline and user mention timeline endpoints in the Twitter API v2 to explore Tweet\\u2026 https:\\/\\/t.co\\/56a0vZUx7i',
  ],
})

export type TweetText = Static<typeof TweetTextSchema>

export const TweetWithheldSchema = Type.Object(
  {
    copyright: Type.Boolean({
      description:
        'Indicates if the content is being withheld for on the basis of copyright infringement.',
    }),
    country_codes: Type.Array(CountryCodeSchema, {
      minItems: 1,
      uniqueItems: true,
      description: 'Provides a list of countries where this content is not available.',
    }),
    scope: Type.Optional(
      Type.Union([Type.Literal('tweet'), Type.Literal('user')], {
        description: 'Indicates whether the content being withheld is the `tweet` or a `user`.',
      }),
    ),
  },
  {
    ref: 'TweetWithheld',
    description:
      'Indicates withholding details for [withheld content](https://help.twitter.com/en/rules-and-policies/tweet-withheld-by-country).',
  },
)

export type TweetWithheld = Static<typeof TweetWithheldSchema>

export const TweetSchema = Type.Object(
  {
    attachments: Type.Optional(
      Type.Object(
        {
          media_keys: Type.Optional(
            Type.Array(MediaKeySchema, {
              minItems: 1,
              description:
                'A list of Media Keys for each one of the media attachments (if media are attached).',
            }),
          ),
          poll_ids: Type.Optional(
            Type.Array(PollIdSchema, {
              minItems: 1,
              description: 'A list of poll IDs (if polls are attached).',
            }),
          ),
        },
        { description: 'Specifies the type of attachments (if any) present in this Tweet.' },
      ),
    ),
    author_id: Type.Optional(UserIdSchema),
    context_annotations: Type.Optional(Type.Array(ContextAnnotationSchema, { minItems: 1 })),
    conversation_id: Type.Optional(TweetIdSchema),
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Creation time of the Tweet.',
        examples: ['2021-01-06T18:40:40.000Z'],
      }),
    ),
    edit_controls: Type.Optional(
      Type.Object({
        editable_until: Type.String({
          format: 'date-time',
          description: 'Time when Tweet is no longer editable.',
          examples: ['2021-01-06T18:40:40.000Z'],
        }),
        edits_remaining: Type.Integer({ description: 'Number of times this Tweet can be edited.' }),
        is_edit_eligible: Type.Boolean({
          description: 'Indicates if this Tweet is eligible to be edited.',
          examples: [false],
        }),
      }),
    ),
    edit_history_tweet_ids: Type.Array(TweetIdSchema, {
      minItems: 1,
      description: 'A list of Tweet Ids in this Tweet chain.',
    }),
    entities: Type.Optional(FullTextEntitiesSchema),
    geo: Type.Optional(
      Type.Object(
        { coordinates: Type.Optional(PointSchema), place_id: Type.Optional(PlaceIdSchema) },
        { description: 'The location tagged on the Tweet, if the user provided one.' },
      ),
    ),
    id: TweetIdSchema,
    in_reply_to_user_id: Type.Optional(UserIdSchema),
    lang: Type.Optional(
      Type.String({
        description:
          'Language of the Tweet, if detected by Twitter. Returned as a BCP47 language tag.',
        examples: ['en'],
      }),
    ),
    non_public_metrics: Type.Optional(
      Type.Object(
        {
          impression_count: Type.Optional(
            Type.Integer({ description: 'Number of times this Tweet has been viewed.' }),
          ),
        },
        { description: 'Nonpublic engagement metrics for the Tweet at the time of the request.' },
      ),
    ),
    organic_metrics: Type.Optional(
      Type.Object(
        {
          impression_count: Type.Integer({
            description: 'Number of times this Tweet has been viewed.',
          }),
          like_count: Type.Integer({ description: 'Number of times this Tweet has been liked.' }),
          reply_count: Type.Integer({
            description: 'Number of times this Tweet has been replied to.',
          }),
          retweet_count: Type.Integer({
            description: 'Number of times this Tweet has been Retweeted.',
          }),
        },
        {
          description:
            'Organic nonpublic engagement metrics for the Tweet at the time of the request.',
        },
      ),
    ),
    possibly_sensitive: Type.Optional(
      Type.Boolean({
        description:
          'Indicates if this Tweet contains URLs marked as sensitive, for example content suitable for mature audiences.',
        examples: [false],
      }),
    ),
    promoted_metrics: Type.Optional(
      Type.Object(
        {
          impression_count: Type.Optional(
            Type.Integer({ description: 'Number of times this Tweet has been viewed.' }),
          ),
          like_count: Type.Optional(
            Type.Integer({ description: 'Number of times this Tweet has been liked.' }),
          ),
          reply_count: Type.Optional(
            Type.Integer({ description: 'Number of times this Tweet has been replied to.' }),
          ),
          retweet_count: Type.Optional(
            Type.Integer({ description: 'Number of times this Tweet has been Retweeted.' }),
          ),
        },
        {
          description:
            'Promoted nonpublic engagement metrics for the Tweet at the time of the request.',
        },
      ),
    ),
    public_metrics: Type.Optional(
      Type.Object(
        {
          impression_count: Type.Integer({
            description: 'Number of times this Tweet has been viewed.',
          }),
          like_count: Type.Integer({ description: 'Number of times this Tweet has been liked.' }),
          quote_count: Type.Optional(
            Type.Integer({ description: 'Number of times this Tweet has been quoted.' }),
          ),
          reply_count: Type.Integer({
            description: 'Number of times this Tweet has been replied to.',
          }),
          retweet_count: Type.Integer({
            description: 'Number of times this Tweet has been Retweeted.',
          }),
        },
        { description: 'Engagement metrics for the Tweet at the time of the request.' },
      ),
    ),
    referenced_tweets: Type.Optional(
      Type.Array(
        Type.Object({
          id: TweetIdSchema,
          type: Type.Union([
            Type.Literal('retweeted'),
            Type.Literal('quoted'),
            Type.Literal('replied_to'),
          ]),
        }),
        {
          minItems: 1,
          description:
            'A list of Tweets this Tweet refers to. For example, if the parent Tweet is a Retweet, a Quoted Tweet or a Reply, it will include the related Tweet referenced to by its parent.',
        },
      ),
    ),
    reply_settings: Type.Optional(ReplySettingsSchema),
    source: Type.Optional(Type.String({ description: 'This is deprecated.' })),
    text: TweetTextSchema,
    withheld: Type.Optional(TweetWithheldSchema),
  },
  {
    ref: 'Tweet',
    examples: [
      {
        author_id: '2244994945',
        created_at: 'Wed Jan 06 18:40:40 +0000 2021',
        id: '1346889436626259968',
        text: 'Learn how to use the user Tweet timeline and user mention timeline endpoints in the Twitter API v2 to explore Tweet\\u2026 https:\\/\\/t.co\\/56a0vZUx7i',
      },
    ],
  },
)

export type Tweet = Static<typeof TweetSchema>

export const UserWithheldSchema = Type.Object(
  {
    country_codes: Type.Array(CountryCodeSchema, {
      minItems: 1,
      uniqueItems: true,
      description: 'Provides a list of countries where this content is not available.',
    }),
    scope: Type.Optional(
      Type.Literal('user', {
        description: 'Indicates that the content being withheld is a `user`.',
      }),
    ),
  },
  {
    ref: 'UserWithheld',
    description:
      'Indicates withholding details for [withheld content](https://help.twitter.com/en/rules-and-policies/tweet-withheld-by-country).',
  },
)

export type UserWithheld = Static<typeof UserWithheldSchema>

export const UserSchema = Type.Object(
  {
    created_at: Type.Optional(
      Type.String({ format: 'date-time', description: 'Creation time of this User.' }),
    ),
    description: Type.Optional(
      Type.String({
        description:
          "The text of this User's profile description (also known as bio), if the User provided one.",
      }),
    ),
    entities: Type.Optional(
      Type.Object(
        {
          description: Type.Optional(FullTextEntitiesSchema),
          url: Type.Optional(
            Type.Object(
              { urls: Type.Optional(Type.Array(UrlEntitySchema, { minItems: 1 })) },
              {
                description:
                  "Expanded details for the URL specified in the User's profile, with start and end indices.",
              },
            ),
          ),
        },
        { description: "A list of metadata found in the User's profile description." },
      ),
    ),
    id: UserIdSchema,
    location: Type.Optional(
      Type.String({
        description:
          "The location specified in the User's profile, if the User provided one. As this is a freeform value, it may not indicate a valid location, but it may be fuzzily evaluated when performing searches with location queries.",
      }),
    ),
    name: Type.String({
      description: 'The friendly name of this User, as shown on their profile.',
    }),
    pinned_tweet_id: Type.Optional(TweetIdSchema),
    profile_image_url: Type.Optional(
      Type.String({ format: 'uri', description: 'The URL to the profile image for this User.' }),
    ),
    protected: Type.Optional(
      Type.Boolean({
        description:
          "Indicates if this User has chosen to protect their Tweets (in other words, if this User's Tweets are private).",
      }),
    ),
    public_metrics: Type.Optional(
      Type.Object(
        {
          followers_count: Type.Integer({
            description: 'Number of Users who are following this User.',
          }),
          following_count: Type.Integer({ description: 'Number of Users this User is following.' }),
          listed_count: Type.Integer({
            description: 'The number of lists that include this User.',
          }),
          tweet_count: Type.Integer({
            description: 'The number of Tweets (including Retweets) posted by this User.',
          }),
        },
        { description: 'A list of metrics for this User.' },
      ),
    ),
    url: Type.Optional(Type.String({ description: "The URL specified in the User's profile." })),
    username: UserNameSchema,
    verified: Type.Optional(
      Type.Boolean({ description: 'Indicate if this User is a verified Twitter User.' }),
    ),
    verified_type: Type.Optional(
      Type.String({
        description:
          'The Twitter Blue verified type of the user, eg: blue, government, business or none.',
      }),
    ),
    withheld: Type.Optional(UserWithheldSchema),
  },
  {
    ref: 'User',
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
  },
)

export type User = Static<typeof UserSchema>

export const ExpansionsSchema = Type.Object(
  {
    media: Type.Optional(Type.Array(MediaSchema, { minItems: 1 })),
    places: Type.Optional(Type.Array(PlaceSchema, { minItems: 1 })),
    polls: Type.Optional(Type.Array(PollSchema, { minItems: 1 })),
    topics: Type.Optional(Type.Array(TopicSchema, { minItems: 1 })),
    tweets: Type.Optional(Type.Array(TweetSchema, { minItems: 1 })),
    users: Type.Optional(Type.Array(UserSchema, { minItems: 1 })),
  },
  { ref: 'Expansions' },
)

export type Expansions = Static<typeof ExpansionsSchema>

export const FieldUnauthorizedProblemSchema = Type.Intersect(
  [
    ProblemSchema,
    Type.Object({
      field: Type.String(),
      resource_type: Type.Union([
        Type.Literal('user'),
        Type.Literal('tweet'),
        Type.Literal('media'),
        Type.Literal('list'),
        Type.Literal('space'),
      ]),
      section: Type.Union([Type.Literal('data'), Type.Literal('includes')]),
    }),
  ],
  {
    ref: 'FieldUnauthorizedProblem',
    description:
      'A problem that indicates that you are not allowed to see a particular field on a Tweet, User, etc.',
  },
)

export type FieldUnauthorizedProblem = Static<typeof FieldUnauthorizedProblemSchema>

export const FilteredStreamingTweetResponseSchema = Type.Object(
  {
    data: Type.Optional(TweetSchema),
    errors: Type.Optional(Type.Array(ProblemSchema, { minItems: 1 })),
    includes: Type.Optional(ExpansionsSchema),
    matching_rules: Type.Optional(
      Type.Array(Type.Object({ id: RuleIdSchema, tag: Type.Optional(RuleTagSchema) }), {
        description: 'The list of rules which matched the Tweet',
      }),
    ),
  },
  {
    ref: 'FilteredStreamingTweetResponse',
    description:
      'A Tweet or error that can be returned by the streaming Tweet API. The values returned with a successful streamed Tweet includes the user provided rules that the Tweet matched.',
  },
)

export type FilteredStreamingTweetResponse = Static<typeof FilteredStreamingTweetResponseSchema>

export const GenericProblemSchema = ProblemSchema

export type GenericProblem = Static<typeof GenericProblemSchema>

export const Get2ComplianceJobsIdResponseSchema = Type.Object(
  {
    data: Type.Optional(ComplianceJobSchema),
    errors: Type.Optional(Type.Array(ProblemSchema, { minItems: 1 })),
  },
  { ref: 'Get2ComplianceJobsIdResponse' },
)

export type Get2ComplianceJobsIdResponse = Static<typeof Get2ComplianceJobsIdResponseSchema>

export const ResultCountSchema = Type.Integer({
  ref: 'ResultCount',
  description: 'The number of results returned in this response.',
})

export type ResultCount = Static<typeof ResultCountSchema>

export const Get2ComplianceJobsResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(ComplianceJobSchema, { minItems: 1 })),
    errors: Type.Optional(Type.Array(ProblemSchema, { minItems: 1 })),
    meta: Type.Optional(Type.Object({ result_count: Type.Optional(ResultCountSchema) })),
  },
  { ref: 'Get2ComplianceJobsResponse' },
)

export type Get2ComplianceJobsResponse = Static<typeof Get2ComplianceJobsResponseSchema>

export const PreviousTokenSchema = Type.String({
  ref: 'PreviousToken',
  minLength: 1,
  description: 'The previous token.',
})

export type PreviousToken = Static<typeof PreviousTokenSchema>

export const Get2DmConversationsIdDmEventsResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(DmEventSchema, { minItems: 1 })),
    errors: Type.Optional(Type.Array(ProblemSchema, { minItems: 1 })),
    includes: Type.Optional(ExpansionsSchema),
    meta: Type.Optional(
      Type.Object({
        next_token: Type.Optional(NextTokenSchema),
        previous_token: Type.Optional(PreviousTokenSchema),
        result_count: Type.Optional(ResultCountSchema),
      }),
    ),
  },
  { ref: 'Get2DmConversationsIdDmEventsResponse' },
)

export type Get2DmConversationsIdDmEventsResponse = Static<
  typeof Get2DmConversationsIdDmEventsResponseSchema
>

export const Get2DmConversationsWithParticipantIdDmEventsResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(DmEventSchema, { minItems: 1 })),
    errors: Type.Optional(Type.Array(ProblemSchema, { minItems: 1 })),
    includes: Type.Optional(ExpansionsSchema),
    meta: Type.Optional(
      Type.Object({
        next_token: Type.Optional(NextTokenSchema),
        previous_token: Type.Optional(PreviousTokenSchema),
        result_count: Type.Optional(ResultCountSchema),
      }),
    ),
  },
  { ref: 'Get2DmConversationsWithParticipantIdDmEventsResponse' },
)

export type Get2DmConversationsWithParticipantIdDmEventsResponse = Static<
  typeof Get2DmConversationsWithParticipantIdDmEventsResponseSchema
>

export const Get2DmEventsResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(DmEventSchema, { minItems: 1 })),
    errors: Type.Optional(Type.Array(ProblemSchema, { minItems: 1 })),
    includes: Type.Optional(ExpansionsSchema),
    meta: Type.Optional(
      Type.Object({
        next_token: Type.Optional(NextTokenSchema),
        previous_token: Type.Optional(PreviousTokenSchema),
        result_count: Type.Optional(ResultCountSchema),
      }),
    ),
  },
  { ref: 'Get2DmEventsResponse' },
)

export type Get2DmEventsResponse = Static<typeof Get2DmEventsResponseSchema>

export const Get2ListsIdFollowersResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(UserSchema, { minItems: 1 })),
    errors: Type.Optional(Type.Array(ProblemSchema, { minItems: 1 })),
    includes: Type.Optional(ExpansionsSchema),
    meta: Type.Optional(
      Type.Object({
        next_token: Type.Optional(NextTokenSchema),
        previous_token: Type.Optional(PreviousTokenSchema),
        result_count: Type.Optional(ResultCountSchema),
      }),
    ),
  },
  { ref: 'Get2ListsIdFollowersResponse' },
)

export type Get2ListsIdFollowersResponse = Static<typeof Get2ListsIdFollowersResponseSchema>

export const Get2ListsIdMembersResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(UserSchema, { minItems: 1 })),
    errors: Type.Optional(Type.Array(ProblemSchema, { minItems: 1 })),
    includes: Type.Optional(ExpansionsSchema),
    meta: Type.Optional(
      Type.Object({
        next_token: Type.Optional(NextTokenSchema),
        previous_token: Type.Optional(PreviousTokenSchema),
        result_count: Type.Optional(ResultCountSchema),
      }),
    ),
  },
  { ref: 'Get2ListsIdMembersResponse' },
)

export type Get2ListsIdMembersResponse = Static<typeof Get2ListsIdMembersResponseSchema>

export const ListIdSchema = Type.String({
  ref: 'ListId',
  pattern: '^[0-9]{1,19}$',
  description: 'The unique identifier of this List.',
  examples: ['1146654567674912769'],
})

export type ListId = Static<typeof ListIdSchema>

export const ListSchema = Type.Object(
  {
    created_at: Type.Optional(Type.String({ format: 'date-time' })),
    description: Type.Optional(Type.String()),
    follower_count: Type.Optional(Type.Integer()),
    id: ListIdSchema,
    member_count: Type.Optional(Type.Integer()),
    name: Type.String({ description: 'The name of this List.' }),
    owner_id: Type.Optional(UserIdSchema),
    private: Type.Optional(Type.Boolean()),
  },
  { ref: 'List', description: 'A Twitter List is a curated group of accounts.' },
)

export type List = Static<typeof ListSchema>

export const Get2ListsIdResponseSchema = Type.Object(
  {
    data: Type.Optional(ListSchema),
    errors: Type.Optional(Type.Array(ProblemSchema, { minItems: 1 })),
    includes: Type.Optional(ExpansionsSchema),
  },
  { ref: 'Get2ListsIdResponse' },
)

export type Get2ListsIdResponse = Static<typeof Get2ListsIdResponseSchema>

export const Get2ListsIdTweetsResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(TweetSchema, { minItems: 1 })),
    errors: Type.Optional(Type.Array(ProblemSchema, { minItems: 1 })),
    includes: Type.Optional(ExpansionsSchema),
    meta: Type.Optional(
      Type.Object({
        next_token: Type.Optional(NextTokenSchema),
        previous_token: Type.Optional(PreviousTokenSchema),
        result_count: Type.Optional(ResultCountSchema),
      }),
    ),
  },
  { ref: 'Get2ListsIdTweetsResponse' },
)

export type Get2ListsIdTweetsResponse = Static<typeof Get2ListsIdTweetsResponseSchema>

export const SpaceIdSchema = Type.String({
  ref: 'SpaceId',
  pattern: '^[a-zA-Z0-9]{1,13}$',
  description: 'The unique identifier of this Space.',
  examples: ['1SLjjRYNejbKM'],
})

export type SpaceId = Static<typeof SpaceIdSchema>

export const SpaceSchema = Type.Object(
  {
    created_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'Creation time of the Space.',
        examples: ['2021-07-06T18:40:40.000Z'],
      }),
    ),
    creator_id: Type.Optional(UserIdSchema),
    ended_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'End time of the Space.',
        examples: ['2021-07-06T18:40:40.000Z'],
      }),
    ),
    host_ids: Type.Optional(
      Type.Array(UserIdSchema, { description: 'The user ids for the hosts of the Space.' }),
    ),
    id: SpaceIdSchema,
    invited_user_ids: Type.Optional(
      Type.Array(UserIdSchema, {
        description: 'An array of user ids for people who were invited to a Space.',
      }),
    ),
    is_ticketed: Type.Optional(
      Type.Boolean({
        description: 'Denotes if the Space is a ticketed Space.',
        examples: ['false'],
      }),
    ),
    lang: Type.Optional(
      Type.String({ description: 'The language of the Space.', examples: ['en'] }),
    ),
    participant_count: Type.Optional(
      Type.Integer({ description: 'The number of participants in a Space.', examples: [10] }),
    ),
    scheduled_start: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'A date time stamp for when a Space is scheduled to begin.',
        examples: ['2021-07-06T18:40:40.000Z'],
      }),
    ),
    speaker_ids: Type.Optional(
      Type.Array(UserIdSchema, {
        description: 'An array of user ids for people who were speakers in a Space.',
      }),
    ),
    started_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'When the Space was started as a date string.',
        examples: ['2021-7-14T04:35:55Z'],
      }),
    ),
    state: Type.Union([Type.Literal('live'), Type.Literal('scheduled'), Type.Literal('ended')], {
      description: 'The current state of the Space.',
      examples: ['live'],
    }),
    subscriber_count: Type.Optional(
      Type.Integer({
        description:
          'The number of people who have either purchased a ticket or set a reminder for this Space.',
        examples: [10],
      }),
    ),
    title: Type.Optional(
      Type.String({ description: 'The title of the Space.', examples: ['Spaces are Awesome'] }),
    ),
    topics: Type.Optional(
      Type.Array(
        Type.Object(
          {
            description: Type.Optional(
              Type.String({ description: 'The description of the given topic.' }),
            ),
            id: Type.String({ description: 'An ID suitable for use in the REST API.' }),
            name: Type.String({ description: 'The name of the given topic.' }),
          },
          {
            description: 'The Twitter Topic object.',
            examples: [
              { description: 'All about technology', id: '848920371311001600', name: 'Technology' },
            ],
          },
        ),
        { description: 'The topics of a Space, as selected by its creator.' },
      ),
    ),
    updated_at: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'When the Space was last updated.',
        examples: ['2021-7-14T04:35:55Z'],
      }),
    ),
  },
  { ref: 'Space', description: '' },
)

export type Space = Static<typeof SpaceSchema>

export const Get2SpacesByCreatorIdsResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(SpaceSchema, { minItems: 1 })),
    errors: Type.Optional(Type.Array(ProblemSchema, { minItems: 1 })),
    includes: Type.Optional(ExpansionsSchema),
    meta: Type.Optional(Type.Object({ result_count: Type.Optional(ResultCountSchema) })),
  },
  { ref: 'Get2SpacesByCreatorIdsResponse' },
)

export type Get2SpacesByCreatorIdsResponse = Static<typeof Get2SpacesByCreatorIdsResponseSchema>

export const Get2SpacesIdBuyersResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(UserSchema, { minItems: 1 })),
    errors: Type.Optional(Type.Array(ProblemSchema, { minItems: 1 })),
    includes: Type.Optional(ExpansionsSchema),
    meta: Type.Optional(
      Type.Object({
        next_token: Type.Optional(NextTokenSchema),
        previous_token: Type.Optional(PreviousTokenSchema),
        result_count: Type.Optional(ResultCountSchema),
      }),
    ),
  },
  { ref: 'Get2SpacesIdBuyersResponse' },
)

export type Get2SpacesIdBuyersResponse = Static<typeof Get2SpacesIdBuyersResponseSchema>

export const Get2SpacesIdResponseSchema = Type.Object(
  {
    data: Type.Optional(SpaceSchema),
    errors: Type.Optional(Type.Array(ProblemSchema, { minItems: 1 })),
    includes: Type.Optional(ExpansionsSchema),
  },
  { ref: 'Get2SpacesIdResponse' },
)

export type Get2SpacesIdResponse = Static<typeof Get2SpacesIdResponseSchema>

export const Get2SpacesIdTweetsResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(TweetSchema, { minItems: 1 })),
    errors: Type.Optional(Type.Array(ProblemSchema, { minItems: 1 })),
    includes: Type.Optional(ExpansionsSchema),
    meta: Type.Optional(
      Type.Object({
        next_token: Type.Optional(NextTokenSchema),
        previous_token: Type.Optional(PreviousTokenSchema),
        result_count: Type.Optional(ResultCountSchema),
      }),
    ),
  },
  { ref: 'Get2SpacesIdTweetsResponse' },
)

export type Get2SpacesIdTweetsResponse = Static<typeof Get2SpacesIdTweetsResponseSchema>

export const Get2SpacesResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(SpaceSchema, { minItems: 1 })),
    errors: Type.Optional(Type.Array(ProblemSchema, { minItems: 1 })),
    includes: Type.Optional(ExpansionsSchema),
  },
  { ref: 'Get2SpacesResponse' },
)

export type Get2SpacesResponse = Static<typeof Get2SpacesResponseSchema>

export const Get2SpacesSearchResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(SpaceSchema, { minItems: 1 })),
    errors: Type.Optional(Type.Array(ProblemSchema, { minItems: 1 })),
    includes: Type.Optional(ExpansionsSchema),
    meta: Type.Optional(Type.Object({ result_count: Type.Optional(ResultCountSchema) })),
  },
  { ref: 'Get2SpacesSearchResponse' },
)

export type Get2SpacesSearchResponse = Static<typeof Get2SpacesSearchResponseSchema>

export const StartSchema = Type.String({
  ref: 'Start',
  format: 'date-time',
  description: 'The start time of the bucket.',
})

export type Start = Static<typeof StartSchema>

export const TweetCountSchema = Type.Integer({
  ref: 'TweetCount',
  description: 'The count for the bucket.',
})

export type TweetCount = Static<typeof TweetCountSchema>

export const SearchCountSchema = Type.Object(
  { end: EndSchema, start: StartSchema, tweet_count: TweetCountSchema },
  { ref: 'SearchCount', description: 'Represent a Search Count Result.' },
)

export type SearchCount = Static<typeof SearchCountSchema>

export const NewestIdSchema = Type.String({
  ref: 'NewestId',
  description: 'The newest id in this response.',
})

export type NewestId = Static<typeof NewestIdSchema>

export const OldestIdSchema = Type.String({
  ref: 'OldestId',
  description: 'The oldest id in this response.',
})

export type OldestId = Static<typeof OldestIdSchema>

export const Get2TweetsCountsAllResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(SearchCountSchema, { minItems: 1 })),
    errors: Type.Optional(Type.Array(ProblemSchema, { minItems: 1 })),
    meta: Type.Optional(
      Type.Object({
        newest_id: Type.Optional(NewestIdSchema),
        next_token: Type.Optional(NextTokenSchema),
        oldest_id: Type.Optional(OldestIdSchema),
        total_tweet_count: Type.Optional(AggregateSchema),
      }),
    ),
  },
  { ref: 'Get2TweetsCountsAllResponse' },
)

export type Get2TweetsCountsAllResponse = Static<typeof Get2TweetsCountsAllResponseSchema>

export const Get2TweetsCountsRecentResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(SearchCountSchema, { minItems: 1 })),
    errors: Type.Optional(Type.Array(ProblemSchema, { minItems: 1 })),
    meta: Type.Optional(
      Type.Object({
        newest_id: Type.Optional(NewestIdSchema),
        next_token: Type.Optional(NextTokenSchema),
        oldest_id: Type.Optional(OldestIdSchema),
        total_tweet_count: Type.Optional(AggregateSchema),
      }),
    ),
  },
  { ref: 'Get2TweetsCountsRecentResponse' },
)

export type Get2TweetsCountsRecentResponse = Static<typeof Get2TweetsCountsRecentResponseSchema>

export const Get2TweetsFirehoseStreamResponseSchema = Type.Object(
  {
    data: Type.Optional(TweetSchema),
    errors: Type.Optional(Type.Array(ProblemSchema, { minItems: 1 })),
    includes: Type.Optional(ExpansionsSchema),
  },
  { ref: 'Get2TweetsFirehoseStreamResponse' },
)

export type Get2TweetsFirehoseStreamResponse = Static<typeof Get2TweetsFirehoseStreamResponseSchema>

export const Get2TweetsIdLikingUsersResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(UserSchema, { minItems: 1 })),
    errors: Type.Optional(Type.Array(ProblemSchema, { minItems: 1 })),
    includes: Type.Optional(ExpansionsSchema),
    meta: Type.Optional(
      Type.Object({
        next_token: Type.Optional(NextTokenSchema),
        previous_token: Type.Optional(PreviousTokenSchema),
        result_count: Type.Optional(ResultCountSchema),
      }),
    ),
  },
  { ref: 'Get2TweetsIdLikingUsersResponse' },
)

export type Get2TweetsIdLikingUsersResponse = Static<typeof Get2TweetsIdLikingUsersResponseSchema>

export const Get2TweetsIdQuoteTweetsResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(TweetSchema, { minItems: 1 })),
    errors: Type.Optional(Type.Array(ProblemSchema, { minItems: 1 })),
    includes: Type.Optional(ExpansionsSchema),
    meta: Type.Optional(
      Type.Object({
        next_token: Type.Optional(NextTokenSchema),
        result_count: Type.Optional(ResultCountSchema),
      }),
    ),
  },
  { ref: 'Get2TweetsIdQuoteTweetsResponse' },
)

export type Get2TweetsIdQuoteTweetsResponse = Static<typeof Get2TweetsIdQuoteTweetsResponseSchema>

export const Get2TweetsIdResponseSchema = Type.Object(
  {
    data: Type.Optional(TweetSchema),
    errors: Type.Optional(Type.Array(ProblemSchema, { minItems: 1 })),
    includes: Type.Optional(ExpansionsSchema),
  },
  { ref: 'Get2TweetsIdResponse' },
)

export type Get2TweetsIdResponse = Static<typeof Get2TweetsIdResponseSchema>

export const Get2TweetsIdRetweetedByResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(UserSchema, { minItems: 1 })),
    errors: Type.Optional(Type.Array(ProblemSchema, { minItems: 1 })),
    includes: Type.Optional(ExpansionsSchema),
    meta: Type.Optional(
      Type.Object({
        next_token: Type.Optional(NextTokenSchema),
        previous_token: Type.Optional(PreviousTokenSchema),
        result_count: Type.Optional(ResultCountSchema),
      }),
    ),
  },
  { ref: 'Get2TweetsIdRetweetedByResponse' },
)

export type Get2TweetsIdRetweetedByResponse = Static<typeof Get2TweetsIdRetweetedByResponseSchema>

export const Get2TweetsResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(TweetSchema, { minItems: 1 })),
    errors: Type.Optional(Type.Array(ProblemSchema, { minItems: 1 })),
    includes: Type.Optional(ExpansionsSchema),
  },
  { ref: 'Get2TweetsResponse' },
)

export type Get2TweetsResponse = Static<typeof Get2TweetsResponseSchema>

export const Get2TweetsSample10StreamResponseSchema = Type.Object(
  {
    data: Type.Optional(TweetSchema),
    errors: Type.Optional(Type.Array(ProblemSchema, { minItems: 1 })),
    includes: Type.Optional(ExpansionsSchema),
  },
  { ref: 'Get2TweetsSample10StreamResponse' },
)

export type Get2TweetsSample10StreamResponse = Static<typeof Get2TweetsSample10StreamResponseSchema>

export const Get2TweetsSampleStreamResponseSchema = Type.Object(
  {
    data: Type.Optional(TweetSchema),
    errors: Type.Optional(Type.Array(ProblemSchema, { minItems: 1 })),
    includes: Type.Optional(ExpansionsSchema),
  },
  { ref: 'Get2TweetsSampleStreamResponse' },
)

export type Get2TweetsSampleStreamResponse = Static<typeof Get2TweetsSampleStreamResponseSchema>

export const Get2TweetsSearchAllResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(TweetSchema, { minItems: 1 })),
    errors: Type.Optional(Type.Array(ProblemSchema, { minItems: 1 })),
    includes: Type.Optional(ExpansionsSchema),
    meta: Type.Optional(
      Type.Object({
        newest_id: Type.Optional(NewestIdSchema),
        next_token: Type.Optional(NextTokenSchema),
        oldest_id: Type.Optional(OldestIdSchema),
        result_count: Type.Optional(ResultCountSchema),
      }),
    ),
  },
  { ref: 'Get2TweetsSearchAllResponse' },
)

export type Get2TweetsSearchAllResponse = Static<typeof Get2TweetsSearchAllResponseSchema>

export const Get2TweetsSearchRecentResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(TweetSchema, { minItems: 1 })),
    errors: Type.Optional(Type.Array(ProblemSchema, { minItems: 1 })),
    includes: Type.Optional(ExpansionsSchema),
    meta: Type.Optional(
      Type.Object({
        newest_id: Type.Optional(NewestIdSchema),
        next_token: Type.Optional(NextTokenSchema),
        oldest_id: Type.Optional(OldestIdSchema),
        result_count: Type.Optional(ResultCountSchema),
      }),
    ),
  },
  { ref: 'Get2TweetsSearchRecentResponse' },
)

export type Get2TweetsSearchRecentResponse = Static<typeof Get2TweetsSearchRecentResponseSchema>

export const Get2TweetsSearchStreamResponseSchema = Type.Object(
  {
    data: Type.Optional(TweetSchema),
    errors: Type.Optional(Type.Array(ProblemSchema, { minItems: 1 })),
    includes: Type.Optional(ExpansionsSchema),
  },
  { ref: 'Get2TweetsSearchStreamResponse' },
)

export type Get2TweetsSearchStreamResponse = Static<typeof Get2TweetsSearchStreamResponseSchema>

export const Get2UsersByResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(UserSchema, { minItems: 1 })),
    errors: Type.Optional(Type.Array(ProblemSchema, { minItems: 1 })),
    includes: Type.Optional(ExpansionsSchema),
  },
  { ref: 'Get2UsersByResponse' },
)

export type Get2UsersByResponse = Static<typeof Get2UsersByResponseSchema>

export const Get2UsersByUsernameUsernameResponseSchema = Type.Object(
  {
    data: Type.Optional(UserSchema),
    errors: Type.Optional(Type.Array(ProblemSchema, { minItems: 1 })),
    includes: Type.Optional(ExpansionsSchema),
  },
  { ref: 'Get2UsersByUsernameUsernameResponse' },
)

export type Get2UsersByUsernameUsernameResponse = Static<
  typeof Get2UsersByUsernameUsernameResponseSchema
>

export const Get2UsersIdBlockingResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(UserSchema, { minItems: 1 })),
    errors: Type.Optional(Type.Array(ProblemSchema, { minItems: 1 })),
    includes: Type.Optional(ExpansionsSchema),
    meta: Type.Optional(
      Type.Object({
        next_token: Type.Optional(NextTokenSchema),
        previous_token: Type.Optional(PreviousTokenSchema),
        result_count: Type.Optional(ResultCountSchema),
      }),
    ),
  },
  { ref: 'Get2UsersIdBlockingResponse' },
)

export type Get2UsersIdBlockingResponse = Static<typeof Get2UsersIdBlockingResponseSchema>

export const Get2UsersIdBookmarksResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(TweetSchema, { minItems: 1 })),
    errors: Type.Optional(Type.Array(ProblemSchema, { minItems: 1 })),
    includes: Type.Optional(ExpansionsSchema),
    meta: Type.Optional(
      Type.Object({
        next_token: Type.Optional(NextTokenSchema),
        previous_token: Type.Optional(PreviousTokenSchema),
        result_count: Type.Optional(ResultCountSchema),
      }),
    ),
  },
  { ref: 'Get2UsersIdBookmarksResponse' },
)

export type Get2UsersIdBookmarksResponse = Static<typeof Get2UsersIdBookmarksResponseSchema>

export const Get2UsersIdFollowedListsResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(ListSchema, { minItems: 1 })),
    errors: Type.Optional(Type.Array(ProblemSchema, { minItems: 1 })),
    includes: Type.Optional(ExpansionsSchema),
    meta: Type.Optional(
      Type.Object({
        next_token: Type.Optional(NextTokenSchema),
        previous_token: Type.Optional(PreviousTokenSchema),
        result_count: Type.Optional(ResultCountSchema),
      }),
    ),
  },
  { ref: 'Get2UsersIdFollowedListsResponse' },
)

export type Get2UsersIdFollowedListsResponse = Static<typeof Get2UsersIdFollowedListsResponseSchema>

export const Get2UsersIdFollowersResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(UserSchema, { minItems: 1 })),
    errors: Type.Optional(Type.Array(ProblemSchema, { minItems: 1 })),
    includes: Type.Optional(ExpansionsSchema),
    meta: Type.Optional(
      Type.Object({
        next_token: Type.Optional(NextTokenSchema),
        previous_token: Type.Optional(PreviousTokenSchema),
        result_count: Type.Optional(ResultCountSchema),
      }),
    ),
  },
  { ref: 'Get2UsersIdFollowersResponse' },
)

export type Get2UsersIdFollowersResponse = Static<typeof Get2UsersIdFollowersResponseSchema>

export const Get2UsersIdFollowingResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(UserSchema, { minItems: 1 })),
    errors: Type.Optional(Type.Array(ProblemSchema, { minItems: 1 })),
    includes: Type.Optional(ExpansionsSchema),
    meta: Type.Optional(
      Type.Object({
        next_token: Type.Optional(NextTokenSchema),
        previous_token: Type.Optional(PreviousTokenSchema),
        result_count: Type.Optional(ResultCountSchema),
      }),
    ),
  },
  { ref: 'Get2UsersIdFollowingResponse' },
)

export type Get2UsersIdFollowingResponse = Static<typeof Get2UsersIdFollowingResponseSchema>

export const Get2UsersIdLikedTweetsResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(TweetSchema, { minItems: 1 })),
    errors: Type.Optional(Type.Array(ProblemSchema, { minItems: 1 })),
    includes: Type.Optional(ExpansionsSchema),
    meta: Type.Optional(
      Type.Object({
        next_token: Type.Optional(NextTokenSchema),
        previous_token: Type.Optional(PreviousTokenSchema),
        result_count: Type.Optional(ResultCountSchema),
      }),
    ),
  },
  { ref: 'Get2UsersIdLikedTweetsResponse' },
)

export type Get2UsersIdLikedTweetsResponse = Static<typeof Get2UsersIdLikedTweetsResponseSchema>

export const Get2UsersIdListMembershipsResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(ListSchema, { minItems: 1 })),
    errors: Type.Optional(Type.Array(ProblemSchema, { minItems: 1 })),
    includes: Type.Optional(ExpansionsSchema),
    meta: Type.Optional(
      Type.Object({
        next_token: Type.Optional(NextTokenSchema),
        previous_token: Type.Optional(PreviousTokenSchema),
        result_count: Type.Optional(ResultCountSchema),
      }),
    ),
  },
  { ref: 'Get2UsersIdListMembershipsResponse' },
)

export type Get2UsersIdListMembershipsResponse = Static<
  typeof Get2UsersIdListMembershipsResponseSchema
>

export const Get2UsersIdMentionsResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(TweetSchema, { minItems: 1 })),
    errors: Type.Optional(Type.Array(ProblemSchema, { minItems: 1 })),
    includes: Type.Optional(ExpansionsSchema),
    meta: Type.Optional(
      Type.Object({
        newest_id: Type.Optional(NewestIdSchema),
        next_token: Type.Optional(NextTokenSchema),
        oldest_id: Type.Optional(OldestIdSchema),
        previous_token: Type.Optional(PreviousTokenSchema),
        result_count: Type.Optional(ResultCountSchema),
      }),
    ),
  },
  { ref: 'Get2UsersIdMentionsResponse' },
)

export type Get2UsersIdMentionsResponse = Static<typeof Get2UsersIdMentionsResponseSchema>

export const Get2UsersIdMutingResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(UserSchema, { minItems: 1 })),
    errors: Type.Optional(Type.Array(ProblemSchema, { minItems: 1 })),
    includes: Type.Optional(ExpansionsSchema),
    meta: Type.Optional(
      Type.Object({
        next_token: Type.Optional(NextTokenSchema),
        previous_token: Type.Optional(PreviousTokenSchema),
        result_count: Type.Optional(ResultCountSchema),
      }),
    ),
  },
  { ref: 'Get2UsersIdMutingResponse' },
)

export type Get2UsersIdMutingResponse = Static<typeof Get2UsersIdMutingResponseSchema>

export const Get2UsersIdOwnedListsResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(ListSchema, { minItems: 1 })),
    errors: Type.Optional(Type.Array(ProblemSchema, { minItems: 1 })),
    includes: Type.Optional(ExpansionsSchema),
    meta: Type.Optional(
      Type.Object({
        next_token: Type.Optional(NextTokenSchema),
        previous_token: Type.Optional(PreviousTokenSchema),
        result_count: Type.Optional(ResultCountSchema),
      }),
    ),
  },
  { ref: 'Get2UsersIdOwnedListsResponse' },
)

export type Get2UsersIdOwnedListsResponse = Static<typeof Get2UsersIdOwnedListsResponseSchema>

export const Get2UsersIdPinnedListsResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(ListSchema, { minItems: 1 })),
    errors: Type.Optional(Type.Array(ProblemSchema, { minItems: 1 })),
    includes: Type.Optional(ExpansionsSchema),
    meta: Type.Optional(Type.Object({ result_count: Type.Optional(ResultCountSchema) })),
  },
  { ref: 'Get2UsersIdPinnedListsResponse' },
)

export type Get2UsersIdPinnedListsResponse = Static<typeof Get2UsersIdPinnedListsResponseSchema>

export const Get2UsersIdResponseSchema = Type.Object(
  {
    data: Type.Optional(UserSchema),
    errors: Type.Optional(Type.Array(ProblemSchema, { minItems: 1 })),
    includes: Type.Optional(ExpansionsSchema),
  },
  { ref: 'Get2UsersIdResponse' },
)

export type Get2UsersIdResponse = Static<typeof Get2UsersIdResponseSchema>

export const Get2UsersIdTimelinesReverseChronologicalResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(TweetSchema, { minItems: 1 })),
    errors: Type.Optional(Type.Array(ProblemSchema, { minItems: 1 })),
    includes: Type.Optional(ExpansionsSchema),
    meta: Type.Optional(
      Type.Object({
        newest_id: Type.Optional(NewestIdSchema),
        next_token: Type.Optional(NextTokenSchema),
        oldest_id: Type.Optional(OldestIdSchema),
        previous_token: Type.Optional(PreviousTokenSchema),
        result_count: Type.Optional(ResultCountSchema),
      }),
    ),
  },
  { ref: 'Get2UsersIdTimelinesReverseChronologicalResponse' },
)

export type Get2UsersIdTimelinesReverseChronologicalResponse = Static<
  typeof Get2UsersIdTimelinesReverseChronologicalResponseSchema
>

export const Get2UsersIdTweetsResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(TweetSchema, { minItems: 1 })),
    errors: Type.Optional(Type.Array(ProblemSchema, { minItems: 1 })),
    includes: Type.Optional(ExpansionsSchema),
    meta: Type.Optional(
      Type.Object({
        newest_id: Type.Optional(NewestIdSchema),
        next_token: Type.Optional(NextTokenSchema),
        oldest_id: Type.Optional(OldestIdSchema),
        previous_token: Type.Optional(PreviousTokenSchema),
        result_count: Type.Optional(ResultCountSchema),
      }),
    ),
  },
  { ref: 'Get2UsersIdTweetsResponse' },
)

export type Get2UsersIdTweetsResponse = Static<typeof Get2UsersIdTweetsResponseSchema>

export const Get2UsersMeResponseSchema = Type.Object(
  {
    data: Type.Optional(UserSchema),
    errors: Type.Optional(Type.Array(ProblemSchema, { minItems: 1 })),
    includes: Type.Optional(ExpansionsSchema),
  },
  { ref: 'Get2UsersMeResponse' },
)

export type Get2UsersMeResponse = Static<typeof Get2UsersMeResponseSchema>

export const Get2UsersResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Array(UserSchema, { minItems: 1 })),
    errors: Type.Optional(Type.Array(ProblemSchema, { minItems: 1 })),
    includes: Type.Optional(ExpansionsSchema),
  },
  { ref: 'Get2UsersResponse' },
)

export type Get2UsersResponse = Static<typeof Get2UsersResponseSchema>

export const InvalidRequestProblemSchema = Type.Intersect(
  [
    ProblemSchema,
    Type.Object({
      errors: Type.Optional(
        Type.Array(
          Type.Object({
            message: Type.Optional(Type.String()),
            parameters: Type.Optional(Type.Record(Type.String(), Type.Array(Type.String()))),
          }),
          { minItems: 1 },
        ),
      ),
    }),
  ],
  {
    ref: 'InvalidRequestProblem',
    description: 'A problem that indicates this request is invalid.',
  },
)

export type InvalidRequestProblem = Static<typeof InvalidRequestProblemSchema>

export const InvalidRuleProblemSchema = ProblemSchema

export type InvalidRuleProblem = Static<typeof InvalidRuleProblemSchema>

export const ListAddUserRequestSchema = Type.Object(
  { user_id: UserIdSchema },
  { ref: 'ListAddUserRequest' },
)

export type ListAddUserRequest = Static<typeof ListAddUserRequestSchema>

export const ListCreateRequestSchema = Type.Object(
  {
    description: Type.Optional(Type.String({ minLength: 0, maxLength: 100 })),
    name: Type.String({ minLength: 1, maxLength: 25 }),
    private: Type.Optional(Type.Boolean({ default: false })),
  },
  { ref: 'ListCreateRequest' },
)

export type ListCreateRequest = Static<typeof ListCreateRequestSchema>

export const ListCreateResponseSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Object(
        { id: ListIdSchema, name: Type.String({ description: 'The name of this List.' }) },
        { description: 'A Twitter List is a curated group of accounts.' },
      ),
    ),
    errors: Type.Optional(Type.Array(ProblemSchema, { minItems: 1 })),
  },
  { ref: 'ListCreateResponse' },
)

export type ListCreateResponse = Static<typeof ListCreateResponseSchema>

export const ListDeleteResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Object({ deleted: Type.Optional(Type.Boolean()) })),
    errors: Type.Optional(Type.Array(ProblemSchema, { minItems: 1 })),
  },
  { ref: 'ListDeleteResponse' },
)

export type ListDeleteResponse = Static<typeof ListDeleteResponseSchema>

export const ListFollowedRequestSchema = Type.Object(
  { list_id: ListIdSchema },
  { ref: 'ListFollowedRequest' },
)

export type ListFollowedRequest = Static<typeof ListFollowedRequestSchema>

export const ListFollowedResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Object({ following: Type.Optional(Type.Boolean()) })),
    errors: Type.Optional(Type.Array(ProblemSchema, { minItems: 1 })),
  },
  { ref: 'ListFollowedResponse' },
)

export type ListFollowedResponse = Static<typeof ListFollowedResponseSchema>

export const ListMutateResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Object({ is_member: Type.Optional(Type.Boolean()) })),
    errors: Type.Optional(Type.Array(ProblemSchema, { minItems: 1 })),
  },
  { ref: 'ListMutateResponse' },
)

export type ListMutateResponse = Static<typeof ListMutateResponseSchema>

export const ListPinnedRequestSchema = Type.Object(
  { list_id: ListIdSchema },
  { ref: 'ListPinnedRequest' },
)

export type ListPinnedRequest = Static<typeof ListPinnedRequestSchema>

export const ListPinnedResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Object({ pinned: Type.Optional(Type.Boolean()) })),
    errors: Type.Optional(Type.Array(ProblemSchema, { minItems: 1 })),
  },
  { ref: 'ListPinnedResponse' },
)

export type ListPinnedResponse = Static<typeof ListPinnedResponseSchema>

export const ListUnpinResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Object({ pinned: Type.Optional(Type.Boolean()) })),
    errors: Type.Optional(Type.Array(ProblemSchema, { minItems: 1 })),
  },
  { ref: 'ListUnpinResponse' },
)

export type ListUnpinResponse = Static<typeof ListUnpinResponseSchema>

export const ListUpdateRequestSchema = Type.Object(
  {
    description: Type.Optional(Type.String({ minLength: 0, maxLength: 100 })),
    name: Type.Optional(Type.String({ minLength: 1, maxLength: 25 })),
    private: Type.Optional(Type.Boolean()),
  },
  { ref: 'ListUpdateRequest' },
)

export type ListUpdateRequest = Static<typeof ListUpdateRequestSchema>

export const ListUpdateResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Object({ updated: Type.Optional(Type.Boolean()) })),
    errors: Type.Optional(Type.Array(ProblemSchema, { minItems: 1 })),
  },
  { ref: 'ListUpdateResponse' },
)

export type ListUpdateResponse = Static<typeof ListUpdateResponseSchema>

export const MuteUserMutationResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Object({ muting: Type.Optional(Type.Boolean()) })),
    errors: Type.Optional(Type.Array(ProblemSchema, { minItems: 1 })),
  },
  { ref: 'MuteUserMutationResponse' },
)

export type MuteUserMutationResponse = Static<typeof MuteUserMutationResponseSchema>

export const MuteUserRequestSchema = Type.Object(
  { target_user_id: UserIdSchema },
  { ref: 'MuteUserRequest' },
)

export type MuteUserRequest = Static<typeof MuteUserRequestSchema>

export const NonCompliantRulesProblemSchema = ProblemSchema

export type NonCompliantRulesProblem = Static<typeof NonCompliantRulesProblemSchema>

export const Oauth1PermissionsProblemSchema = ProblemSchema

export type Oauth1PermissionsProblem = Static<typeof Oauth1PermissionsProblemSchema>

export const OperationalDisconnectProblemSchema = Type.Intersect(
  [
    ProblemSchema,
    Type.Object({
      disconnect_type: Type.Optional(
        Type.Union([
          Type.Literal('OperationalDisconnect'),
          Type.Literal('UpstreamOperationalDisconnect'),
          Type.Literal('ForceDisconnect'),
          Type.Literal('UpstreamUncleanDisconnect'),
          Type.Literal('SlowReader'),
          Type.Literal('InternalError'),
          Type.Literal('ClientApplicationStateDegraded'),
          Type.Literal('InvalidRules'),
        ]),
      ),
    }),
  ],
  {
    ref: 'OperationalDisconnectProblem',
    description: 'You have been disconnected for operational reasons.',
  },
)

export type OperationalDisconnectProblem = Static<typeof OperationalDisconnectProblemSchema>

export const PaginationToken32Schema = Type.String({
  ref: 'PaginationToken32',
  minLength: 16,
  description: 'A base32 pagination token.',
})

export type PaginationToken32 = Static<typeof PaginationToken32Schema>

export const PaginationToken36Schema = Type.String({
  ref: 'PaginationToken36',
  minLength: 1,
  description: 'A base36 pagination token.',
})

export type PaginationToken36 = Static<typeof PaginationToken36Schema>

export const PaginationTokenLongSchema = Type.String({
  ref: 'PaginationTokenLong',
  minLength: 1,
  maxLength: 19,
  description: "A 'long' pagination token.",
})

export type PaginationTokenLong = Static<typeof PaginationTokenLongSchema>

export const PhotoSchema = Type.Intersect(
  [
    MediaSchema,
    Type.Object({
      alt_text: Type.Optional(Type.String()),
      url: Type.Optional(Type.String({ format: 'uri' })),
    }),
  ],
  { ref: 'Photo' },
)

export type Photo = Static<typeof PhotoSchema>

export const ResourceNotFoundProblemSchema = Type.Intersect(
  [
    ProblemSchema,
    Type.Object({
      parameter: Type.String({ minLength: 1 }),
      resource_id: Type.String(),
      resource_type: Type.Union([
        Type.Literal('user'),
        Type.Literal('tweet'),
        Type.Literal('media'),
        Type.Literal('list'),
        Type.Literal('space'),
      ]),
      value: Type.String({ description: 'Value will match the schema of the field.' }),
    }),
  ],
  {
    ref: 'ResourceNotFoundProblem',
    description: 'A problem that indicates that a given Tweet, User, etc. does not exist.',
  },
)

export type ResourceNotFoundProblem = Static<typeof ResourceNotFoundProblemSchema>

export const ResourceUnauthorizedProblemSchema = Type.Intersect(
  [
    ProblemSchema,
    Type.Object({
      parameter: Type.String(),
      resource_id: Type.String(),
      resource_type: Type.Union([
        Type.Literal('user'),
        Type.Literal('tweet'),
        Type.Literal('media'),
        Type.Literal('list'),
        Type.Literal('space'),
      ]),
      section: Type.Union([Type.Literal('data'), Type.Literal('includes')]),
      value: Type.String(),
    }),
  ],
  {
    ref: 'ResourceUnauthorizedProblem',
    description:
      'A problem that indicates you are not allowed to see a particular Tweet, User, etc.',
  },
)

export type ResourceUnauthorizedProblem = Static<typeof ResourceUnauthorizedProblemSchema>

export const ResourceUnavailableProblemSchema = Type.Intersect(
  [
    ProblemSchema,
    Type.Object({
      parameter: Type.String({ minLength: 1 }),
      resource_id: Type.String(),
      resource_type: Type.Union([
        Type.Literal('user'),
        Type.Literal('tweet'),
        Type.Literal('media'),
        Type.Literal('list'),
        Type.Literal('space'),
      ]),
    }),
  ],
  {
    ref: 'ResourceUnavailableProblem',
    description: 'A problem that indicates a particular Tweet, User, etc. is not available to you.',
  },
)

export type ResourceUnavailableProblem = Static<typeof ResourceUnavailableProblemSchema>

export const RulesCapProblemSchema = ProblemSchema

export type RulesCapProblem = Static<typeof RulesCapProblemSchema>

export const RulesLookupResponseSchema = Type.Object(
  { data: Type.Optional(Type.Array(RuleSchema)), meta: RulesResponseMetadataSchema },
  { ref: 'RulesLookupResponse' },
)

export type RulesLookupResponse = Static<typeof RulesLookupResponseSchema>

export const StreamingTweetResponseSchema = Type.Object(
  {
    data: Type.Optional(TweetSchema),
    errors: Type.Optional(Type.Array(ProblemSchema, { minItems: 1 })),
    includes: Type.Optional(ExpansionsSchema),
  },
  { ref: 'StreamingTweetResponse' },
)

export type StreamingTweetResponse = Static<typeof StreamingTweetResponseSchema>

export const TweetComplianceSchemaSchema = Type.Object(
  {
    event_at: Type.String({
      format: 'date-time',
      description: 'Event time.',
      examples: ['2021-07-06T18:40:40.000Z'],
    }),
    quote_tweet_id: Type.Optional(TweetIdSchema),
    tweet: Type.Object({ author_id: UserIdSchema, id: TweetIdSchema }),
  },
  { ref: 'TweetComplianceSchema' },
)

export type TweetComplianceSchema = Static<typeof TweetComplianceSchemaSchema>

export const TweetDeleteComplianceSchemaSchema = Type.Object(
  { delete: TweetComplianceSchemaSchema },
  { ref: 'TweetDeleteComplianceSchema' },
)

export type TweetDeleteComplianceSchema = Static<typeof TweetDeleteComplianceSchemaSchema>

export const TweetTakedownComplianceSchemaSchema = Type.Object(
  {
    event_at: Type.String({
      format: 'date-time',
      description: 'Event time.',
      examples: ['2021-07-06T18:40:40.000Z'],
    }),
    quote_tweet_id: Type.Optional(TweetIdSchema),
    tweet: Type.Object({ author_id: UserIdSchema, id: TweetIdSchema }),
    withheld_in_countries: Type.Array(CountryCodeSchema, { minItems: 1 }),
  },
  { ref: 'TweetTakedownComplianceSchema' },
)

export type TweetTakedownComplianceSchema = Static<typeof TweetTakedownComplianceSchemaSchema>

export const TweetWithheldComplianceSchemaSchema = Type.Object(
  { withheld: TweetTakedownComplianceSchemaSchema },
  { ref: 'TweetWithheldComplianceSchema' },
)

export type TweetWithheldComplianceSchema = Static<typeof TweetWithheldComplianceSchemaSchema>

export const TweetDropComplianceSchemaSchema = Type.Object(
  { drop: TweetComplianceSchemaSchema },
  { ref: 'TweetDropComplianceSchema' },
)

export type TweetDropComplianceSchema = Static<typeof TweetDropComplianceSchemaSchema>

export const TweetUndropComplianceSchemaSchema = Type.Object(
  { undrop: TweetComplianceSchemaSchema },
  { ref: 'TweetUndropComplianceSchema' },
)

export type TweetUndropComplianceSchema = Static<typeof TweetUndropComplianceSchemaSchema>

export const TweetEditComplianceObjectSchemaSchema = Type.Object(
  {
    edit_tweet_ids: Type.Array(TweetIdSchema, { minItems: 1 }),
    event_at: Type.String({
      format: 'date-time',
      description: 'Event time.',
      examples: ['2021-07-06T18:40:40.000Z'],
    }),
    initial_tweet_id: TweetIdSchema,
    tweet: Type.Object({ id: TweetIdSchema }),
  },
  { ref: 'TweetEditComplianceObjectSchema' },
)

export type TweetEditComplianceObjectSchema = Static<typeof TweetEditComplianceObjectSchemaSchema>

export const TweetEditComplianceSchemaSchema = Type.Object(
  { tweet_edit: TweetEditComplianceObjectSchemaSchema },
  { ref: 'TweetEditComplianceSchema' },
)

export type TweetEditComplianceSchema = Static<typeof TweetEditComplianceSchemaSchema>

export const TweetComplianceDataSchema = Type.Union(
  [
    TweetDeleteComplianceSchemaSchema,
    TweetWithheldComplianceSchemaSchema,
    TweetDropComplianceSchemaSchema,
    TweetUndropComplianceSchemaSchema,
    TweetEditComplianceSchemaSchema,
  ],
  { ref: 'TweetComplianceData', description: 'Tweet compliance data.' },
)

export type TweetComplianceData = Static<typeof TweetComplianceDataSchema>

export const TweetComplianceStreamResponseSchema = Type.Union(
  [
    Type.Object({ data: TweetComplianceDataSchema }, { description: 'Compliance event.' }),
    Type.Object({ errors: Type.Array(ProblemSchema, { minItems: 1 }) }),
  ],
  { ref: 'TweetComplianceStreamResponse', description: 'Tweet compliance stream events.' },
)

export type TweetComplianceStreamResponse = Static<typeof TweetComplianceStreamResponseSchema>

export const TweetCreateRequestSchema = Type.Object(
  {
    card_uri: Type.Optional(
      Type.String({
        description:
          'Card Uri Parameter. This is mutually exclusive from Quote Tweet Id, Poll, Media, and Direct Message Deep Link.',
      }),
    ),
    direct_message_deep_link: Type.Optional(
      Type.String({
        description:
          'Link to take the conversation from the public timeline to a private Direct Message.',
      }),
    ),
    for_super_followers_only: Type.Optional(
      Type.Boolean({ description: 'Exclusive Tweet for super followers.', default: false }),
    ),
    geo: Type.Optional(
      Type.Object(
        { place_id: Type.Optional(Type.String()) },
        {
          additionalProperties: false,
          description: 'Place ID being attached to the Tweet for geo location.',
        },
      ),
    ),
    media: Type.Optional(
      Type.Object(
        {
          media_ids: Type.Array(MediaIdSchema, {
            minItems: 1,
            maxItems: 4,
            description: 'A list of Media Ids to be attached to a created Tweet.',
          }),
          tagged_user_ids: Type.Optional(
            Type.Array(UserIdSchema, {
              minItems: 0,
              maxItems: 10,
              description: 'A list of User Ids to be tagged in the media for created Tweet.',
            }),
          ),
        },
        {
          additionalProperties: false,
          description:
            'Media information being attached to created Tweet. This is mutually exclusive from Quote Tweet Id, Poll, and Card URI.',
        },
      ),
    ),
    nullcast: Type.Optional(
      Type.Boolean({
        description:
          'Nullcasted (promoted-only) Tweets do not appear in the public timeline and are not served to followers.',
        default: false,
      }),
    ),
    poll: Type.Optional(
      Type.Object(
        {
          duration_minutes: Type.Integer({
            minimum: 5,
            maximum: 10080,
            description: 'Duration of the poll in minutes.',
          }),
          options: Type.Array(
            Type.String({ minLength: 1, maxLength: 25, description: 'The text of a poll choice.' }),
            { minItems: 2, maxItems: 4 },
          ),
          reply_settings: Type.Optional(
            Type.Union([Type.Literal('following'), Type.Literal('mentionedUsers')], {
              description: 'Settings to indicate who can reply to the Tweet.',
            }),
          ),
        },
        {
          additionalProperties: false,
          description:
            'Poll options for a Tweet with a poll. This is mutually exclusive from Media, Quote Tweet Id, and Card URI.',
        },
      ),
    ),
    quote_tweet_id: Type.Optional(TweetIdSchema),
    reply: Type.Optional(
      Type.Object(
        {
          exclude_reply_user_ids: Type.Optional(
            Type.Array(UserIdSchema, {
              description: 'A list of User Ids to be excluded from the reply Tweet.',
            }),
          ),
          in_reply_to_tweet_id: TweetIdSchema,
        },
        {
          additionalProperties: false,
          description: 'Tweet information of the Tweet being replied to.',
        },
      ),
    ),
    reply_settings: Type.Optional(
      Type.Union([Type.Literal('following'), Type.Literal('mentionedUsers')], {
        description: 'Settings to indicate who can reply to the Tweet.',
      }),
    ),
    text: Type.Optional(TweetTextSchema),
  },
  { ref: 'TweetCreateRequest', additionalProperties: false },
)

export type TweetCreateRequest = Static<typeof TweetCreateRequestSchema>

export const TweetCreateResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Object({ id: TweetIdSchema, text: TweetTextSchema })),
    errors: Type.Optional(Type.Array(ProblemSchema, { minItems: 1 })),
  },
  { ref: 'TweetCreateResponse' },
)

export type TweetCreateResponse = Static<typeof TweetCreateResponseSchema>

export const TweetDeleteResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Object({ deleted: Type.Boolean() })),
    errors: Type.Optional(Type.Array(ProblemSchema, { minItems: 1 })),
  },
  { ref: 'TweetDeleteResponse' },
)

export type TweetDeleteResponse = Static<typeof TweetDeleteResponseSchema>

export const TweetHideRequestSchema = Type.Object(
  { hidden: Type.Boolean() },
  { ref: 'TweetHideRequest' },
)

export type TweetHideRequest = Static<typeof TweetHideRequestSchema>

export const TweetHideResponseSchema = Type.Object(
  { data: Type.Optional(Type.Object({ hidden: Type.Optional(Type.Boolean()) })) },
  { ref: 'TweetHideResponse' },
)

export type TweetHideResponse = Static<typeof TweetHideResponseSchema>

export const TweetNoticeSchema = Type.Object(
  {
    application: Type.String({
      description:
        'If the label is being applied or removed. Possible values are ‘apply’ or ‘remove’.',
      examples: ['apply'],
    }),
    details: Type.Optional(Type.String({ description: 'Information shown on the Tweet label' })),
    event_at: Type.String({
      format: 'date-time',
      description: 'Event time.',
      examples: ['2021-07-06T18:40:40.000Z'],
    }),
    event_type: Type.String({
      description: 'The type of label on the Tweet',
      examples: ['misleading'],
    }),
    extended_details_url: Type.Optional(
      Type.String({ description: 'Link to more information about this kind of label' }),
    ),
    label_title: Type.Optional(Type.String({ description: 'Title/header of the Tweet label' })),
    tweet: Type.Object({ author_id: UserIdSchema, id: TweetIdSchema }),
  },
  { ref: 'TweetNotice' },
)

export type TweetNotice = Static<typeof TweetNoticeSchema>

export const TweetNoticeSchemaSchema = Type.Object(
  { public_tweet_notice: TweetNoticeSchema },
  { ref: 'TweetNoticeSchema' },
)

export type TweetNoticeSchema = Static<typeof TweetNoticeSchemaSchema>

export const TweetUnviewableSchema = Type.Object(
  {
    application: Type.String({
      description:
        'If the label is being applied or removed. Possible values are ‘apply’ or ‘remove’.',
      examples: ['apply'],
    }),
    event_at: Type.String({
      format: 'date-time',
      description: 'Event time.',
      examples: ['2021-07-06T18:40:40.000Z'],
    }),
    tweet: Type.Object({ author_id: UserIdSchema, id: TweetIdSchema }),
  },
  { ref: 'TweetUnviewable' },
)

export type TweetUnviewable = Static<typeof TweetUnviewableSchema>

export const TweetUnviewableSchemaSchema = Type.Object(
  { public_tweet_unviewable: TweetUnviewableSchema },
  { ref: 'TweetUnviewableSchema' },
)

export type TweetUnviewableSchema = Static<typeof TweetUnviewableSchemaSchema>

export const TweetLabelDataSchema = Type.Union(
  [TweetNoticeSchemaSchema, TweetUnviewableSchemaSchema],
  { ref: 'TweetLabelData', description: 'Tweet label data.' },
)

export type TweetLabelData = Static<typeof TweetLabelDataSchema>

export const TweetLabelStreamResponseSchema = Type.Union(
  [
    Type.Object({ data: TweetLabelDataSchema }, { description: 'Tweet Label event.' }),
    Type.Object({ errors: Type.Array(ProblemSchema, { minItems: 1 }) }),
  ],
  { ref: 'TweetLabelStreamResponse', description: 'Tweet label stream events.' },
)

export type TweetLabelStreamResponse = Static<typeof TweetLabelStreamResponseSchema>

export const UnsupportedAuthenticationProblemSchema = ProblemSchema

export type UnsupportedAuthenticationProblem = Static<typeof UnsupportedAuthenticationProblemSchema>

export const UsageCapExceededProblemSchema = Type.Intersect(
  [
    ProblemSchema,
    Type.Object({
      period: Type.Optional(Type.Union([Type.Literal('Daily'), Type.Literal('Monthly')])),
      scope: Type.Optional(Type.Union([Type.Literal('Account'), Type.Literal('Product')])),
    }),
  ],
  {
    ref: 'UsageCapExceededProblem',
    description: 'A problem that indicates that a usage cap has been exceeded.',
  },
)

export type UsageCapExceededProblem = Static<typeof UsageCapExceededProblemSchema>

export const UserComplianceSchemaSchema = Type.Object(
  {
    event_at: Type.String({
      format: 'date-time',
      description: 'Event time.',
      examples: ['2021-07-06T18:40:40.000Z'],
    }),
    user: Type.Object({ id: UserIdSchema }),
  },
  { ref: 'UserComplianceSchema' },
)

export type UserComplianceSchema = Static<typeof UserComplianceSchemaSchema>

export const UserProtectComplianceSchemaSchema = Type.Object(
  { user_protect: UserComplianceSchemaSchema },
  { ref: 'UserProtectComplianceSchema' },
)

export type UserProtectComplianceSchema = Static<typeof UserProtectComplianceSchemaSchema>

export const UserUnprotectComplianceSchemaSchema = Type.Object(
  { user_unprotect: UserComplianceSchemaSchema },
  { ref: 'UserUnprotectComplianceSchema' },
)

export type UserUnprotectComplianceSchema = Static<typeof UserUnprotectComplianceSchemaSchema>

export const UserDeleteComplianceSchemaSchema = Type.Object(
  { user_delete: UserComplianceSchemaSchema },
  { ref: 'UserDeleteComplianceSchema' },
)

export type UserDeleteComplianceSchema = Static<typeof UserDeleteComplianceSchemaSchema>

export const UserUndeleteComplianceSchemaSchema = Type.Object(
  { user_undelete: UserComplianceSchemaSchema },
  { ref: 'UserUndeleteComplianceSchema' },
)

export type UserUndeleteComplianceSchema = Static<typeof UserUndeleteComplianceSchemaSchema>

export const UserSuspendComplianceSchemaSchema = Type.Object(
  { user_suspend: UserComplianceSchemaSchema },
  { ref: 'UserSuspendComplianceSchema' },
)

export type UserSuspendComplianceSchema = Static<typeof UserSuspendComplianceSchemaSchema>

export const UserUnsuspendComplianceSchemaSchema = Type.Object(
  { user_unsuspend: UserComplianceSchemaSchema },
  { ref: 'UserUnsuspendComplianceSchema' },
)

export type UserUnsuspendComplianceSchema = Static<typeof UserUnsuspendComplianceSchemaSchema>

export const UserTakedownComplianceSchemaSchema = Type.Object(
  {
    event_at: Type.String({
      format: 'date-time',
      description: 'Event time.',
      examples: ['2021-07-06T18:40:40.000Z'],
    }),
    user: Type.Object({ id: UserIdSchema }),
    withheld_in_countries: Type.Array(CountryCodeSchema, { minItems: 1 }),
  },
  { ref: 'UserTakedownComplianceSchema' },
)

export type UserTakedownComplianceSchema = Static<typeof UserTakedownComplianceSchemaSchema>

export const UserWithheldComplianceSchemaSchema = Type.Object(
  { user_withheld: UserTakedownComplianceSchemaSchema },
  { ref: 'UserWithheldComplianceSchema' },
)

export type UserWithheldComplianceSchema = Static<typeof UserWithheldComplianceSchemaSchema>

export const UserScrubGeoObjectSchemaSchema = Type.Object(
  {
    event_at: Type.String({
      format: 'date-time',
      description: 'Event time.',
      examples: ['2021-07-06T18:40:40.000Z'],
    }),
    up_to_tweet_id: TweetIdSchema,
    user: Type.Object({ id: UserIdSchema }),
  },
  { ref: 'UserScrubGeoObjectSchema' },
)

export type UserScrubGeoObjectSchema = Static<typeof UserScrubGeoObjectSchemaSchema>

export const UserScrubGeoSchemaSchema = Type.Object(
  { scrub_geo: UserScrubGeoObjectSchemaSchema },
  { ref: 'UserScrubGeoSchema' },
)

export type UserScrubGeoSchema = Static<typeof UserScrubGeoSchemaSchema>

export const UserProfileModificationObjectSchemaSchema = Type.Object(
  {
    event_at: Type.String({
      format: 'date-time',
      description: 'Event time.',
      examples: ['2021-07-06T18:40:40.000Z'],
    }),
    new_value: Type.String(),
    profile_field: Type.String(),
    user: Type.Object({ id: UserIdSchema }),
  },
  { ref: 'UserProfileModificationObjectSchema' },
)

export type UserProfileModificationObjectSchema = Static<
  typeof UserProfileModificationObjectSchemaSchema
>

export const UserProfileModificationComplianceSchemaSchema = Type.Object(
  { user_profile_modification: UserProfileModificationObjectSchemaSchema },
  { ref: 'UserProfileModificationComplianceSchema' },
)

export type UserProfileModificationComplianceSchema = Static<
  typeof UserProfileModificationComplianceSchemaSchema
>

export const UserComplianceDataSchema = Type.Union(
  [
    UserProtectComplianceSchemaSchema,
    UserUnprotectComplianceSchemaSchema,
    UserDeleteComplianceSchemaSchema,
    UserUndeleteComplianceSchemaSchema,
    UserSuspendComplianceSchemaSchema,
    UserUnsuspendComplianceSchemaSchema,
    UserWithheldComplianceSchemaSchema,
    UserScrubGeoSchemaSchema,
    UserProfileModificationComplianceSchemaSchema,
  ],
  { ref: 'UserComplianceData', description: 'User compliance data.' },
)

export type UserComplianceData = Static<typeof UserComplianceDataSchema>

export const UserComplianceStreamResponseSchema = Type.Union(
  [
    Type.Object({ data: UserComplianceDataSchema }, { description: 'User compliance event.' }),
    Type.Object({ errors: Type.Array(ProblemSchema, { minItems: 1 }) }),
  ],
  { ref: 'UserComplianceStreamResponse', description: 'User compliance stream events.' },
)

export type UserComplianceStreamResponse = Static<typeof UserComplianceStreamResponseSchema>

export const UserIdMatchesAuthenticatedUserSchema = Type.String({
  ref: 'UserIdMatchesAuthenticatedUser',
  description:
    'Unique identifier of this User. The value must be the same as the authenticated user.',
  examples: ['2244994945'],
})

export type UserIdMatchesAuthenticatedUser = Static<typeof UserIdMatchesAuthenticatedUserSchema>

export const UsersFollowingCreateRequestSchema = Type.Object(
  { target_user_id: UserIdSchema },
  { ref: 'UsersFollowingCreateRequest' },
)

export type UsersFollowingCreateRequest = Static<typeof UsersFollowingCreateRequestSchema>

export const UsersFollowingCreateResponseSchema = Type.Object(
  {
    data: Type.Optional(
      Type.Object({
        following: Type.Optional(Type.Boolean()),
        pending_follow: Type.Optional(Type.Boolean()),
      }),
    ),
    errors: Type.Optional(Type.Array(ProblemSchema, { minItems: 1 })),
  },
  { ref: 'UsersFollowingCreateResponse' },
)

export type UsersFollowingCreateResponse = Static<typeof UsersFollowingCreateResponseSchema>

export const UsersFollowingDeleteResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Object({ following: Type.Optional(Type.Boolean()) })),
    errors: Type.Optional(Type.Array(ProblemSchema, { minItems: 1 })),
  },
  { ref: 'UsersFollowingDeleteResponse' },
)

export type UsersFollowingDeleteResponse = Static<typeof UsersFollowingDeleteResponseSchema>

export const UsersLikesCreateRequestSchema = Type.Object(
  { tweet_id: TweetIdSchema },
  { ref: 'UsersLikesCreateRequest' },
)

export type UsersLikesCreateRequest = Static<typeof UsersLikesCreateRequestSchema>

export const UsersLikesCreateResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Object({ liked: Type.Optional(Type.Boolean()) })),
    errors: Type.Optional(Type.Array(ProblemSchema, { minItems: 1 })),
  },
  { ref: 'UsersLikesCreateResponse' },
)

export type UsersLikesCreateResponse = Static<typeof UsersLikesCreateResponseSchema>

export const UsersLikesDeleteResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Object({ liked: Type.Optional(Type.Boolean()) })),
    errors: Type.Optional(Type.Array(ProblemSchema, { minItems: 1 })),
  },
  { ref: 'UsersLikesDeleteResponse' },
)

export type UsersLikesDeleteResponse = Static<typeof UsersLikesDeleteResponseSchema>

export const UsersRetweetsCreateRequestSchema = Type.Object(
  { tweet_id: TweetIdSchema },
  { ref: 'UsersRetweetsCreateRequest' },
)

export type UsersRetweetsCreateRequest = Static<typeof UsersRetweetsCreateRequestSchema>

export const UsersRetweetsCreateResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Object({ retweeted: Type.Optional(Type.Boolean()) })),
    errors: Type.Optional(Type.Array(ProblemSchema, { minItems: 1 })),
  },
  { ref: 'UsersRetweetsCreateResponse' },
)

export type UsersRetweetsCreateResponse = Static<typeof UsersRetweetsCreateResponseSchema>

export const UsersRetweetsDeleteResponseSchema = Type.Object(
  {
    data: Type.Optional(Type.Object({ retweeted: Type.Optional(Type.Boolean()) })),
    errors: Type.Optional(Type.Array(ProblemSchema, { minItems: 1 })),
  },
  { ref: 'UsersRetweetsDeleteResponse' },
)

export type UsersRetweetsDeleteResponse = Static<typeof UsersRetweetsDeleteResponseSchema>

export const VideoSchema = Type.Intersect(
  [
    MediaSchema,
    Type.Object({
      duration_ms: Type.Optional(Type.Integer()),
      non_public_metrics: Type.Optional(
        Type.Object(
          {
            playback_0_count: Type.Optional(
              Type.Integer({ description: 'Number of users who made it through 0% of the video.' }),
            ),
            playback_100_count: Type.Optional(
              Type.Integer({
                description: 'Number of users who made it through 100% of the video.',
              }),
            ),
            playback_25_count: Type.Optional(
              Type.Integer({
                description: 'Number of users who made it through 25% of the video.',
              }),
            ),
            playback_50_count: Type.Optional(
              Type.Integer({
                description: 'Number of users who made it through 50% of the video.',
              }),
            ),
            playback_75_count: Type.Optional(
              Type.Integer({
                description: 'Number of users who made it through 75% of the video.',
              }),
            ),
          },
          { description: 'Nonpublic engagement metrics for the Media at the time of the request.' },
        ),
      ),
      organic_metrics: Type.Optional(
        Type.Object(
          {
            playback_0_count: Type.Optional(
              Type.Integer({ description: 'Number of users who made it through 0% of the video.' }),
            ),
            playback_100_count: Type.Optional(
              Type.Integer({
                description: 'Number of users who made it through 100% of the video.',
              }),
            ),
            playback_25_count: Type.Optional(
              Type.Integer({
                description: 'Number of users who made it through 25% of the video.',
              }),
            ),
            playback_50_count: Type.Optional(
              Type.Integer({
                description: 'Number of users who made it through 50% of the video.',
              }),
            ),
            playback_75_count: Type.Optional(
              Type.Integer({
                description: 'Number of users who made it through 75% of the video.',
              }),
            ),
            view_count: Type.Optional(
              Type.Integer({ description: 'Number of times this video has been viewed.' }),
            ),
          },
          {
            description:
              'Organic nonpublic engagement metrics for the Media at the time of the request.',
          },
        ),
      ),
      preview_image_url: Type.Optional(Type.String({ format: 'uri' })),
      promoted_metrics: Type.Optional(
        Type.Object(
          {
            playback_0_count: Type.Optional(
              Type.Integer({ description: 'Number of users who made it through 0% of the video.' }),
            ),
            playback_100_count: Type.Optional(
              Type.Integer({
                description: 'Number of users who made it through 100% of the video.',
              }),
            ),
            playback_25_count: Type.Optional(
              Type.Integer({
                description: 'Number of users who made it through 25% of the video.',
              }),
            ),
            playback_50_count: Type.Optional(
              Type.Integer({
                description: 'Number of users who made it through 50% of the video.',
              }),
            ),
            playback_75_count: Type.Optional(
              Type.Integer({
                description: 'Number of users who made it through 75% of the video.',
              }),
            ),
            view_count: Type.Optional(
              Type.Integer({ description: 'Number of times this video has been viewed.' }),
            ),
          },
          {
            description:
              'Promoted nonpublic engagement metrics for the Media at the time of the request.',
          },
        ),
      ),
      public_metrics: Type.Optional(
        Type.Object(
          {
            view_count: Type.Optional(
              Type.Integer({ description: 'Number of times this video has been viewed.' }),
            ),
          },
          { description: 'Engagement metrics for the Media at the time of the request.' },
        ),
      ),
      variants: Type.Optional(VariantsSchema),
    }),
  ],
  { ref: 'Video' },
)

export type Video = Static<typeof VideoSchema>

export const ComplianceJobFieldsParameterParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Array(
      Type.Union([
        Type.Literal('created_at'),
        Type.Literal('download_expires_at'),
        Type.Literal('download_url'),
        Type.Literal('id'),
        Type.Literal('name'),
        Type.Literal('resumable'),
        Type.Literal('status'),
        Type.Literal('type'),
        Type.Literal('upload_expires_at'),
        Type.Literal('upload_url'),
      ]),
      {
        minItems: 1,
        uniqueItems: true,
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
      },
    ),
  ),
)
export const DmConversationFieldsParameterParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Array(Type.Literal('id'), {
      minItems: 1,
      uniqueItems: true,
      description: 'The fields available for a DmConversation object.',
      examples: [['id']],
    }),
  ),
)
export const DmEventExpansionsParameterParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Array(
      Type.Union([
        Type.Literal('attachments.media_keys'),
        Type.Literal('participant_ids'),
        Type.Literal('referenced_tweets.id'),
        Type.Literal('sender_id'),
      ]),
      {
        minItems: 1,
        uniqueItems: true,
        description:
          'The list of fields you can expand for a [DmEvent](#DmEvent) object. If the field has an ID, it can be expanded into a full object.',
        examples: [
          ['attachments.media_keys', 'participant_ids', 'referenced_tweets.id', 'sender_id'],
        ],
      },
    ),
  ),
)
export const DmEventFieldsParameterParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Array(
      Type.Union([
        Type.Literal('attachments'),
        Type.Literal('created_at'),
        Type.Literal('dm_conversation_id'),
        Type.Literal('event_type'),
        Type.Literal('id'),
        Type.Literal('participant_ids'),
        Type.Literal('referenced_tweets'),
        Type.Literal('sender_id'),
        Type.Literal('text'),
      ]),
      {
        minItems: 1,
        uniqueItems: true,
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
      },
    ),
  ),
)
export const ListExpansionsParameterParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Array(Type.Literal('owner_id'), {
      minItems: 1,
      uniqueItems: true,
      description:
        'The list of fields you can expand for a [List](#List) object. If the field has an ID, it can be expanded into a full object.',
      examples: [['owner_id']],
    }),
  ),
)
export const ListFieldsParameterParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Array(
      Type.Union([
        Type.Literal('created_at'),
        Type.Literal('description'),
        Type.Literal('follower_count'),
        Type.Literal('id'),
        Type.Literal('member_count'),
        Type.Literal('name'),
        Type.Literal('owner_id'),
        Type.Literal('private'),
      ]),
      {
        minItems: 1,
        uniqueItems: true,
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
      },
    ),
  ),
)
export const MediaFieldsParameterParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Array(
      Type.Union([
        Type.Literal('alt_text'),
        Type.Literal('duration_ms'),
        Type.Literal('height'),
        Type.Literal('media_key'),
        Type.Literal('non_public_metrics'),
        Type.Literal('organic_metrics'),
        Type.Literal('preview_image_url'),
        Type.Literal('promoted_metrics'),
        Type.Literal('public_metrics'),
        Type.Literal('type'),
        Type.Literal('url'),
        Type.Literal('variants'),
        Type.Literal('width'),
      ]),
      {
        minItems: 1,
        uniqueItems: true,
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
      },
    ),
  ),
)
export const PlaceFieldsParameterParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Array(
      Type.Union([
        Type.Literal('contained_within'),
        Type.Literal('country'),
        Type.Literal('country_code'),
        Type.Literal('full_name'),
        Type.Literal('geo'),
        Type.Literal('id'),
        Type.Literal('name'),
        Type.Literal('place_type'),
      ]),
      {
        minItems: 1,
        uniqueItems: true,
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
      },
    ),
  ),
)
export const PollFieldsParameterParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Array(
      Type.Union([
        Type.Literal('duration_minutes'),
        Type.Literal('end_datetime'),
        Type.Literal('id'),
        Type.Literal('options'),
        Type.Literal('voting_status'),
      ]),
      {
        minItems: 1,
        uniqueItems: true,
        description: 'The fields available for a Poll object.',
        examples: [['duration_minutes', 'end_datetime', 'id', 'options', 'voting_status']],
      },
    ),
  ),
)
export const SearchCountFieldsParameterParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Array(
      Type.Union([Type.Literal('end'), Type.Literal('start'), Type.Literal('tweet_count')]),
      {
        minItems: 1,
        uniqueItems: true,
        description: 'The fields available for a SearchCount object.',
        examples: [['end', 'start', 'tweet_count']],
      },
    ),
  ),
)
export const SpaceExpansionsParameterParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Array(
      Type.Union([
        Type.Literal('creator_id'),
        Type.Literal('host_ids'),
        Type.Literal('invited_user_ids'),
        Type.Literal('speaker_ids'),
        Type.Literal('topic_ids'),
      ]),
      {
        minItems: 1,
        uniqueItems: true,
        description:
          'The list of fields you can expand for a [Space](#Space) object. If the field has an ID, it can be expanded into a full object.',
        examples: [['creator_id', 'host_ids', 'invited_user_ids', 'speaker_ids', 'topic_ids']],
      },
    ),
  ),
)
export const SpaceFieldsParameterParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Array(
      Type.Union([
        Type.Literal('created_at'),
        Type.Literal('creator_id'),
        Type.Literal('ended_at'),
        Type.Literal('host_ids'),
        Type.Literal('id'),
        Type.Literal('invited_user_ids'),
        Type.Literal('is_ticketed'),
        Type.Literal('lang'),
        Type.Literal('participant_count'),
        Type.Literal('scheduled_start'),
        Type.Literal('speaker_ids'),
        Type.Literal('started_at'),
        Type.Literal('state'),
        Type.Literal('subscriber_count'),
        Type.Literal('title'),
        Type.Literal('topic_ids'),
        Type.Literal('updated_at'),
      ]),
      {
        minItems: 1,
        uniqueItems: true,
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
      },
    ),
  ),
)
export const TopicFieldsParameterParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Array(
      Type.Union([Type.Literal('description'), Type.Literal('id'), Type.Literal('name')]),
      {
        minItems: 1,
        uniqueItems: true,
        description: 'The fields available for a Topic object.',
        examples: [['description', 'id', 'name']],
      },
    ),
  ),
)
export const TweetExpansionsParameterParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Array(
      Type.Union([
        Type.Literal('attachments.media_keys'),
        Type.Literal('attachments.poll_ids'),
        Type.Literal('author_id'),
        Type.Literal('edit_history_tweet_ids'),
        Type.Literal('entities.mentions.username'),
        Type.Literal('geo.place_id'),
        Type.Literal('in_reply_to_user_id'),
        Type.Literal('referenced_tweets.id'),
        Type.Literal('referenced_tweets.id.author_id'),
      ]),
      {
        minItems: 1,
        uniqueItems: true,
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
      },
    ),
  ),
)
export const TweetFieldsParameterParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Array(
      Type.Union([
        Type.Literal('attachments'),
        Type.Literal('author_id'),
        Type.Literal('context_annotations'),
        Type.Literal('conversation_id'),
        Type.Literal('created_at'),
        Type.Literal('edit_controls'),
        Type.Literal('edit_history_tweet_ids'),
        Type.Literal('entities'),
        Type.Literal('geo'),
        Type.Literal('id'),
        Type.Literal('in_reply_to_user_id'),
        Type.Literal('lang'),
        Type.Literal('non_public_metrics'),
        Type.Literal('organic_metrics'),
        Type.Literal('possibly_sensitive'),
        Type.Literal('promoted_metrics'),
        Type.Literal('public_metrics'),
        Type.Literal('referenced_tweets'),
        Type.Literal('reply_settings'),
        Type.Literal('source'),
        Type.Literal('text'),
        Type.Literal('withheld'),
      ]),
      {
        minItems: 1,
        uniqueItems: true,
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
      },
    ),
  ),
)
export const UserExpansionsParameterParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Array(Type.Literal('pinned_tweet_id'), {
      minItems: 1,
      uniqueItems: true,
      description:
        'The list of fields you can expand for a [User](#User) object. If the field has an ID, it can be expanded into a full object.',
      examples: [['pinned_tweet_id']],
    }),
  ),
)
export const UserFieldsParameterParamsSchema = resolver(
  toStandardSchemaV1(
    Type.Array(
      Type.Union([
        Type.Literal('created_at'),
        Type.Literal('description'),
        Type.Literal('entities'),
        Type.Literal('id'),
        Type.Literal('location'),
        Type.Literal('name'),
        Type.Literal('pinned_tweet_id'),
        Type.Literal('profile_image_url'),
        Type.Literal('protected'),
        Type.Literal('public_metrics'),
        Type.Literal('url'),
        Type.Literal('username'),
        Type.Literal('verified'),
        Type.Literal('verified_type'),
        Type.Literal('withheld'),
      ]),
      {
        minItems: 1,
        uniqueItems: true,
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
      },
    ),
  ),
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
