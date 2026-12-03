import { t } from 'elysia'

export const RuleTagSchema = t.String({
  example: 'Non-retweeted coffee Tweets',
  description: 'A tag meant for the labeling of user provided rules.',
})

export const RuleValueSchema = t.String({
  example: 'coffee -is:retweet',
  description: 'The filterlang value of the rule.',
})

export const RuleNoIdSchema = t.Object(
  { tag: t.Optional(RuleTagSchema), value: RuleValueSchema },
  { description: 'A user-provided stream filtering rule.' },
)

export const AddRulesRequestSchema = t.Object(
  { add: t.Array(RuleNoIdSchema) },
  { description: 'A request to add a user-specified stream filtering rule.' },
)

export const RuleIdSchema = t.String({
  pattern: '^[0-9]{1,19}$',
  example: '120897978112909812',
  description: 'Unique identifier of this rule.',
})

export const DeleteRulesRequestSchema = t.Object(
  {
    delete: t.Object(
      {
        ids: t.Optional(
          t.Array(RuleIdSchema, {
            description: 'IDs of all deleted user-specified stream filtering rules.',
          }),
        ),
        values: t.Optional(
          t.Array(RuleValueSchema, {
            description: 'Values of all deleted user-specified stream filtering rules.',
          }),
        ),
      },
      { description: 'IDs and values of all deleted user-specified stream filtering rules.' },
    ),
  },
  { description: 'A response from deleting user-specified stream filtering rules.' },
)

export const AddOrDeleteRulesRequestSchema = t.Union([
  AddRulesRequestSchema,
  DeleteRulesRequestSchema,
])

export const RuleSchema = t.Object(
  { id: t.Optional(RuleIdSchema), tag: t.Optional(RuleTagSchema), value: RuleValueSchema },
  { description: 'A user-provided stream filtering rule.' },
)

export const ProblemSchema = t.Object(
  {
    detail: t.Optional(t.String()),
    status: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    title: t.String(),
    type: t.String(),
  },
  {
    description:
      'An HTTP Problem Details object, as defined in IETF RFC 7807 (https://tools.ietf.org/html/rfc7807).',
  },
)

export const NextTokenSchema = t.String({ minLength: 1, description: 'The next token.' })

export const RulesRequestSummarySchema = t.Union([
  t.Object(
    {
      created: t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'Number of user-specified stream filtering rules that were created.',
      }),
      invalid: t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'Number of invalid user-specified stream filtering rules.',
      }),
      not_created: t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'Number of user-specified stream filtering rules that were not created.',
      }),
      valid: t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 1,
        description: 'Number of valid user-specified stream filtering rules.',
      }),
    },
    {
      description:
        'A summary of the results of the addition of user-specified stream filtering rules.',
    },
  ),
  t.Object({
    deleted: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Number of user-specified stream filtering rules that were deleted.',
    }),
    not_deleted: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Number of user-specified stream filtering rules that were not deleted.',
    }),
  }),
])

export const RulesResponseMetadataSchema = t.Object({
  next_token: t.Optional(NextTokenSchema),
  result_count: t.Optional(
    t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      description: 'Number of Rules in result set.',
    }),
  ),
  sent: t.String(),
  summary: t.Optional(RulesRequestSummarySchema),
})

export const AddOrDeleteRulesResponseSchema = t.Object(
  {
    data: t.Optional(
      t.Array(RuleSchema, {
        description: 'All user-specified stream filtering rules that were created.',
      }),
    ),
    errors: t.Optional(t.Array(ProblemSchema, { minItems: 1 })),
    meta: RulesResponseMetadataSchema,
  },
  { description: 'A response from modifying user-specified stream filtering rules.' },
)

export const AggregateSchema = t.Integer({
  format: 'int32',
  minimum: -2147483648,
  maximum: 2147483647,
  description: 'The sum of results returned in this response.',
})

export const MediaHeightSchema = t.Integer({
  minimum: 0,
  maximum: 9007199254740991,
  description: 'The height of the media in pixels.',
})

export const MediaKeySchema = t.String({
  pattern: '^([0-9]+)_([0-9]+)$',
  description: 'The Media Key identifier for this attachment.',
})

export const MediaWidthSchema = t.Integer({
  minimum: 0,
  maximum: 9007199254740991,
  description: 'The width of the media in pixels.',
})

export const MediaSchema = t.Object({
  height: t.Optional(MediaHeightSchema),
  media_key: t.Optional(MediaKeySchema),
  type: t.String(),
  width: t.Optional(MediaWidthSchema),
})

export const VariantSchema = t.Object({
  bit_rate: t.Optional(
    t.Integer({ maximum: 9007199254740991, description: 'The bit rate of the media.' }),
  ),
  content_type: t.Optional(t.String({ description: 'The content type of the media.' })),
  url: t.Optional(t.String({ format: 'uri', description: 'The url to the media.' })),
})

export const VariantsSchema = t.Array(VariantSchema, {
  description: 'An array of all available variants of the media.',
})

export const AnimatedGifSchema = t.Intersect([
  MediaSchema,
  t.Object({
    preview_image_url: t.Optional(t.String({ format: 'uri' })),
    variants: t.Optional(VariantsSchema),
  }),
])

export const BlockUserMutationResponseSchema = t.Object({
  data: t.Optional(t.Object({ blocking: t.Optional(t.Boolean()) })),
  errors: t.Optional(t.Array(ProblemSchema, { minItems: 1 })),
})

export const UserIdSchema = t.String({
  pattern: '^[0-9]{1,19}$',
  example: '2244994945',
  description:
    'Unique identifier of this User. This is returned as a string in order to avoid complications with languages and tools that cannot handle large integers.',
})

export const BlockUserRequestSchema = t.Object({ target_user_id: UserIdSchema })

export const TweetIdSchema = t.String({
  pattern: '^[0-9]{1,19}$',
  example: '1346889436626259968',
  description:
    'Unique identifier of this Tweet. This is returned as a string in order to avoid complications with languages and tools that cannot handle large integers.',
})

export const BookmarkAddRequestSchema = t.Object({ tweet_id: TweetIdSchema })

export const BookmarkMutationResponseSchema = t.Object({
  data: t.Optional(t.Object({ bookmarked: t.Optional(t.Boolean()) })),
  errors: t.Optional(t.Array(ProblemSchema, { minItems: 1 })),
})

export const EntityIndicesInclusiveExclusiveSchema = t.Object(
  {
    end: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      example: 61,
      description:
        'Index (zero-based) at which position this entity ends.  The index is exclusive.',
    }),
    start: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      example: 50,
      description:
        'Index (zero-based) at which position this entity starts.  The index is inclusive.',
    }),
  },
  {
    description:
      'Represent a boundary range (start and end index) for a recognized entity (for example a hashtag or a mention). `start` must be smaller than `end`.  The start index is inclusive, the end index is exclusive.',
  },
)

export const CashtagFieldsSchema = t.Object(
  { tag: t.String({ example: 'TWTR' }) },
  {
    description:
      'Represent the portion of text recognized as a Cashtag, and its start and end position within the text.',
  },
)

export const CashtagEntitySchema = t.Intersect([
  EntityIndicesInclusiveExclusiveSchema,
  CashtagFieldsSchema,
])

export const ClientDisconnectedProblemSchema = ProblemSchema

export const ClientForbiddenProblemSchema = t.Intersect(
  [
    ProblemSchema,
    t.Object({
      reason: t.Optional(
        t.UnionEnum(['official-client-forbidden', 'client-not-enrolled'], { default: undefined }),
      ),
      registration_url: t.Optional(t.String({ format: 'uri' })),
    }),
  ],
  { description: 'A problem that indicates your client is forbidden from making this request.' },
)

export const CreatedAtSchema = t.Date({
  example: '2021-01-06T18:40:40.000Z',
  description: 'Creation time of the compliance job.',
})

export const DownloadExpirationSchema = t.Date({
  example: '2021-01-06T18:40:40.000Z',
  description: 'Expiration time of the download URL.',
})

export const DownloadUrlSchema = t.String({
  format: 'uri',
  description: 'URL from which the user will retrieve their compliance results.',
})

export const JobIdSchema = t.String({
  pattern: '^[0-9]{1,19}$',
  example: '1372966999991541762',
  description: 'Compliance Job ID.',
})

export const ComplianceJobNameSchema = t.String({
  maxLength: 64,
  example: 'my-job',
  description: 'User-provided name for a compliance job.',
})

export const ComplianceJobStatusSchema = t.UnionEnum(
  ['created', 'in_progress', 'failed', 'complete', 'expired'],
  { description: 'Status of a compliance job.', default: undefined },
)

export const ComplianceJobTypeSchema = t.UnionEnum(['tweets', 'users'], {
  description: 'Type of compliance job to list.',
  default: undefined,
})

export const UploadExpirationSchema = t.Date({
  example: '2021-01-06T18:40:40.000Z',
  description: 'Expiration time of the upload URL.',
})

export const UploadUrlSchema = t.String({
  format: 'uri',
  description: 'URL to which the user will upload their Tweet or user IDs.',
})

export const ComplianceJobSchema = t.Object({
  created_at: CreatedAtSchema,
  download_expires_at: DownloadExpirationSchema,
  download_url: DownloadUrlSchema,
  id: JobIdSchema,
  name: t.Optional(ComplianceJobNameSchema),
  status: ComplianceJobStatusSchema,
  type: ComplianceJobTypeSchema,
  upload_expires_at: UploadExpirationSchema,
  upload_url: UploadUrlSchema,
})

export const ConflictProblemSchema = ProblemSchema

export const ConnectionExceptionProblemSchema = t.Intersect(
  [
    ProblemSchema,
    t.Object({
      connection_issue: t.Optional(
        t.UnionEnum(
          [
            'TooManyConnections',
            'ProvisioningSubscription',
            'RuleConfigurationIssue',
            'RulesInvalidIssue',
          ],
          { default: undefined },
        ),
      ),
    }),
  ],
  { description: 'A problem that indicates something is wrong with the connection.' },
)

export const ContextAnnotationDomainFieldsSchema = t.Object(
  {
    description: t.Optional(
      t.String({ description: 'Description of the context annotation domain.' }),
    ),
    id: t.String({
      pattern: '^[0-9]{1,19}$',
      description: 'The unique id for a context annotation domain.',
    }),
    name: t.Optional(t.String({ description: 'Name of the context annotation domain.' })),
  },
  { description: 'Represents the data for the context annotation domain.' },
)

