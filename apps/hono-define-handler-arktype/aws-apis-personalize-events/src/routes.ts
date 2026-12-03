import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const StringTypeSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type StringType = typeof StringTypeSchema.infer

export const FloatTypeSchema = type('number')
  .atLeast(-3.4028234663852886e38)
  .atMost(3.4028234663852886e38)

export type FloatType = typeof FloatTypeSchema.infer

export const ItemIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type ItemId = typeof ItemIdSchema.infer

export const DateSchema = type(
  /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
)

export type Date = typeof DateSchema.infer

export const RecommendationIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 40 || ctx.mustBe('at most 40 characters'))

export type RecommendationId = typeof RecommendationIdSchema.infer

export const ImpressionSchema = type(type(ItemIdSchema).array()).and(type('1 <= unknown[] <= 25'))

export type Impression = typeof ImpressionSchema.infer

export const EventAttributionSourceSchema = type('string')
  .and(/^[\x20-\x7E]*[\x21-\x7E]+[\x20-\x7E]*$/)
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type EventAttributionSource = typeof EventAttributionSourceSchema.infer

export const MetricAttributionSchema = type({
  eventAttributionSource: type(EventAttributionSourceSchema).and(
    type('unknown').describe('The source of the event, such as a third party.'),
  ),
}).describe(
  'Contains information about a metric attribution associated with an event. For more information about metric attributions, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/measuring-recommendation-impact.html">Measuring impact of recommendations</a>.',
)

export type MetricAttribution = typeof MetricAttributionSchema.infer

export const EventSchema = type({
  'eventId?': type(StringTypeSchema).and(
    type('unknown').describe(
      'An ID associated with the event. If an event ID is not provided, Amazon Personalize generates a unique ID for the event. An event ID is not used as an input to the model. Amazon Personalize uses the event ID to distinquish unique events. Any subsequent events after the first with the same event ID are not used in model training.',
    ),
  ),
  eventType: type(StringTypeSchema).and(
    type('unknown').describe(
      'The type of event, such as click or download. This property corresponds to the <code>EVENT_TYPE</code> field of your Interactions schema and depends on the types of events you are tracking.',
    ),
  ),
  'eventValue?': type(FloatTypeSchema).and(
    type('unknown').describe(
      'The event value that corresponds to the <code>EVENT_VALUE</code> field of the Interactions schema.',
    ),
  ),
  'itemId?': type(ItemIdSchema).and(
    type('unknown').describe(
      'The item ID key that corresponds to the <code>ITEM_ID</code> field of the Interactions schema.',
    ),
  ),
  'properties?': type('unknown').describe(
    '<p>A string map of event-specific data that you might choose to record. For example, if a user rates a movie on your site, other than movie ID (<code>itemId</code>) and rating (<code>eventValue</code>) , you might also send the number of movie ratings made by the user.</p> <p>Each item in the map consists of a key-value pair. For example,</p> <p> <code>{"numberOfRatings": "12"}</code> </p> <p>The keys use camel case names that match the fields in the Interactions schema. In the above example, the <code>numberOfRatings</code> would match the \'NUMBER_OF_RATINGS\' field defined in the Interactions schema.</p>',
  ),
  sentAt: type(DateSchema).and(
    type('unknown').describe(
      'The timestamp (in Unix time) on the client side when the event occurred.',
    ),
  ),
  'recommendationId?': type(RecommendationIdSchema).and(
    type('unknown').describe(
      '<p>The ID of the list of recommendations that contains the item the user interacted with. Provide a <code>recommendationId</code> to have Amazon Personalize implicitly record the recommendations you show your user as impressions data. Or provide a <code>recommendationId</code> if you use a metric attribution to measure the impact of recommendations. </p> <p> For more information on recording impressions data, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/recording-events.html#putevents-including-impressions-data">Recording impressions data</a>. For more information on creating a metric attribution see <a href="https://docs.aws.amazon.com/personalize/latest/dg/measuring-recommendation-impact.html">Measuring impact of recommendations</a>. </p>',
    ),
  ),
  'impression?': type(ImpressionSchema).and(
    type('unknown').describe(
      'A list of item IDs that represents the sequence of items you have shown the user. For example, <code>["itemId1", "itemId2", "itemId3"]</code>. Provide a list of items to manually record impressions data for an event. For more information on recording impressions data, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/recording-events.html#putevents-including-impressions-data">Recording impressions data</a>. ',
    ),
  ),
  'metricAttribution?': type(MetricAttributionSchema).and(
    type('unknown').describe(
      'Contains information about the metric attribution associated with an event. For more information about metric attributions, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/measuring-recommendation-impact.html">Measuring impact of recommendations</a>.',
    ),
  ),
}).describe(
  'Represents user interaction event information sent using the <code>PutEvents</code> API.',
)

