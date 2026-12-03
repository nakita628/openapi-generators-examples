import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const StringTypeSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256))

export type StringType = v.InferOutput<typeof StringTypeSchema>

export const FloatTypeSchema = v.pipe(
  v.number(),
  v.minValue(-3.4028234663852886e38),
  v.maxValue(3.4028234663852886e38),
)

export type FloatType = v.InferOutput<typeof FloatTypeSchema>

export const ItemIdSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256))

export type ItemId = v.InferOutput<typeof ItemIdSchema>

export const DateSchema = v.pipe(
  v.string(),
  v.regex(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ),
)

export type Date = v.InferOutput<typeof DateSchema>

export const RecommendationIdSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(40))

export type RecommendationId = v.InferOutput<typeof RecommendationIdSchema>

export const ImpressionSchema = v.pipe(v.array(ItemIdSchema), v.minLength(1), v.maxLength(25))

export type Impression = v.InferOutput<typeof ImpressionSchema>

export const EventAttributionSourceSchema = v.pipe(
  v.string(),
  v.regex(/^[\x20-\x7E]*[\x21-\x7E]+[\x20-\x7E]*$/),
  v.maxCodePoints(1024),
)

export type EventAttributionSource = v.InferOutput<typeof EventAttributionSourceSchema>

export const MetricAttributionSchema = v.pipe(
  v.object({
    eventAttributionSource: v.intersect([
      EventAttributionSourceSchema,
      v.pipe(v.any(), v.description('The source of the event, such as a third party.')),
    ]),
  }),
  v.description(
    'Contains information about a metric attribution associated with an event. For more information about metric attributions, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/measuring-recommendation-impact.html">Measuring impact of recommendations</a>.',
  ),
)

export type MetricAttribution = v.InferOutput<typeof MetricAttributionSchema>

export const EventSchema = v.pipe(
  v.object({
    eventId: v.optional(
      v.intersect([
        StringTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'An ID associated with the event. If an event ID is not provided, Amazon Personalize generates a unique ID for the event. An event ID is not used as an input to the model. Amazon Personalize uses the event ID to distinquish unique events. Any subsequent events after the first with the same event ID are not used in model training.',
          ),
        ),
      ]),
    ),
    eventType: v.intersect([
      StringTypeSchema,
      v.pipe(
        v.any(),
        v.description(
          'The type of event, such as click or download. This property corresponds to the <code>EVENT_TYPE</code> field of your Interactions schema and depends on the types of events you are tracking.',
        ),
      ),
    ]),
    eventValue: v.optional(
      v.intersect([
        FloatTypeSchema,
        v.pipe(
          v.any(),
          v.description(
            'The event value that corresponds to the <code>EVENT_VALUE</code> field of the Interactions schema.',
          ),
        ),
      ]),
    ),
    itemId: v.optional(
      v.intersect([
        ItemIdSchema,
        v.pipe(
          v.any(),
          v.description(
            'The item ID key that corresponds to the <code>ITEM_ID</code> field of the Interactions schema.',
          ),
        ),
      ]),
    ),
    properties: v.optional(
      v.pipe(
        v.any(),
        v.description(
          '<p>A string map of event-specific data that you might choose to record. For example, if a user rates a movie on your site, other than movie ID (<code>itemId</code>) and rating (<code>eventValue</code>) , you might also send the number of movie ratings made by the user.</p> <p>Each item in the map consists of a key-value pair. For example,</p> <p> <code>{"numberOfRatings": "12"}</code> </p> <p>The keys use camel case names that match the fields in the Interactions schema. In the above example, the <code>numberOfRatings</code> would match the \'NUMBER_OF_RATINGS\' field defined in the Interactions schema.</p>',
        ),
      ),
    ),
    sentAt: v.intersect([
      DateSchema,
      v.pipe(
        v.any(),
        v.description('The timestamp (in Unix time) on the client side when the event occurred.'),
      ),
    ]),
    recommendationId: v.optional(
      v.intersect([
        RecommendationIdSchema,
        v.pipe(
          v.any(),
          v.description(
            '<p>The ID of the list of recommendations that contains the item the user interacted with. Provide a <code>recommendationId</code> to have Amazon Personalize implicitly record the recommendations you show your user as impressions data. Or provide a <code>recommendationId</code> if you use a metric attribution to measure the impact of recommendations. </p> <p> For more information on recording impressions data, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/recording-events.html#putevents-including-impressions-data">Recording impressions data</a>. For more information on creating a metric attribution see <a href="https://docs.aws.amazon.com/personalize/latest/dg/measuring-recommendation-impact.html">Measuring impact of recommendations</a>. </p>',
          ),
        ),
      ]),
    ),
    impression: v.optional(
      v.intersect([
        ImpressionSchema,
        v.pipe(
          v.any(),
          v.description(
            'A list of item IDs that represents the sequence of items you have shown the user. For example, <code>["itemId1", "itemId2", "itemId3"]</code>. Provide a list of items to manually record impressions data for an event. For more information on recording impressions data, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/recording-events.html#putevents-including-impressions-data">Recording impressions data</a>. ',
          ),
        ),
      ]),
    ),
    metricAttribution: v.optional(
      v.intersect([
        MetricAttributionSchema,
        v.pipe(
          v.any(),
          v.description(
            'Contains information about the metric attribution associated with an event. For more information about metric attributions, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/measuring-recommendation-impact.html">Measuring impact of recommendations</a>.',
          ),
        ),
      ]),
    ),
  }),
  v.description(
    'Represents user interaction event information sent using the <code>PutEvents</code> API.',
  ),
)