export const ContextAnnotationEntityFieldsSchema = t.Object(
  {
    description: t.Optional(
      t.String({ description: 'Description of the context annotation entity.' }),
    ),
    id: t.String({
      pattern: '^[0-9]{1,19}$',
      description: 'The unique id for a context annotation entity.',
    }),
    name: t.Optional(t.String({ description: 'Name of the context annotation entity.' })),
  },
  { description: 'Represents the data for the context annotation entity.' },
)

export const ContextAnnotationSchema = t.Object(
  { domain: ContextAnnotationDomainFieldsSchema, entity: ContextAnnotationEntityFieldsSchema },
  { description: 'Annotation inferred from the Tweet text.' },
)

export const CountryCodeSchema = t.String({
  pattern: '^[A-Z]{2}$',
  example: 'US',
  description: 'A two-letter ISO 3166-1 alpha-2 country code.',
})

export const MediaIdSchema = t.String({
  pattern: '^[0-9]{1,19}$',
  example: '1146654567674912769',
  description: 'The unique identifier of this Media.',
})

export const DmMediaAttachmentSchema = t.Object({ media_id: MediaIdSchema })

export const DmAttachmentsSchema = t.Array(DmMediaAttachmentSchema, {
  description: 'Attachments to a DM Event.',
})

export const CreateAttachmentsMessageRequestSchema = t.Object({
  attachments: DmAttachmentsSchema,
  text: t.Optional(t.String({ minLength: 1, description: 'Text of the message.' })),
})

export const CreateComplianceJobRequestSchema = t.Object(
  {
    name: t.Optional(ComplianceJobNameSchema),
    resumable: t.Optional(
      t.Boolean({
        description:
          'If true, this endpoint will return a pre-signed URL with resumable uploads enabled.',
      }),
    ),
    type: t.UnionEnum(['tweets', 'users'], {
      description: 'Type of compliance job to list.',
      default: undefined,
    }),
  },
  { description: 'A request to create a new batch compliance job.' },
)

export const CreateComplianceJobResponseSchema = t.Object({
  data: t.Optional(ComplianceJobSchema),
  errors: t.Optional(t.Array(ProblemSchema, { minItems: 1 })),
})

export const CreateTextMessageRequestSchema = t.Object({
  attachments: t.Optional(DmAttachmentsSchema),
  text: t.String({ minLength: 1, description: 'Text of the message.' }),
})

export const CreateMessageRequestSchema = t.Union([
  CreateTextMessageRequestSchema,
  CreateAttachmentsMessageRequestSchema,
])

export const DmParticipantsSchema = t.Array(UserIdSchema, {
  minItems: 2,
  maxItems: 49,
  description: 'Participants for the DM Conversation.',
})

export const CreateDmConversationRequestSchema = t.Object(
  {
    conversation_type: t.Literal('Group', {
      description: 'The conversation type that is being created.',
    }),
    message: CreateMessageRequestSchema,
    participant_ids: DmParticipantsSchema,
  },
  { additionalProperties: false },
)

export const DmConversationIdSchema = t.String({
  pattern: '^([0-9]{1,19}-[0-9]{1,19}|[0-9]{15,19})$',
  example: '123123123-456456456',
  description:
    "Unique identifier of a DM conversation. This can either be a numeric string, or a pair of numeric strings separated by a '-' character in the case of one-on-one DM Conversations.",
})

export const DmEventIdSchema = t.String({
  pattern: '^[0-9]{1,19}$',
  example: '1146654567674912769',
  description: 'Unique identifier of a DM Event.',
})

export const CreateDmEventResponseSchema = t.Object({
  data: t.Optional(
    t.Object({ dm_conversation_id: DmConversationIdSchema, dm_event_id: DmEventIdSchema }),
  ),
  errors: t.Optional(t.Array(ProblemSchema, { minItems: 1 })),
})

export const DisallowedResourceProblemSchema = t.Intersect(
  [
    ProblemSchema,
    t.Object({
      resource_id: t.String(),
      resource_type: t.UnionEnum(['user', 'tweet', 'media', 'list', 'space'], {
        default: undefined,
      }),
      section: t.UnionEnum(['data', 'includes'], { default: undefined }),
    }),
  ],
  {
    description:
      'A problem that indicates that the resource requested violates the precepts of this API.',
  },
)

export const DmEventSchema = t.Object({
  attachments: t.Optional(
    t.Object(
      {
        card_ids: t.Optional(
          t.Array(t.String(), {
            minItems: 1,
            description: 'A list of card IDs (if cards are attached).',
          }),
        ),
        media_keys: t.Optional(
          t.Array(MediaKeySchema, {
            minItems: 1,
            description:
              'A list of Media Keys for each one of the media attachments (if media are attached).',
          }),
        ),
      },
      { description: 'Specifies the type of attachments (if any) present in this DM.' },
    ),
  ),
  created_at: t.Optional(t.Date()),
  dm_conversation_id: t.Optional(DmConversationIdSchema),
  event_type: t.String({ example: 'MessageCreate' }),
  id: DmEventIdSchema,
  participant_ids: t.Optional(
    t.Array(UserIdSchema, {
      minItems: 1,
      description: 'A list of participants for a ParticipantsJoin or ParticipantsLeave event_type.',
    }),
  ),
  referenced_tweets: t.Optional(
    t.Array(t.Object({ id: TweetIdSchema }), {
      minItems: 1,
      description: 'A list of Tweets this DM refers to.',
    }),
  ),
  sender_id: t.Optional(UserIdSchema),
  text: t.Optional(t.String()),
})

export const DuplicateRuleProblemSchema = t.Intersect(
  [ProblemSchema, t.Object({ id: t.Optional(t.String()), value: t.Optional(t.String()) })],
  { description: 'The rule you have submitted is a duplicate.' },
)

export const EndSchema = t.Date({ description: 'The end time of the bucket.' })

export const EntityIndicesInclusiveInclusiveSchema = t.Object(
  {
    end: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      example: 61,
      description:
        'Index (zero-based) at which position this entity ends.  The index is inclusive.',
    }),
    start: t.Integer({
      minimum: 0,
      maximum: 9007199254740991,
      example: 50,
      description:
        'Index (zero-based) at which position this entity starts.  The index is inclusive.',
    }),
  },
  {
    description:
      'Represent a boundary range (start and end index) for a recognized entity (for example a hashtag or a mention). `start` must be smaller than `end`.  The start index is inclusive, the end index is inclusive.',
  },
)

export const ErrorSchema = t.Object({
  code: t.Integer({ format: 'int32', minimum: -2147483648, maximum: 2147483647 }),
  message: t.String(),
})

export const PlaceIdSchema = t.String({
  example: 'f7eb2fa2fea288b1',
  description: 'The identifier for this place.',
})

export const PositionSchema = t.Array(t.Number(), {
  minItems: 2,
  maxItems: 2,
  example: [-105.18816086351444, 40.247749999999996],
  description:
    'A [GeoJson Position](https://tools.ietf.org/html/rfc7946#section-3.1.1) in the format `[longitude,latitude]`.',
})

export const PointSchema = t.Object(
  { coordinates: PositionSchema, type: t.Literal('Point', { example: 'Point' }) },
  {
    description:
      'A [GeoJson Point](https://tools.ietf.org/html/rfc7946#section-3.1.2) geometry object.',
  },
)

export const GeoSchema = t.Object({
  bbox: t.Array(t.Number({ format: 'double', minimum: -180, maximum: 180 }), {
    minItems: 4,
    maxItems: 4,
    example: [-105.193475, 39.60973, -105.053164, 39.761974],
  }),
  geometry: t.Optional(PointSchema),
  properties: t.Object({}),
  type: t.Literal('Feature'),
})

export const PlaceTypeSchema = t.UnionEnum(
  ['poi', 'neighborhood', 'city', 'admin', 'country', 'unknown'],
  { example: 'city', default: undefined },
)

export const PlaceSchema = t.Object({
  contained_within: t.Optional(t.Array(PlaceIdSchema, { minItems: 1 })),
  country: t.Optional(
    t.String({
      example: 'United States',
      description: 'The full name of the county in which this place exists.',
    }),
  ),
  country_code: t.Optional(CountryCodeSchema),
  full_name: t.String({ example: 'Lakewood, CO', description: 'The full name of this place.' }),
  geo: t.Optional(GeoSchema),
  id: PlaceIdSchema,
  name: t.Optional(
    t.String({ example: 'Lakewood', description: 'The human readable name of this place.' }),
  ),
  place_type: t.Optional(PlaceTypeSchema),
})

export const PollIdSchema = t.String({
  pattern: '^[0-9]{1,19}$',
  example: '1365059861688410112',
  description: 'Unique identifier of this poll.',
})

export const PollOptionLabelSchema = t.String({
  minLength: 1,
  maxLength: 25,
  description: 'The text of a poll choice.',
})

export const PollOptionSchema = t.Object(
  {
    label: PollOptionLabelSchema,
    position: t.Integer({
      maximum: 9007199254740991,
      description: 'Position of this choice in the poll.',
    }),
    votes: t.Integer({
      maximum: 9007199254740991,
      description: 'Number of users who voted for this choice.',
    }),
  },
  { description: 'Describes a choice in a Poll object.' },
)

export const PollSchema = t.Object(
  {
    duration_minutes: t.Optional(t.Integer({ format: 'int32', minimum: 5, maximum: 10080 })),
    end_datetime: t.Optional(t.Date()),
    id: PollIdSchema,
    options: t.Array(PollOptionSchema, { minItems: 2, maxItems: 4 }),
    voting_status: t.Optional(t.UnionEnum(['open', 'closed'], { default: undefined })),
  },
  { description: 'Represent a Poll attached to a Tweet.' },
)

export const TopicIdSchema = t.String({ description: 'Unique identifier of this Topic.' })

export const TopicSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        example: 'All about technology',
        description: 'The description of the given topic.',
      }),
    ),
    id: TopicIdSchema,
    name: t.String({ example: 'Technology', description: 'The name of the given topic.' }),
  },
  { description: 'The topic of a Space, as selected by its creator.' },
)

export const HashtagFieldsSchema = t.Object(
  { tag: t.String({ example: 'MondayMotivation', description: 'The text of the Hashtag.' }) },
  {
    description:
      'Represent the portion of text recognized as a Hashtag, and its start and end position within the text.',
  },
)

