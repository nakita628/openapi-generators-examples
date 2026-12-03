import { Type, type Static } from 'typebox'

export const StringTypeSchema = Type.String({ minLength: 1, maxLength: 256 })

export type StringType = Static<typeof StringTypeSchema>

export const FloatTypeSchema = Type.Number()

export type FloatType = Static<typeof FloatTypeSchema>

export const ItemIdSchema = Type.String({ minLength: 1, maxLength: 256 })

export type ItemId = Static<typeof ItemIdSchema>

export const DateSchema = Type.String({ format: 'date-time' })

export type Date = Static<typeof DateSchema>

export const RecommendationIdSchema = Type.String({ minLength: 1, maxLength: 40 })

export type RecommendationId = Static<typeof RecommendationIdSchema>

export const ImpressionSchema = Type.Array(ItemIdSchema, { minItems: 1, maxItems: 25 })

export type Impression = Static<typeof ImpressionSchema>

export const EventAttributionSourceSchema = Type.String({
  pattern: '^[\\x20-\\x7E]*[\\x21-\\x7E]+[\\x20-\\x7E]*$',
  maxLength: 1024,
})

export type EventAttributionSource = Static<typeof EventAttributionSourceSchema>

export const MetricAttributionSchema = Type.Object(
  {
    eventAttributionSource: Type.Intersect([
      EventAttributionSourceSchema,
      Type.Any({ description: 'The source of the event, such as a third party.' }),
    ]),
  },
  {
    description:
      'Contains information about a metric attribution associated with an event. For more information about metric attributions, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/measuring-recommendation-impact.html">Measuring impact of recommendations</a>.',
  },
)

export type MetricAttribution = Static<typeof MetricAttributionSchema>

export const EventSchema = Type.Object(
  {
    eventId: Type.Optional(
      Type.Intersect([
        StringTypeSchema,
        Type.Any({
          description:
            'An ID associated with the event. If an event ID is not provided, Amazon Personalize generates a unique ID for the event. An event ID is not used as an input to the model. Amazon Personalize uses the event ID to distinquish unique events. Any subsequent events after the first with the same event ID are not used in model training.',
        }),
      ]),
    ),
    eventType: Type.Intersect([
      StringTypeSchema,
      Type.Any({
        description:
          'The type of event, such as click or download. This property corresponds to the <code>EVENT_TYPE</code> field of your Interactions schema and depends on the types of events you are tracking.',
      }),
    ]),
    eventValue: Type.Optional(
      Type.Intersect([
        FloatTypeSchema,
        Type.Any({
          description:
            'The event value that corresponds to the <code>EVENT_VALUE</code> field of the Interactions schema.',
        }),
      ]),
    ),
    itemId: Type.Optional(
      Type.Intersect([
        ItemIdSchema,
        Type.Any({
          description:
            'The item ID key that corresponds to the <code>ITEM_ID</code> field of the Interactions schema.',
        }),
      ]),
    ),
    properties: Type.Optional(
      Type.Any({
        description:
          '<p>A string map of event-specific data that you might choose to record. For example, if a user rates a movie on your site, other than movie ID (<code>itemId</code>) and rating (<code>eventValue</code>) , you might also send the number of movie ratings made by the user.</p> <p>Each item in the map consists of a key-value pair. For example,</p> <p> <code>{"numberOfRatings": "12"}</code> </p> <p>The keys use camel case names that match the fields in the Interactions schema. In the above example, the <code>numberOfRatings</code> would match the \'NUMBER_OF_RATINGS\' field defined in the Interactions schema.</p>',
      }),
    ),
    sentAt: Type.Intersect([
      DateSchema,
      Type.Any({
        description: 'The timestamp (in Unix time) on the client side when the event occurred.',
      }),
    ]),
    recommendationId: Type.Optional(
      Type.Intersect([
        RecommendationIdSchema,
        Type.Any({
          description:
            '<p>The ID of the list of recommendations that contains the item the user interacted with. Provide a <code>recommendationId</code> to have Amazon Personalize implicitly record the recommendations you show your user as impressions data. Or provide a <code>recommendationId</code> if you use a metric attribution to measure the impact of recommendations. </p> <p> For more information on recording impressions data, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/recording-events.html#putevents-including-impressions-data">Recording impressions data</a>. For more information on creating a metric attribution see <a href="https://docs.aws.amazon.com/personalize/latest/dg/measuring-recommendation-impact.html">Measuring impact of recommendations</a>. </p>',
        }),
      ]),
    ),
    impression: Type.Optional(
      Type.Intersect([
        ImpressionSchema,
        Type.Any({
          description:
            'A list of item IDs that represents the sequence of items you have shown the user. For example, <code>["itemId1", "itemId2", "itemId3"]</code>. Provide a list of items to manually record impressions data for an event. For more information on recording impressions data, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/recording-events.html#putevents-including-impressions-data">Recording impressions data</a>. ',
        }),
      ]),
    ),
    metricAttribution: Type.Optional(
      Type.Intersect([
        MetricAttributionSchema,
        Type.Any({
          description:
            'Contains information about the metric attribution associated with an event. For more information about metric attributions, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/measuring-recommendation-impact.html">Measuring impact of recommendations</a>.',
        }),
      ]),
    ),
  },
  {
    description:
      'Represents user interaction event information sent using the <code>PutEvents</code> API.',
  },
)

