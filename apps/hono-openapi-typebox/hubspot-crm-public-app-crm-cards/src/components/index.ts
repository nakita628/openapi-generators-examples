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

export const ActionConfirmationBodySchema = Type.Object(
  {
    cancelButtonLabel: Type.String({
      description: 'The label for the button that cancels the action.',
      examples: [null],
    }),
    confirmButtonLabel: Type.String({
      description: 'The label for the button that confirms the action.',
      examples: [null],
    }),
    prompt: Type.String({
      description: 'The message displayed to the user to confirm the action.',
      examples: [null],
    }),
  },
  { ref: 'ActionConfirmationBody', examples: [null] },
)

export type ActionConfirmationBody = Static<typeof ActionConfirmationBodySchema>

export const ActionHookActionBodySchema = Type.Object(
  {
    confirmation: Type.Optional(ActionConfirmationBodySchema),
    httpMethod: Type.Union(
      [
        Type.Literal('CONNECT'),
        Type.Literal('DELETE'),
        Type.Literal('GET'),
        Type.Literal('HEAD'),
        Type.Literal('OPTIONS'),
        Type.Literal('PATCH'),
        Type.Literal('POST'),
        Type.Literal('PUT'),
        Type.Literal('TRACE'),
      ],
      {
        description:
          'The HTTP method to be used when making the call, which can be set to GET, POST, PUT, DELETE, or PATCH. If using GET or DELETE',
        examples: [null],
      },
    ),
    label: Type.Optional(
      Type.String({
        description: "The label for this property as you'd like it displayed to users.",
        examples: [null],
      }),
    ),
    propertyNamesIncluded: Type.Array(Type.String({ examples: [null] }), {
      description:
        'A list of property names that will be included on the action. See the documentation for more information',
      examples: [null],
    }),
    type: Type.Optional(
      Type.Literal('ACTION_HOOK', {
        description: 'The type of status.',
        examples: [null],
        default: 'ACTION_HOOK',
      }),
    ),
    url: Type.String({
      description: 'The URL endpoint that will be called when the action is triggered.',
      examples: [null],
    }),
  },
  { ref: 'ActionHookActionBody', examples: [null] },
)

export type ActionHookActionBody = Static<typeof ActionHookActionBodySchema>

export const CardActionsSchema = Type.Object(
  {
    baseUrls: Type.Array(Type.String({ examples: [null] }), {
      description:
        "A list of URL prefixes that will be accepted for card action URLs. If your data fetch response includes an action URL that doesn't begin with one of these values, it will result in an error and the card will not be displayed.",
      examples: [null],
    }),
  },
  { ref: 'CardActions', examples: [null] },
)

export type CardActions = Static<typeof CardActionsSchema>

export const CardAuditResponseSchema = Type.Object(
  {
    actionType: Type.Union(
      [Type.Literal('CREATE'), Type.Literal('DELETE'), Type.Literal('UPDATE')],
      {
        description: 'The type of action performed, with possible values: CREATE, DELETE, UPDATE.',
        examples: [null],
      },
    ),
    applicationId: Type.Integer({
      description: 'The ID of the application associated with the card.',
      examples: [null],
    }),
    authSource: Type.Union(
      [Type.Literal('APP'), Type.Literal('EXTERNAL'), Type.Literal('INTERNAL')],
      {
        description:
          'The source of authentication for the action, with possible values: APP, EXTERNAL, INTERNAL.',
        examples: [null],
      },
    ),
    changedAt: Type.Integer({
      description: 'The timestamp indicating when the change occurred.',
      examples: [null],
    }),
    initiatingUserId: Type.Integer({
      description: 'The ID of the user who initiated the action.',
      examples: [null],
    }),
    objectTypeId: Type.Integer({ description: 'The ID of the card.', examples: [null] }),
  },
  { ref: 'CardAuditResponse', examples: [null] },
)

export type CardAuditResponse = Static<typeof CardAuditResponseSchema>

export const DisplayOptionSchema = Type.Object(
  {
    label: Type.String({
      description: 'The text that will be displayed to users for this option.',
      examples: [null],
    }),
    name: Type.String({ description: 'JSON-friendly unique name for option.', examples: [null] }),
    type: Type.Union(
      [
        Type.Literal('DANGER'),
        Type.Literal('DEFAULT'),
        Type.Literal('INFO'),
        Type.Literal('SUCCESS'),
        Type.Literal('WARNING'),
      ],
      { description: 'The type of status.', examples: [null] },
    ),
  },
  { ref: 'DisplayOption', examples: [null] },
)