export const HashtagEntitySchema = t.Intersect([
  EntityIndicesInclusiveExclusiveSchema,
  HashtagFieldsSchema,
])

export const UserNameSchema = t.String({
  pattern: '^[A-Za-z0-9_]{1,15}$',
  description: 'The Twitter handle (screen name) of this user.',
})

export const MentionFieldsSchema = t.Object(
  { id: t.Optional(UserIdSchema), username: UserNameSchema },
  {
    description:
      'Represent the portion of text recognized as a User mention, and its start and end position within the text.',
  },
)

export const MentionEntitySchema = t.Intersect([
  EntityIndicesInclusiveExclusiveSchema,
  MentionFieldsSchema,
])

export const UrlSchema = t.String({
  format: 'uri',
  example: 'https://developer.twitter.com/en/docs/twitter-api',
  description: 'A validly formatted URL.',
})

export const UrlImageSchema = t.Object(
  {
    height: t.Optional(MediaHeightSchema),
    url: t.Optional(UrlSchema),
    width: t.Optional(MediaWidthSchema),
  },
  { description: 'Represent the information for the URL image.' },
)

export const HttpStatusCodeSchema = t.Integer({
  minimum: 100,
  maximum: 599,
  description: 'HTTP Status Code.',
})

export const UrlFieldsSchema = t.Object(
  {
    description: t.Optional(
      t.String({
        example: 'This is a description of the website.',
        description: 'Description of the URL landing page.',
      }),
    ),
    display_url: t.Optional(
      t.String({
        example: 'twittercommunity.com/t/introducing-…',
        description: 'The URL as displayed in the Twitter client.',
      }),
    ),
    expanded_url: t.Optional(UrlSchema),
    images: t.Optional(t.Array(UrlImageSchema, { minItems: 1 })),
    media_key: t.Optional(MediaKeySchema),
    status: t.Optional(HttpStatusCodeSchema),
    title: t.Optional(
      t.String({
        example: 'Introducing the v2 follow lookup endpoints',
        description: 'Title of the page the URL points to.',
      }),
    ),
    unwound_url: t.Optional(
      t.String({
        format: 'uri',
        example: 'https://twittercommunity.com/t/introducing-the-v2-follow-lookup-endpoints/147118',
        description: 'Fully resolved url.',
      }),
    ),
    url: UrlSchema,
  },
  { description: 'Represent the portion of text recognized as a URL.' },
)

export const UrlEntitySchema = t.Intersect(
  [EntityIndicesInclusiveExclusiveSchema, UrlFieldsSchema],
  {
    description:
      'Represent the portion of text recognized as a URL, and its start and end position within the text.',
  },
)

export const FullTextEntitiesSchema = t.Object({
  annotations: t.Optional(
    t.Array(
      t.Intersect(
        [
          EntityIndicesInclusiveInclusiveSchema,
          t.Object(
            {
              normalized_text: t.Optional(
                t.String({
                  example: 'Barack Obama',
                  description: 'Text used to determine annotation.',
                }),
              ),
              probability: t.Optional(
                t.Number({
                  format: 'double',
                  minimum: 0,
                  maximum: 1,
                  description: 'Confidence factor for annotation type.',
                }),
              ),
              type: t.Optional(t.String({ example: 'Person', description: 'Annotation type.' })),
            },
            { description: 'Represents the data for the annotation.' },
          ),
        ],
        { description: 'Annotation for entities based on the Tweet text.' },
      ),
      { minItems: 1 },
    ),
  ),
  cashtags: t.Optional(t.Array(CashtagEntitySchema, { minItems: 1 })),
  hashtags: t.Optional(t.Array(HashtagEntitySchema, { minItems: 1 })),
  mentions: t.Optional(t.Array(MentionEntitySchema, { minItems: 1 })),
  urls: t.Optional(t.Array(UrlEntitySchema, { minItems: 1 })),
})

export const ReplySettingsSchema = t.UnionEnum(
  ['everyone', 'mentionedUsers', 'following', 'other'],
  {
    description:
      'Shows who can reply a Tweet. Fields returned are everyone, mentioned_users, and following.',
    default: undefined,
  },
)

export const TweetTextSchema = t.String({
  example:
    'Learn how to use the user Tweet timeline and user mention timeline endpoints in the Twitter API v2 to explore Tweet\\u2026 https:\\/\\/t.co\\/56a0vZUx7i',
  description: 'The content of the Tweet.',
})

export const TweetWithheldSchema = t.Object(
  {
    copyright: t.Boolean({
      description:
        'Indicates if the content is being withheld for on the basis of copyright infringement.',
    }),
    country_codes: t.Array(CountryCodeSchema, {
      minItems: 1,
      uniqueItems: true,
      description: 'Provides a list of countries where this content is not available.',
    }),
    scope: t.Optional(
      t.UnionEnum(['tweet', 'user'], {
        description: 'Indicates whether the content being withheld is the `tweet` or a `user`.',
        default: undefined,
      }),
    ),
  },
  {
    description:
      'Indicates withholding details for [withheld content](https://help.twitter.com/en/rules-and-policies/tweet-withheld-by-country).',
  },
)

export const TweetSchema = t.Object(
  {
    attachments: t.Optional(
      t.Object(
        {
          media_keys: t.Optional(
            t.Array(MediaKeySchema, {
              minItems: 1,
              description:
                'A list of Media Keys for each one of the media attachments (if media are attached).',
            }),
          ),
          poll_ids: t.Optional(
            t.Array(PollIdSchema, {
              minItems: 1,
              description: 'A list of poll IDs (if polls are attached).',
            }),
          ),
        },
        { description: 'Specifies the type of attachments (if any) present in this Tweet.' },
      ),
    ),
    author_id: t.Optional(UserIdSchema),
    context_annotations: t.Optional(t.Array(ContextAnnotationSchema, { minItems: 1 })),
    conversation_id: t.Optional(TweetIdSchema),
    created_at: t.Optional(
      t.Date({ example: '2021-01-06T18:40:40.000Z', description: 'Creation time of the Tweet.' }),
    ),
    edit_controls: t.Optional(
      t.Object({
        editable_until: t.Date({
          example: '2021-01-06T18:40:40.000Z',
          description: 'Time when Tweet is no longer editable.',
        }),
        edits_remaining: t.Integer({
          maximum: 9007199254740991,
          description: 'Number of times this Tweet can be edited.',
        }),
        is_edit_eligible: t.Boolean({
          example: false,
          description: 'Indicates if this Tweet is eligible to be edited.',
        }),
      }),
    ),
    edit_history_tweet_ids: t.Array(TweetIdSchema, {
      minItems: 1,
      description: 'A list of Tweet Ids in this Tweet chain.',
    }),
    entities: t.Optional(FullTextEntitiesSchema),
    geo: t.Optional(
      t.Object(
        { coordinates: t.Optional(PointSchema), place_id: t.Optional(PlaceIdSchema) },
        { description: 'The location tagged on the Tweet, if the user provided one.' },
      ),
    ),
    id: TweetIdSchema,
    in_reply_to_user_id: t.Optional(UserIdSchema),
    lang: t.Optional(
      t.String({
        example: 'en',
        description:
          'Language of the Tweet, if detected by Twitter. Returned as a BCP47 language tag.',
      }),
    ),
    non_public_metrics: t.Optional(
      t.Object(
        {
          impression_count: t.Optional(
            t.Integer({
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              description: 'Number of times this Tweet has been viewed.',
            }),
          ),
        },
        { description: 'Nonpublic engagement metrics for the Tweet at the time of the request.' },
      ),
    ),
    organic_metrics: t.Optional(
      t.Object(
        {
          impression_count: t.Integer({
            maximum: 9007199254740991,
            description: 'Number of times this Tweet has been viewed.',
          }),
          like_count: t.Integer({
            maximum: 9007199254740991,
            description: 'Number of times this Tweet has been liked.',
          }),
          reply_count: t.Integer({
            maximum: 9007199254740991,
            description: 'Number of times this Tweet has been replied to.',
          }),
          retweet_count: t.Integer({
            maximum: 9007199254740991,
            description: 'Number of times this Tweet has been Retweeted.',
          }),
        },
        {
          description:
            'Organic nonpublic engagement metrics for the Tweet at the time of the request.',
        },
      ),
    ),
    possibly_sensitive: t.Optional(
      t.Boolean({
        example: false,
        description:
          'Indicates if this Tweet contains URLs marked as sensitive, for example content suitable for mature audiences.',
      }),
    ),
    promoted_metrics: t.Optional(
      t.Object(
        {
          impression_count: t.Optional(
            t.Integer({
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              description: 'Number of times this Tweet has been viewed.',
            }),
          ),
          like_count: t.Optional(
            t.Integer({
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              description: 'Number of times this Tweet has been liked.',
            }),
          ),
          reply_count: t.Optional(
            t.Integer({
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              description: 'Number of times this Tweet has been replied to.',
            }),
          ),
          retweet_count: t.Optional(
            t.Integer({
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              description: 'Number of times this Tweet has been Retweeted.',
            }),
          ),
        },
        {
          description:
            'Promoted nonpublic engagement metrics for the Tweet at the time of the request.',
        },
      ),
    ),
    public_metrics: t.Optional(
      t.Object(
        {
          impression_count: t.Integer({
            format: 'int32',
            minimum: -2147483648,
            maximum: 2147483647,
            description: 'Number of times this Tweet has been viewed.',
          }),
          like_count: t.Integer({
            maximum: 9007199254740991,
            description: 'Number of times this Tweet has been liked.',
          }),
          quote_count: t.Optional(
            t.Integer({
              maximum: 9007199254740991,
              description: 'Number of times this Tweet has been quoted.',
            }),
          ),
          reply_count: t.Integer({
            maximum: 9007199254740991,
            description: 'Number of times this Tweet has been replied to.',
          }),
          retweet_count: t.Integer({
            maximum: 9007199254740991,
            description: 'Number of times this Tweet has been Retweeted.',
          }),
        },
        { description: 'Engagement metrics for the Tweet at the time of the request.' },
      ),
    ),
    referenced_tweets: t.Optional(
      t.Array(
        t.Object({
          id: TweetIdSchema,
          type: t.UnionEnum(['retweeted', 'quoted', 'replied_to'], { default: undefined }),
        }),
        {
          minItems: 1,
          description:
            'A list of Tweets this Tweet refers to. For example, if the parent Tweet is a Retweet, a Quoted Tweet or a Reply, it will include the related Tweet referenced to by its parent.',
        },
      ),
    ),
    reply_settings: t.Optional(ReplySettingsSchema),
    source: t.Optional(t.String({ description: 'This is deprecated.' })),
    text: TweetTextSchema,
    withheld: t.Optional(TweetWithheldSchema),
  },
  {
    example: {
      author_id: '2244994945',
      created_at: 'Wed Jan 06 18:40:40 +0000 2021',
      id: '1346889436626259968',
      text: 'Learn how to use the user Tweet timeline and user mention timeline endpoints in the Twitter API v2 to explore Tweet\\u2026 https:\\/\\/t.co\\/56a0vZUx7i',
    },
  },
)

