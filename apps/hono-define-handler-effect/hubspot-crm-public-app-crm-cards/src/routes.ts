import { defineHandler } from 'hono/factory'
import { Effect, Schema, SchemaTransformation } from 'effect'

export const ActionConfirmationBodySchema = Schema.Struct({
  cancelButtonLabel: Schema.String.annotate({
    description: 'The label for the button that cancels the action.',
    jsonSchemaExamples: [null],
  }),
  confirmButtonLabel: Schema.String.annotate({
    description: 'The label for the button that confirms the action.',
    jsonSchemaExamples: [null],
  }),
  prompt: Schema.String.annotate({
    description: 'The message displayed to the user to confirm the action.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type ActionConfirmationBody = Schema.Schema.Type<typeof ActionConfirmationBodySchema>

export const ActionHookActionBodySchema = Schema.Struct({
  confirmation: Schema.optionalKey(ActionConfirmationBodySchema),
  httpMethod: Schema.Literals([
    'CONNECT',
    'DELETE',
    'GET',
    'HEAD',
    'OPTIONS',
    'PATCH',
    'POST',
    'PUT',
    'TRACE',
  ]).annotate({
    description:
      'The HTTP method to be used when making the call, which can be set to GET, POST, PUT, DELETE, or PATCH. If using GET or DELETE',
    jsonSchemaExamples: [null],
  }),
  label: Schema.optionalKey(
    Schema.String.annotate({
      description: "The label for this property as you'd like it displayed to users.",
      jsonSchemaExamples: [null],
    }),
  ),
  propertyNamesIncluded: Schema.Array(
    Schema.String.annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description:
      'A list of property names that will be included on the action. See the documentation for more information',
    jsonSchemaExamples: [null],
  }),
  type: Schema.Literal('ACTION_HOOK')
    .pipe(Schema.withDecodingDefault(Effect.succeed('ACTION_HOOK')))
    .annotate({ description: 'The type of status.', jsonSchemaExamples: [null] }),
  url: Schema.String.annotate({
    description: 'The URL endpoint that will be called when the action is triggered.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type ActionHookActionBody = Schema.Schema.Type<typeof ActionHookActionBodySchema>

export const CardActionsSchema = Schema.Struct({
  baseUrls: Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
    description:
      "A list of URL prefixes that will be accepted for card action URLs. If your data fetch response includes an action URL that doesn't begin with one of these values, it will result in an error and the card will not be displayed.",
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type CardActions = Schema.Schema.Type<typeof CardActionsSchema>

export const CardAuditResponseSchema = Schema.Struct({
  actionType: Schema.Literals(['CREATE', 'DELETE', 'UPDATE']).annotate({
    description: 'The type of action performed, with possible values: CREATE, DELETE, UPDATE.',
    jsonSchemaExamples: [null],
  }),
  applicationId: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The ID of the application associated with the card.',
    jsonSchemaExamples: [null],
  }),
  authSource: Schema.Literals(['APP', 'EXTERNAL', 'INTERNAL']).annotate({
    description:
      'The source of authentication for the action, with possible values: APP, EXTERNAL, INTERNAL.',
    jsonSchemaExamples: [null],
  }),
  changedAt: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description: 'The timestamp indicating when the change occurred.',
      jsonSchemaExamples: [null],
    }),
  initiatingUserId: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The ID of the user who initiated the action.',
    jsonSchemaExamples: [null],
  }),
  objectTypeId: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({ description: 'The ID of the card.', jsonSchemaExamples: [null] }),
}).annotate({ jsonSchemaExamples: [null] })

export type CardAuditResponse = Schema.Schema.Type<typeof CardAuditResponseSchema>

export const DisplayOptionSchema = Schema.Struct({
  label: Schema.String.annotate({
    description: 'The text that will be displayed to users for this option.',
    jsonSchemaExamples: [null],
  }),
  name: Schema.String.annotate({
    description: 'JSON-friendly unique name for option.',
    jsonSchemaExamples: [null],
  }),
  type: Schema.Literals(['DANGER', 'DEFAULT', 'INFO', 'SUCCESS', 'WARNING']).annotate({
    description: 'The type of status.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type DisplayOption = Schema.Schema.Type<typeof DisplayOptionSchema>

export const CardDisplayPropertySchema = Schema.Struct({
  dataType: Schema.Literals([
    'BOOLEAN',
    'CURRENCY',
    'DATE',
    'DATETIME',
    'EMAIL',
    'LINK',
    'NUMERIC',
    'STATUS',
    'STRING',
  ]).annotate({
    description: 'Type of data represented by this property.',
    jsonSchemaExamples: [null],
  }),
  label: Schema.String.annotate({
    description: "The label for this property as you'd like it displayed to users.",
    jsonSchemaExamples: [null],
  }),
  name: Schema.String.annotate({
    description: 'An internal identifier for this property. This value must be unique TODO.',
    jsonSchemaExamples: [null],
  }),
  options: Schema.Array(DisplayOptionSchema).annotate({
    description:
      'An array of available options that can be displayed. Only used in when `dataType` is `STATUS`.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type CardDisplayProperty = Schema.Schema.Type<typeof CardDisplayPropertySchema>

export const CardDisplayBodySchema = Schema.Struct({
  properties: Schema.Array(CardDisplayPropertySchema).annotate({
    description:
      'Card display properties. These will will be rendered as "label : value" pairs in the card UI. See the [example card](#) in the overview docs for more details.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type CardDisplayBody = Schema.Schema.Type<typeof CardDisplayBodySchema>

export const CardObjectTypeBodySchema = Schema.Struct({
  name: Schema.Literals(['companies', 'contacts', 'deals', 'marketing_events', 'tickets']).annotate(
    {
      description: 'A CRM object type where this card should be displayed.',
      jsonSchemaExamples: [null],
    },
  ),
  propertiesToSend: Schema.Array(Schema.String.annotate({ jsonSchemaExamples: [null] })).annotate({
    description:
      "An array of properties that should be sent to this card's target URL when the data fetch request is made. Must be valid properties for the corresponding CRM object type.",
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type CardObjectTypeBody = Schema.Schema.Type<typeof CardObjectTypeBodySchema>

export const CardFetchBodySchema = Schema.Struct({
  cardType: Schema.Literals(['EXTERNAL', 'SERVERLESS']).annotate({
    description: 'A deprecated field to determine the type of card returned.',
    jsonSchemaExamples: [null],
  }),
  objectTypes: Schema.Array(CardObjectTypeBodySchema).annotate({
    description:
      'An array of CRM object types where this card should be displayed. HubSpot will call your data fetch URL whenever a user visits a record page of the types defined here.',
    jsonSchemaExamples: [null],
  }),
  serverlessFunction: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A deprecated field to specify serverless functionality with the card',
      jsonSchemaExamples: [null],
    }),
  ),
  targetUrl: Schema.String.annotate({
    description:
      'URL to a service endpoints that will respond with card details. HubSpot will call this endpoint each time a user visits a CRM record page where this card should be displayed.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type CardFetchBody = Schema.Schema.Type<typeof CardFetchBodySchema>

export const CardCreateRequestSchema = Schema.Struct({
  actions: CardActionsSchema,
  display: CardDisplayBodySchema,
  fetch: CardFetchBodySchema,
  title: Schema.String.annotate({
    description: 'The top-level title for this card. Displayed to users in the CRM UI.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type CardCreateRequest = Schema.Schema.Type<typeof CardCreateRequestSchema>

export const CardFetchBodyPatchSchema = Schema.Struct({
  cardType: Schema.optionalKey(
    Schema.Literals(['EXTERNAL', 'SERVERLESS']).annotate({
      description: 'A deprecated field to determine the type of card returned.',
      jsonSchemaExamples: [null],
    }),
  ),
  objectTypes: Schema.Array(CardObjectTypeBodySchema).annotate({
    description:
      'An array of CRM object types where this card should be displayed. HubSpot will call your target URL whenever a user visits a record page of the types defined here.',
    jsonSchemaExamples: [null],
  }),
  serverlessFunction: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A deprecated field to specify serverless functionality with the card',
      jsonSchemaExamples: [null],
    }),
  ),
  targetUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'URL to a service endpoint that will respond with details for this card. HubSpot will call this endpoint each time a user visits a CRM record page where this card should be displayed.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type CardFetchBodyPatch = Schema.Schema.Type<typeof CardFetchBodyPatchSchema>

export const CardMigrateViewsRequestSchema = Schema.Struct({
  allowDuplicateAppCardIds: Schema.Boolean.annotate({
    description:
      'A boolean flag indicating whether duplicate app card IDs are allowed during the migration process.',
    jsonSchemaExamples: [null],
  }),
  appCardId: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'The unique identifier for the new app card to which views will be migrated. This is an integer in int64 format.',
      jsonSchemaExamples: [null],
    }),
  helpdeskAppCardId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The unique identifier for the helpdesk app card, if applicable. This is an integer in int64 format.',
        jsonSchemaExamples: [null],
      }),
  ),
  legacyCrmCardId: Schema.Union([
    Schema.BigInt,
    Schema.Number.check(Schema.isInt()),
    Schema.String.check(Schema.isPattern(/^-?\d+$/)),
  ])
    .pipe(
      Schema.decodeTo(
        Schema.BigInt,
        SchemaTransformation.transform({
          decode: (input) => BigInt(input),
          encode: (output) => output,
        }),
      ),
    )
    .check(
      Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
    )
    .annotate({
      description:
        'The unique identifier for the legacy CRM card. This is an integer in int64 format.',
      jsonSchemaExamples: [null],
    }),
  tabAppCardId: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({ jsonSchemaExamples: [null] }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type CardMigrateViewsRequest = Schema.Schema.Type<typeof CardMigrateViewsRequestSchema>

export const CardMigrateViewsResponseSchema = Schema.Struct({
  endedAt: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'The timestamp for when the migration ended.',
        jsonSchemaExamples: [null],
      }),
  ),
  message: Schema.String.annotate({
    description: 'A human readable message describing the progress of the migration.',
    jsonSchemaExamples: [null],
  }),
  remainingPortalCount: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description:
          'The number of portals that remain to be swapped from the Legacy CRM Card to the App Card',
        jsonSchemaExamples: [null],
      }),
  ),
  startedAt: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'The timestamp for when the migration started.',
        jsonSchemaExamples: [null],
      }),
  ),
  totalPortalCount: Schema.optionalKey(
    Schema.Union([
      Schema.BigInt,
      Schema.Number.check(Schema.isInt()),
      Schema.String.check(Schema.isPattern(/^-?\d+$/)),
    ])
      .pipe(
        Schema.decodeTo(
          Schema.BigInt,
          SchemaTransformation.transform({
            decode: (input) => BigInt(input),
            encode: (output) => output,
          }),
        ),
      )
      .check(
        Schema.isBetweenBigInt({ minimum: -9223372036854775808n, maximum: 9223372036854775807n }),
      )
      .annotate({
        description: 'The total number of portals that have access to the Legacy CRM Card',
        jsonSchemaExamples: [null],
      }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type CardMigrateViewsResponse = Schema.Schema.Type<typeof CardMigrateViewsResponseSchema>

export const CardPatchRequestSchema = Schema.Struct({
  actions: Schema.optionalKey(CardActionsSchema),
  display: Schema.optionalKey(CardDisplayBodySchema),
  fetch: Schema.optionalKey(CardFetchBodyPatchSchema),
  title: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The top-level title for this card. Displayed to users in the CRM UI.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type CardPatchRequest = Schema.Schema.Type<typeof CardPatchRequestSchema>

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
      jsonSchemaExamples: ['{missingScopes=[scope1, scope2]}'],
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
}).annotate({
  description:
    'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
  jsonSchemaExamples: [null],
})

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
      jsonSchemaExamples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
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
  description:
    'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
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

export const IFrameActionBodySchema = Schema.Struct({
  height: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The height of the iframe in pixels.',
    jsonSchemaExamples: [null],
  }),
  label: Schema.optionalKey(
    Schema.String.annotate({
      description: "The label for this property as you'd like it displayed to users.",
      jsonSchemaExamples: [null],
    }),
  ),
  propertyNamesIncluded: Schema.Array(
    Schema.String.annotate({ jsonSchemaExamples: [null] }),
  ).annotate({
    description: 'A list of property names that will be included on the url of the iframe.',
    jsonSchemaExamples: [null],
  }),
  type: Schema.Literal('IFRAME')
    .pipe(Schema.withDecodingDefault(Effect.succeed('IFRAME')))
    .annotate({ description: 'The type of status.', jsonSchemaExamples: [null] }),
  url: Schema.String.annotate({
    description: 'The URL endpoint that will be loaded in the iframe when triggered.',
    jsonSchemaExamples: [null],
  }),
  width: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The width of the iframe in pixels.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type IFrameActionBody = Schema.Schema.Type<typeof IFrameActionBodySchema>

export const ObjectTokenSchema = Schema.Struct({
  dataType: Schema.optionalKey(
    Schema.Literals([
      'BOOLEAN',
      'CURRENCY',
      'DATE',
      'DATETIME',
      'EMAIL',
      'LINK',
      'NUMERIC',
      'STATUS',
      'STRING',
    ]).annotate({
      description: 'Type of data represented by this property.',
      jsonSchemaExamples: [null],
    }),
  ),
  label: Schema.optionalKey(
    Schema.String.annotate({
      description: "The label for this property as you'd like it displayed to users.",
      jsonSchemaExamples: [null],
    }),
  ),
  name: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An internal identifier for this property. This value must be unique TODO.',
      jsonSchemaExamples: [null],
    }),
  ),
  value: Schema.String.annotate({
    description: 'The value of the property',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type ObjectToken = Schema.Schema.Type<typeof ObjectTokenSchema>

export const IntegratorObjectResultSchema = Schema.Struct({
  actions: Schema.Array(
    Schema.Union([ActionHookActionBodySchema, IFrameActionBodySchema]).annotate({
      jsonSchemaExamples: [null],
    }),
  ).annotate({
    description:
      'A list of actions associated with the card, which can include action hooks, confirmation action hooks, or iframes.',
    jsonSchemaExamples: [null],
  }),
  id: Schema.String.annotate({
    description: 'The unique identifier for the card.',
    jsonSchemaExamples: [null],
  }),
  linkUrl: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A URL used on the title of the card',
      jsonSchemaExamples: [null],
    }),
  ),
  title: Schema.String.annotate({
    description: 'The top-level title for this card. Displayed to users in the CRM UI.',
    jsonSchemaExamples: [null],
  }),
  tokens: Schema.Array(ObjectTokenSchema).annotate({
    description: 'A collection of tokens representing specific properties related to the card.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type IntegratorObjectResult = Schema.Schema.Type<typeof IntegratorObjectResultSchema>

export const TopLevelActionsSchema = Schema.Struct({
  primary: Schema.optionalKey(
    Schema.Union([ActionHookActionBodySchema, IFrameActionBodySchema]).annotate({
      description:
        'Defines the primary action for a card, which can be either an action hook or an iframe.',
      jsonSchemaExamples: [null],
    }),
  ),
  secondary: Schema.Array(
    Schema.Union([ActionHookActionBodySchema, IFrameActionBodySchema]).annotate({
      jsonSchemaExamples: [null],
    }),
  ).annotate({
    description:
      'Specifies a list of secondary actions for a card, each of which can be an action hook or an iframe.',
    jsonSchemaExamples: [null],
  }),
  settings: Schema.optionalKey(IFrameActionBodySchema),
}).annotate({ jsonSchemaExamples: [null] })

export type TopLevelActions = Schema.Schema.Type<typeof TopLevelActionsSchema>

export const IntegratorCardPayloadResponseSchema = Schema.Struct({
  allItemsLinkUrl: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'URL to a page the integrator has built that displays all details for this card. This URL will be displayed to users under a `See more [x]` link if there are more than five items in your response, where `[x]` is the value of `itemLabel`.',
      jsonSchemaExamples: [null],
    }),
  ),
  cardLabel: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The label to be used for the `allItemsLinkUrl` link (e.g. 'See more tickets'). If not provided, this falls back to the card's title.",
      jsonSchemaExamples: [null],
    }),
  ),
  responseVersion: Schema.Literals(['v1', 'v3']).annotate({
    description: 'The number version of the response.',
    jsonSchemaExamples: [null],
  }),
  sections: Schema.Array(IntegratorObjectResultSchema).annotate({
    description: 'A list of up to five valid card sub categories.',
    jsonSchemaExamples: [null],
  }),
  topLevelActions: Schema.optionalKey(TopLevelActionsSchema),
  totalCount: Schema.Number.check(Schema.isInt32()).annotate({
    description: 'The total number of card properties that will be sent in this response.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type IntegratorCardPayloadResponse = Schema.Schema.Type<
  typeof IntegratorCardPayloadResponseSchema
>

export const PublicCardFetchBodySchema = Schema.Struct({
  objectTypes: Schema.Array(CardObjectTypeBodySchema).annotate({
    description:
      'An array of CRM object types where this card should be displayed. HubSpot will call your target URL whenever a user visits a record page of the types defined here.',
    jsonSchemaExamples: [null],
  }),
  targetUrl: Schema.String.annotate({
    description:
      'URL to a service endpoint that will respond with details for this card. HubSpot will call this endpoint each time a user visits a CRM record page where this card should be displayed.',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicCardFetchBody = Schema.Schema.Type<typeof PublicCardFetchBodySchema>

export const PublicCardResponseSchema = Schema.Struct({
  actions: CardActionsSchema,
  auditHistory: Schema.Array(CardAuditResponseSchema).annotate({
    description:
      'A list of actions performed on the card, including creation, deletion, and updates.',
    jsonSchemaExamples: [null],
  }),
  createdAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time when the card was created.',
      jsonSchemaExamples: [null],
    }),
  ),
  display: CardDisplayBodySchema,
  fetch: PublicCardFetchBodySchema,
  id: Schema.String.annotate({
    description: 'The unique id of the card.',
    jsonSchemaExamples: [null],
  }),
  title: Schema.String.annotate({
    description: 'The top-level title for this card. Displayed to users in the CRM UI.',
    jsonSchemaExamples: [null],
  }),
  updatedAt: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description: 'The date and time when the card was last updated.',
      jsonSchemaExamples: [null],
    }),
  ),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicCardResponse = Schema.Schema.Type<typeof PublicCardResponseSchema>

export const PublicCardListResponseSchema = Schema.Struct({
  results: Schema.Array(PublicCardResponseSchema).annotate({
    description: 'A list of card responses',
    jsonSchemaExamples: [null],
  }),
}).annotate({ jsonSchemaExamples: [null] })

export type PublicCardListResponse = Schema.Schema.Type<typeof PublicCardListResponseSchema>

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

export const ErrorResponse = {
  description: 'An error occurred.',
  content: { '*/*': { schema: ErrorSchema, example: null } },
}

export const getCrmExtensionsCardsDev202609SampleResponseHandler = defineHandler({
  response: Schema.toStandardSchemaV1(IntegratorCardPayloadResponseSchema),
})

export const getCrmExtensionsCardsDev202609AppIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      appId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(PublicCardListResponseSchema),
})

export const postCrmExtensionsCardsDev202609AppIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      appId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(CardCreateRequestSchema),
  response: Schema.toStandardSchemaV1(PublicCardResponseSchema),
})

export const postCrmExtensionsCardsDev202609AppIdViewsMigrateHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      appId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(CardMigrateViewsRequestSchema),
  response: Schema.toStandardSchemaV1(CardMigrateViewsResponseSchema),
})

export const getCrmExtensionsCardsDev202609AppIdCardIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      appId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .annotate({ jsonSchemaExamples: [null] }),
      cardId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
  response: Schema.toStandardSchemaV1(PublicCardResponseSchema),
})

export const deleteCrmExtensionsCardsDev202609AppIdCardIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      appId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .annotate({ jsonSchemaExamples: [null] }),
      cardId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
})

export const patchCrmExtensionsCardsDev202609AppIdCardIdHandler = defineHandler({
  param: Schema.toStandardSchemaV1(
    Schema.Struct({
      appId: Schema.String.check(Schema.isPattern(/^-?(?:0|[1-9]\d*)$/))
        .pipe(
          Schema.decodeTo(
            Schema.Finite,
            SchemaTransformation.transform({
              decode: (input) => Number(input),
              encode: (output) => String(output),
            }),
          ),
        )
        .check(Schema.isInt32())
        .annotate({ jsonSchemaExamples: [null] }),
      cardId: Schema.String.annotate({ jsonSchemaExamples: [null] }),
    }),
  ),
  json: Schema.toStandardSchemaV1(CardPatchRequestSchema),
  response: Schema.toStandardSchemaV1(PublicCardResponseSchema),
})
