import { t } from 'elysia'

export const ActionConfirmationBodySchema = t.Object(
  {
    cancelButtonLabel: t.String({
      example: null,
      description: 'The label for the button that cancels the action.',
    }),
    confirmButtonLabel: t.String({
      example: null,
      description: 'The label for the button that confirms the action.',
    }),
    prompt: t.String({
      example: null,
      description: 'The message displayed to the user to confirm the action.',
    }),
  },
  { example: null },
)

export const ActionHookActionBodySchema = t.Object(
  {
    confirmation: t.Optional(ActionConfirmationBodySchema),
    httpMethod: t.UnionEnum(
      ['CONNECT', 'DELETE', 'GET', 'HEAD', 'OPTIONS', 'PATCH', 'POST', 'PUT', 'TRACE'],
      {
        example: null,
        description:
          'The HTTP method to be used when making the call, which can be set to GET, POST, PUT, DELETE, or PATCH. If using GET or DELETE',
        default: undefined,
      },
    ),
    label: t.Optional(
      t.String({
        example: null,
        description: "The label for this property as you'd like it displayed to users.",
      }),
    ),
    propertyNamesIncluded: t.Array(t.String({ example: null }), {
      example: null,
      description:
        'A list of property names that will be included on the action. See the documentation for more information',
    }),
    type: t.Literal('ACTION_HOOK', {
      example: null,
      description: 'The type of status.',
      default: 'ACTION_HOOK',
    }),
    url: t.String({
      example: null,
      description: 'The URL endpoint that will be called when the action is triggered.',
    }),
  },
  { example: null, title: 'ACTION_HOOK' },
)

export const CardActionsSchema = t.Object(
  {
    baseUrls: t.Array(t.String({ example: null }), {
      example: null,
      description:
        "A list of URL prefixes that will be accepted for card action URLs. If your data fetch response includes an action URL that doesn't begin with one of these values, it will result in an error and the card will not be displayed.",
    }),
  },
  { example: null },
)

export const CardAuditResponseSchema = t.Object(
  {
    actionType: t.UnionEnum(['CREATE', 'DELETE', 'UPDATE'], {
      example: null,
      description: 'The type of action performed, with possible values: CREATE, DELETE, UPDATE.',
      default: undefined,
    }),
    applicationId: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'The ID of the application associated with the card.',
    }),
    authSource: t.UnionEnum(['APP', 'EXTERNAL', 'INTERNAL'], {
      example: null,
      description:
        'The source of authentication for the action, with possible values: APP, EXTERNAL, INTERNAL.',
      default: undefined,
    }),
    changedAt: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description: 'The timestamp indicating when the change occurred.',
    }),
    initiatingUserId: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'The ID of the user who initiated the action.',
    }),
    objectTypeId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description: 'The ID of the card.',
    }),
  },
  { example: null },
)

export const DisplayOptionSchema = t.Object(
  {
    label: t.String({
      example: null,
      description: 'The text that will be displayed to users for this option.',
    }),
    name: t.String({ example: null, description: 'JSON-friendly unique name for option.' }),
    type: t.UnionEnum(['DANGER', 'DEFAULT', 'INFO', 'SUCCESS', 'WARNING'], {
      example: null,
      description: 'The type of status.',
      default: undefined,
    }),
  },
  { example: null },
)

export const CardDisplayPropertySchema = t.Object(
  {
    dataType: t.UnionEnum(
      ['BOOLEAN', 'CURRENCY', 'DATE', 'DATETIME', 'EMAIL', 'LINK', 'NUMERIC', 'STATUS', 'STRING'],
      {
        example: null,
        description: 'Type of data represented by this property.',
        default: undefined,
      },
    ),
    label: t.String({
      example: null,
      description: "The label for this property as you'd like it displayed to users.",
    }),
    name: t.String({
      example: null,
      description: 'An internal identifier for this property. This value must be unique TODO.',
    }),
    options: t.Array(DisplayOptionSchema, {
      example: null,
      description:
        'An array of available options that can be displayed. Only used in when `dataType` is `STATUS`.',
    }),
  },
  { example: null },
)

export const CardDisplayBodySchema = t.Object(
  {
    properties: t.Array(CardDisplayPropertySchema, {
      example: null,
      description:
        'Card display properties. These will will be rendered as "label : value" pairs in the card UI. See the [example card](#) in the overview docs for more details.',
    }),
  },
  { example: null },
)