export const UserWithheldSchema = t.Object(
  {
    country_codes: t.Array(CountryCodeSchema, {
      minItems: 1,
      uniqueItems: true,
      description: 'Provides a list of countries where this content is not available.',
    }),
    scope: t.Optional(
      t.Literal('user', { description: 'Indicates that the content being withheld is a `user`.' }),
    ),
  },
  {
    description:
      'Indicates withholding details for [withheld content](https://help.twitter.com/en/rules-and-policies/tweet-withheld-by-country).',
  },
)

export const UserSchema = t.Object(
  {
    created_at: t.Optional(t.Date({ description: 'Creation time of this User.' })),
    description: t.Optional(
      t.String({
        description:
          "The text of this User's profile description (also known as bio), if the User provided one.",
      }),
    ),
    entities: t.Optional(
      t.Object(
        {
          description: t.Optional(FullTextEntitiesSchema),
          url: t.Optional(
            t.Object(
              { urls: t.Optional(t.Array(UrlEntitySchema, { minItems: 1 })) },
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
    location: t.Optional(
      t.String({
        description:
          "The location specified in the User's profile, if the User provided one. As this is a freeform value, it may not indicate a valid location, but it may be fuzzily evaluated when performing searches with location queries.",
      }),
    ),
    name: t.String({ description: 'The friendly name of this User, as shown on their profile.' }),
    pinned_tweet_id: t.Optional(TweetIdSchema),
    profile_image_url: t.Optional(
      t.String({ format: 'uri', description: 'The URL to the profile image for this User.' }),
    ),
    protected: t.Optional(
      t.Boolean({
        description:
          "Indicates if this User has chosen to protect their Tweets (in other words, if this User's Tweets are private).",
      }),
    ),
    public_metrics: t.Optional(
      t.Object(
        {
          followers_count: t.Integer({
            maximum: 9007199254740991,
            description: 'Number of Users who are following this User.',
          }),
          following_count: t.Integer({
            maximum: 9007199254740991,
            description: 'Number of Users this User is following.',
          }),
          listed_count: t.Integer({
            maximum: 9007199254740991,
            description: 'The number of lists that include this User.',
          }),
          tweet_count: t.Integer({
            maximum: 9007199254740991,
            description: 'The number of Tweets (including Retweets) posted by this User.',
          }),
        },
        { description: 'A list of metrics for this User.' },
      ),
    ),
    url: t.Optional(t.String({ description: "The URL specified in the User's profile." })),
    username: UserNameSchema,
    verified: t.Optional(
      t.Boolean({ description: 'Indicate if this User is a verified Twitter User.' }),
    ),
    verified_type: t.Optional(
      t.String({
        description:
          'The Twitter Blue verified type of the user, eg: blue, government, business or none.',
      }),
    ),
    withheld: t.Optional(UserWithheldSchema),
  },
  {
    example: {
      created_at: '2013-12-14T04:35:55Z',
      id: '2244994945',
      name: 'Twitter Dev',
      protected: false,
      username: 'TwitterDev',
    },
    description: 'The Twitter User object.',
  },
)

export const ExpansionsSchema = t.Object({
  media: t.Optional(t.Array(MediaSchema, { minItems: 1 })),
  places: t.Optional(t.Array(PlaceSchema, { minItems: 1 })),
  polls: t.Optional(t.Array(PollSchema, { minItems: 1 })),
  topics: t.Optional(t.Array(TopicSchema, { minItems: 1 })),
  tweets: t.Optional(t.Array(TweetSchema, { minItems: 1 })),
  users: t.Optional(t.Array(UserSchema, { minItems: 1 })),
})

export const FieldUnauthorizedProblemSchema = t.Intersect(
  [
    ProblemSchema,
    t.Object({
      field: t.String(),
      resource_type: t.UnionEnum(['user', 'tweet', 'media', 'list', 'space'], {
        default: undefined,
      }),
      section: t.UnionEnum(['data', 'includes'], { default: undefined }),
    }),
  ],
  {
    description:
      'A problem that indicates that you are not allowed to see a particular field on a Tweet, User, etc.',
  },
)

export const FilteredStreamingTweetResponseSchema = t.Object(
  {
    data: t.Optional(TweetSchema),
    errors: t.Optional(t.Array(ProblemSchema, { minItems: 1 })),
    includes: t.Optional(ExpansionsSchema),
    matching_rules: t.Optional(
      t.Array(t.Object({ id: RuleIdSchema, tag: t.Optional(RuleTagSchema) }), {
        description: 'The list of rules which matched the Tweet',
      }),
    ),
  },
  {
    description:
      'A Tweet or error that can be returned by the streaming Tweet API. The values returned with a successful streamed Tweet includes the user provided rules that the Tweet matched.',
  },
)

export const GenericProblemSchema = ProblemSchema

export const Get2ComplianceJobsIdResponseSchema = t.Object({
  data: t.Optional(ComplianceJobSchema),
  errors: t.Optional(t.Array(ProblemSchema, { minItems: 1 })),
})

export const ResultCountSchema = t.Integer({
  format: 'int32',
  minimum: -2147483648,
  maximum: 2147483647,
  description: 'The number of results returned in this response.',
})

export const Get2ComplianceJobsResponseSchema = t.Object({
  data: t.Optional(t.Array(ComplianceJobSchema, { minItems: 1 })),
  errors: t.Optional(t.Array(ProblemSchema, { minItems: 1 })),
  meta: t.Optional(t.Object({ result_count: t.Optional(ResultCountSchema) })),
})

export const PreviousTokenSchema = t.String({ minLength: 1, description: 'The previous token.' })

export const Get2DmConversationsIdDmEventsResponseSchema = t.Object({
  data: t.Optional(t.Array(DmEventSchema, { minItems: 1 })),
  errors: t.Optional(t.Array(ProblemSchema, { minItems: 1 })),
  includes: t.Optional(ExpansionsSchema),
  meta: t.Optional(
    t.Object({
      next_token: t.Optional(NextTokenSchema),
      previous_token: t.Optional(PreviousTokenSchema),
      result_count: t.Optional(ResultCountSchema),
    }),
  ),
})

export const Get2DmConversationsWithParticipantIdDmEventsResponseSchema = t.Object({
  data: t.Optional(t.Array(DmEventSchema, { minItems: 1 })),
  errors: t.Optional(t.Array(ProblemSchema, { minItems: 1 })),
  includes: t.Optional(ExpansionsSchema),
  meta: t.Optional(
    t.Object({
      next_token: t.Optional(NextTokenSchema),
      previous_token: t.Optional(PreviousTokenSchema),
      result_count: t.Optional(ResultCountSchema),
    }),
  ),
})

export const Get2DmEventsResponseSchema = t.Object({
  data: t.Optional(t.Array(DmEventSchema, { minItems: 1 })),
  errors: t.Optional(t.Array(ProblemSchema, { minItems: 1 })),
  includes: t.Optional(ExpansionsSchema),
  meta: t.Optional(
    t.Object({
      next_token: t.Optional(NextTokenSchema),
      previous_token: t.Optional(PreviousTokenSchema),
      result_count: t.Optional(ResultCountSchema),
    }),
  ),
})

export const Get2ListsIdFollowersResponseSchema = t.Object({
  data: t.Optional(t.Array(UserSchema, { minItems: 1 })),
  errors: t.Optional(t.Array(ProblemSchema, { minItems: 1 })),
  includes: t.Optional(ExpansionsSchema),
  meta: t.Optional(
    t.Object({
      next_token: t.Optional(NextTokenSchema),
      previous_token: t.Optional(PreviousTokenSchema),
      result_count: t.Optional(ResultCountSchema),
    }),
  ),
})

export const Get2ListsIdMembersResponseSchema = t.Object({
  data: t.Optional(t.Array(UserSchema, { minItems: 1 })),
  errors: t.Optional(t.Array(ProblemSchema, { minItems: 1 })),
  includes: t.Optional(ExpansionsSchema),
  meta: t.Optional(
    t.Object({
      next_token: t.Optional(NextTokenSchema),
      previous_token: t.Optional(PreviousTokenSchema),
      result_count: t.Optional(ResultCountSchema),
    }),
  ),
})

export const ListIdSchema = t.String({
  pattern: '^[0-9]{1,19}$',
  example: '1146654567674912769',
  description: 'The unique identifier of this List.',
})

export const ListSchema = t.Object(
  {
    created_at: t.Optional(t.Date()),
    description: t.Optional(t.String()),
    follower_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    id: ListIdSchema,
    member_count: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    name: t.String({ description: 'The name of this List.' }),
    owner_id: t.Optional(UserIdSchema),
    private: t.Optional(t.Boolean()),
  },
  { description: 'A Twitter List is a curated group of accounts.' },
)

export const Get2ListsIdResponseSchema = t.Object({
  data: t.Optional(ListSchema),
  errors: t.Optional(t.Array(ProblemSchema, { minItems: 1 })),
  includes: t.Optional(ExpansionsSchema),
})

export const Get2ListsIdTweetsResponseSchema = t.Object({
  data: t.Optional(t.Array(TweetSchema, { minItems: 1 })),
  errors: t.Optional(t.Array(ProblemSchema, { minItems: 1 })),
  includes: t.Optional(ExpansionsSchema),
  meta: t.Optional(
    t.Object({
      next_token: t.Optional(NextTokenSchema),
      previous_token: t.Optional(PreviousTokenSchema),
      result_count: t.Optional(ResultCountSchema),
    }),
  ),
})

export const SpaceIdSchema = t.String({
  pattern: '^[a-zA-Z0-9]{1,13}$',
  example: '1SLjjRYNejbKM',
  description: 'The unique identifier of this Space.',
})

export const SpaceSchema = t.Object(
  {
    created_at: t.Optional(
      t.Date({ example: '2021-07-06T18:40:40.000Z', description: 'Creation time of the Space.' }),
    ),
    creator_id: t.Optional(UserIdSchema),
    ended_at: t.Optional(
      t.Date({ example: '2021-07-06T18:40:40.000Z', description: 'End time of the Space.' }),
    ),
    host_ids: t.Optional(
      t.Array(UserIdSchema, { description: 'The user ids for the hosts of the Space.' }),
    ),
    id: SpaceIdSchema,
    invited_user_ids: t.Optional(
      t.Array(UserIdSchema, {
        description: 'An array of user ids for people who were invited to a Space.',
      }),
    ),
    is_ticketed: t.Optional(
      t.Boolean({ example: 'false', description: 'Denotes if the Space is a ticketed Space.' }),
    ),
    lang: t.Optional(t.String({ example: 'en', description: 'The language of the Space.' })),
    participant_count: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 10,
        description: 'The number of participants in a Space.',
      }),
    ),
    scheduled_start: t.Optional(
      t.Date({
        example: '2021-07-06T18:40:40.000Z',
        description: 'A date time stamp for when a Space is scheduled to begin.',
      }),
    ),
    speaker_ids: t.Optional(
      t.Array(UserIdSchema, {
        description: 'An array of user ids for people who were speakers in a Space.',
      }),
    ),
    started_at: t.Optional(
      t.Date({
        example: '2021-7-14T04:35:55Z',
        description: 'When the Space was started as a date string.',
      }),
    ),
    state: t.UnionEnum(['live', 'scheduled', 'ended'], {
      example: 'live',
      description: 'The current state of the Space.',
      default: undefined,
    }),
    subscriber_count: t.Optional(
      t.Integer({
        format: 'int32',
        minimum: -2147483648,
        maximum: 2147483647,
        example: 10,
        description:
          'The number of people who have either purchased a ticket or set a reminder for this Space.',
      }),
    ),
    title: t.Optional(
      t.String({ example: 'Spaces are Awesome', description: 'The title of the Space.' }),
    ),
    topics: t.Optional(
      t.Array(
        t.Object(
          {
            description: t.Optional(
              t.String({ description: 'The description of the given topic.' }),
            ),
            id: t.String({ description: 'An ID suitable for use in the REST API.' }),
            name: t.String({ description: 'The name of the given topic.' }),
          },
          {
            example: {
              description: 'All about technology',
              id: '848920371311001600',
              name: 'Technology',
            },
            description: 'The Twitter Topic object.',
          },
        ),
        { description: 'The topics of a Space, as selected by its creator.' },
      ),
    ),
    updated_at: t.Optional(
      t.Date({ example: '2021-7-14T04:35:55Z', description: 'When the Space was last updated.' }),
    ),
  },
  { description: '' },
)

export const Get2SpacesByCreatorIdsResponseSchema = t.Object({
  data: t.Optional(t.Array(SpaceSchema, { minItems: 1 })),
  errors: t.Optional(t.Array(ProblemSchema, { minItems: 1 })),
  includes: t.Optional(ExpansionsSchema),
  meta: t.Optional(t.Object({ result_count: t.Optional(ResultCountSchema) })),
})

export const Get2SpacesIdBuyersResponseSchema = t.Object({
  data: t.Optional(t.Array(UserSchema, { minItems: 1 })),
  errors: t.Optional(t.Array(ProblemSchema, { minItems: 1 })),
  includes: t.Optional(ExpansionsSchema),
  meta: t.Optional(
    t.Object({
      next_token: t.Optional(NextTokenSchema),
      previous_token: t.Optional(PreviousTokenSchema),
      result_count: t.Optional(ResultCountSchema),
    }),
  ),
})

export const Get2SpacesIdResponseSchema = t.Object({
  data: t.Optional(SpaceSchema),
  errors: t.Optional(t.Array(ProblemSchema, { minItems: 1 })),
  includes: t.Optional(ExpansionsSchema),
})

export const Get2SpacesIdTweetsResponseSchema = t.Object({
  data: t.Optional(t.Array(TweetSchema, { minItems: 1 })),
  errors: t.Optional(t.Array(ProblemSchema, { minItems: 1 })),
  includes: t.Optional(ExpansionsSchema),
  meta: t.Optional(
    t.Object({
      next_token: t.Optional(NextTokenSchema),
      previous_token: t.Optional(PreviousTokenSchema),
      result_count: t.Optional(ResultCountSchema),
    }),
  ),
})

export const Get2SpacesResponseSchema = t.Object({
  data: t.Optional(t.Array(SpaceSchema, { minItems: 1 })),
  errors: t.Optional(t.Array(ProblemSchema, { minItems: 1 })),
  includes: t.Optional(ExpansionsSchema),
})

export const Get2SpacesSearchResponseSchema = t.Object({
  data: t.Optional(t.Array(SpaceSchema, { minItems: 1 })),
  errors: t.Optional(t.Array(ProblemSchema, { minItems: 1 })),
  includes: t.Optional(ExpansionsSchema),
  meta: t.Optional(t.Object({ result_count: t.Optional(ResultCountSchema) })),
})

export const StartSchema = t.Date({ description: 'The start time of the bucket.' })

export const TweetCountSchema = t.Integer({
  maximum: 9007199254740991,
  description: 'The count for the bucket.',
})

export const SearchCountSchema = t.Object(
  { end: EndSchema, start: StartSchema, tweet_count: TweetCountSchema },
  { description: 'Represent a Search Count Result.' },
)

export const NewestIdSchema = t.String({ description: 'The newest id in this response.' })

export const OldestIdSchema = t.String({ description: 'The oldest id in this response.' })

export const Get2TweetsCountsAllResponseSchema = t.Object({
  data: t.Optional(t.Array(SearchCountSchema, { minItems: 1 })),
  errors: t.Optional(t.Array(ProblemSchema, { minItems: 1 })),
  meta: t.Optional(
    t.Object({
      newest_id: t.Optional(NewestIdSchema),
      next_token: t.Optional(NextTokenSchema),
      oldest_id: t.Optional(OldestIdSchema),
      total_tweet_count: t.Optional(AggregateSchema),
    }),
  ),
})

export const Get2TweetsCountsRecentResponseSchema = t.Object({
  data: t.Optional(t.Array(SearchCountSchema, { minItems: 1 })),
  errors: t.Optional(t.Array(ProblemSchema, { minItems: 1 })),
  meta: t.Optional(
    t.Object({
      newest_id: t.Optional(NewestIdSchema),
      next_token: t.Optional(NextTokenSchema),
      oldest_id: t.Optional(OldestIdSchema),
      total_tweet_count: t.Optional(AggregateSchema),
    }),
  ),
})

export const Get2TweetsFirehoseStreamResponseSchema = t.Object({
  data: t.Optional(TweetSchema),
  errors: t.Optional(t.Array(ProblemSchema, { minItems: 1 })),
  includes: t.Optional(ExpansionsSchema),
})

export const Get2TweetsIdLikingUsersResponseSchema = t.Object({
  data: t.Optional(t.Array(UserSchema, { minItems: 1 })),
  errors: t.Optional(t.Array(ProblemSchema, { minItems: 1 })),
  includes: t.Optional(ExpansionsSchema),
  meta: t.Optional(
    t.Object({
      next_token: t.Optional(NextTokenSchema),
      previous_token: t.Optional(PreviousTokenSchema),
      result_count: t.Optional(ResultCountSchema),
    }),
  ),
})

export const Get2TweetsIdQuoteTweetsResponseSchema = t.Object({
  data: t.Optional(t.Array(TweetSchema, { minItems: 1 })),
  errors: t.Optional(t.Array(ProblemSchema, { minItems: 1 })),
  includes: t.Optional(ExpansionsSchema),
  meta: t.Optional(
    t.Object({
      next_token: t.Optional(NextTokenSchema),
      result_count: t.Optional(ResultCountSchema),
    }),
  ),
})

export const Get2TweetsIdResponseSchema = t.Object({
  data: t.Optional(TweetSchema),
  errors: t.Optional(t.Array(ProblemSchema, { minItems: 1 })),
  includes: t.Optional(ExpansionsSchema),
})

export const Get2TweetsIdRetweetedByResponseSchema = t.Object({
  data: t.Optional(t.Array(UserSchema, { minItems: 1 })),
  errors: t.Optional(t.Array(ProblemSchema, { minItems: 1 })),
  includes: t.Optional(ExpansionsSchema),
  meta: t.Optional(
    t.Object({
      next_token: t.Optional(NextTokenSchema),
      previous_token: t.Optional(PreviousTokenSchema),
      result_count: t.Optional(ResultCountSchema),
    }),
  ),
})

export const Get2TweetsResponseSchema = t.Object({
  data: t.Optional(t.Array(TweetSchema, { minItems: 1 })),
  errors: t.Optional(t.Array(ProblemSchema, { minItems: 1 })),
  includes: t.Optional(ExpansionsSchema),
})

export const Get2TweetsSample10StreamResponseSchema = t.Object({
  data: t.Optional(TweetSchema),
  errors: t.Optional(t.Array(ProblemSchema, { minItems: 1 })),
  includes: t.Optional(ExpansionsSchema),
})

export const Get2TweetsSampleStreamResponseSchema = t.Object({
  data: t.Optional(TweetSchema),
  errors: t.Optional(t.Array(ProblemSchema, { minItems: 1 })),
  includes: t.Optional(ExpansionsSchema),
})

export const Get2TweetsSearchAllResponseSchema = t.Object({
  data: t.Optional(t.Array(TweetSchema, { minItems: 1 })),
  errors: t.Optional(t.Array(ProblemSchema, { minItems: 1 })),
  includes: t.Optional(ExpansionsSchema),
  meta: t.Optional(
    t.Object({
      newest_id: t.Optional(NewestIdSchema),
      next_token: t.Optional(NextTokenSchema),
      oldest_id: t.Optional(OldestIdSchema),
      result_count: t.Optional(ResultCountSchema),
    }),
  ),
})

export const Get2TweetsSearchRecentResponseSchema = t.Object({
  data: t.Optional(t.Array(TweetSchema, { minItems: 1 })),
  errors: t.Optional(t.Array(ProblemSchema, { minItems: 1 })),
  includes: t.Optional(ExpansionsSchema),
  meta: t.Optional(
    t.Object({
      newest_id: t.Optional(NewestIdSchema),
      next_token: t.Optional(NextTokenSchema),
      oldest_id: t.Optional(OldestIdSchema),
      result_count: t.Optional(ResultCountSchema),
    }),
  ),
})

export const Get2TweetsSearchStreamResponseSchema = t.Object({
  data: t.Optional(TweetSchema),
  errors: t.Optional(t.Array(ProblemSchema, { minItems: 1 })),
  includes: t.Optional(ExpansionsSchema),
})

export const Get2UsersByResponseSchema = t.Object({
  data: t.Optional(t.Array(UserSchema, { minItems: 1 })),
  errors: t.Optional(t.Array(ProblemSchema, { minItems: 1 })),
  includes: t.Optional(ExpansionsSchema),
})

export const Get2UsersByUsernameUsernameResponseSchema = t.Object({
  data: t.Optional(UserSchema),
  errors: t.Optional(t.Array(ProblemSchema, { minItems: 1 })),
  includes: t.Optional(ExpansionsSchema),
})

export const Get2UsersIdBlockingResponseSchema = t.Object({
  data: t.Optional(t.Array(UserSchema, { minItems: 1 })),
  errors: t.Optional(t.Array(ProblemSchema, { minItems: 1 })),
  includes: t.Optional(ExpansionsSchema),
  meta: t.Optional(
    t.Object({
      next_token: t.Optional(NextTokenSchema),
      previous_token: t.Optional(PreviousTokenSchema),
      result_count: t.Optional(ResultCountSchema),
    }),
  ),
})

export const Get2UsersIdBookmarksResponseSchema = t.Object({
  data: t.Optional(t.Array(TweetSchema, { minItems: 1 })),
  errors: t.Optional(t.Array(ProblemSchema, { minItems: 1 })),
  includes: t.Optional(ExpansionsSchema),
  meta: t.Optional(
    t.Object({
      next_token: t.Optional(NextTokenSchema),
      previous_token: t.Optional(PreviousTokenSchema),
      result_count: t.Optional(ResultCountSchema),
    }),
  ),
})

export const Get2UsersIdFollowedListsResponseSchema = t.Object({
  data: t.Optional(t.Array(ListSchema, { minItems: 1 })),
  errors: t.Optional(t.Array(ProblemSchema, { minItems: 1 })),
  includes: t.Optional(ExpansionsSchema),
  meta: t.Optional(
    t.Object({
      next_token: t.Optional(NextTokenSchema),
      previous_token: t.Optional(PreviousTokenSchema),
      result_count: t.Optional(ResultCountSchema),
    }),
  ),
})

export const Get2UsersIdFollowersResponseSchema = t.Object({
  data: t.Optional(t.Array(UserSchema, { minItems: 1 })),
  errors: t.Optional(t.Array(ProblemSchema, { minItems: 1 })),
  includes: t.Optional(ExpansionsSchema),
  meta: t.Optional(
    t.Object({
      next_token: t.Optional(NextTokenSchema),
      previous_token: t.Optional(PreviousTokenSchema),
      result_count: t.Optional(ResultCountSchema),
    }),
  ),
})

export const Get2UsersIdFollowingResponseSchema = t.Object({
  data: t.Optional(t.Array(UserSchema, { minItems: 1 })),
  errors: t.Optional(t.Array(ProblemSchema, { minItems: 1 })),
  includes: t.Optional(ExpansionsSchema),
  meta: t.Optional(
    t.Object({
      next_token: t.Optional(NextTokenSchema),
      previous_token: t.Optional(PreviousTokenSchema),
      result_count: t.Optional(ResultCountSchema),
    }),
  ),
})

export const Get2UsersIdLikedTweetsResponseSchema = t.Object({
  data: t.Optional(t.Array(TweetSchema, { minItems: 1 })),
  errors: t.Optional(t.Array(ProblemSchema, { minItems: 1 })),
  includes: t.Optional(ExpansionsSchema),
  meta: t.Optional(
    t.Object({
      next_token: t.Optional(NextTokenSchema),
      previous_token: t.Optional(PreviousTokenSchema),
      result_count: t.Optional(ResultCountSchema),
    }),
  ),
})

export const Get2UsersIdListMembershipsResponseSchema = t.Object({
  data: t.Optional(t.Array(ListSchema, { minItems: 1 })),
  errors: t.Optional(t.Array(ProblemSchema, { minItems: 1 })),
  includes: t.Optional(ExpansionsSchema),
  meta: t.Optional(
    t.Object({
      next_token: t.Optional(NextTokenSchema),
      previous_token: t.Optional(PreviousTokenSchema),
      result_count: t.Optional(ResultCountSchema),
    }),
  ),
})

export const Get2UsersIdMentionsResponseSchema = t.Object({
  data: t.Optional(t.Array(TweetSchema, { minItems: 1 })),
  errors: t.Optional(t.Array(ProblemSchema, { minItems: 1 })),
  includes: t.Optional(ExpansionsSchema),
  meta: t.Optional(
    t.Object({
      newest_id: t.Optional(NewestIdSchema),
      next_token: t.Optional(NextTokenSchema),
      oldest_id: t.Optional(OldestIdSchema),
      previous_token: t.Optional(PreviousTokenSchema),
      result_count: t.Optional(ResultCountSchema),
    }),
  ),
})

export const Get2UsersIdMutingResponseSchema = t.Object({
  data: t.Optional(t.Array(UserSchema, { minItems: 1 })),
  errors: t.Optional(t.Array(ProblemSchema, { minItems: 1 })),
  includes: t.Optional(ExpansionsSchema),
  meta: t.Optional(
    t.Object({
      next_token: t.Optional(NextTokenSchema),
      previous_token: t.Optional(PreviousTokenSchema),
      result_count: t.Optional(ResultCountSchema),
    }),
  ),
})

export const Get2UsersIdOwnedListsResponseSchema = t.Object({
  data: t.Optional(t.Array(ListSchema, { minItems: 1 })),
  errors: t.Optional(t.Array(ProblemSchema, { minItems: 1 })),
  includes: t.Optional(ExpansionsSchema),
  meta: t.Optional(
    t.Object({
      next_token: t.Optional(NextTokenSchema),
      previous_token: t.Optional(PreviousTokenSchema),
      result_count: t.Optional(ResultCountSchema),
    }),
  ),
})

export const Get2UsersIdPinnedListsResponseSchema = t.Object({
  data: t.Optional(t.Array(ListSchema, { minItems: 1 })),
  errors: t.Optional(t.Array(ProblemSchema, { minItems: 1 })),
  includes: t.Optional(ExpansionsSchema),
  meta: t.Optional(t.Object({ result_count: t.Optional(ResultCountSchema) })),
})

export const Get2UsersIdResponseSchema = t.Object({
  data: t.Optional(UserSchema),
  errors: t.Optional(t.Array(ProblemSchema, { minItems: 1 })),
  includes: t.Optional(ExpansionsSchema),
})

export const Get2UsersIdTimelinesReverseChronologicalResponseSchema = t.Object({
  data: t.Optional(t.Array(TweetSchema, { minItems: 1 })),
  errors: t.Optional(t.Array(ProblemSchema, { minItems: 1 })),
  includes: t.Optional(ExpansionsSchema),
  meta: t.Optional(
    t.Object({
      newest_id: t.Optional(NewestIdSchema),
      next_token: t.Optional(NextTokenSchema),
      oldest_id: t.Optional(OldestIdSchema),
      previous_token: t.Optional(PreviousTokenSchema),
      result_count: t.Optional(ResultCountSchema),
    }),
  ),
})

export const Get2UsersIdTweetsResponseSchema = t.Object({
  data: t.Optional(t.Array(TweetSchema, { minItems: 1 })),
  errors: t.Optional(t.Array(ProblemSchema, { minItems: 1 })),
  includes: t.Optional(ExpansionsSchema),
  meta: t.Optional(
    t.Object({
      newest_id: t.Optional(NewestIdSchema),
      next_token: t.Optional(NextTokenSchema),
      oldest_id: t.Optional(OldestIdSchema),
      previous_token: t.Optional(PreviousTokenSchema),
      result_count: t.Optional(ResultCountSchema),
    }),
  ),
})

export const Get2UsersMeResponseSchema = t.Object({
  data: t.Optional(UserSchema),
  errors: t.Optional(t.Array(ProblemSchema, { minItems: 1 })),
  includes: t.Optional(ExpansionsSchema),
})

export const Get2UsersResponseSchema = t.Object({
  data: t.Optional(t.Array(UserSchema, { minItems: 1 })),
  errors: t.Optional(t.Array(ProblemSchema, { minItems: 1 })),
  includes: t.Optional(ExpansionsSchema),
})

export const InvalidRequestProblemSchema = t.Intersect(
  [
    ProblemSchema,
    t.Object({
      errors: t.Optional(
        t.Array(
          t.Object({
            message: t.Optional(t.String()),
            parameters: t.Optional(t.Record(t.String(), t.Array(t.String()))),
          }),
          { minItems: 1 },
        ),
      ),
    }),
  ],
  { description: 'A problem that indicates this request is invalid.' },
)

export const InvalidRuleProblemSchema = ProblemSchema

export const ListAddUserRequestSchema = t.Object({ user_id: UserIdSchema })

export const ListCreateRequestSchema = t.Object({
  description: t.Optional(t.String({ minLength: 0, maxLength: 100 })),
  name: t.String({ minLength: 1, maxLength: 25 }),
  private: t.Optional(t.Boolean({ default: false })),
})

export const ListCreateResponseSchema = t.Object({
  data: t.Optional(
    t.Object(
      { id: ListIdSchema, name: t.String({ description: 'The name of this List.' }) },
      { description: 'A Twitter List is a curated group of accounts.' },
    ),
  ),
  errors: t.Optional(t.Array(ProblemSchema, { minItems: 1 })),
})

export const ListDeleteResponseSchema = t.Object({
  data: t.Optional(t.Object({ deleted: t.Optional(t.Boolean()) })),
  errors: t.Optional(t.Array(ProblemSchema, { minItems: 1 })),
})

export const ListFollowedRequestSchema = t.Object({ list_id: ListIdSchema })

export const ListFollowedResponseSchema = t.Object({
  data: t.Optional(t.Object({ following: t.Optional(t.Boolean()) })),
  errors: t.Optional(t.Array(ProblemSchema, { minItems: 1 })),
})

export const ListMutateResponseSchema = t.Object({
  data: t.Optional(t.Object({ is_member: t.Optional(t.Boolean()) })),
  errors: t.Optional(t.Array(ProblemSchema, { minItems: 1 })),
})

export const ListPinnedRequestSchema = t.Object({ list_id: ListIdSchema })

export const ListPinnedResponseSchema = t.Object({
  data: t.Optional(t.Object({ pinned: t.Optional(t.Boolean()) })),
  errors: t.Optional(t.Array(ProblemSchema, { minItems: 1 })),
})

export const ListUnpinResponseSchema = t.Object({
  data: t.Optional(t.Object({ pinned: t.Optional(t.Boolean()) })),
  errors: t.Optional(t.Array(ProblemSchema, { minItems: 1 })),
})

export const ListUpdateRequestSchema = t.Object({
  description: t.Optional(t.String({ minLength: 0, maxLength: 100 })),
  name: t.Optional(t.String({ minLength: 1, maxLength: 25 })),
  private: t.Optional(t.Boolean()),
})

export const ListUpdateResponseSchema = t.Object({
  data: t.Optional(t.Object({ updated: t.Optional(t.Boolean()) })),
  errors: t.Optional(t.Array(ProblemSchema, { minItems: 1 })),
})

export const MuteUserMutationResponseSchema = t.Object({
  data: t.Optional(t.Object({ muting: t.Optional(t.Boolean()) })),
  errors: t.Optional(t.Array(ProblemSchema, { minItems: 1 })),
})

export const MuteUserRequestSchema = t.Object({ target_user_id: UserIdSchema })

export const NonCompliantRulesProblemSchema = ProblemSchema

export const Oauth1PermissionsProblemSchema = ProblemSchema

export const OperationalDisconnectProblemSchema = t.Intersect(
  [
    ProblemSchema,
    t.Object({
      disconnect_type: t.Optional(
        t.UnionEnum(
          [
            'OperationalDisconnect',
            'UpstreamOperationalDisconnect',
            'ForceDisconnect',
            'UpstreamUncleanDisconnect',
            'SlowReader',
            'InternalError',
            'ClientApplicationStateDegraded',
            'InvalidRules',
          ],
          { default: undefined },
        ),
      ),
    }),
  ],
  { description: 'You have been disconnected for operational reasons.' },
)

export const PaginationToken32Schema = t.String({
  minLength: 16,
  description: 'A base32 pagination token.',
})

export const PaginationToken36Schema = t.String({
  minLength: 1,
  description: 'A base36 pagination token.',
})

export const PaginationTokenLongSchema = t.String({
  minLength: 1,
  maxLength: 19,
  description: "A 'long' pagination token.",
})

export const PhotoSchema = t.Intersect([
  MediaSchema,
  t.Object({ alt_text: t.Optional(t.String()), url: t.Optional(t.String({ format: 'uri' })) }),
])

export const ResourceNotFoundProblemSchema = t.Intersect(
  [
    ProblemSchema,
    t.Object({
      parameter: t.String({ minLength: 1 }),
      resource_id: t.String(),
      resource_type: t.UnionEnum(['user', 'tweet', 'media', 'list', 'space'], {
        default: undefined,
      }),
      value: t.String({ description: 'Value will match the schema of the field.' }),
    }),
  ],
  { description: 'A problem that indicates that a given Tweet, User, etc. does not exist.' },
)

export const ResourceUnauthorizedProblemSchema = t.Intersect(
  [
    ProblemSchema,
    t.Object({
      parameter: t.String(),
      resource_id: t.String(),
      resource_type: t.UnionEnum(['user', 'tweet', 'media', 'list', 'space'], {
        default: undefined,
      }),
      section: t.UnionEnum(['data', 'includes'], { default: undefined }),
      value: t.String(),
    }),
  ],
  {
    description:
      'A problem that indicates you are not allowed to see a particular Tweet, User, etc.',
  },
)

export const ResourceUnavailableProblemSchema = t.Intersect(
  [
    ProblemSchema,
    t.Object({
      parameter: t.String({ minLength: 1 }),
      resource_id: t.String(),
      resource_type: t.UnionEnum(['user', 'tweet', 'media', 'list', 'space'], {
        default: undefined,
      }),
    }),
  ],
  {
    description: 'A problem that indicates a particular Tweet, User, etc. is not available to you.',
  },
)

export const RulesCapProblemSchema = ProblemSchema

export const RulesLookupResponseSchema = t.Object({
  data: t.Optional(t.Array(RuleSchema)),
  meta: RulesResponseMetadataSchema,
})

export const StreamingTweetResponseSchema = t.Object({
  data: t.Optional(TweetSchema),
  errors: t.Optional(t.Array(ProblemSchema, { minItems: 1 })),
  includes: t.Optional(ExpansionsSchema),
})

export const TweetComplianceSchemaSchema = t.Object({
  event_at: t.Date({ example: '2021-07-06T18:40:40.000Z', description: 'Event time.' }),
  quote_tweet_id: t.Optional(TweetIdSchema),
  tweet: t.Object({ author_id: UserIdSchema, id: TweetIdSchema }),
})

export const TweetDeleteComplianceSchemaSchema = t.Object({ delete: TweetComplianceSchemaSchema })

export const TweetTakedownComplianceSchemaSchema = t.Object({
  event_at: t.Date({ example: '2021-07-06T18:40:40.000Z', description: 'Event time.' }),
  quote_tweet_id: t.Optional(TweetIdSchema),
  tweet: t.Object({ author_id: UserIdSchema, id: TweetIdSchema }),
  withheld_in_countries: t.Array(CountryCodeSchema, { minItems: 1 }),
})

export const TweetWithheldComplianceSchemaSchema = t.Object({
  withheld: TweetTakedownComplianceSchemaSchema,
})

export const TweetDropComplianceSchemaSchema = t.Object({ drop: TweetComplianceSchemaSchema })

export const TweetUndropComplianceSchemaSchema = t.Object({ undrop: TweetComplianceSchemaSchema })

export const TweetEditComplianceObjectSchemaSchema = t.Object({
  edit_tweet_ids: t.Array(TweetIdSchema, { minItems: 1 }),
  event_at: t.Date({ example: '2021-07-06T18:40:40.000Z', description: 'Event time.' }),
  initial_tweet_id: TweetIdSchema,
  tweet: t.Object({ id: TweetIdSchema }),
})

export const TweetEditComplianceSchemaSchema = t.Object({
  tweet_edit: TweetEditComplianceObjectSchemaSchema,
})

export const TweetComplianceDataSchema = t.Union(
  [
    TweetDeleteComplianceSchemaSchema,
    TweetWithheldComplianceSchemaSchema,
    TweetDropComplianceSchemaSchema,
    TweetUndropComplianceSchemaSchema,
    TweetEditComplianceSchemaSchema,
  ],
  { description: 'Tweet compliance data.' },
)

export const TweetComplianceStreamResponseSchema = t.Union(
  [
    t.Object({ data: TweetComplianceDataSchema }, { description: 'Compliance event.' }),
    t.Object({ errors: t.Array(ProblemSchema, { minItems: 1 }) }),
  ],
  { description: 'Tweet compliance stream events.' },
)

export const TweetCreateRequestSchema = t.Object(
  {
    card_uri: t.Optional(
      t.String({
        description:
          'Card Uri Parameter. This is mutually exclusive from Quote Tweet Id, Poll, Media, and Direct Message Deep Link.',
      }),
    ),
    direct_message_deep_link: t.Optional(
      t.String({
        description:
          'Link to take the conversation from the public timeline to a private Direct Message.',
      }),
    ),
    for_super_followers_only: t.Optional(
      t.Boolean({ description: 'Exclusive Tweet for super followers.', default: false }),
    ),
    geo: t.Optional(
      t.Object(
        { place_id: t.Optional(t.String()) },
        {
          additionalProperties: false,
          description: 'Place ID being attached to the Tweet for geo location.',
        },
      ),
    ),
    media: t.Optional(
      t.Object(
        {
          media_ids: t.Array(MediaIdSchema, {
            minItems: 1,
            maxItems: 4,
            description: 'A list of Media Ids to be attached to a created Tweet.',
          }),
          tagged_user_ids: t.Optional(
            t.Array(UserIdSchema, {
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
    nullcast: t.Optional(
      t.Boolean({
        description:
          'Nullcasted (promoted-only) Tweets do not appear in the public timeline and are not served to followers.',
        default: false,
      }),
    ),
    poll: t.Optional(
      t.Object(
        {
          duration_minutes: t.Integer({
            format: 'int32',
            minimum: 5,
            maximum: 10080,
            description: 'Duration of the poll in minutes.',
          }),
          options: t.Array(
            t.String({ minLength: 1, maxLength: 25, description: 'The text of a poll choice.' }),
            { minItems: 2, maxItems: 4 },
          ),
          reply_settings: t.Optional(
            t.UnionEnum(['following', 'mentionedUsers'], {
              description: 'Settings to indicate who can reply to the Tweet.',
              default: undefined,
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
    quote_tweet_id: t.Optional(TweetIdSchema),
    reply: t.Optional(
      t.Object(
        {
          exclude_reply_user_ids: t.Optional(
            t.Array(UserIdSchema, {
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
    reply_settings: t.Optional(
      t.UnionEnum(['following', 'mentionedUsers'], {
        description: 'Settings to indicate who can reply to the Tweet.',
        default: undefined,
      }),
    ),
    text: t.Optional(TweetTextSchema),
  },
  { additionalProperties: false },
)

export const TweetCreateResponseSchema = t.Object({
  data: t.Optional(t.Object({ id: TweetIdSchema, text: TweetTextSchema })),
  errors: t.Optional(t.Array(ProblemSchema, { minItems: 1 })),
})

export const TweetDeleteResponseSchema = t.Object({
  data: t.Optional(t.Object({ deleted: t.Boolean() })),
  errors: t.Optional(t.Array(ProblemSchema, { minItems: 1 })),
})

export const TweetHideRequestSchema = t.Object({ hidden: t.Boolean() })

export const TweetHideResponseSchema = t.Object({
  data: t.Optional(t.Object({ hidden: t.Optional(t.Boolean()) })),
})

export const TweetNoticeSchema = t.Object({
  application: t.String({
    example: 'apply',
    description:
      'If the label is being applied or removed. Possible values are ‘apply’ or ‘remove’.',
  }),
  details: t.Optional(t.String({ description: 'Information shown on the Tweet label' })),
  event_at: t.Date({ example: '2021-07-06T18:40:40.000Z', description: 'Event time.' }),
  event_type: t.String({ example: 'misleading', description: 'The type of label on the Tweet' }),
  extended_details_url: t.Optional(
    t.String({ description: 'Link to more information about this kind of label' }),
  ),
  label_title: t.Optional(t.String({ description: 'Title/header of the Tweet label' })),
  tweet: t.Object({ author_id: UserIdSchema, id: TweetIdSchema }),
})

export const TweetNoticeSchemaSchema = t.Object({ public_tweet_notice: TweetNoticeSchema })

export const TweetUnviewableSchema = t.Object({
  application: t.String({
    example: 'apply',
    description:
      'If the label is being applied or removed. Possible values are ‘apply’ or ‘remove’.',
  }),
  event_at: t.Date({ example: '2021-07-06T18:40:40.000Z', description: 'Event time.' }),
  tweet: t.Object({ author_id: UserIdSchema, id: TweetIdSchema }),
})

export const TweetUnviewableSchemaSchema = t.Object({
  public_tweet_unviewable: TweetUnviewableSchema,
})

export const TweetLabelDataSchema = t.Union(
  [TweetNoticeSchemaSchema, TweetUnviewableSchemaSchema],
  { description: 'Tweet label data.' },
)

export const TweetLabelStreamResponseSchema = t.Union(
  [
    t.Object({ data: TweetLabelDataSchema }, { description: 'Tweet Label event.' }),
    t.Object({ errors: t.Array(ProblemSchema, { minItems: 1 }) }),
  ],
  { description: 'Tweet label stream events.' },
)

export const UnsupportedAuthenticationProblemSchema = ProblemSchema

export const UsageCapExceededProblemSchema = t.Intersect(
  [
    ProblemSchema,
    t.Object({
      period: t.Optional(t.UnionEnum(['Daily', 'Monthly'], { default: undefined })),
      scope: t.Optional(t.UnionEnum(['Account', 'Product'], { default: undefined })),
    }),
  ],
  { description: 'A problem that indicates that a usage cap has been exceeded.' },
)

export const UserComplianceSchemaSchema = t.Object({
  event_at: t.Date({ example: '2021-07-06T18:40:40.000Z', description: 'Event time.' }),
  user: t.Object({ id: UserIdSchema }),
})

export const UserProtectComplianceSchemaSchema = t.Object({
  user_protect: UserComplianceSchemaSchema,
})

export const UserUnprotectComplianceSchemaSchema = t.Object({
  user_unprotect: UserComplianceSchemaSchema,
})

export const UserDeleteComplianceSchemaSchema = t.Object({
  user_delete: UserComplianceSchemaSchema,
})

export const UserUndeleteComplianceSchemaSchema = t.Object({
  user_undelete: UserComplianceSchemaSchema,
})

export const UserSuspendComplianceSchemaSchema = t.Object({
  user_suspend: UserComplianceSchemaSchema,
})

export const UserUnsuspendComplianceSchemaSchema = t.Object({
  user_unsuspend: UserComplianceSchemaSchema,
})

export const UserTakedownComplianceSchemaSchema = t.Object({
  event_at: t.Date({ example: '2021-07-06T18:40:40.000Z', description: 'Event time.' }),
  user: t.Object({ id: UserIdSchema }),
  withheld_in_countries: t.Array(CountryCodeSchema, { minItems: 1 }),
})

export const UserWithheldComplianceSchemaSchema = t.Object({
  user_withheld: UserTakedownComplianceSchemaSchema,
})

export const UserScrubGeoObjectSchemaSchema = t.Object({
  event_at: t.Date({ example: '2021-07-06T18:40:40.000Z', description: 'Event time.' }),
  up_to_tweet_id: TweetIdSchema,
  user: t.Object({ id: UserIdSchema }),
})

export const UserScrubGeoSchemaSchema = t.Object({ scrub_geo: UserScrubGeoObjectSchemaSchema })

export const UserProfileModificationObjectSchemaSchema = t.Object({
  event_at: t.Date({ example: '2021-07-06T18:40:40.000Z', description: 'Event time.' }),
  new_value: t.String(),
  profile_field: t.String(),
  user: t.Object({ id: UserIdSchema }),
})

export const UserProfileModificationComplianceSchemaSchema = t.Object({
  user_profile_modification: UserProfileModificationObjectSchemaSchema,
})

export const UserComplianceDataSchema = t.Union(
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
  { description: 'User compliance data.' },
)

export const UserComplianceStreamResponseSchema = t.Union(
  [
    t.Object({ data: UserComplianceDataSchema }, { description: 'User compliance event.' }),
    t.Object({ errors: t.Array(ProblemSchema, { minItems: 1 }) }),
  ],
  { description: 'User compliance stream events.' },
)

export const UserIdMatchesAuthenticatedUserSchema = t.String({
  example: '2244994945',
  description:
    'Unique identifier of this User. The value must be the same as the authenticated user.',
})

export const UsersFollowingCreateRequestSchema = t.Object({ target_user_id: UserIdSchema })

export const UsersFollowingCreateResponseSchema = t.Object({
  data: t.Optional(
    t.Object({ following: t.Optional(t.Boolean()), pending_follow: t.Optional(t.Boolean()) }),
  ),
  errors: t.Optional(t.Array(ProblemSchema, { minItems: 1 })),
})

export const UsersFollowingDeleteResponseSchema = t.Object({
  data: t.Optional(t.Object({ following: t.Optional(t.Boolean()) })),
  errors: t.Optional(t.Array(ProblemSchema, { minItems: 1 })),
})

export const UsersLikesCreateRequestSchema = t.Object({ tweet_id: TweetIdSchema })

export const UsersLikesCreateResponseSchema = t.Object({
  data: t.Optional(t.Object({ liked: t.Optional(t.Boolean()) })),
  errors: t.Optional(t.Array(ProblemSchema, { minItems: 1 })),
})

export const UsersLikesDeleteResponseSchema = t.Object({
  data: t.Optional(t.Object({ liked: t.Optional(t.Boolean()) })),
  errors: t.Optional(t.Array(ProblemSchema, { minItems: 1 })),
})

export const UsersRetweetsCreateRequestSchema = t.Object({ tweet_id: TweetIdSchema })

export const UsersRetweetsCreateResponseSchema = t.Object({
  data: t.Optional(t.Object({ retweeted: t.Optional(t.Boolean()) })),
  errors: t.Optional(t.Array(ProblemSchema, { minItems: 1 })),
})

export const UsersRetweetsDeleteResponseSchema = t.Object({
  data: t.Optional(t.Object({ retweeted: t.Optional(t.Boolean()) })),
  errors: t.Optional(t.Array(ProblemSchema, { minItems: 1 })),
})

export const VideoSchema = t.Intersect([
  MediaSchema,
  t.Object({
    duration_ms: t.Optional(t.Integer({ maximum: 9007199254740991 })),
    non_public_metrics: t.Optional(
      t.Object(
        {
          playback_0_count: t.Optional(
            t.Integer({
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              description: 'Number of users who made it through 0% of the video.',
            }),
          ),
          playback_100_count: t.Optional(
            t.Integer({
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              description: 'Number of users who made it through 100% of the video.',
            }),
          ),
          playback_25_count: t.Optional(
            t.Integer({
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              description: 'Number of users who made it through 25% of the video.',
            }),
          ),
          playback_50_count: t.Optional(
            t.Integer({
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              description: 'Number of users who made it through 50% of the video.',
            }),
          ),
          playback_75_count: t.Optional(
            t.Integer({
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              description: 'Number of users who made it through 75% of the video.',
            }),
          ),
        },
        { description: 'Nonpublic engagement metrics for the Media at the time of the request.' },
      ),
    ),
    organic_metrics: t.Optional(
      t.Object(
        {
          playback_0_count: t.Optional(
            t.Integer({
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              description: 'Number of users who made it through 0% of the video.',
            }),
          ),
          playback_100_count: t.Optional(
            t.Integer({
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              description: 'Number of users who made it through 100% of the video.',
            }),
          ),
          playback_25_count: t.Optional(
            t.Integer({
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              description: 'Number of users who made it through 25% of the video.',
            }),
          ),
          playback_50_count: t.Optional(
            t.Integer({
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              description: 'Number of users who made it through 50% of the video.',
            }),
          ),
          playback_75_count: t.Optional(
            t.Integer({
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              description: 'Number of users who made it through 75% of the video.',
            }),
          ),
          view_count: t.Optional(
            t.Integer({
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              description: 'Number of times this video has been viewed.',
            }),
          ),
        },
        {
          description:
            'Organic nonpublic engagement metrics for the Media at the time of the request.',
        },
      ),
    ),
    preview_image_url: t.Optional(t.String({ format: 'uri' })),
    promoted_metrics: t.Optional(
      t.Object(
        {
          playback_0_count: t.Optional(
            t.Integer({
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              description: 'Number of users who made it through 0% of the video.',
            }),
          ),
          playback_100_count: t.Optional(
            t.Integer({
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              description: 'Number of users who made it through 100% of the video.',
            }),
          ),
          playback_25_count: t.Optional(
            t.Integer({
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              description: 'Number of users who made it through 25% of the video.',
            }),
          ),
          playback_50_count: t.Optional(
            t.Integer({
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              description: 'Number of users who made it through 50% of the video.',
            }),
          ),
          playback_75_count: t.Optional(
            t.Integer({
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              description: 'Number of users who made it through 75% of the video.',
            }),
          ),
          view_count: t.Optional(
            t.Integer({
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              description: 'Number of times this video has been viewed.',
            }),
          ),
        },
        {
          description:
            'Promoted nonpublic engagement metrics for the Media at the time of the request.',
        },
      ),
    ),
    public_metrics: t.Optional(
      t.Object(
        {
          view_count: t.Optional(
            t.Integer({
              format: 'int32',
              minimum: -2147483648,
              maximum: 2147483647,
              description: 'Number of times this video has been viewed.',
            }),
          ),
        },
        { description: 'Engagement metrics for the Media at the time of the request.' },
      ),
    ),
    variants: t.Optional(VariantsSchema),
  }),
])
