import { resolver } from 'hono-openapi'
import * as z from 'zod'

export const CreateContactInMailingListSchema = z
  .object({
    email: z.string().exactOptional(),
    firstName: z.string().exactOptional(),
    lastName: z.string().exactOptional(),
    unsubscribed: z.boolean().exactOptional(),
  })
  .meta({ ref: 'CreateContactInMailingList' })

export type CreateContactInMailingList = z.infer<typeof CreateContactInMailingListSchema>

export const CreateDistributionLinksSchema = z
  .object({
    action: z.string().default('CreateDistribution').exactOptional(),
    description: z.string().exactOptional(),
    expirationDate: z
      .string()
      .meta({ examples: ['2021-01-21 00:00:00'] })
      .exactOptional(),
    linkType: z.string().exactOptional(),
    mailingListId: z.string().exactOptional(),
    surveyId: z.string().exactOptional(),
  })
  .meta({ ref: 'CreateDistributionLinks' })

export type CreateDistributionLinks = z.infer<typeof CreateDistributionLinksSchema>

export const DistributionsResponseSchema = z
  .object({
    meta: z
      .object({ httpStatus: z.string().exactOptional(), requestId: z.string().exactOptional() })
      .exactOptional(),
    result: z
      .object({
        elements: z
          .array(
            z.object({
              createdDate: z.string(),
              customHeaders: z.object({}),
              embeddedData: z.any(),
              headers: z.object({
                fromEmail: z.any().exactOptional(),
                fromName: z.any().exactOptional(),
                replyToEmail: z.any().exactOptional(),
              }),
              id: z.string(),
              message: z.object({
                libraryId: z.any().exactOptional(),
                messageId: z.any().exactOptional(),
                messageText: z.any().exactOptional(),
              }),
              modifiedDate: z.string(),
              organizationId: z.string(),
              ownerId: z.string(),
              parentDistributionId: z.any(),
              recipients: z.object({
                contactId: z.any().exactOptional(),
                libraryId: z.string().exactOptional(),
                mailingListId: z.string().exactOptional(),
                sampleId: z.any().exactOptional(),
              }),
              requestStatus: z.string(),
              requestType: z.string(),
              sendDate: z.string(),
              stats: z.object({
                blocked: z.int().exactOptional(),
                bounced: z.int().exactOptional(),
                complaints: z.int().exactOptional(),
                failed: z.int().exactOptional(),
                finished: z.int().exactOptional(),
                opened: z.int().exactOptional(),
                sent: z.int().exactOptional(),
                skipped: z.int().exactOptional(),
                started: z.int().exactOptional(),
              }),
              surveyLink: z.object({
                expirationDate: z.string().exactOptional(),
                linkType: z.string().exactOptional(),
                surveyId: z.string().exactOptional(),
              }),
            }),
          )
          .exactOptional(),
        nextPage: z.any().exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'DistributionsResponse' })

export type DistributionsResponse = z.infer<typeof DistributionsResponseSchema>

export const EventSubscriptionHookSchemaSchema = z
  .object({
    $content: z.string().default('x'),
    '$content-type': z.string().default('application/x-www-form-urlencoded'),
    $formdata: z.array(z.object({ key: z.string(), value: z.string() })).exactOptional(),
  })
  .meta({ ref: 'EventSubscriptionHookSchema' })

export type EventSubscriptionHookSchema = z.infer<typeof EventSubscriptionHookSchemaSchema>

export const EventSubscriptionsResponseSchema = z
  .object({
    meta: z
      .object({ httpStatus: z.string().exactOptional(), requestId: z.string().exactOptional() })
      .exactOptional(),
    result: z
      .object({
        meta: z.object({ httpStatus: z.string().exactOptional() }).exactOptional(),
        result: z.object({ id: z.string().exactOptional() }).exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'EventSubscriptionsResponse' })

export type EventSubscriptionsResponse = z.infer<typeof EventSubscriptionsResponseSchema>

export const RetrieveDistributionLinksResponseSchema = z
  .object({
    meta: z
      .object({ httpStatus: z.string().exactOptional(), requestId: z.string().exactOptional() })
      .exactOptional(),
    result: z
      .object({
        elements: z
          .array(
            z.object({
              contactId: z.string(),
              email: z.string(),
              exceededContactFrequency: z.boolean(),
              externalDataReference: z.any(),
              firstName: z.string(),
              lastName: z.string(),
              link: z.string(),
              linkExpiration: z.string(),
              status: z.string(),
              transactionId: z.any(),
              unsubscribed: z.boolean(),
            }),
          )
          .exactOptional(),
        nextPage: z.any().exactOptional(),
      })
      .exactOptional(),
  })
  .meta({ ref: 'RetrieveDistributionLinksResponse' })

export type RetrieveDistributionLinksResponse = z.infer<
  typeof RetrieveDistributionLinksResponseSchema
>

export const SubscribeToEventBodySchema = z
  .object({
    encrypt: z.boolean().exactOptional(),
    publicationUrl: z
      .string()
      .meta({ description: 'The internal publication URL - will be generated by PowerAutomate' }),
    topics: z
      .string()
      .default('surveyengine.completedResponse.<Insert SurveyID>')
      .meta({
        description:
          'The topics to subscribe to. Must follow the format surveyengine.completedResponse.[SurveyID]',
      }),
  })
  .meta({ ref: 'SubscribeToEventBody' })

export type SubscribeToEventBody = z.infer<typeof SubscribeToEventBodySchema>

export const SurveyResponseSchema = z.object({}).meta({ ref: 'SurveyResponse' })

export type SurveyResponse = z.infer<typeof SurveyResponseSchema>

export const ApiKeySecurityScheme = { in: 'header', name: 'X-API-TOKEN', type: 'apiKey' }

export const SubscribeToEventBodyRequestBody = {
  content: { 'application/json': { schema: resolver(SubscribeToEventBodySchema) } },
  description: 'This is the request body of the webhook',
  required: true,
}
