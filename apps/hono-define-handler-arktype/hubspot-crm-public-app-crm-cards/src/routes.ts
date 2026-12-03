import { defineHandler } from 'hono/factory'
import { type } from 'arktype'

export const ActionConfirmationBodySchema = type({
  cancelButtonLabel: type('string').describe('The label for the button that cancels the action.'),
  confirmButtonLabel: type('string').describe('The label for the button that confirms the action.'),
  prompt: type('string').describe('The message displayed to the user to confirm the action.'),
})

export type ActionConfirmationBody = typeof ActionConfirmationBodySchema.infer

export const ActionHookActionBodySchema = type({
  'confirmation?': ActionConfirmationBodySchema,
  httpMethod: type(
    "'CONNECT' | 'DELETE' | 'GET' | 'HEAD' | 'OPTIONS' | 'PATCH' | 'POST' | 'PUT' | 'TRACE'",
  ).describe(
    'The HTTP method to be used when making the call, which can be set to GET, POST, PUT, DELETE, or PATCH. If using GET or DELETE',
  ),
  'label?': type('string').describe(
    "The label for this property as you'd like it displayed to users.",
  ),
  propertyNamesIncluded: type('string[]').describe(
    'A list of property names that will be included on the action. See the documentation for more information',
  ),
  type: type("'ACTION_HOOK'").describe('The type of status.'),
  url: type('string').describe(
    'The URL endpoint that will be called when the action is triggered.',
  ),
})

export type ActionHookActionBody = typeof ActionHookActionBodySchema.infer

export const CardActionsSchema = type({
  baseUrls: type('string[]').describe(
    "A list of URL prefixes that will be accepted for card action URLs. If your data fetch response includes an action URL that doesn't begin with one of these values, it will result in an error and the card will not be displayed.",
  ),
})

export type CardActions = typeof CardActionsSchema.infer

export const CardAuditResponseSchema = type({
  actionType: type("'CREATE' | 'DELETE' | 'UPDATE'").describe(
    'The type of action performed, with possible values: CREATE, DELETE, UPDATE.',
  ),
  applicationId: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The ID of the application associated with the card.',
  ),
  authSource: type("'APP' | 'EXTERNAL' | 'INTERNAL'").describe(
    'The source of authentication for the action, with possible values: APP, EXTERNAL, INTERNAL.',
  ),
  changedAt: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The timestamp indicating when the change occurred.'),
  initiatingUserId: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The ID of the user who initiated the action.',
  ),
  objectTypeId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The ID of the card.'),
})

export type CardAuditResponse = typeof CardAuditResponseSchema.infer

export const DisplayOptionSchema = type({
  label: type('string').describe('The text that will be displayed to users for this option.'),
  name: type('string').describe('JSON-friendly unique name for option.'),
  type: type("'DANGER' | 'DEFAULT' | 'INFO' | 'SUCCESS' | 'WARNING'").describe(
    'The type of status.',
  ),
})

export type DisplayOption = typeof DisplayOptionSchema.infer

export const CardDisplayPropertySchema = type({
  dataType: type(
    "'BOOLEAN' | 'CURRENCY' | 'DATE' | 'DATETIME' | 'EMAIL' | 'LINK' | 'NUMERIC' | 'STATUS' | 'STRING'",
  ).describe('Type of data represented by this property.'),
  label: type('string').describe(
    "The label for this property as you'd like it displayed to users.",
  ),
  name: type('string').describe(
    'An internal identifier for this property. This value must be unique TODO.',
  ),
  options: type(DisplayOptionSchema)
    .array()
    .describe(
      'An array of available options that can be displayed. Only used in when `dataType` is `STATUS`.',
    ),
})

export type CardDisplayProperty = typeof CardDisplayPropertySchema.infer

export const CardDisplayBodySchema = type({
  properties: type(CardDisplayPropertySchema)
    .array()
    .describe(
      'Card display properties. These will will be rendered as "label : value" pairs in the card UI. See the [example card](#) in the overview docs for more details.',
    ),
})

export type CardDisplayBody = typeof CardDisplayBodySchema.infer