export type DisplayOption = Static<typeof DisplayOptionSchema>

export const CardDisplayPropertySchema = Type.Object(
  {
    dataType: Type.Union(
      [
        Type.Literal('BOOLEAN'),
        Type.Literal('CURRENCY'),
        Type.Literal('DATE'),
        Type.Literal('DATETIME'),
        Type.Literal('EMAIL'),
        Type.Literal('LINK'),
        Type.Literal('NUMERIC'),
        Type.Literal('STATUS'),
        Type.Literal('STRING'),
      ],
      { description: 'Type of data represented by this property.', examples: [null] },
    ),
    label: Type.String({
      description: "The label for this property as you'd like it displayed to users.",
      examples: [null],
    }),
    name: Type.String({
      description: 'An internal identifier for this property. This value must be unique TODO.',
      examples: [null],
    }),
    options: Type.Array(DisplayOptionSchema, {
      description:
        'An array of available options that can be displayed. Only used in when `dataType` is `STATUS`.',
      examples: [null],
    }),
  },
  { ref: 'CardDisplayProperty', examples: [null] },
)

export type CardDisplayProperty = Static<typeof CardDisplayPropertySchema>

export const CardDisplayBodySchema = Type.Object(
  {
    properties: Type.Array(CardDisplayPropertySchema, {
      description:
        'Card display properties. These will will be rendered as "label : value" pairs in the card UI. See the [example card](#) in the overview docs for more details.',
      examples: [null],
    }),
  },
  { ref: 'CardDisplayBody', examples: [null] },
)

export type CardDisplayBody = Static<typeof CardDisplayBodySchema>

export const CardObjectTypeBodySchema = Type.Object(
  {
    name: Type.Union(
      [
        Type.Literal('companies'),
        Type.Literal('contacts'),
        Type.Literal('deals'),
        Type.Literal('marketing_events'),
        Type.Literal('tickets'),
      ],
      { description: 'A CRM object type where this card should be displayed.', examples: [null] },
    ),
    propertiesToSend: Type.Array(Type.String({ examples: [null] }), {
      description:
        "An array of properties that should be sent to this card's target URL when the data fetch request is made. Must be valid properties for the corresponding CRM object type.",
      examples: [null],
    }),
  },
  { ref: 'CardObjectTypeBody', examples: [null] },
)

export type CardObjectTypeBody = Static<typeof CardObjectTypeBodySchema>

export const CardFetchBodySchema = Type.Object(
  {
    cardType: Type.Union([Type.Literal('EXTERNAL'), Type.Literal('SERVERLESS')], {
      description: 'A deprecated field to determine the type of card returned.',
      examples: [null],
    }),
    objectTypes: Type.Array(CardObjectTypeBodySchema, {
      description:
        'An array of CRM object types where this card should be displayed. HubSpot will call your data fetch URL whenever a user visits a record page of the types defined here.',
      examples: [null],
    }),
    serverlessFunction: Type.Optional(
      Type.String({
        description: 'A deprecated field to specify serverless functionality with the card',
        examples: [null],
      }),
    ),
    targetUrl: Type.String({
      description:
        'URL to a service endpoints that will respond with card details. HubSpot will call this endpoint each time a user visits a CRM record page where this card should be displayed.',
      examples: [null],
    }),
  },
  { ref: 'CardFetchBody', examples: [null] },
)

export type CardFetchBody = Static<typeof CardFetchBodySchema>

export const CardCreateRequestSchema = Type.Object(
  {
    actions: CardActionsSchema,
    display: CardDisplayBodySchema,
    fetch: CardFetchBodySchema,
    title: Type.String({
      description: 'The top-level title for this card. Displayed to users in the CRM UI.',
      examples: [null],
    }),
  },
  { ref: 'CardCreateRequest', examples: [null] },
)

export type CardCreateRequest = Static<typeof CardCreateRequestSchema>

