import { defineHandler } from 'hono/factory'
import { Schema } from 'effect'

export const ErrorDetailSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The status code associated with the error detail',
      jsonSchemaExamples: [null],
    }),
  ),
  context: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
        jsonSchemaExamples: [null],
      }),
    ).annotate({
      description: 'Context about the error condition',
      jsonSchemaExamples: [{ missingScopes: ['scope1', 'scope2'] }],
    }),
  ),
  in: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The name of the field or parameter in which the error was found.',
      jsonSchemaExamples: [null],
    }),
  ),
  message: Schema.String.annotate({
    description:
      'A human readable message describing the error along with remediation steps where appropriate',
    jsonSchemaExamples: [null],
  }),
  subCategory: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A specific category that contains more specific detail about the error',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type ErrorDetail = Schema.Schema.Type<typeof ErrorDetailSchema>

export const ErrorSchema = Schema.Struct({
  category: Schema.String.annotate({
    description: 'The error category',
    jsonSchemaExamples: [null],
  }),
  context: Schema.optionalKey(
    Schema.Record(
      Schema.String,
      Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
        jsonSchemaExamples: [null],
      }),
    ).annotate({
      description: 'Context about the error condition',
      jsonSchemaExamples: [
        { invalidPropertyName: ['propertyValue'], missingScopes: ['scope1', 'scope2'] },
      ],
    }),
  ),
  correlationId: Schema.String.check(Schema.isUUID()).annotate({
    description:
      'A unique identifier for the request. Include this value with any error reports or support tickets',
    jsonSchemaExamples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'],
  }),
  errors: Schema.optionalKey(
    Schema.Array(ErrorDetailSchema).annotate({
      description: 'further information about the error',
      jsonSchemaExamples: [null],
    }),
  ),
  links: Schema.optionalKey(
    Schema.Record(Schema.String, Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
      description:
        'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
      jsonSchemaExamples: [null],
    }),
  ),
  message: Schema.String.annotate({
    description:
      'A human readable message describing the error along with remediation steps where appropriate',
    jsonSchemaExamples: ['An error occurred'],
  }),
  subCategory: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A specific category that contains more specific detail about the error',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({
  jsonSchemaExamples: [
    {
      message: 'Invalid input (details will vary based on the error)',
      correlationId: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
      category: 'VALIDATION_ERROR',
      links: { 'knowledge-base': 'https://www.hubspot.com/products/service/knowledge-base' },
    },
  ],
})

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const TestListWidgetResponseSchema = Schema.Struct({
  widgets: Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type TestListWidgetResponse = Schema.Schema.Type<typeof TestListWidgetResponseSchema>

export const DeveloperHapikeySecurityScheme = { type: 'apiKey', name: 'hapikey', in: 'query' }
export const Oauth2SecurityScheme = {
  type: 'oauth2',
  flows: {
    authorizationCode: {
      authorizationUrl: 'https://app.hubspot.com/oauth/authorize',
      tokenUrl: 'https://api.hubapi.com/oauth/v1/token',
      scopes: {},
    },
  },
}
export const PrivateAppsSecurityScheme = { type: 'apiKey', name: 'private-app', in: 'header' }
export const PrivateAppsLegacySecurityScheme = {
  type: 'apiKey',
  name: 'private-app-legacy',
  in: 'header',
}

export const ErrorResponse = {
  description: 'An error occurred.',
  content: { '*/*': { schema: ErrorSchema, example: null } },
}

export const getPublicApiVersioningTest202609WidgetsHandler = defineHandler({
  response: Schema.toStandardSchemaV1(TestListWidgetResponseSchema),
})

export const postPublicApiVersioningTest202609WidgetsHandler = defineHandler({
  json: Schema.toStandardSchemaV1(Schema.String.annotate({ jsonSchemaExamples: [null] })),
  response: Schema.toStandardSchemaV1(Schema.String.annotate({ jsonSchemaExamples: [null] })),
})

export const getPublicApiVersioningTest202609WidgetsWidgetIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ widgetId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
  response: Schema.toStandardSchemaV1(Schema.String.annotate({ jsonSchemaExamples: [null] })),
})

export const putPublicApiVersioningTest202609WidgetsWidgetIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ widgetId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
  json: Schema.toStandardSchemaV1(Schema.String.annotate({ jsonSchemaExamples: [null] })),
  response: Schema.toStandardSchemaV1(Schema.String.annotate({ jsonSchemaExamples: [null] })),
})

export const deletePublicApiVersioningTest202609WidgetsWidgetIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({ widgetId: Schema.String.annotate({ jsonSchemaExamples: [null] }) }),
  ),
})