export type Event = v.InferOutput<typeof EventSchema>

export const InvalidInputExceptionSchema = v.any()

export type InvalidInputException = v.InferOutput<typeof InvalidInputExceptionSchema>

export const ItemSchema = v.pipe(
  v.object({
    itemId: v.intersect([
      StringTypeSchema,
      v.pipe(v.any(), v.description('The ID associated with the item.')),
    ]),
    properties: v.optional(
      v.pipe(
        v.any(),
        v.description(
          '<p>A string map of item-specific metadata. Each element in the map consists of a key-value pair. For example, <code>{"numberOfRatings": "12"}</code>.</p> <p>The keys use camel case names that match the fields in the schema for the Items dataset. In the previous example, the <code>numberOfRatings</code> matches the \'NUMBER_OF_RATINGS\' field defined in the Items schema. For categorical string data, to include multiple categories for a single item, separate each category with a pipe separator (<code>|</code>). For example, <code>\\"Horror|Action\\"</code>.</p>',
        ),
      ),
    ),
  }),
  v.description(
    'Represents item metadata added to an Items dataset using the <code>PutItems</code> API. For more information see <a href="https://docs.aws.amazon.com/personalize/latest/dg/importing-items.html">Importing Items Incrementally</a>. ',
  ),
)

export type Item = v.InferOutput<typeof ItemSchema>

export const ResourceNotFoundExceptionSchema = v.any()

export type ResourceNotFoundException = v.InferOutput<typeof ResourceNotFoundExceptionSchema>

export const ResourceInUseExceptionSchema = v.any()

export type ResourceInUseException = v.InferOutput<typeof ResourceInUseExceptionSchema>

export const UserSchema = v.pipe(
  v.object({
    userId: v.intersect([
      StringTypeSchema,
      v.pipe(v.any(), v.description('The ID associated with the user.')),
    ]),
    properties: v.optional(
      v.pipe(
        v.any(),
        v.description(
          '<p>A string map of user-specific metadata. Each element in the map consists of a key-value pair. For example, <code>{"numberOfVideosWatched": "45"}</code>.</p> <p>The keys use camel case names that match the fields in the schema for the Users dataset. In the previous example, the <code>numberOfVideosWatched</code> matches the \'NUMBER_OF_VIDEOS_WATCHED\' field defined in the Users schema. For categorical string data, to include multiple categories for a single user, separate each category with a pipe separator (<code>|</code>). For example, <code>\\"Member|Frequent shopper\\"</code>.</p>',
        ),
      ),
    ),
  }),
  v.description(
    'Represents user metadata added to a Users dataset using the <code>PutUsers</code> API. For more information see <a href="https://docs.aws.amazon.com/personalize/latest/dg/importing-users.html">Importing Users Incrementally</a>.',
  ),
)

export type User = v.InferOutput<typeof UserSchema>

export const ArnSchema = v.pipe(
  v.string(),
  v.regex(/arn:([a-z\d-]+):personalize:.*:.*:.+/),
  v.maxCodePoints(256),
)

export type Arn = v.InferOutput<typeof ArnSchema>

export const EventListSchema = v.pipe(v.array(EventSchema), v.minLength(1), v.maxLength(10))

export type EventList = v.InferOutput<typeof EventListSchema>

export const EventPropertiesJSONSchema = v.pipe(
  v.string(),
  v.minCodePoints(1),
  v.maxCodePoints(1024),
)

export type EventPropertiesJSON = v.InferOutput<typeof EventPropertiesJSONSchema>

export const ItemListSchema = v.pipe(v.array(ItemSchema), v.minLength(1), v.maxLength(10))

export type ItemList = v.InferOutput<typeof ItemListSchema>

export const ItemPropertiesSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(24262))

export type ItemProperties = v.InferOutput<typeof ItemPropertiesSchema>

export const UserIdSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256))

export type UserId = v.InferOutput<typeof UserIdSchema>