export const CardObjectTypeBodySchema = t.Object(
  {
    name: t.UnionEnum(['companies', 'contacts', 'deals', 'marketing_events', 'tickets'], {
      example: null,
      description: 'A CRM object type where this card should be displayed.',
      default: undefined,
    }),
    propertiesToSend: t.Array(t.String({ example: null }), {
      example: null,
      description:
        "An array of properties that should be sent to this card's target URL when the data fetch request is made. Must be valid properties for the corresponding CRM object type.",
    }),
  },
  { example: null },
)

export const CardFetchBodySchema = t.Object(
  {
    cardType: t.UnionEnum(['EXTERNAL', 'SERVERLESS'], {
      example: null,
      description: 'A deprecated field to determine the type of card returned.',
      default: undefined,
    }),
    objectTypes: t.Array(CardObjectTypeBodySchema, {
      example: null,
      description:
        'An array of CRM object types where this card should be displayed. HubSpot will call your data fetch URL whenever a user visits a record page of the types defined here.',
    }),
    serverlessFunction: t.Optional(
      t.String({
        example: null,
        description: 'A deprecated field to specify serverless functionality with the card',
      }),
    ),
    targetUrl: t.String({
      example: null,
      description:
        'URL to a service endpoints that will respond with card details. HubSpot will call this endpoint each time a user visits a CRM record page where this card should be displayed.',
    }),
  },
  { example: null },
)

export const CardCreateRequestSchema = t.Object(
  {
    actions: CardActionsSchema,
    display: CardDisplayBodySchema,
    fetch: CardFetchBodySchema,
    title: t.String({
      example: null,
      description: 'The top-level title for this card. Displayed to users in the CRM UI.',
    }),
  },
  { example: null },
)

export const CardFetchBodyPatchSchema = t.Object(
  {
    cardType: t.Optional(
      t.UnionEnum(['EXTERNAL', 'SERVERLESS'], {
        example: null,
        description: 'A deprecated field to determine the type of card returned.',
        default: undefined,
      }),
    ),
    objectTypes: t.Array(CardObjectTypeBodySchema, {
      example: null,
      description:
        'An array of CRM object types where this card should be displayed. HubSpot will call your target URL whenever a user visits a record page of the types defined here.',
    }),
    serverlessFunction: t.Optional(
      t.String({
        example: null,
        description: 'A deprecated field to specify serverless functionality with the card',
      }),
    ),
    targetUrl: t.Optional(
      t.String({
        example: null,
        description:
          'URL to a service endpoint that will respond with details for this card. HubSpot will call this endpoint each time a user visits a CRM record page where this card should be displayed.',
      }),
    ),
  },
  { example: null },
)

export const CardMigrateViewsRequestSchema = t.Object(
  {
    allowDuplicateAppCardIds: t.Boolean({
      example: null,
      description:
        'A boolean flag indicating whether duplicate app card IDs are allowed during the migration process.',
    }),
    appCardId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description:
        'The unique identifier for the new app card to which views will be migrated. This is an integer in int64 format.',
    }),
    helpdeskAppCardId: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: null,
        description:
          'The unique identifier for the helpdesk app card, if applicable. This is an integer in int64 format.',
      }),
    ),
    legacyCrmCardId: t.Integer({
      format: 'int64',
      maximum: 9007199254740991,
      example: null,
      description:
        'The unique identifier for the legacy CRM card. This is an integer in int64 format.',
    }),
    tabAppCardId: t.Optional(
      t.Integer({ format: 'int64', maximum: 9007199254740991, example: null }),
    ),
  },
  { example: null },
)

export const CardMigrateViewsResponseSchema = t.Object(
  {
    endedAt: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: null,
        description: 'The timestamp for when the migration ended.',
      }),
    ),
    message: t.String({
      example: null,
      description: 'A human readable message describing the progress of the migration.',
    }),
    remainingPortalCount: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: null,
        description:
          'The number of portals that remain to be swapped from the Legacy CRM Card to the App Card',
      }),
    ),
    startedAt: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: null,
        description: 'The timestamp for when the migration started.',
      }),
    ),
    totalPortalCount: t.Optional(
      t.Integer({
        format: 'int64',
        maximum: 9007199254740991,
        example: null,
        description: 'The total number of portals that have access to the Legacy CRM Card',
      }),
    ),
  },
  { example: null },
)