export type Event = typeof EventSchema.infer

export const InvalidInputExceptionSchema = type('unknown')

export type InvalidInputException = typeof InvalidInputExceptionSchema.infer

export const ItemSchema = type({
  itemId: type(StringTypeSchema).and(type('unknown').describe('The ID associated with the item.')),
  'properties?': type('unknown').describe(
    '<p>A string map of item-specific metadata. Each element in the map consists of a key-value pair. For example, <code>{"numberOfRatings": "12"}</code>.</p> <p>The keys use camel case names that match the fields in the schema for the Items dataset. In the previous example, the <code>numberOfRatings</code> matches the \'NUMBER_OF_RATINGS\' field defined in the Items schema. For categorical string data, to include multiple categories for a single item, separate each category with a pipe separator (<code>|</code>). For example, <code>\\"Horror|Action\\"</code>.</p>',
  ),
}).describe(
  'Represents item metadata added to an Items dataset using the <code>PutItems</code> API. For more information see <a href="https://docs.aws.amazon.com/personalize/latest/dg/importing-items.html">Importing Items Incrementally</a>. ',
)

export type Item = typeof ItemSchema.infer

export const ResourceNotFoundExceptionSchema = type('unknown')

export type ResourceNotFoundException = typeof ResourceNotFoundExceptionSchema.infer

export const ResourceInUseExceptionSchema = type('unknown')

export type ResourceInUseException = typeof ResourceInUseExceptionSchema.infer

export const UserSchema = type({
  userId: type(StringTypeSchema).and(type('unknown').describe('The ID associated with the user.')),
  'properties?': type('unknown').describe(
    '<p>A string map of user-specific metadata. Each element in the map consists of a key-value pair. For example, <code>{"numberOfVideosWatched": "45"}</code>.</p> <p>The keys use camel case names that match the fields in the schema for the Users dataset. In the previous example, the <code>numberOfVideosWatched</code> matches the \'NUMBER_OF_VIDEOS_WATCHED\' field defined in the Users schema. For categorical string data, to include multiple categories for a single user, separate each category with a pipe separator (<code>|</code>). For example, <code>\\"Member|Frequent shopper\\"</code>.</p>',
  ),
}).describe(
  'Represents user metadata added to a Users dataset using the <code>PutUsers</code> API. For more information see <a href="https://docs.aws.amazon.com/personalize/latest/dg/importing-users.html">Importing Users Incrementally</a>.',
)

export type User = typeof UserSchema.infer

export const ArnSchema = type('string')
  .and(/arn:([a-z\d-]+):personalize:.*:.*:.+/)
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type Arn = typeof ArnSchema.infer

export const EventListSchema = type(type(EventSchema).array()).and(type('1 <= unknown[] <= 10'))

export type EventList = typeof EventListSchema.infer

export const EventPropertiesJSONSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 1024 || ctx.mustBe('at most 1024 characters'))

export type EventPropertiesJSON = typeof EventPropertiesJSONSchema.infer

export const ItemListSchema = type(type(ItemSchema).array()).and(type('1 <= unknown[] <= 10'))

export type ItemList = typeof ItemListSchema.infer

export const ItemPropertiesSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 24262 || ctx.mustBe('at most 24262 characters'))

export type ItemProperties = typeof ItemPropertiesSchema.infer

export const UserIdSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))

export type UserId = typeof UserIdSchema.infer