export const CardFetchBodyPatchSchema = Type.Object(
  {
    cardType: Type.Optional(
      Type.Union([Type.Literal('EXTERNAL'), Type.Literal('SERVERLESS')], {
        description: 'A deprecated field to determine the type of card returned.',
        examples: [null],
      }),
    ),
    objectTypes: Type.Array(CardObjectTypeBodySchema, {
      description:
        'An array of CRM object types where this card should be displayed. HubSpot will call your target URL whenever a user visits a record page of the types defined here.',
      examples: [null],
    }),
    serverlessFunction: Type.Optional(
      Type.String({
        description: 'A deprecated field to specify serverless functionality with the card',
        examples: [null],
      }),
    ),
    targetUrl: Type.Optional(
      Type.String({
        description:
          'URL to a service endpoint that will respond with details for this card. HubSpot will call this endpoint each time a user visits a CRM record page where this card should be displayed.',
        examples: [null],
      }),
    ),
  },
  { ref: 'CardFetchBodyPatch', examples: [null] },
)

export type CardFetchBodyPatch = Static<typeof CardFetchBodyPatchSchema>

export const CardMigrateViewsRequestSchema = Type.Object(
  {
    allowDuplicateAppCardIds: Type.Boolean({
      description:
        'A boolean flag indicating whether duplicate app card IDs are allowed during the migration process.',
      examples: [null],
    }),
    appCardId: Type.Integer({
      description:
        'The unique identifier for the new app card to which views will be migrated. This is an integer in int64 format.',
      examples: [null],
    }),
    helpdeskAppCardId: Type.Optional(
      Type.Integer({
        description:
          'The unique identifier for the helpdesk app card, if applicable. This is an integer in int64 format.',
        examples: [null],
      }),
    ),
    legacyCrmCardId: Type.Integer({
      description:
        'The unique identifier for the legacy CRM card. This is an integer in int64 format.',
      examples: [null],
    }),
    tabAppCardId: Type.Optional(Type.Integer({ examples: [null] })),
  },
  { ref: 'CardMigrateViewsRequest', examples: [null] },
)

export type CardMigrateViewsRequest = Static<typeof CardMigrateViewsRequestSchema>

export const CardMigrateViewsResponseSchema = Type.Object(
  {
    endedAt: Type.Optional(
      Type.Integer({
        description: 'The timestamp for when the migration ended.',
        examples: [null],
      }),
    ),
    message: Type.String({
      description: 'A human readable message describing the progress of the migration.',
      examples: [null],
    }),
    remainingPortalCount: Type.Optional(
      Type.Integer({
        description:
          'The number of portals that remain to be swapped from the Legacy CRM Card to the App Card',
        examples: [null],
      }),
    ),
    startedAt: Type.Optional(
      Type.Integer({
        description: 'The timestamp for when the migration started.',
        examples: [null],
      }),
    ),
    totalPortalCount: Type.Optional(
      Type.Integer({
        description: 'The total number of portals that have access to the Legacy CRM Card',
        examples: [null],
      }),
    ),
  },
  { ref: 'CardMigrateViewsResponse', examples: [null] },
)

export type CardMigrateViewsResponse = Static<typeof CardMigrateViewsResponseSchema>

export const CardPatchRequestSchema = Type.Object(
  {
    actions: Type.Optional(CardActionsSchema),
    display: Type.Optional(CardDisplayBodySchema),
    fetch: Type.Optional(CardFetchBodyPatchSchema),
    title: Type.Optional(
      Type.String({
        description: 'The top-level title for this card. Displayed to users in the CRM UI.',
        examples: [null],
      }),
    ),
  },
  { ref: 'CardPatchRequest', examples: [null] },
)

export type CardPatchRequest = Static<typeof CardPatchRequestSchema>

export const ErrorDetailSchema = Type.Object(
  {
    code: Type.Optional(
      Type.String({
        description: 'The status code associated with the error detail',
        examples: [null],
      }),
    ),
    context: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
        {
          description: 'Context about the error condition',
          examples: ['{missingScopes=[scope1, scope2]}'],
        },
      ),
    ),
    in: Type.Optional(
      Type.String({
        description: 'The name of the field or parameter in which the error was found.',
        examples: [null],
      }),
    ),
    message: Type.String({
      description:
        'A human readable message describing the error along with remediation steps where appropriate',
      examples: [null],
    }),
    subCategory: Type.Optional(
      Type.String({
        description: 'A specific category that contains more specific detail about the error',
        examples: [null],
      }),
    ),
  },
  {
    ref: 'ErrorDetail',
    description:
      'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
    examples: [null],
  },
)

export type ErrorDetail = Static<typeof ErrorDetailSchema>