export const CardPatchRequestSchema = t.Object(
  {
    actions: t.Optional(CardActionsSchema),
    display: t.Optional(CardDisplayBodySchema),
    fetch: t.Optional(CardFetchBodyPatchSchema),
    title: t.Optional(
      t.String({
        example: null,
        description: 'The top-level title for this card. Displayed to users in the CRM UI.',
      }),
    ),
  },
  { example: null },
)

export const ErrorDetailSchema = t.Object(
  {
    code: t.Optional(
      t.String({ example: null, description: 'The status code associated with the error detail' }),
    ),
    context: t.Optional(
      t.Record(t.String(), t.Array(t.String({ example: null }), { example: null }), {
        example: '{missingScopes=[scope1, scope2]}',
        description: 'Context about the error condition',
      }),
    ),
    in: t.Optional(
      t.String({
        example: null,
        description: 'The name of the field or parameter in which the error was found.',
      }),
    ),
    message: t.String({
      example: null,
      description:
        'A human readable message describing the error along with remediation steps where appropriate',
    }),
    subCategory: t.Optional(
      t.String({
        example: null,
        description: 'A specific category that contains more specific detail about the error',
      }),
    ),
  },
  {
    example: null,
    description:
      'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
  },
)

export const ErrorSchema = t.Object(
  {
    category: t.String({ example: null, description: 'The error category' }),
    context: t.Optional(
      t.Record(t.String(), t.Array(t.String({ example: null }), { example: null }), {
        example: '{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}',
        description: 'Context about the error condition',
      }),
    ),
    correlationId: t.String({
      format: 'uuid',
      example: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
      description:
        'A unique identifier for the request. Include this value with any error reports or support tickets',
    }),
    errors: t.Optional(
      t.Array(ErrorDetailSchema, {
        example: null,
        description: 'further information about the error',
      }),
    ),
    links: t.Optional(
      t.Record(t.String(), t.String({ example: null }), {
        example: null,
        description:
          'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
      }),
    ),
    message: t.String({
      example: 'An error occurred',
      description:
        'A human readable message describing the error along with remediation steps where appropriate',
    }),
    subCategory: t.Optional(
      t.String({
        example: null,
        description: 'A specific category that contains more specific detail about the error',
      }),
    ),
  },
  {
    example: {
      message: 'Invalid input (details will vary based on the error)',
      correlationId: 'aeb5f871-7f07-4993-9211-075dc63e7cbf',
      category: 'VALIDATION_ERROR',
      links: { 'knowledge-base': 'https://www.hubspot.com/products/service/knowledge-base' },
    },
    description:
      'Represents an error response returned by the API when an operation fails. This component is used in various endpoints to provide detailed information about the error encountered.',
  },
)

export const IFrameActionBodySchema = t.Object(
  {
    height: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'The height of the iframe in pixels.',
    }),
    label: t.Optional(
      t.String({
        example: null,
        description: "The label for this property as you'd like it displayed to users.",
      }),
    ),
    propertyNamesIncluded: t.Array(t.String({ example: null }), {
      example: null,
      description: 'A list of property names that will be included on the url of the iframe.',
    }),
    type: t.Literal('IFRAME', {
      example: null,
      description: 'The type of status.',
      default: 'IFRAME',
    }),
    url: t.String({
      example: null,
      description: 'The URL endpoint that will be loaded in the iframe when triggered.',
    }),
    width: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'The width of the iframe in pixels.',
    }),
  },
  { example: null, title: 'IFRAME' },
)

export const ObjectTokenSchema = t.Object(
  {
    dataType: t.Optional(
      t.UnionEnum(
        ['BOOLEAN', 'CURRENCY', 'DATE', 'DATETIME', 'EMAIL', 'LINK', 'NUMERIC', 'STATUS', 'STRING'],
        {
          example: null,
          description: 'Type of data represented by this property.',
          default: undefined,
        },
      ),
    ),
    label: t.Optional(
      t.String({
        example: null,
        description: "The label for this property as you'd like it displayed to users.",
      }),
    ),
    name: t.Optional(
      t.String({
        example: null,
        description: 'An internal identifier for this property. This value must be unique TODO.',
      }),
    ),
    value: t.String({ example: null, description: 'The value of the property' }),
  },
  { example: null },
)