export const PutEventsRequestSchema = type({
  trackingId: type(StringTypeSchema).and(
    type('unknown').describe(
      'The tracking ID for the event. The ID is generated by a call to the <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_CreateEventTracker.html">CreateEventTracker</a> API.',
    ),
  ),
  'userId?': type(UserIdSchema).and(
    type('unknown').describe('The user associated with the event.'),
  ),
  sessionId: type(StringTypeSchema).and(
    type('unknown').describe(
      'The session ID associated with the user\'s visit. Your application generates the sessionId when a user first visits your website or uses your application. Amazon Personalize uses the sessionId to associate events with the user before they log in. For more information, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/recording-events.html">Recording Events</a>.',
    ),
  ),
  eventList: type(EventListSchema).and(
    type('unknown').describe('A list of event data from the session.'),
  ),
})

export type PutEventsRequest = typeof PutEventsRequestSchema.infer

export const PutItemsRequestSchema = type({
  datasetArn: type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Items dataset you are adding the item or items to.',
    ),
  ),
  items: type(ItemListSchema).and(type('unknown').describe('A list of item data.')),
})

export type PutItemsRequest = typeof PutItemsRequestSchema.infer

export const UserListSchema = type(type(UserSchema).array()).and(type('1 <= unknown[] <= 10'))

export type UserList = typeof UserListSchema.infer

export const PutUsersRequestSchema = type({
  datasetArn: type(ArnSchema).and(
    type('unknown').describe(
      'The Amazon Resource Name (ARN) of the Users dataset you are adding the user or users to.',
    ),
  ),
  users: type(UserListSchema).and(type('unknown').describe('A list of user data.')),
})

export type PutUsersRequest = typeof PutUsersRequestSchema.infer

export const UserPropertiesSchema = type('string')
  .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
  .narrow((data, ctx) => [...data].length <= 4096 || ctx.mustBe('at most 4096 characters'))

export type UserProperties = typeof UserPropertiesSchema.infer

export const XAmzContentSha256ParamsSchema = type('string')
export const XAmzDateParamsSchema = type('string')
export const XAmzAlgorithmParamsSchema = type('string')
export const XAmzCredentialParamsSchema = type('string')
export const XAmzSecurityTokenParamsSchema = type('string')
export const XAmzSignatureParamsSchema = type('string')
export const XAmzSignedHeadersParamsSchema = type('string')

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postEventsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      trackingId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe(
          'The tracking ID for the event. The ID is generated by a call to the <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_CreateEventTracker.html">CreateEventTracker</a> API.',
        ),
      'userId?': type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe('The user associated with the event.'),
      sessionId: type('string')
        .narrow((data, ctx) => [...data].length >= 1 || ctx.mustBe('at least 1 character'))
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe(
          'The session ID associated with the user\'s visit. Your application generates the sessionId when a user first visits your website or uses your application. Amazon Personalize uses the sessionId to associate events with the user before they log in. For more information, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/recording-events.html">Recording Events</a>.',
        ),
      eventList: type(type(EventSchema).array())
        .and(type('1 <= unknown[] <= 10'))
        .describe('A list of event data from the session.'),
    })['~standard'],
  },
})

export const postItemsHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      datasetArn: type('string')
        .and(/arn:([a-z\d-]+):personalize:.*:.*:.+/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe(
          'The Amazon Resource Name (ARN) of the Items dataset you are adding the item or items to.',
        ),
      items: type(type(ItemSchema).array())
        .and(type('1 <= unknown[] <= 10'))
        .describe('A list of item data.'),
    })['~standard'],
  },
})

export const postUsersHandler = defineHandler({
  header: {
    '~standard': type({
      'x-amz-content-sha256?': 'string',
      'x-amz-date?': 'string',
      'x-amz-algorithm?': 'string',
      'x-amz-credential?': 'string',
      'x-amz-security-token?': 'string',
      'x-amz-signature?': 'string',
      'x-amz-signedheaders?': 'string',
    })['~standard'],
  },
  json: {
    '~standard': type({
      datasetArn: type('string')
        .and(/arn:([a-z\d-]+):personalize:.*:.*:.+/)
        .narrow((data, ctx) => [...data].length <= 256 || ctx.mustBe('at most 256 characters'))
        .describe(
          'The Amazon Resource Name (ARN) of the Users dataset you are adding the user or users to.',
        ),
      users: type(type(UserSchema).array())
        .and(type('1 <= unknown[] <= 10'))
        .describe('A list of user data.'),
    })['~standard'],
  },
})