export const PutEventsRequestSchema = v.object({
  trackingId: v.intersect([
    StringTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        'The tracking ID for the event. The ID is generated by a call to the <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_CreateEventTracker.html">CreateEventTracker</a> API.',
      ),
    ),
  ]),
  userId: v.optional(
    v.intersect([
      UserIdSchema,
      v.pipe(v.any(), v.description('The user associated with the event.')),
    ]),
  ),
  sessionId: v.intersect([
    StringTypeSchema,
    v.pipe(
      v.any(),
      v.description(
        'The session ID associated with the user\'s visit. Your application generates the sessionId when a user first visits your website or uses your application. Amazon Personalize uses the sessionId to associate events with the user before they log in. For more information, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/recording-events.html">Recording Events</a>.',
      ),
    ),
  ]),
  eventList: v.intersect([
    EventListSchema,
    v.pipe(v.any(), v.description('A list of event data from the session.')),
  ]),
})

export type PutEventsRequest = v.InferOutput<typeof PutEventsRequestSchema>

export const PutItemsRequestSchema = v.object({
  datasetArn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the Items dataset you are adding the item or items to.',
      ),
    ),
  ]),
  items: v.intersect([ItemListSchema, v.pipe(v.any(), v.description('A list of item data.'))]),
})

export type PutItemsRequest = v.InferOutput<typeof PutItemsRequestSchema>

export const UserListSchema = v.pipe(v.array(UserSchema), v.minLength(1), v.maxLength(10))

export type UserList = v.InferOutput<typeof UserListSchema>

export const PutUsersRequestSchema = v.object({
  datasetArn: v.intersect([
    ArnSchema,
    v.pipe(
      v.any(),
      v.description(
        'The Amazon Resource Name (ARN) of the Users dataset you are adding the user or users to.',
      ),
    ),
  ]),
  users: v.intersect([UserListSchema, v.pipe(v.any(), v.description('A list of user data.'))]),
})

export type PutUsersRequest = v.InferOutput<typeof PutUsersRequestSchema>

export const UserPropertiesSchema = v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(4096))

export type UserProperties = v.InferOutput<typeof UserPropertiesSchema>

export const XAmzContentSha256ParamsSchema = v.string()
export const XAmzDateParamsSchema = v.string()
export const XAmzAlgorithmParamsSchema = v.string()
export const XAmzCredentialParamsSchema = v.string()
export const XAmzSecurityTokenParamsSchema = v.string()
export const XAmzSignatureParamsSchema = v.string()
export const XAmzSignedHeadersParamsSchema = v.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postEventsHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    trackingId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
      v.description(
        'The tracking ID for the event. The ID is generated by a call to the <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_CreateEventTracker.html">CreateEventTracker</a> API.',
      ),
    ),
    userId: v.optional(
      v.pipe(
        v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
        v.description('The user associated with the event.'),
      ),
    ),
    sessionId: v.pipe(
      v.pipe(v.string(), v.minCodePoints(1), v.maxCodePoints(256)),
      v.description(
        'The session ID associated with the user\'s visit. Your application generates the sessionId when a user first visits your website or uses your application. Amazon Personalize uses the sessionId to associate events with the user before they log in. For more information, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/recording-events.html">Recording Events</a>.',
      ),
    ),
    eventList: v.pipe(
      v.pipe(v.array(EventSchema), v.minLength(1), v.maxLength(10)),
      v.description('A list of event data from the session.'),
    ),
  }),
})

export const postItemsHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    datasetArn: v.pipe(
      v.pipe(v.string(), v.regex(/arn:([a-z\d-]+):personalize:.*:.*:.+/), v.maxCodePoints(256)),
      v.description(
        'The Amazon Resource Name (ARN) of the Items dataset you are adding the item or items to.',
      ),
    ),
    items: v.pipe(
      v.pipe(v.array(ItemSchema), v.minLength(1), v.maxLength(10)),
      v.description('A list of item data.'),
    ),
  }),
})

export const postUsersHandler = defineHandler({
  header: v.partial(
    v.object({
      'x-amz-content-sha256': v.string(),
      'x-amz-date': v.string(),
      'x-amz-algorithm': v.string(),
      'x-amz-credential': v.string(),
      'x-amz-security-token': v.string(),
      'x-amz-signature': v.string(),
      'x-amz-signedheaders': v.string(),
    }),
  ),
  json: v.object({
    datasetArn: v.pipe(
      v.pipe(v.string(), v.regex(/arn:([a-z\d-]+):personalize:.*:.*:.+/), v.maxCodePoints(256)),
      v.description(
        'The Amazon Resource Name (ARN) of the Users dataset you are adding the user or users to.',
      ),
    ),
    users: v.pipe(
      v.pipe(v.array(UserSchema), v.minLength(1), v.maxLength(10)),
      v.description('A list of user data.'),
    ),
  }),
})