export const CardObjectTypeBodySchema = type({
  name: type("'companies' | 'contacts' | 'deals' | 'marketing_events' | 'tickets'").describe(
    'A CRM object type where this card should be displayed.',
  ),
  propertiesToSend: type('string[]').describe(
    "An array of properties that should be sent to this card's target URL when the data fetch request is made. Must be valid properties for the corresponding CRM object type.",
  ),
})

export type CardObjectTypeBody = typeof CardObjectTypeBodySchema.infer

export const CardFetchBodySchema = type({
  cardType: type("'EXTERNAL' | 'SERVERLESS'").describe(
    'A deprecated field to determine the type of card returned.',
  ),
  objectTypes: type(CardObjectTypeBodySchema)
    .array()
    .describe(
      'An array of CRM object types where this card should be displayed. HubSpot will call your data fetch URL whenever a user visits a record page of the types defined here.',
    ),
  'serverlessFunction?': type('string').describe(
    'A deprecated field to specify serverless functionality with the card',
  ),
  targetUrl: type('string').describe(
    'URL to a service endpoints that will respond with card details. HubSpot will call this endpoint each time a user visits a CRM record page where this card should be displayed.',
  ),
})

export type CardFetchBody = typeof CardFetchBodySchema.infer

export const CardCreateRequestSchema = type({
  actions: CardActionsSchema,
  display: CardDisplayBodySchema,
  fetch: CardFetchBodySchema,
  title: type('string').describe(
    'The top-level title for this card. Displayed to users in the CRM UI.',
  ),
})

export type CardCreateRequest = typeof CardCreateRequestSchema.infer

export const CardFetchBodyPatchSchema = type({
  'cardType?': type("'EXTERNAL' | 'SERVERLESS'").describe(
    'A deprecated field to determine the type of card returned.',
  ),
  objectTypes: type(CardObjectTypeBodySchema)
    .array()
    .describe(
      'An array of CRM object types where this card should be displayed. HubSpot will call your target URL whenever a user visits a record page of the types defined here.',
    ),
  'serverlessFunction?': type('string').describe(
    'A deprecated field to specify serverless functionality with the card',
  ),
  'targetUrl?': type('string').describe(
    'URL to a service endpoint that will respond with details for this card. HubSpot will call this endpoint each time a user visits a CRM record page where this card should be displayed.',
  ),
})

export type CardFetchBodyPatch = typeof CardFetchBodyPatchSchema.infer

export const CardMigrateViewsRequestSchema = type({
  allowDuplicateAppCardIds: type('boolean').describe(
    'A boolean flag indicating whether duplicate app card IDs are allowed during the migration process.',
  ),
  appCardId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The unique identifier for the new app card to which views will be migrated. This is an integer in int64 format.',
    ),
  'helpdeskAppCardId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The unique identifier for the helpdesk app card, if applicable. This is an integer in int64 format.',
    ),
  legacyCrmCardId: type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The unique identifier for the legacy CRM card. This is an integer in int64 format.'),
  'tabAppCardId?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    ),
})

export type CardMigrateViewsRequest = typeof CardMigrateViewsRequestSchema.infer

export const CardMigrateViewsResponseSchema = type({
  'endedAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The timestamp for when the migration ended.'),
  message: type('string').describe(
    'A human readable message describing the progress of the migration.',
  ),
  'remainingPortalCount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe(
      'The number of portals that remain to be swapped from the Legacy CRM Card to the App Card',
    ),
  'startedAt?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The timestamp for when the migration started.'),
  'totalPortalCount?': type('bigint | number.integer')
    .or(/^-?\d+$/)
    .pipe((data) => BigInt(data))
    .narrow(
      (data, ctx) =>
        (data >= -9223372036854775808n && data <= 9223372036854775807n) || ctx.mustBe('an int64'),
    )
    .describe('The total number of portals that have access to the Legacy CRM Card'),
})

export type CardMigrateViewsResponse = typeof CardMigrateViewsResponseSchema.infer

export const CardPatchRequestSchema = type({
  'actions?': CardActionsSchema,
  'display?': CardDisplayBodySchema,
  'fetch?': CardFetchBodyPatchSchema,
  'title?': type('string').describe(
    'The top-level title for this card. Displayed to users in the CRM UI.',
  ),
})