export const ErrorSchema = Type.Object(
  {
    category: Type.String({ description: 'The error category', examples: [null] }),
    context: Type.Optional(
      Type.Record(
        Type.String(),
        Type.Array(Type.String({ examples: [null] }), { examples: [null] }),
        {
          description: 'Context about the error condition',
          examples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
        },
      ),
    ),
    correlationId: Type.String({
      format: 'uuid',
      description:
        'A unique identifier for the request. Include this value with any error reports or support tickets',
      examples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'],
    }),
    errors: Type.Optional(
      Type.Array(ErrorDetailSchema, {
        description: 'further information about the error',
        examples: [null],
      }),
    ),
    links: Type.Optional(
      Type.Record(Type.String(), Type.String({ examples: [null] }), {
        description:
          'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
        examples: [null],
      }),
    ),
    message: Type.String({
      description:
        'A human readable message describing the error along with remediation steps where appropriate',
      examples: ['An error occurred'],
    }),
    subCategory: Type.Optional(
      Type.String({
        description: 'A specific category that contains more specific detail about the error',
        examples: [null],
      }),
    ),
  },
  {
    ref: 'Error',
    description:
      'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
    examples: [
      {
        message: 'Invalid input (details will vary based on the error)',
        correlationId: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
        category: 'VALIDATION_ERROR',
        links: { 'knowledge-base': 'https://www.hubspot.com/products/service/knowledge-base' },
      },
    ],
  },
)

export type Error = Static<typeof ErrorSchema>

export const IFrameActionBodySchema = Type.Object(
  {
    height: Type.Integer({ description: 'The height of the iframe in pixels.', examples: [null] }),
    label: Type.Optional(
      Type.String({
        description: "The label for this property as you'd like it displayed to users.",
        examples: [null],
      }),
    ),
    propertyNamesIncluded: Type.Array(Type.String({ examples: [null] }), {
      description: 'A list of property names that will be included on the url of the iframe.',
      examples: [null],
    }),
    type: Type.Optional(
      Type.Literal('IFRAME', {
        description: 'The type of status.',
        examples: [null],
        default: 'IFRAME',
      }),
    ),
    url: Type.String({
      description: 'The URL endpoint that will be loaded in the iframe when triggered.',
      examples: [null],
    }),
    width: Type.Integer({ description: 'The width of the iframe in pixels.', examples: [null] }),
  },
  { ref: 'IFrameActionBody', examples: [null] },
)

export type IFrameActionBody = Static<typeof IFrameActionBodySchema>

export const ObjectTokenSchema = Type.Object(
  {
    dataType: Type.Optional(
      Type.Union(
        [
          Type.Literal('BOOLEAN'),
          Type.Literal('CURRENCY'),
          Type.Literal('DATE'),
          Type.Literal('DATETIME'),
          Type.Literal('EMAIL'),
          Type.Literal('LINK'),
          Type.Literal('NUMERIC'),
          Type.Literal('STATUS'),
          Type.Literal('STRING'),
        ],
        { description: 'Type of data represented by this property.', examples: [null] },
      ),
    ),
    label: Type.Optional(
      Type.String({
        description: "The label for this property as you'd like it displayed to users.",
        examples: [null],
      }),
    ),
    name: Type.Optional(
      Type.String({
        description: 'An internal identifier for this property. This value must be unique TODO.',
        examples: [null],
      }),
    ),
    value: Type.String({ description: 'The value of the property', examples: [null] }),
  },
  { ref: 'ObjectToken', examples: [null] },
)

export type ObjectToken = Static<typeof ObjectTokenSchema>

export const IntegratorObjectResultSchema = Type.Object(
  {
    actions: Type.Array(
      Type.Union([ActionHookActionBodySchema, IFrameActionBodySchema], { examples: [null] }),
      {
        description:
          'A list of actions associated with the card, which can include action hooks, confirmation action hooks, or iframes.',
        examples: [null],
      },
    ),
    id: Type.String({ description: 'The unique identifier for the card.', examples: [null] }),
    linkUrl: Type.Optional(
      Type.String({ description: 'A URL used on the title of the card', examples: [null] }),
    ),
    title: Type.String({
      description: 'The top-level title for this card. Displayed to users in the CRM UI.',
      examples: [null],
    }),
    tokens: Type.Array(ObjectTokenSchema, {
      description: 'A collection of tokens representing specific properties related to the card.',
      examples: [null],
    }),
  },
  { ref: 'IntegratorObjectResult', examples: [null] },
)

