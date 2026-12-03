import { resolver } from 'hono-openapi'
import * as v from 'valibot'

export const CreateContactInMailingListSchema = v.pipe(
  v.partial(
    v.object({
      email: v.string(),
      firstName: v.string(),
      lastName: v.string(),
      unsubscribed: v.boolean(),
    }),
  ),
  v.metadata({ ref: 'CreateContactInMailingList' }),
)

export type CreateContactInMailingList = v.InferOutput<typeof CreateContactInMailingListSchema>

export const CreateDistributionLinksSchema = v.pipe(
  v.object({
    action: v.optional(v.string(), 'CreateDistribution'),
    description: v.optional(v.string()),
    expirationDate: v.optional(
      v.pipe(v.string(), v.metadata({ examples: ['2021-01-21 00:00:00'] })),
    ),
    linkType: v.optional(v.string()),
    mailingListId: v.optional(v.string()),
    surveyId: v.optional(v.string()),
  }),
  v.metadata({ ref: 'CreateDistributionLinks' }),
)

export type CreateDistributionLinks = v.InferOutput<typeof CreateDistributionLinksSchema>

export const DistributionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      meta: v.partial(v.object({ httpStatus: v.string(), requestId: v.string() })),
      result: v.partial(
        v.object({
          elements: v.array(
            v.object({
              createdDate: v.string(),
              customHeaders: v.partial(v.object({})),
              embeddedData: v.any(),
              headers: v.partial(
                v.object({ fromEmail: v.any(), fromName: v.any(), replyToEmail: v.any() }),
              ),
              id: v.string(),
              message: v.partial(
                v.object({ libraryId: v.any(), messageId: v.any(), messageText: v.any() }),
              ),
              modifiedDate: v.string(),
              organizationId: v.string(),
              ownerId: v.string(),
              parentDistributionId: v.any(),
              recipients: v.partial(
                v.object({
                  contactId: v.any(),
                  libraryId: v.string(),
                  mailingListId: v.string(),
                  sampleId: v.any(),
                }),
              ),
              requestStatus: v.string(),
              requestType: v.string(),
              sendDate: v.string(),
              stats: v.partial(
                v.object({
                  blocked: v.pipe(v.number(), v.integer()),
                  bounced: v.pipe(v.number(), v.integer()),
                  complaints: v.pipe(v.number(), v.integer()),
                  failed: v.pipe(v.number(), v.integer()),
                  finished: v.pipe(v.number(), v.integer()),
                  opened: v.pipe(v.number(), v.integer()),
                  sent: v.pipe(v.number(), v.integer()),
                  skipped: v.pipe(v.number(), v.integer()),
                  started: v.pipe(v.number(), v.integer()),
                }),
              ),
              surveyLink: v.partial(
                v.object({
                  expirationDate: v.string(),
                  linkType: v.string(),
                  surveyId: v.string(),
                }),
              ),
            }),
          ),
          nextPage: v.any(),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'DistributionsResponse' }),
)

export type DistributionsResponse = v.InferOutput<typeof DistributionsResponseSchema>

export const EventSubscriptionHookSchemaSchema = v.pipe(
  v.object({
    $content: v.optional(v.string(), 'x'),
    '$content-type': v.optional(v.string(), 'application/x-www-form-urlencoded'),
    $formdata: v.optional(v.array(v.object({ key: v.string(), value: v.string() }))),
  }),
  v.metadata({ ref: 'EventSubscriptionHookSchema' }),
)

export type EventSubscriptionHookSchema = v.InferOutput<typeof EventSubscriptionHookSchemaSchema>

export const EventSubscriptionsResponseSchema = v.pipe(
  v.partial(
    v.object({
      meta: v.partial(v.object({ httpStatus: v.string(), requestId: v.string() })),
      result: v.partial(
        v.object({
          meta: v.partial(v.object({ httpStatus: v.string() })),
          result: v.partial(v.object({ id: v.string() })),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'EventSubscriptionsResponse' }),
)

export type EventSubscriptionsResponse = v.InferOutput<typeof EventSubscriptionsResponseSchema>

export const RetrieveDistributionLinksResponseSchema = v.pipe(
  v.partial(
    v.object({
      meta: v.partial(v.object({ httpStatus: v.string(), requestId: v.string() })),
      result: v.partial(
        v.object({
          elements: v.array(
            v.object({
              contactId: v.string(),
              email: v.string(),
              exceededContactFrequency: v.boolean(),
              externalDataReference: v.any(),
              firstName: v.string(),
              lastName: v.string(),
              link: v.string(),
              linkExpiration: v.string(),
              status: v.string(),
              transactionId: v.any(),
              unsubscribed: v.boolean(),
            }),
          ),
          nextPage: v.any(),
        }),
      ),
    }),
  ),
  v.metadata({ ref: 'RetrieveDistributionLinksResponse' }),
)

export type RetrieveDistributionLinksResponse = v.InferOutput<
  typeof RetrieveDistributionLinksResponseSchema
>

export const SubscribeToEventBodySchema = v.pipe(
  v.object({
    encrypt: v.optional(v.boolean()),
    publicationUrl: v.pipe(
      v.string(),
      v.description('The internal publication URL - will be generated by PowerAutomate'),
    ),
    topics: v.pipe(
      v.optional(v.string(), 'surveyengine.completedResponse.<Insert SurveyID>'),
      v.description(
        'The topics to subscribe to. Must follow the format surveyengine.completedResponse.[SurveyID]',
      ),
    ),
  }),
  v.metadata({ ref: 'SubscribeToEventBody' }),
)

export type SubscribeToEventBody = v.InferOutput<typeof SubscribeToEventBodySchema>

export const SurveyResponseSchema = v.pipe(
  v.partial(v.object({})),
  v.metadata({ ref: 'SurveyResponse' }),
)

export type SurveyResponse = v.InferOutput<typeof SurveyResponseSchema>

export const ApiKeySecurityScheme = { in: 'header', name: 'X-API-TOKEN', type: 'apiKey' }

export const SubscribeToEventBodyRequestBody = {
  content: { 'application/json': { schema: resolver(SubscribeToEventBodySchema) } },
  description: 'This is the request body of the webhook',
  required: true,
}
