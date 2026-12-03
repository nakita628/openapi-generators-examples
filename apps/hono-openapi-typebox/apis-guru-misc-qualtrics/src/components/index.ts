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

export const CreateContactInMailingListSchema = Type.Object(
  {
    email: Type.Optional(Type.String()),
    firstName: Type.Optional(Type.String()),
    lastName: Type.Optional(Type.String()),
    unsubscribed: Type.Optional(Type.Boolean()),
  },
  { ref: 'CreateContactInMailingList' },
)

export type CreateContactInMailingList = Static<typeof CreateContactInMailingListSchema>

export const CreateDistributionLinksSchema = Type.Object(
  {
    action: Type.Optional(Type.String({ default: 'CreateDistribution' })),
    description: Type.Optional(Type.String()),
    expirationDate: Type.Optional(Type.String({ examples: ['2021-01-21 00:00:00'] })),
    linkType: Type.Optional(Type.String()),
    mailingListId: Type.Optional(Type.String()),
    surveyId: Type.Optional(Type.String()),
  },
  { ref: 'CreateDistributionLinks' },
)

export type CreateDistributionLinks = Static<typeof CreateDistributionLinksSchema>

export const DistributionsResponseSchema = Type.Object(
  {
    meta: Type.Optional(
      Type.Object({
        httpStatus: Type.Optional(Type.String()),
        requestId: Type.Optional(Type.String()),
      }),
    ),
    result: Type.Optional(
      Type.Object({
        elements: Type.Optional(
          Type.Array(
            Type.Object({
              createdDate: Type.String(),
              customHeaders: Type.Object({}),
              embeddedData: Type.Any(),
              headers: Type.Object({
                fromEmail: Type.Optional(Type.Any()),
                fromName: Type.Optional(Type.Any()),
                replyToEmail: Type.Optional(Type.Any()),
              }),
              id: Type.String(),
              message: Type.Object({
                libraryId: Type.Optional(Type.Any()),
                messageId: Type.Optional(Type.Any()),
                messageText: Type.Optional(Type.Any()),
              }),
              modifiedDate: Type.String(),
              organizationId: Type.String(),
              ownerId: Type.String(),
              parentDistributionId: Type.Any(),
              recipients: Type.Object({
                contactId: Type.Optional(Type.Any()),
                libraryId: Type.Optional(Type.String()),
                mailingListId: Type.Optional(Type.String()),
                sampleId: Type.Optional(Type.Any()),
              }),
              requestStatus: Type.String(),
              requestType: Type.String(),
              sendDate: Type.String(),
              stats: Type.Object({
                blocked: Type.Optional(Type.Integer()),
                bounced: Type.Optional(Type.Integer()),
                complaints: Type.Optional(Type.Integer()),
                failed: Type.Optional(Type.Integer()),
                finished: Type.Optional(Type.Integer()),
                opened: Type.Optional(Type.Integer()),
                sent: Type.Optional(Type.Integer()),
                skipped: Type.Optional(Type.Integer()),
                started: Type.Optional(Type.Integer()),
              }),
              surveyLink: Type.Object({
                expirationDate: Type.Optional(Type.String()),
                linkType: Type.Optional(Type.String()),
                surveyId: Type.Optional(Type.String()),
              }),
            }),
          ),
        ),
        nextPage: Type.Optional(Type.Any()),
      }),
    ),
  },
  { ref: 'DistributionsResponse' },
)

export type DistributionsResponse = Static<typeof DistributionsResponseSchema>

export const EventSubscriptionHookSchemaSchema = Type.Object(
  {
    $content: Type.Optional(Type.String({ default: 'x' })),
    '$content-type': Type.Optional(Type.String({ default: 'application/x-www-form-urlencoded' })),
    $formdata: Type.Optional(Type.Array(Type.Object({ key: Type.String(), value: Type.String() }))),
  },
  { ref: 'EventSubscriptionHookSchema' },
)

export type EventSubscriptionHookSchema = Static<typeof EventSubscriptionHookSchemaSchema>

export const EventSubscriptionsResponseSchema = Type.Object(
  {
    meta: Type.Optional(
      Type.Object({
        httpStatus: Type.Optional(Type.String()),
        requestId: Type.Optional(Type.String()),
      }),
    ),
    result: Type.Optional(
      Type.Object({
        meta: Type.Optional(Type.Object({ httpStatus: Type.Optional(Type.String()) })),
        result: Type.Optional(Type.Object({ id: Type.Optional(Type.String()) })),
      }),
    ),
  },
  { ref: 'EventSubscriptionsResponse' },
)

export type EventSubscriptionsResponse = Static<typeof EventSubscriptionsResponseSchema>

export const RetrieveDistributionLinksResponseSchema = Type.Object(
  {
    meta: Type.Optional(
      Type.Object({
        httpStatus: Type.Optional(Type.String()),
        requestId: Type.Optional(Type.String()),
      }),
    ),
    result: Type.Optional(
      Type.Object({
        elements: Type.Optional(
          Type.Array(
            Type.Object({
              contactId: Type.String(),
              email: Type.String(),
              exceededContactFrequency: Type.Boolean(),
              externalDataReference: Type.Any(),
              firstName: Type.String(),
              lastName: Type.String(),
              link: Type.String(),
              linkExpiration: Type.String(),
              status: Type.String(),
              transactionId: Type.Any(),
              unsubscribed: Type.Boolean(),
            }),
          ),
        ),
        nextPage: Type.Optional(Type.Any()),
      }),
    ),
  },
  { ref: 'RetrieveDistributionLinksResponse' },
)

export type RetrieveDistributionLinksResponse = Static<
  typeof RetrieveDistributionLinksResponseSchema
>

export const SubscribeToEventBodySchema = Type.Object(
  {
    encrypt: Type.Optional(Type.Boolean()),
    publicationUrl: Type.String({
      description: 'The internal publication URL - will be generated by PowerAutomate',
    }),
    topics: Type.Optional(
      Type.String({
        description:
          'The topics to subscribe to. Must follow the format surveyengine.completedResponse.[SurveyID]',
        default: 'surveyengine.completedResponse.<Insert SurveyID>',
      }),
    ),
  },
  { ref: 'SubscribeToEventBody' },
)

export type SubscribeToEventBody = Static<typeof SubscribeToEventBodySchema>

export const SurveyResponseSchema = Type.Object({}, { ref: 'SurveyResponse' })

export type SurveyResponse = Static<typeof SurveyResponseSchema>

export const ApiKeySecurityScheme = { in: 'header', name: 'X-API-TOKEN', type: 'apiKey' }

export const SubscribeToEventBodyRequestBody = {
  content: {
    'application/json': { schema: resolver(toStandardSchemaV1(SubscribeToEventBodySchema)) },
  },
  description: 'This is the request body of the webhook',
  required: true,
}