export type IntegratorObjectResult = Static<typeof IntegratorObjectResultSchema>

export const TopLevelActionsSchema = Type.Object(
  {
    primary: Type.Optional(
      Type.Union([ActionHookActionBodySchema, IFrameActionBodySchema], {
        description:
          'Defines the primary action for a card, which can be either an action hook or an iframe.',
        examples: [null],
      }),
    ),
    secondary: Type.Array(
      Type.Union([ActionHookActionBodySchema, IFrameActionBodySchema], { examples: [null] }),
      {
        description:
          'Specifies a list of secondary actions for a card, each of which can be an action hook or an iframe.',
        examples: [null],
      },
    ),
    settings: Type.Optional(IFrameActionBodySchema),
  },
  { ref: 'TopLevelActions', examples: [null] },
)

export type TopLevelActions = Static<typeof TopLevelActionsSchema>

export const IntegratorCardPayloadResponseSchema = Type.Object(
  {
    allItemsLinkUrl: Type.Optional(
      Type.String({
        description:
          'URL to a page the integrator has built that displays all details for this card. This URL will be displayed to users under a `See more [x]` link if there are more than five items in your response, where `[x]` is the value of `itemLabel`.',
        examples: [null],
      }),
    ),
    cardLabel: Type.Optional(
      Type.String({
        description:
          "The label to be used for the `allItemsLinkUrl` link (e.g. 'See more tickets'). If not provided, this falls back to the card's title.",
        examples: [null],
      }),
    ),
    responseVersion: Type.Union([Type.Literal('v1'), Type.Literal('v3')], {
      description: 'The number version of the response.',
      examples: [null],
    }),
    sections: Type.Array(IntegratorObjectResultSchema, {
      description: 'A list of up to five valid card sub categories.',
      examples: [null],
    }),
    topLevelActions: Type.Optional(TopLevelActionsSchema),
    totalCount: Type.Integer({
      description: 'The total number of card properties that will be sent in this response.',
      examples: [null],
    }),
  },
  { ref: 'IntegratorCardPayloadResponse', examples: [null] },
)

export type IntegratorCardPayloadResponse = Static<typeof IntegratorCardPayloadResponseSchema>

export const PublicCardFetchBodySchema = Type.Object(
  {
    objectTypes: Type.Array(CardObjectTypeBodySchema, {
      description:
        'An array of CRM object types where this card should be displayed. HubSpot will call your target URL whenever a user visits a record page of the types defined here.',
      examples: [null],
    }),
    targetUrl: Type.String({
      description:
        'URL to a service endpoint that will respond with details for this card. HubSpot will call this endpoint each time a user visits a CRM record page where this card should be displayed.',
      examples: [null],
    }),
  },
  { ref: 'PublicCardFetchBody', examples: [null] },
)

export type PublicCardFetchBody = Static<typeof PublicCardFetchBodySchema>

export const PublicCardResponseSchema = Type.Object(
  {
    actions: CardActionsSchema,
    auditHistory: Type.Array(CardAuditResponseSchema, {
      description:
        'A list of actions performed on the card, including creation, deletion, and updates.',
      examples: [null],
    }),
    createdAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time when the card was created.',
        examples: [null],
      }),
    ),
    display: CardDisplayBodySchema,
    fetch: PublicCardFetchBodySchema,
    id: Type.String({ description: 'The unique id of the card.', examples: [null] }),
    title: Type.String({
      description: 'The top-level title for this card. Displayed to users in the CRM UI.',
      examples: [null],
    }),
    updatedAt: Type.Optional(
      Type.String({
        format: 'date-time',
        description: 'The date and time when the card was last updated.',
        examples: [null],
      }),
    ),
  },
  { ref: 'PublicCardResponse', examples: [null] },
)

export type PublicCardResponse = Static<typeof PublicCardResponseSchema>

export const PublicCardListResponseSchema = Type.Object(
  {
    results: Type.Array(PublicCardResponseSchema, {
      description: 'A list of card responses',
      examples: [null],
    }),
  },
  { ref: 'PublicCardListResponse', examples: [null] },
)

export type PublicCardListResponse = Static<typeof PublicCardListResponseSchema>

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
  content: { '*/*': { schema: resolver(toStandardSchemaV1(ErrorSchema)), example: null } },
}
