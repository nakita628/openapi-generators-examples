import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const StringTypeSchema = z.string().min(1).max(256)

export type StringType = z.infer<typeof StringTypeSchema>

export const FloatTypeSchema = z.float32()

export type FloatType = z.infer<typeof FloatTypeSchema>

export const ItemIdSchema = z.string().min(1).max(256)

export type ItemId = z.infer<typeof ItemIdSchema>

export const DateSchema = z.iso.datetime({ offset: true })

export type Date = z.infer<typeof DateSchema>

export const RecommendationIdSchema = z.string().min(1).max(40)

export type RecommendationId = z.infer<typeof RecommendationIdSchema>

export const ImpressionSchema = z.array(ItemIdSchema).min(1).max(25)

export type Impression = z.infer<typeof ImpressionSchema>

export const EventAttributionSourceSchema = z
  .string()
  .regex(/^[\x20-\x7E]*[\x21-\x7E]+[\x20-\x7E]*$/)
  .max(1024)

export type EventAttributionSource = z.infer<typeof EventAttributionSourceSchema>

export const MetricAttributionSchema = z
  .object({
    eventAttributionSource: z.intersection(
      EventAttributionSourceSchema,
      z.any().meta({ description: 'The source of the event, such as a third party.' }),
    ),
  })
  .meta({
    description:
      'Contains information about a metric attribution associated with an event. For more information about metric attributions, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/measuring-recommendation-impact.html">Measuring impact of recommendations</a>.',
  })

export type MetricAttribution = z.infer<typeof MetricAttributionSchema>

export const EventSchema = z
  .object({
    eventId: z
      .intersection(
        StringTypeSchema,
        z
          .any()
          .meta({
            description:
              'An ID associated with the event. If an event ID is not provided, Amazon Personalize generates a unique ID for the event. An event ID is not used as an input to the model. Amazon Personalize uses the event ID to distinquish unique events. Any subsequent events after the first with the same event ID are not used in model training.',
          }),
      )
      .exactOptional(),
    eventType: z.intersection(
      StringTypeSchema,
      z
        .any()
        .meta({
          description:
            'The type of event, such as click or download. This property corresponds to the <code>EVENT_TYPE</code> field of your Interactions schema and depends on the types of events you are tracking.',
        }),
    ),
    eventValue: z
      .intersection(
        FloatTypeSchema,
        z
          .any()
          .meta({
            description:
              'The event value that corresponds to the <code>EVENT_VALUE</code> field of the Interactions schema.',
          }),
      )
      .exactOptional(),
    itemId: z
      .intersection(
        ItemIdSchema,
        z
          .any()
          .meta({
            description:
              'The item ID key that corresponds to the <code>ITEM_ID</code> field of the Interactions schema.',
          }),
      )
      .exactOptional(),
    properties: z
      .any()
      .meta({
        description:
          '<p>A string map of event-specific data that you might choose to record. For example, if a user rates a movie on your site, other than movie ID (<code>itemId</code>) and rating (<code>eventValue</code>) , you might also send the number of movie ratings made by the user.</p> <p>Each item in the map consists of a key-value pair. For example,</p> <p> <code>{"numberOfRatings": "12"}</code> </p> <p>The keys use camel case names that match the fields in the Interactions schema. In the above example, the <code>numberOfRatings</code> would match the \'NUMBER_OF_RATINGS\' field defined in the Interactions schema.</p>',
      })
      .exactOptional(),
    sentAt: z.intersection(
      DateSchema,
      z
        .any()
        .meta({
          description: 'The timestamp (in Unix time) on the client side when the event occurred.',
        }),
    ),
    recommendationId: z
      .intersection(
        RecommendationIdSchema,
        z
          .any()
          .meta({
            description:
              '<p>The ID of the list of recommendations that contains the item the user interacted with. Provide a <code>recommendationId</code> to have Amazon Personalize implicitly record the recommendations you show your user as impressions data. Or provide a <code>recommendationId</code> if you use a metric attribution to measure the impact of recommendations. </p> <p> For more information on recording impressions data, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/recording-events.html#putevents-including-impressions-data">Recording impressions data</a>. For more information on creating a metric attribution see <a href="https://docs.aws.amazon.com/personalize/latest/dg/measuring-recommendation-impact.html">Measuring impact of recommendations</a>. </p>',
          }),
      )
      .exactOptional(),
    impression: z
      .intersection(
        ImpressionSchema,
        z
          .any()
          .meta({
            description:
              'A list of item IDs that represents the sequence of items you have shown the user. For example, <code>["itemId1", "itemId2", "itemId3"]</code>. Provide a list of items to manually record impressions data for an event. For more information on recording impressions data, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/recording-events.html#putevents-including-impressions-data">Recording impressions data</a>. ',
          }),
      )
      .exactOptional(),
    metricAttribution: z
      .intersection(
        MetricAttributionSchema,
        z
          .any()
          .meta({
            description:
              'Contains information about the metric attribution associated with an event. For more information about metric attributions, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/measuring-recommendation-impact.html">Measuring impact of recommendations</a>.',
          }),
      )
      .exactOptional(),
  })
  .meta({
    description:
      'Represents user interaction event information sent using the <code>PutEvents</code> API.',
  })