export type Event = Static<typeof EventSchema>

export const InvalidInputExceptionSchema = Type.Any()

export type InvalidInputException = Static<typeof InvalidInputExceptionSchema>

export const ItemSchema = Type.Object(
  {
    itemId: Type.Intersect([
      StringTypeSchema,
      Type.Any({ description: 'The ID associated with the item.' }),
    ]),
    properties: Type.Optional(
      Type.Any({
        description:
          '<p>A string map of item-specific metadata. Each element in the map consists of a key-value pair. For example, <code>{"numberOfRatings": "12"}</code>.</p> <p>The keys use camel case names that match the fields in the schema for the Items dataset. In the previous example, the <code>numberOfRatings</code> matches the \'NUMBER_OF_RATINGS\' field defined in the Items schema. For categorical string data, to include multiple categories for a single item, separate each category with a pipe separator (<code>|</code>). For example, <code>\\"Horror|Action\\"</code>.</p>',
      }),
    ),
  },
  {
    description:
      'Represents item metadata added to an Items dataset using the <code>PutItems</code> API. For more information see <a href="https://docs.aws.amazon.com/personalize/latest/dg/importing-items.html">Importing Items Incrementally</a>. ',
  },
)

export type Item = Static<typeof ItemSchema>

export const ResourceNotFoundExceptionSchema = Type.Any()

export type ResourceNotFoundException = Static<typeof ResourceNotFoundExceptionSchema>

export const ResourceInUseExceptionSchema = Type.Any()

export type ResourceInUseException = Static<typeof ResourceInUseExceptionSchema>

export const UserSchema = Type.Object(
  {
    userId: Type.Intersect([
      StringTypeSchema,
      Type.Any({ description: 'The ID associated with the user.' }),
    ]),
    properties: Type.Optional(
      Type.Any({
        description:
          '<p>A string map of user-specific metadata. Each element in the map consists of a key-value pair. For example, <code>{"numberOfVideosWatched": "45"}</code>.</p> <p>The keys use camel case names that match the fields in the schema for the Users dataset. In the previous example, the <code>numberOfVideosWatched</code> matches the \'NUMBER_OF_VIDEOS_WATCHED\' field defined in the Users schema. For categorical string data, to include multiple categories for a single user, separate each category with a pipe separator (<code>|</code>). For example, <code>\\"Member|Frequent shopper\\"</code>.</p>',
      }),
    ),
  },
  {
    description:
      'Represents user metadata added to a Users dataset using the <code>PutUsers</code> API. For more information see <a href="https://docs.aws.amazon.com/personalize/latest/dg/importing-users.html">Importing Users Incrementally</a>.',
  },
)