export type CardPatchRequest = typeof CardPatchRequestSchema.infer

export const ErrorDetailSchema = type({
  'code?': type('string').describe('The status code associated with the error detail'),
  'context?': type({ '[string]': 'string[]' }).describe('Context about the error condition'),
  'in?': type('string').describe(
    'The name of the field or parameter in which the error was found.',
  ),
  message: type('string').describe(
    'A human readable message describing the error along with remediation steps where appropriate',
  ),
  'subCategory?': type('string').describe(
    'A specific category that contains more specific detail about the error',
  ),
}).describe(
  'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
)

export type ErrorDetail = typeof ErrorDetailSchema.infer

export const ErrorSchema = type({
  category: type('string').describe('The error category'),
  'context?': type({ '[string]': 'string[]' }).describe('Context about the error condition'),
  correlationId: type('string.uuid').describe(
    'A unique identifier for the request. Include this value with any error reports or support tickets',
  ),
  'errors?': type(ErrorDetailSchema).array().describe('further information about the error'),
  'links?': type({ '[string]': 'string' }).describe(
    'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
  ),
  message: type('string').describe(
    'A human readable message describing the error along with remediation steps where appropriate',
  ),
  'subCategory?': type('string').describe(
    'A specific category that contains more specific detail about the error',
  ),
}).describe(
  'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
)

export type Error = typeof ErrorSchema.infer

export const IFrameActionBodySchema = type({
  height: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The height of the iframe in pixels.',
  ),
  'label?': type('string').describe(
    "The label for this property as you'd like it displayed to users.",
  ),
  propertyNamesIncluded: type('string[]').describe(
    'A list of property names that will be included on the url of the iframe.',
  ),
  type: type("'IFRAME'").describe('The type of status.'),
  url: type('string').describe(
    'The URL endpoint that will be loaded in the iframe when triggered.',
  ),
  width: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The width of the iframe in pixels.',
  ),
})

export type IFrameActionBody = typeof IFrameActionBodySchema.infer

export const ObjectTokenSchema = type({
  'dataType?': type(
    "'BOOLEAN' | 'CURRENCY' | 'DATE' | 'DATETIME' | 'EMAIL' | 'LINK' | 'NUMERIC' | 'STATUS' | 'STRING'",
  ).describe('Type of data represented by this property.'),
  'label?': type('string').describe(
    "The label for this property as you'd like it displayed to users.",
  ),
  'name?': type('string').describe(
    'An internal identifier for this property. This value must be unique TODO.',
  ),
  value: type('string').describe('The value of the property'),
})

export type ObjectToken = typeof ObjectTokenSchema.infer

export const IntegratorObjectResultSchema = type({
  actions: type(type(ActionHookActionBodySchema).or(IFrameActionBodySchema))
    .array()
    .describe(
      'A list of actions associated with the card, which can include action hooks, confirmation action hooks, or iframes.',
    ),
  id: type('string').describe('The unique identifier for the card.'),
  'linkUrl?': type('string').describe('A URL used on the title of the card'),
  title: type('string').describe(
    'The top-level title for this card. Displayed to users in the CRM UI.',
  ),
  tokens: type(ObjectTokenSchema)
    .array()
    .describe('A collection of tokens representing specific properties related to the card.'),
})

export type IntegratorObjectResult = typeof IntegratorObjectResultSchema.infer

export const TopLevelActionsSchema = type({
  'primary?': type(ActionHookActionBodySchema)
    .or(IFrameActionBodySchema)
    .describe(
      'Defines the primary action for a card, which can be either an action hook or an iframe.',
    ),
  secondary: type(type(ActionHookActionBodySchema).or(IFrameActionBodySchema))
    .array()
    .describe(
      'Specifies a list of secondary actions for a card, each of which can be an action hook or an iframe.',
    ),
  'settings?': IFrameActionBodySchema,
})

export type TopLevelActions = typeof TopLevelActionsSchema.infer

