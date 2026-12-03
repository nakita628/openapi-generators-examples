import { t } from 'elysia'

export const StringTypeSchema = t.String({ minLength: 1, maxLength: 256 })

export const FloatTypeSchema = t.Number({ format: 'float' })

export const ItemIdSchema = t.String({ minLength: 1, maxLength: 256 })

export const DateSchema = t.Date()

export const RecommendationIdSchema = t.String({ minLength: 1, maxLength: 40 })

export const ImpressionSchema = t.Array(ItemIdSchema, { minItems: 1, maxItems: 25 })

export const EventAttributionSourceSchema = t.String({
  pattern: '^[\\x20-\\x7E]*[\\x21-\\x7E]+[\\x20-\\x7E]*$',
  maxLength: 1024,
})

export const MetricAttributionSchema = t.Object(
  { eventAttributionSource: t.Intersect([EventAttributionSourceSchema, t.Unknown()]) },
  {
    description:
      'Contains information about a metric attribution associated with an event. For more information about metric attributions, see <a href="https://docs.aws.amazon.com/personalize/latest/dg/measuring-recommendation-impact.html">Measuring impact of recommendations</a>.',
  },
)

export const EventSchema = t.Object(
  {
    eventId: t.Optional(t.Intersect([StringTypeSchema, t.Unknown()])),
    eventType: t.Intersect([StringTypeSchema, t.Unknown()]),
    eventValue: t.Optional(t.Intersect([FloatTypeSchema, t.Unknown()])),
    itemId: t.Optional(t.Intersect([ItemIdSchema, t.Unknown()])),
    properties: t.Optional(t.Unknown()),
    sentAt: t.Intersect([DateSchema, t.Unknown()]),
    recommendationId: t.Optional(t.Intersect([RecommendationIdSchema, t.Unknown()])),
    impression: t.Optional(t.Intersect([ImpressionSchema, t.Unknown()])),
    metricAttribution: t.Optional(t.Intersect([MetricAttributionSchema, t.Unknown()])),
  },
  {
    description:
      'Represents user interaction event information sent using the <code>PutEvents</code> API.',
  },
)

export const InvalidInputExceptionSchema = t.Unknown()

export const ItemSchema = t.Object(
  { itemId: t.Intersect([StringTypeSchema, t.Unknown()]), properties: t.Optional(t.Unknown()) },
  {
    description:
      'Represents item metadata added to an Items dataset using the <code>PutItems</code> API. For more information see <a href="https://docs.aws.amazon.com/personalize/latest/dg/importing-items.html">Importing Items Incrementally</a>. ',
  },
)

export const ResourceNotFoundExceptionSchema = t.Unknown()

export const ResourceInUseExceptionSchema = t.Unknown()

export const UserSchema = t.Object(
  { userId: t.Intersect([StringTypeSchema, t.Unknown()]), properties: t.Optional(t.Unknown()) },
  {
    description:
      'Represents user metadata added to a Users dataset using the <code>PutUsers</code> API. For more information see <a href="https://docs.aws.amazon.com/personalize/latest/dg/importing-users.html">Importing Users Incrementally</a>.',
  },
)

export const ArnSchema = t.String({
  pattern: 'arn:([a-z\\d-]+):personalize:.*:.*:.+',
  maxLength: 256,
})

export const EventListSchema = t.Array(EventSchema, { minItems: 1, maxItems: 10 })

export const EventPropertiesJSONSchema = t.String({ minLength: 1, maxLength: 1024 })

export const ItemListSchema = t.Array(ItemSchema, { minItems: 1, maxItems: 10 })

export const ItemPropertiesSchema = t.String({ minLength: 1, maxLength: 24262 })

export const UserIdSchema = t.String({ minLength: 1, maxLength: 256 })

export const PutEventsRequestSchema = t.Object(
  {
    trackingId: t.Intersect([StringTypeSchema, t.Unknown()]),
    userId: t.Optional(t.Intersect([UserIdSchema, t.Unknown()])),
    sessionId: t.Intersect([StringTypeSchema, t.Unknown()]),
    eventList: t.Intersect([EventListSchema, t.Unknown()]),
  },
  { title: 'PutEventsRequest' },
)

export const PutItemsRequestSchema = t.Object(
  {
    datasetArn: t.Intersect([ArnSchema, t.Unknown()]),
    items: t.Intersect([ItemListSchema, t.Unknown()]),
  },
  { title: 'PutItemsRequest' },
)

export const UserListSchema = t.Array(UserSchema, { minItems: 1, maxItems: 10 })

export const PutUsersRequestSchema = t.Object(
  {
    datasetArn: t.Intersect([ArnSchema, t.Unknown()]),
    users: t.Intersect([UserListSchema, t.Unknown()]),
  },
  { title: 'PutUsersRequest' },
)

export const UserPropertiesSchema = t.String({ minLength: 1, maxLength: 4096 })