export type User = Static<typeof UserSchema>

export const ArnSchema = Type.String({
  pattern: 'arn:([a-z\\d-]+):personalize:.*:.*:.+',
  maxLength: 256,
})

export type Arn = Static<typeof ArnSchema>

export const EventListSchema = Type.Array(EventSchema, { minItems: 1, maxItems: 10 })

export type EventList = Static<typeof EventListSchema>

export const EventPropertiesJSONSchema = Type.String({ minLength: 1, maxLength: 1024 })

export type EventPropertiesJSON = Static<typeof EventPropertiesJSONSchema>

export const ItemListSchema = Type.Array(ItemSchema, { minItems: 1, maxItems: 10 })

export type ItemList = Static<typeof ItemListSchema>

export const ItemPropertiesSchema = Type.String({ minLength: 1, maxLength: 24262 })

export type ItemProperties = Static<typeof ItemPropertiesSchema>

export const UserIdSchema = Type.String({ minLength: 1, maxLength: 256 })

export type UserId = Static<typeof UserIdSchema>

export const PutEventsRequestSchema = Type.Object({
  trackingId: Type.Intersect([
    StringTypeSchema,
    Type.Any({
      description:
        'The tracking ID for the event. The ID is generated by a call to the <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_CreateEventTracker.html">CreateEventTracker</a> API.',
    }),
  ]),
  userId: Type.Optional(
    Type.Intersect([
      UserIdSchema,
      Type.Any({ description: 'The user associated with the event.' }),
    ]),
  ),
  sessionId: Type.Intersect([
    StringTypeSchema,
    Type.Any({
      description:
        'The session ID associated with the user\'s visit. Your application generates the sessionId when a user first visits your website or uses your application. Amazon Personalize uses the sessionId to associate events with the user before they log in. For more information, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/recording-events.html">Recording Events</a>.',
    }),
  ]),
  eventList: Type.Intersect([
    EventListSchema,
    Type.Any({ description: 'A list of event data from the session.' }),
  ]),
})

export type PutEventsRequest = Static<typeof PutEventsRequestSchema>

export const PutItemsRequestSchema = Type.Object({
  datasetArn: Type.Intersect([
    ArnSchema,
    Type.Any({
      description:
        'The Amazon Resource Name (ARN) of the Items dataset you are adding the item or items to.',
    }),
  ]),
  items: Type.Intersect([ItemListSchema, Type.Any({ description: 'A list of item data.' })]),
})

export type PutItemsRequest = Static<typeof PutItemsRequestSchema>

export const UserListSchema = Type.Array(UserSchema, { minItems: 1, maxItems: 10 })

export type UserList = Static<typeof UserListSchema>

export const PutUsersRequestSchema = Type.Object({
  datasetArn: Type.Intersect([
    ArnSchema,
    Type.Any({
      description:
        'The Amazon Resource Name (ARN) of the Users dataset you are adding the user or users to.',
    }),
  ]),
  users: Type.Intersect([UserListSchema, Type.Any({ description: 'A list of user data.' })]),
})

export type PutUsersRequest = Static<typeof PutUsersRequestSchema>

export const UserPropertiesSchema = Type.String({ minLength: 1, maxLength: 4096 })

export type UserProperties = Static<typeof UserPropertiesSchema>

export const XAmzContentSha256ParamsSchema = Type.String()
export const XAmzDateParamsSchema = Type.String()
export const XAmzAlgorithmParamsSchema = Type.String()
export const XAmzCredentialParamsSchema = Type.String()
export const XAmzSecurityTokenParamsSchema = Type.String()
export const XAmzSignatureParamsSchema = Type.String()
export const XAmzSignedHeadersParamsSchema = Type.String()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}