export const IntegratorObjectResultSchema = t.Object(
  {
    actions: t.Array(
      t.Union([ActionHookActionBodySchema, IFrameActionBodySchema], { example: null }),
      {
        example: null,
        description:
          'A list of actions associated with the card, which can include action hooks, confirmation action hooks, or iframes.',
      },
    ),
    id: t.String({ example: null, description: 'The unique identifier for the card.' }),
    linkUrl: t.Optional(
      t.String({ example: null, description: 'A URL used on the title of the card' }),
    ),
    title: t.String({
      example: null,
      description: 'The top-level title for this card. Displayed to users in the CRM UI.',
    }),
    tokens: t.Array(ObjectTokenSchema, {
      example: null,
      description: 'A collection of tokens representing specific properties related to the card.',
    }),
  },
  { example: null },
)

export const TopLevelActionsSchema = t.Object(
  {
    primary: t.Optional(
      t.Union([ActionHookActionBodySchema, IFrameActionBodySchema], {
        example: null,
        description:
          'Defines the primary action for a card, which can be either an action hook or an iframe.',
      }),
    ),
    secondary: t.Array(
      t.Union([ActionHookActionBodySchema, IFrameActionBodySchema], { example: null }),
      {
        example: null,
        description:
          'Specifies a list of secondary actions for a card, each of which can be an action hook or an iframe.',
      },
    ),
    settings: t.Optional(IFrameActionBodySchema),
  },
  { example: null },
)

export const IntegratorCardPayloadResponseSchema = t.Object(
  {
    allItemsLinkUrl: t.Optional(
      t.String({
        example: null,
        description:
          'URL to a page the integrator has built that displays all details for this card. This URL will be displayed to users under a `See more [x]` link if there are more than five items in your response, where `[x]` is the value of `itemLabel`.',
      }),
    ),
    cardLabel: t.Optional(
      t.String({
        example: null,
        description:
          "The label to be used for the `allItemsLinkUrl` link (e.g. 'See more tickets'). If not provided, this falls back to the card's title.",
      }),
    ),
    responseVersion: t.UnionEnum(['v1', 'v3'], {
      example: null,
      description: 'The number version of the response.',
      default: undefined,
    }),
    sections: t.Array(IntegratorObjectResultSchema, {
      example: null,
      description: 'A list of up to five valid card sub categories.',
    }),
    topLevelActions: t.Optional(TopLevelActionsSchema),
    totalCount: t.Integer({
      format: 'int32',
      minimum: -2147483648,
      maximum: 2147483647,
      example: null,
      description: 'The total number of card properties that will be sent in this response.',
    }),
  },
  { example: null },
)

export const PublicCardFetchBodySchema = t.Object(
  {
    objectTypes: t.Array(CardObjectTypeBodySchema, {
      example: null,
      description:
        'An array of CRM object types where this card should be displayed. HubSpot will call your target URL whenever a user visits a record page of the types defined here.',
    }),
    targetUrl: t.String({
      example: null,
      description:
        'URL to a service endpoint that will respond with details for this card. HubSpot will call this endpoint each time a user visits a CRM record page where this card should be displayed.',
    }),
  },
  { example: null },
)

export const PublicCardResponseSchema = t.Object(
  {
    actions: CardActionsSchema,
    auditHistory: t.Array(CardAuditResponseSchema, {
      example: null,
      description:
        'A list of actions performed on the card, including creation, deletion, and updates.',
    }),
    createdAt: t.Optional(
      t.Date({ example: null, description: 'The date and time when the card was created.' }),
    ),
    display: CardDisplayBodySchema,
    fetch: PublicCardFetchBodySchema,
    id: t.String({ example: null, description: 'The unique id of the card.' }),
    title: t.String({
      example: null,
      description: 'The top-level title for this card. Displayed to users in the CRM UI.',
    }),
    updatedAt: t.Optional(
      t.Date({ example: null, description: 'The date and time when the card was last updated.' }),
    ),
  },
  { example: null },
)

export const PublicCardListResponseSchema = t.Object(
  {
    results: t.Array(PublicCardResponseSchema, {
      example: null,
      description: 'A list of card responses',
    }),
  },
  { example: null },
)