export type Event = z.infer<typeof EventSchema>

export const InvalidInputExceptionSchema = z.any()

export type InvalidInputException = z.infer<typeof InvalidInputExceptionSchema>

export const ItemSchema = z
  .object({
    itemId: z.intersection(
      StringTypeSchema,
      z.any().meta({ description: 'The ID associated with the item.' }),
    ),
    properties: z
      .any()
      .meta({
        description:
          '<p>A string map of item-specific metadata. Each element in the map consists of a key-value pair. For example, <code>{"numberOfRatings": "12"}</code>.</p> <p>The keys use camel case names that match the fields in the schema for the Items dataset. In the previous example, the <code>numberOfRatings</code> matches the \'NUMBER_OF_RATINGS\' field defined in the Items schema. For categorical string data, to include multiple categories for a single item, separate each category with a pipe separator (<code>|</code>). For example, <code>\\"Horror|Action\\"</code>.</p>',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents item metadata added to an Items dataset using the <code>PutItems</code> API. For more information see <a href="https://docs.aws.amazon.com/personalize/latest/dg/importing-items.html">Importing Items Incrementally</a>. ',
  })

export type Item = z.infer<typeof ItemSchema>

export const ResourceNotFoundExceptionSchema = z.any()

export type ResourceNotFoundException = z.infer<typeof ResourceNotFoundExceptionSchema>

export const ResourceInUseExceptionSchema = z.any()

export type ResourceInUseException = z.infer<typeof ResourceInUseExceptionSchema>

export const UserSchema = z
  .object({
    userId: z.intersection(
      StringTypeSchema,
      z.any().meta({ description: 'The ID associated with the user.' }),
    ),
    properties: z
      .any()
      .meta({
        description:
          '<p>A string map of user-specific metadata. Each element in the map consists of a key-value pair. For example, <code>{"numberOfVideosWatched": "45"}</code>.</p> <p>The keys use camel case names that match the fields in the schema for the Users dataset. In the previous example, the <code>numberOfVideosWatched</code> matches the \'NUMBER_OF_VIDEOS_WATCHED\' field defined in the Users schema. For categorical string data, to include multiple categories for a single user, separate each category with a pipe separator (<code>|</code>). For example, <code>\\"Member|Frequent shopper\\"</code>.</p>',
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents user metadata added to a Users dataset using the <code>PutUsers</code> API. For more information see <a href="https://docs.aws.amazon.com/personalize/latest/dg/importing-users.html">Importing Users Incrementally</a>.',
  })

export type User = z.infer<typeof UserSchema>

export const ArnSchema = z
  .string()
  .regex(/arn:([a-z\d-]+):personalize:.*:.*:.+/)
  .max(256)

export type Arn = z.infer<typeof ArnSchema>

export const EventListSchema = z.array(EventSchema).min(1).max(10)

export type EventList = z.infer<typeof EventListSchema>

export const EventPropertiesJSONSchema = z.string().min(1).max(1024)

export type EventPropertiesJSON = z.infer<typeof EventPropertiesJSONSchema>

export const ItemListSchema = z.array(ItemSchema).min(1).max(10)

export type ItemList = z.infer<typeof ItemListSchema>

export const ItemPropertiesSchema = z.string().min(1).max(24262)

export type ItemProperties = z.infer<typeof ItemPropertiesSchema>

export const UserIdSchema = z.string().min(1).max(256)

export type UserId = z.infer<typeof UserIdSchema>

export const PutEventsRequestSchema = z.object({
  trackingId: z.intersection(
    StringTypeSchema,
    z
      .any()
      .meta({
        description:
          'The tracking ID for the event. The ID is generated by a call to the <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_CreateEventTracker.html">CreateEventTracker</a> API.',
      }),
  ),
  userId: z
    .intersection(
      UserIdSchema,
      z.any().meta({ description: 'The user associated with the event.' }),
    )
    .exactOptional(),
  sessionId: z.intersection(
    StringTypeSchema,
    z
      .any()
      .meta({
        description:
          'The session ID associated with the user\'s visit. Your application generates the sessionId when a user first visits your website or uses your application. Amazon Personalize uses the sessionId to associate events with the user before they log in. For more information, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/recording-events.html">Recording Events</a>.',
      }),
  ),
  eventList: z.intersection(
    EventListSchema,
    z.any().meta({ description: 'A list of event data from the session.' }),
  ),
})

export type PutEventsRequest = z.infer<typeof PutEventsRequestSchema>

export const PutItemsRequestSchema = z.object({
  datasetArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the Items dataset you are adding the item or items to.',
      }),
  ),
  items: z.intersection(ItemListSchema, z.any().meta({ description: 'A list of item data.' })),
})

export type PutItemsRequest = z.infer<typeof PutItemsRequestSchema>

export const UserListSchema = z.array(UserSchema).min(1).max(10)

export type UserList = z.infer<typeof UserListSchema>

export const PutUsersRequestSchema = z.object({
  datasetArn: z.intersection(
    ArnSchema,
    z
      .any()
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the Users dataset you are adding the user or users to.',
      }),
  ),
  users: z.intersection(UserListSchema, z.any().meta({ description: 'A list of user data.' })),
})