export const IntegratorCardPayloadResponseSchema = type({
  'allItemsLinkUrl?': type('string').describe(
    'URL to a page the integrator has built that displays all details for this card. This URL will be displayed to users under a `See more [x]` link if there are more than five items in your response, where `[x]` is the value of `itemLabel`.',
  ),
  'cardLabel?': type('string').describe(
    "The label to be used for the `allItemsLinkUrl` link (e.g. 'See more tickets'). If not provided, this falls back to the card's title.",
  ),
  responseVersion: type("'v1' | 'v3'").describe('The number version of the response.'),
  sections: type(IntegratorObjectResultSchema)
    .array()
    .describe('A list of up to five valid card sub categories.'),
  'topLevelActions?': TopLevelActionsSchema,
  totalCount: type('number.integer >= -2147483648 & number.integer <= 2147483647').describe(
    'The total number of card properties that will be sent in this response.',
  ),
})

export type IntegratorCardPayloadResponse = typeof IntegratorCardPayloadResponseSchema.infer

export const PublicCardFetchBodySchema = type({
  objectTypes: type(CardObjectTypeBodySchema)
    .array()
    .describe(
      'An array of CRM object types where this card should be displayed. HubSpot will call your target URL whenever a user visits a record page of the types defined here.',
    ),
  targetUrl: type('string').describe(
    'URL to a service endpoint that will respond with details for this card. HubSpot will call this endpoint each time a user visits a CRM record page where this card should be displayed.',
  ),
})

export type PublicCardFetchBody = typeof PublicCardFetchBodySchema.infer

export const PublicCardResponseSchema = type({
  actions: CardActionsSchema,
  auditHistory: type(CardAuditResponseSchema)
    .array()
    .describe(
      'A list of actions performed on the card, including creation, deletion, and updates.',
    ),
  'createdAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the card was created.'),
  display: CardDisplayBodySchema,
  fetch: PublicCardFetchBodySchema,
  id: type('string').describe('The unique id of the card.'),
  title: type('string').describe(
    'The top-level title for this card. Displayed to users in the CRM UI.',
  ),
  'updatedAt?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time when the card was last updated.'),
})

export type PublicCardResponse = typeof PublicCardResponseSchema.infer

export const PublicCardListResponseSchema = type({
  results: type(PublicCardResponseSchema).array().describe('A list of card responses'),
})

export type PublicCardListResponse = typeof PublicCardListResponseSchema.infer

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
  response: { '~standard': IntegratorCardPayloadResponseSchema['~standard'] },
})

export const getCrmExtensionsCardsDev202609AppIdHandler = defineHandler({
  param: {
    '~standard': type({
      appId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  response: { '~standard': PublicCardListResponseSchema['~standard'] },
})

export const postCrmExtensionsCardsDev202609AppIdHandler = defineHandler({
  param: {
    '~standard': type({
      appId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: { '~standard': CardCreateRequestSchema['~standard'] },
  response: { '~standard': PublicCardResponseSchema['~standard'] },
})

export const postCrmExtensionsCardsDev202609AppIdViewsMigrateHandler = defineHandler({
  param: {
    '~standard': type({
      appId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
    })['~standard'],
  },
  json: { '~standard': CardMigrateViewsRequestSchema['~standard'] },
  response: { '~standard': CardMigrateViewsResponseSchema['~standard'] },
})

export const getCrmExtensionsCardsDev202609AppIdCardIdHandler = defineHandler({
  param: {
    '~standard': type({
      appId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      cardId: 'string',
    })['~standard'],
  },
  response: { '~standard': PublicCardResponseSchema['~standard'] },
})

export const deleteCrmExtensionsCardsDev202609AppIdCardIdHandler = defineHandler({
  param: {
    '~standard': type({
      appId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      cardId: 'string',
    })['~standard'],
  },
})

export const patchCrmExtensionsCardsDev202609AppIdCardIdHandler = defineHandler({
  param: {
    '~standard': type({
      appId: type('string')
        .pipe((data, ctx) => {
          const value = /^-?(?:0|[1-9]\d*)$/.test(data) ? Number(data) : Number.NaN
          return Number.isSafeInteger(value) ? value : ctx.error('an integer')
        })
        .to('number.integer >= -2147483648 & number.integer <= 2147483647'),
      cardId: 'string',
    })['~standard'],
  },
  json: { '~standard': CardPatchRequestSchema['~standard'] },
  response: { '~standard': PublicCardResponseSchema['~standard'] },
})
