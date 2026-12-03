import { defineHandler } from 'hono/factory'
import * as v from 'valibot'

export const ActionConfirmationBodySchema = v.pipe(
  v.object({
    cancelButtonLabel: v.pipe(
      v.string(),
      v.description('The label for the button that cancels the action.'),
      v.metadata({ examples: [null] }),
    ),
    confirmButtonLabel: v.pipe(
      v.string(),
      v.description('The label for the button that confirms the action.'),
      v.metadata({ examples: [null] }),
    ),
    prompt: v.pipe(
      v.string(),
      v.description('The message displayed to the user to confirm the action.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type ActionConfirmationBody = v.InferOutput<typeof ActionConfirmationBodySchema>

export const ActionHookActionBodySchema = v.pipe(
  v.object({
    confirmation: v.optional(ActionConfirmationBodySchema),
    httpMethod: v.pipe(
      v.picklist(['CONNECT', 'DELETE', 'GET', 'HEAD', 'OPTIONS', 'PATCH', 'POST', 'PUT', 'TRACE']),
      v.description(
        'The HTTP method to be used when making the call, which can be set to GET, POST, PUT, DELETE, or PATCH. If using GET or DELETE',
      ),
      v.metadata({ examples: [null] }),
    ),
    label: v.optional(
      v.pipe(
        v.string(),
        v.description("The label for this property as you'd like it displayed to users."),
        v.metadata({ examples: [null] }),
      ),
    ),
    propertyNamesIncluded: v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description(
        'A list of property names that will be included on the action. See the documentation for more information',
      ),
      v.metadata({ examples: [null] }),
    ),
    type: v.pipe(
      v.optional(v.literal('ACTION_HOOK'), 'ACTION_HOOK'),
      v.description('The type of status.'),
      v.metadata({ examples: [null] }),
    ),
    url: v.pipe(
      v.string(),
      v.description('The URL endpoint that will be called when the action is triggered.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type ActionHookActionBody = v.InferOutput<typeof ActionHookActionBodySchema>

export const CardActionsSchema = v.pipe(
  v.object({
    baseUrls: v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description(
        "A list of URL prefixes that will be accepted for card action URLs. If your data fetch response includes an action URL that doesn't begin with one of these values, it will result in an error and the card will not be displayed.",
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type CardActions = v.InferOutput<typeof CardActionsSchema>

export const CardAuditResponseSchema = v.pipe(
  v.object({
    actionType: v.pipe(
      v.picklist(['CREATE', 'DELETE', 'UPDATE']),
      v.description('The type of action performed, with possible values: CREATE, DELETE, UPDATE.'),
      v.metadata({ examples: [null] }),
    ),
    applicationId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The ID of the application associated with the card.'),
      v.metadata({ examples: [null] }),
    ),
    authSource: v.pipe(
      v.picklist(['APP', 'EXTERNAL', 'INTERNAL']),
      v.description(
        'The source of authentication for the action, with possible values: APP, EXTERNAL, INTERNAL.',
      ),
      v.metadata({ examples: [null] }),
    ),
    changedAt: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The timestamp indicating when the change occurred.'),
      v.metadata({ examples: [null] }),
    ),
    initiatingUserId: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The ID of the user who initiated the action.'),
      v.metadata({ examples: [null] }),
    ),
    objectTypeId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description('The ID of the card.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type CardAuditResponse = v.InferOutput<typeof CardAuditResponseSchema>

export const DisplayOptionSchema = v.pipe(
  v.object({
    label: v.pipe(
      v.string(),
      v.description('The text that will be displayed to users for this option.'),
      v.metadata({ examples: [null] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('JSON-friendly unique name for option.'),
      v.metadata({ examples: [null] }),
    ),
    type: v.pipe(
      v.picklist(['DANGER', 'DEFAULT', 'INFO', 'SUCCESS', 'WARNING']),
      v.description('The type of status.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type DisplayOption = v.InferOutput<typeof DisplayOptionSchema>

export const CardDisplayPropertySchema = v.pipe(
  v.object({
    dataType: v.pipe(
      v.picklist([
        'BOOLEAN',
        'CURRENCY',
        'DATE',
        'DATETIME',
        'EMAIL',
        'LINK',
        'NUMERIC',
        'STATUS',
        'STRING',
      ]),
      v.description('Type of data represented by this property.'),
      v.metadata({ examples: [null] }),
    ),
    label: v.pipe(
      v.string(),
      v.description("The label for this property as you'd like it displayed to users."),
      v.metadata({ examples: [null] }),
    ),
    name: v.pipe(
      v.string(),
      v.description('An internal identifier for this property. This value must be unique TODO.'),
      v.metadata({ examples: [null] }),
    ),
    options: v.pipe(
      v.array(DisplayOptionSchema),
      v.description(
        'An array of available options that can be displayed. Only used in when `dataType` is `STATUS`.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type CardDisplayProperty = v.InferOutput<typeof CardDisplayPropertySchema>

export const CardDisplayBodySchema = v.pipe(
  v.object({
    properties: v.pipe(
      v.array(CardDisplayPropertySchema),
      v.description(
        'Card display properties. These will will be rendered as "label : value" pairs in the card UI. See the [example card](#) in the overview docs for more details.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type CardDisplayBody = v.InferOutput<typeof CardDisplayBodySchema>

export const CardObjectTypeBodySchema = v.pipe(
  v.object({
    name: v.pipe(
      v.picklist(['companies', 'contacts', 'deals', 'marketing_events', 'tickets']),
      v.description('A CRM object type where this card should be displayed.'),
      v.metadata({ examples: [null] }),
    ),
    propertiesToSend: v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description(
        "An array of properties that should be sent to this card's target URL when the data fetch request is made. Must be valid properties for the corresponding CRM object type.",
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type CardObjectTypeBody = v.InferOutput<typeof CardObjectTypeBodySchema>

export const CardFetchBodySchema = v.pipe(
  v.object({
    cardType: v.pipe(
      v.picklist(['EXTERNAL', 'SERVERLESS']),
      v.description('A deprecated field to determine the type of card returned.'),
      v.metadata({ examples: [null] }),
    ),
    objectTypes: v.pipe(
      v.array(CardObjectTypeBodySchema),
      v.description(
        'An array of CRM object types where this card should be displayed. HubSpot will call your data fetch URL whenever a user visits a record page of the types defined here.',
      ),
      v.metadata({ examples: [null] }),
    ),
    serverlessFunction: v.optional(
      v.pipe(
        v.string(),
        v.description('A deprecated field to specify serverless functionality with the card'),
        v.metadata({ examples: [null] }),
      ),
    ),
    targetUrl: v.pipe(
      v.string(),
      v.description(
        'URL to a service endpoints that will respond with card details. HubSpot will call this endpoint each time a user visits a CRM record page where this card should be displayed.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type CardFetchBody = v.InferOutput<typeof CardFetchBodySchema>

export const CardCreateRequestSchema = v.pipe(
  v.object({
    actions: CardActionsSchema,
    display: CardDisplayBodySchema,
    fetch: CardFetchBodySchema,
    title: v.pipe(
      v.string(),
      v.description('The top-level title for this card. Displayed to users in the CRM UI.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type CardCreateRequest = v.InferOutput<typeof CardCreateRequestSchema>

export const CardFetchBodyPatchSchema = v.pipe(
  v.object({
    cardType: v.optional(
      v.pipe(
        v.picklist(['EXTERNAL', 'SERVERLESS']),
        v.description('A deprecated field to determine the type of card returned.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    objectTypes: v.pipe(
      v.array(CardObjectTypeBodySchema),
      v.description(
        'An array of CRM object types where this card should be displayed. HubSpot will call your target URL whenever a user visits a record page of the types defined here.',
      ),
      v.metadata({ examples: [null] }),
    ),
    serverlessFunction: v.optional(
      v.pipe(
        v.string(),
        v.description('A deprecated field to specify serverless functionality with the card'),
        v.metadata({ examples: [null] }),
      ),
    ),
    targetUrl: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'URL to a service endpoint that will respond with details for this card. HubSpot will call this endpoint each time a user visits a CRM record page where this card should be displayed.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type CardFetchBodyPatch = v.InferOutput<typeof CardFetchBodyPatchSchema>

export const CardMigrateViewsRequestSchema = v.pipe(
  v.object({
    allowDuplicateAppCardIds: v.pipe(
      v.boolean(),
      v.description(
        'A boolean flag indicating whether duplicate app card IDs are allowed during the migration process.',
      ),
      v.metadata({ examples: [null] }),
    ),
    appCardId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'The unique identifier for the new app card to which views will be migrated. This is an integer in int64 format.',
      ),
      v.metadata({ examples: [null] }),
    ),
    helpdeskAppCardId: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The unique identifier for the helpdesk app card, if applicable. This is an integer in int64 format.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    legacyCrmCardId: v.pipe(
      v.pipe(
        v.union([
          v.bigint(),
          v.pipe(v.number(), v.integer()),
          v.pipe(v.string(), v.regex(/^-?\d+$/)),
        ]),
        v.transform((input) => BigInt(input)),
        v.minValue(-9223372036854775808n),
        v.maxValue(9223372036854775807n),
      ),
      v.description(
        'The unique identifier for the legacy CRM card. This is an integer in int64 format.',
      ),
      v.metadata({ examples: [null] }),
    ),
    tabAppCardId: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type CardMigrateViewsRequest = v.InferOutput<typeof CardMigrateViewsRequestSchema>

export const CardMigrateViewsResponseSchema = v.pipe(
  v.object({
    endedAt: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The timestamp for when the migration ended.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    message: v.pipe(
      v.string(),
      v.description('A human readable message describing the progress of the migration.'),
      v.metadata({ examples: [null] }),
    ),
    remainingPortalCount: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description(
          'The number of portals that remain to be swapped from the Legacy CRM Card to the App Card',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    startedAt: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The timestamp for when the migration started.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    totalPortalCount: v.optional(
      v.pipe(
        v.pipe(
          v.union([
            v.bigint(),
            v.pipe(v.number(), v.integer()),
            v.pipe(v.string(), v.regex(/^-?\d+$/)),
          ]),
          v.transform((input) => BigInt(input)),
          v.minValue(-9223372036854775808n),
          v.maxValue(9223372036854775807n),
        ),
        v.description('The total number of portals that have access to the Legacy CRM Card'),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type CardMigrateViewsResponse = v.InferOutput<typeof CardMigrateViewsResponseSchema>

export const CardPatchRequestSchema = v.pipe(
  v.partial(
    v.object({
      actions: CardActionsSchema,
      display: CardDisplayBodySchema,
      fetch: CardFetchBodyPatchSchema,
      title: v.pipe(
        v.string(),
        v.description('The top-level title for this card. Displayed to users in the CRM UI.'),
        v.metadata({ examples: [null] }),
      ),
    }),
  ),
  v.metadata({ examples: [null] }),
)

export type CardPatchRequest = v.InferOutput<typeof CardPatchRequestSchema>

export const ErrorDetailSchema = v.pipe(
  v.object({
    code: v.optional(
      v.pipe(
        v.string(),
        v.description('The status code associated with the error detail'),
        v.metadata({ examples: [null] }),
      ),
    ),
    context: v.optional(
      v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            v.metadata({ examples: [null] }),
          ),
        ),
        v.description('Context about the error condition'),
        v.metadata({ examples: ['{missingScopes=[scope1, scope2]}'] }),
      ),
    ),
    in: v.optional(
      v.pipe(
        v.string(),
        v.description('The name of the field or parameter in which the error was found.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    message: v.pipe(
      v.string(),
      v.description(
        'A human readable message describing the error along with remediation steps where appropriate',
      ),
      v.metadata({ examples: [null] }),
    ),
    subCategory: v.optional(
      v.pipe(
        v.string(),
        v.description('A specific category that contains more specific detail about the error'),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.description(
    'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
  ),
  v.metadata({ examples: [null] }),
)

export type ErrorDetail = v.InferOutput<typeof ErrorDetailSchema>

export const ErrorSchema = v.pipe(
  v.object({
    category: v.pipe(
      v.string(),
      v.description('The error category'),
      v.metadata({ examples: [null] }),
    ),
    context: v.optional(
      v.pipe(
        v.record(
          v.string(),
          v.pipe(
            v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
            v.metadata({ examples: [null] }),
          ),
        ),
        v.description('Context about the error condition'),
        v.metadata({
          examples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
        }),
      ),
    ),
    correlationId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(
          /^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[1-8][0-9a-fA-F]{3}-[89abAB][0-9a-fA-F]{3}-[0-9a-fA-F]{12}|00000000-0000-0000-0000-000000000000|ffffffff-ffff-ffff-ffff-ffffffffffff)$/,
        ),
      ),
      v.description(
        'A unique identifier for the request. Include this value with any error reports or support tickets',
      ),
      v.metadata({ examples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'] }),
    ),
    errors: v.optional(
      v.pipe(
        v.array(ErrorDetailSchema),
        v.description('further information about the error'),
        v.metadata({ examples: [null] }),
      ),
    ),
    links: v.optional(
      v.pipe(
        v.record(v.string(), v.pipe(v.string(), v.metadata({ examples: [null] }))),
        v.description(
          'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    message: v.pipe(
      v.string(),
      v.description(
        'A human readable message describing the error along with remediation steps where appropriate',
      ),
      v.metadata({ examples: ['An error occurred'] }),
    ),
    subCategory: v.optional(
      v.pipe(
        v.string(),
        v.description('A specific category that contains more specific detail about the error'),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.description(
    'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
  ),
  v.metadata({
    examples: [
      {
        message: 'Invalid input (details will vary based on the error)',
        correlationId: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
        category: 'VALIDATION_ERROR',
        links: { 'knowledge-base': 'https://www.hubspot.com/products/service/knowledge-base' },
      },
    ],
  }),
)

export type Error = v.InferOutput<typeof ErrorSchema>

export const IFrameActionBodySchema = v.pipe(
  v.object({
    height: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The height of the iframe in pixels.'),
      v.metadata({ examples: [null] }),
    ),
    label: v.optional(
      v.pipe(
        v.string(),
        v.description("The label for this property as you'd like it displayed to users."),
        v.metadata({ examples: [null] }),
      ),
    ),
    propertyNamesIncluded: v.pipe(
      v.array(v.pipe(v.string(), v.metadata({ examples: [null] }))),
      v.description('A list of property names that will be included on the url of the iframe.'),
      v.metadata({ examples: [null] }),
    ),
    type: v.pipe(
      v.optional(v.literal('IFRAME'), 'IFRAME'),
      v.description('The type of status.'),
      v.metadata({ examples: [null] }),
    ),
    url: v.pipe(
      v.string(),
      v.description('The URL endpoint that will be loaded in the iframe when triggered.'),
      v.metadata({ examples: [null] }),
    ),
    width: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The width of the iframe in pixels.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type IFrameActionBody = v.InferOutput<typeof IFrameActionBodySchema>

export const ObjectTokenSchema = v.pipe(
  v.object({
    dataType: v.optional(
      v.pipe(
        v.picklist([
          'BOOLEAN',
          'CURRENCY',
          'DATE',
          'DATETIME',
          'EMAIL',
          'LINK',
          'NUMERIC',
          'STATUS',
          'STRING',
        ]),
        v.description('Type of data represented by this property.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    label: v.optional(
      v.pipe(
        v.string(),
        v.description("The label for this property as you'd like it displayed to users."),
        v.metadata({ examples: [null] }),
      ),
    ),
    name: v.optional(
      v.pipe(
        v.string(),
        v.description('An internal identifier for this property. This value must be unique TODO.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    value: v.pipe(
      v.string(),
      v.description('The value of the property'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type ObjectToken = v.InferOutput<typeof ObjectTokenSchema>

export const IntegratorObjectResultSchema = v.pipe(
  v.object({
    actions: v.pipe(
      v.array(
        v.pipe(
          v.union([ActionHookActionBodySchema, IFrameActionBodySchema]),
          v.metadata({ examples: [null] }),
        ),
      ),
      v.description(
        'A list of actions associated with the card, which can include action hooks, confirmation action hooks, or iframes.',
      ),
      v.metadata({ examples: [null] }),
    ),
    id: v.pipe(
      v.string(),
      v.description('The unique identifier for the card.'),
      v.metadata({ examples: [null] }),
    ),
    linkUrl: v.optional(
      v.pipe(
        v.string(),
        v.description('A URL used on the title of the card'),
        v.metadata({ examples: [null] }),
      ),
    ),
    title: v.pipe(
      v.string(),
      v.description('The top-level title for this card. Displayed to users in the CRM UI.'),
      v.metadata({ examples: [null] }),
    ),
    tokens: v.pipe(
      v.array(ObjectTokenSchema),
      v.description('A collection of tokens representing specific properties related to the card.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type IntegratorObjectResult = v.InferOutput<typeof IntegratorObjectResultSchema>

export const TopLevelActionsSchema = v.pipe(
  v.object({
    primary: v.optional(
      v.pipe(
        v.union([ActionHookActionBodySchema, IFrameActionBodySchema]),
        v.description(
          'Defines the primary action for a card, which can be either an action hook or an iframe.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    secondary: v.pipe(
      v.array(
        v.pipe(
          v.union([ActionHookActionBodySchema, IFrameActionBodySchema]),
          v.metadata({ examples: [null] }),
        ),
      ),
      v.description(
        'Specifies a list of secondary actions for a card, each of which can be an action hook or an iframe.',
      ),
      v.metadata({ examples: [null] }),
    ),
    settings: v.optional(IFrameActionBodySchema),
  }),
  v.metadata({ examples: [null] }),
)

export type TopLevelActions = v.InferOutput<typeof TopLevelActionsSchema>

export const IntegratorCardPayloadResponseSchema = v.pipe(
  v.object({
    allItemsLinkUrl: v.optional(
      v.pipe(
        v.string(),
        v.description(
          'URL to a page the integrator has built that displays all details for this card. This URL will be displayed to users under a `See more [x]` link if there are more than five items in your response, where `[x]` is the value of `itemLabel`.',
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    cardLabel: v.optional(
      v.pipe(
        v.string(),
        v.description(
          "The label to be used for the `allItemsLinkUrl` link (e.g. 'See more tickets'). If not provided, this falls back to the card's title.",
        ),
        v.metadata({ examples: [null] }),
      ),
    ),
    responseVersion: v.pipe(
      v.picklist(['v1', 'v3']),
      v.description('The number version of the response.'),
      v.metadata({ examples: [null] }),
    ),
    sections: v.pipe(
      v.array(IntegratorObjectResultSchema),
      v.description('A list of up to five valid card sub categories.'),
      v.metadata({ examples: [null] }),
    ),
    topLevelActions: v.optional(TopLevelActionsSchema),
    totalCount: v.pipe(
      v.pipe(v.number(), v.integer(), v.minValue(-2147483648), v.maxValue(2147483647)),
      v.description('The total number of card properties that will be sent in this response.'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type IntegratorCardPayloadResponse = v.InferOutput<
  typeof IntegratorCardPayloadResponseSchema
>

export const PublicCardFetchBodySchema = v.pipe(
  v.object({
    objectTypes: v.pipe(
      v.array(CardObjectTypeBodySchema),
      v.description(
        'An array of CRM object types where this card should be displayed. HubSpot will call your target URL whenever a user visits a record page of the types defined here.',
      ),
      v.metadata({ examples: [null] }),
    ),
    targetUrl: v.pipe(
      v.string(),
      v.description(
        'URL to a service endpoint that will respond with details for this card. HubSpot will call this endpoint each time a user visits a CRM record page where this card should be displayed.',
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PublicCardFetchBody = v.InferOutput<typeof PublicCardFetchBodySchema>

export const PublicCardResponseSchema = v.pipe(
  v.object({
    actions: CardActionsSchema,
    auditHistory: v.pipe(
      v.array(CardAuditResponseSchema),
      v.description(
        'A list of actions performed on the card, including creation, deletion, and updates.',
      ),
      v.metadata({ examples: [null] }),
    ),
    createdAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time when the card was created.'),
        v.metadata({ examples: [null] }),
      ),
    ),
    display: CardDisplayBodySchema,
    fetch: PublicCardFetchBodySchema,
    id: v.pipe(
      v.string(),
      v.description('The unique id of the card.'),
      v.metadata({ examples: [null] }),
    ),
    title: v.pipe(
      v.string(),
      v.description('The top-level title for this card. Displayed to users in the CRM UI.'),
      v.metadata({ examples: [null] }),
    ),
    updatedAt: v.optional(
      v.pipe(
        v.pipe(
          v.string(),
          v.regex(
            /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
          ),
        ),
        v.description('The date and time when the card was last updated.'),
        v.metadata({ examples: [null] }),
      ),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PublicCardResponse = v.InferOutput<typeof PublicCardResponseSchema>

export const PublicCardListResponseSchema = v.pipe(
  v.object({
    results: v.pipe(
      v.array(PublicCardResponseSchema),
      v.description('A list of card responses'),
      v.metadata({ examples: [null] }),
    ),
  }),
  v.metadata({ examples: [null] }),
)

export type PublicCardListResponse = v.InferOutput<typeof PublicCardListResponseSchema>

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
  response: IntegratorCardPayloadResponseSchema,
})

export const getCrmExtensionsCardsDev202609AppIdHandler = defineHandler({
  param: v.object({
    appId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  response: PublicCardListResponseSchema,
})

export const postCrmExtensionsCardsDev202609AppIdHandler = defineHandler({
  param: v.object({
    appId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  json: CardCreateRequestSchema,
  response: PublicCardResponseSchema,
})

export const postCrmExtensionsCardsDev202609AppIdViewsMigrateHandler = defineHandler({
  param: v.object({
    appId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      v.metadata({ examples: [null] }),
    ),
  }),
  json: CardMigrateViewsRequestSchema,
  response: CardMigrateViewsResponseSchema,
})

export const getCrmExtensionsCardsDev202609AppIdCardIdHandler = defineHandler({
  param: v.object({
    appId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      v.metadata({ examples: [null] }),
    ),
    cardId: v.pipe(v.string(), v.metadata({ examples: [null] })),
  }),
  response: PublicCardResponseSchema,
})

export const deleteCrmExtensionsCardsDev202609AppIdCardIdHandler = defineHandler({
  param: v.object({
    appId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      v.metadata({ examples: [null] }),
    ),
    cardId: v.pipe(v.string(), v.metadata({ examples: [null] })),
  }),
})

export const patchCrmExtensionsCardsDev202609AppIdCardIdHandler = defineHandler({
  param: v.object({
    appId: v.pipe(
      v.pipe(
        v.string(),
        v.regex(/^-?(?:0|[1-9]\d*)$/),
        v.metadata({ type: 'integer', minimum: -2147483648, maximum: 2147483647 }),
        v.transform((input) => Number(input)),
        v.number(),
        v.safeInteger(),
        v.minValue(-2147483648),
        v.maxValue(2147483647),
      ),
      v.metadata({ examples: [null] }),
    ),
    cardId: v.pipe(v.string(), v.metadata({ examples: [null] })),
  }),
  json: CardPatchRequestSchema,
  response: PublicCardResponseSchema,
})