export type PutUsersRequest = z.infer<typeof PutUsersRequestSchema>

export const UserPropertiesSchema = z.string().min(1).max(4096)

export type UserProperties = z.infer<typeof UserPropertiesSchema>

export const XAmzContentSha256ParamsSchema = z.string()
export const XAmzDateParamsSchema = z.string()
export const XAmzAlgorithmParamsSchema = z.string()
export const XAmzCredentialParamsSchema = z.string()
export const XAmzSecurityTokenParamsSchema = z.string()
export const XAmzSignatureParamsSchema = z.string()
export const XAmzSignedHeadersParamsSchema = z.string()

export const HmacSecurityScheme = {
  type: 'apiKey',
  name: 'Authorization',
  in: 'header',
  description: 'Amazon Signature authorization v4',
  'x-amazon-apigateway-authtype': 'awsSigv4',
}

export const postEventsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    trackingId: z
      .string()
      .min(1)
      .max(256)
      .meta({
        description:
          'The tracking ID for the event. The ID is generated by a call to the <a href="https://docs.aws.amazon.com/personalize/latest/dg/API_CreateEventTracker.html">CreateEventTracker</a> API.',
      }),
    userId: z
      .string()
      .min(1)
      .max(256)
      .meta({ description: 'The user associated with the event.' })
      .exactOptional(),
    sessionId: z
      .string()
      .min(1)
      .max(256)
      .meta({
        description:
          'The session ID associated with the user\'s visit. Your application generates the sessionId when a user first visits your website or uses your application. Amazon Personalize uses the sessionId to associate events with the user before they log in. For more information, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/recording-events.html">Recording Events</a>.',
      }),
    eventList: z
      .array(EventSchema)
      .min(1)
      .max(10)
      .meta({ description: 'A list of event data from the session.' }),
  }),
})

export const postItemsHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    datasetArn: z
      .string()
      .regex(/arn:([a-z\d-]+):personalize:.*:.*:.+/)
      .max(256)
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the Items dataset you are adding the item or items to.',
      }),
    items: z.array(ItemSchema).min(1).max(10).meta({ description: 'A list of item data.' }),
  }),
})

export const postUsersHandler = defineHandler({
  header: z.object({
    'x-amz-content-sha256': z.string().exactOptional(),
    'x-amz-date': z.string().exactOptional(),
    'x-amz-algorithm': z.string().exactOptional(),
    'x-amz-credential': z.string().exactOptional(),
    'x-amz-security-token': z.string().exactOptional(),
    'x-amz-signature': z.string().exactOptional(),
    'x-amz-signedheaders': z.string().exactOptional(),
  }),
  json: z.object({
    datasetArn: z
      .string()
      .regex(/arn:([a-z\d-]+):personalize:.*:.*:.+/)
      .max(256)
      .meta({
        description:
          'The Amazon Resource Name (ARN) of the Users dataset you are adding the user or users to.',
      }),
    users: z.array(UserSchema).min(1).max(10).meta({ description: 'A list of user data.' }),
  }),
})
