import { defineHandler } from 'hono/factory'
import * as z from 'zod'

export const ActionConfirmationBodySchema = z
  .object({
    cancelButtonLabel: z
      .string()
      .meta({ description: 'The label for the button that cancels the action.', examples: [null] }),
    confirmButtonLabel: z
      .string()
      .meta({
        description: 'The label for the button that confirms the action.',
        examples: [null],
      }),
    prompt: z
      .string()
      .meta({
        description: 'The message displayed to the user to confirm the action.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type ActionConfirmationBody = z.infer<typeof ActionConfirmationBodySchema>

export const ActionHookActionBodySchema = z
  .object({
    confirmation: ActionConfirmationBodySchema.exactOptional(),
    httpMethod: z
      .enum(['CONNECT', 'DELETE', 'GET', 'HEAD', 'OPTIONS', 'PATCH', 'POST', 'PUT', 'TRACE'])
      .meta({
        description:
          'The HTTP method to be used when making the call, which can be set to GET, POST, PUT, DELETE, or PATCH. If using GET or DELETE',
        examples: [null],
      }),
    label: z
      .string()
      .meta({
        description: "The label for this property as you'd like it displayed to users.",
        examples: [null],
      })
      .exactOptional(),
    propertyNamesIncluded: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description:
          'A list of property names that will be included on the action. See the documentation for more information',
        examples: [null],
      }),
    type: z
      .literal('ACTION_HOOK')
      .default('ACTION_HOOK')
      .meta({ description: 'The type of status.', examples: [null] }),
    url: z
      .string()
      .meta({
        description: 'The URL endpoint that will be called when the action is triggered.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type ActionHookActionBody = z.infer<typeof ActionHookActionBodySchema>

export const CardActionsSchema = z
  .object({
    baseUrls: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description:
          "A list of URL prefixes that will be accepted for card action URLs. If your data fetch response includes an action URL that doesn't begin with one of these values, it will result in an error and the card will not be displayed.",
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type CardActions = z.infer<typeof CardActionsSchema>

export const CardAuditResponseSchema = z
  .object({
    actionType: z
      .enum(['CREATE', 'DELETE', 'UPDATE'])
      .meta({
        description: 'The type of action performed, with possible values: CREATE, DELETE, UPDATE.',
        examples: [null],
      }),
    applicationId: z
      .int32()
      .meta({
        description: 'The ID of the application associated with the card.',
        examples: [null],
      }),
    authSource: z
      .enum(['APP', 'EXTERNAL', 'INTERNAL'])
      .meta({
        description:
          'The source of authentication for the action, with possible values: APP, EXTERNAL, INTERNAL.',
        examples: [null],
      }),
    changedAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The timestamp indicating when the change occurred.',
        examples: [null],
      }),
    initiatingUserId: z
      .int32()
      .meta({ description: 'The ID of the user who initiated the action.', examples: [null] }),
    objectTypeId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The ID of the card.', examples: [null] }),
  })
  .meta({ examples: [null] })

export type CardAuditResponse = z.infer<typeof CardAuditResponseSchema>

export const DisplayOptionSchema = z
  .object({
    label: z
      .string()
      .meta({
        description: 'The text that will be displayed to users for this option.',
        examples: [null],
      }),
    name: z
      .string()
      .meta({ description: 'JSON-friendly unique name for option.', examples: [null] }),
    type: z
      .enum(['DANGER', 'DEFAULT', 'INFO', 'SUCCESS', 'WARNING'])
      .meta({ description: 'The type of status.', examples: [null] }),
  })
  .meta({ examples: [null] })

export type DisplayOption = z.infer<typeof DisplayOptionSchema>

export const CardDisplayPropertySchema = z
  .object({
    dataType: z
      .enum([
        'BOOLEAN',
        'CURRENCY',
        'DATE',
        'DATETIME',
        'EMAIL',
        'LINK',
        'NUMERIC',
        'STATUS',
        'STRING',
      ])
      .meta({ description: 'Type of data represented by this property.', examples: [null] }),
    label: z
      .string()
      .meta({
        description: "The label for this property as you'd like it displayed to users.",
        examples: [null],
      }),
    name: z
      .string()
      .meta({
        description: 'An internal identifier for this property. This value must be unique TODO.',
        examples: [null],
      }),
    options: z
      .array(DisplayOptionSchema)
      .meta({
        description:
          'An array of available options that can be displayed. Only used in when `dataType` is `STATUS`.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type CardDisplayProperty = z.infer<typeof CardDisplayPropertySchema>

export const CardDisplayBodySchema = z
  .object({
    properties: z
      .array(CardDisplayPropertySchema)
      .meta({
        description:
          'Card display properties. These will will be rendered as "label : value" pairs in the card UI. See the [example card](#) in the overview docs for more details.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type CardDisplayBody = z.infer<typeof CardDisplayBodySchema>

export const CardObjectTypeBodySchema = z
  .object({
    name: z
      .enum(['companies', 'contacts', 'deals', 'marketing_events', 'tickets'])
      .meta({
        description: 'A CRM object type where this card should be displayed.',
        examples: [null],
      }),
    propertiesToSend: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description:
          "An array of properties that should be sent to this card's target URL when the data fetch request is made. Must be valid properties for the corresponding CRM object type.",
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type CardObjectTypeBody = z.infer<typeof CardObjectTypeBodySchema>

export const CardFetchBodySchema = z
  .object({
    cardType: z
      .enum(['EXTERNAL', 'SERVERLESS'])
      .meta({
        description: 'A deprecated field to determine the type of card returned.',
        examples: [null],
      }),
    objectTypes: z
      .array(CardObjectTypeBodySchema)
      .meta({
        description:
          'An array of CRM object types where this card should be displayed. HubSpot will call your data fetch URL whenever a user visits a record page of the types defined here.',
        examples: [null],
      }),
    serverlessFunction: z
      .string()
      .meta({
        description: 'A deprecated field to specify serverless functionality with the card',
        examples: [null],
      })
      .exactOptional(),
    targetUrl: z
      .string()
      .meta({
        description:
          'URL to a service endpoints that will respond with card details. HubSpot will call this endpoint each time a user visits a CRM record page where this card should be displayed.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type CardFetchBody = z.infer<typeof CardFetchBodySchema>

export const CardCreateRequestSchema = z
  .object({
    actions: CardActionsSchema,
    display: CardDisplayBodySchema,
    fetch: CardFetchBodySchema,
    title: z
      .string()
      .meta({
        description: 'The top-level title for this card. Displayed to users in the CRM UI.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type CardCreateRequest = z.infer<typeof CardCreateRequestSchema>

export const CardFetchBodyPatchSchema = z
  .object({
    cardType: z
      .enum(['EXTERNAL', 'SERVERLESS'])
      .meta({
        description: 'A deprecated field to determine the type of card returned.',
        examples: [null],
      })
      .exactOptional(),
    objectTypes: z
      .array(CardObjectTypeBodySchema)
      .meta({
        description:
          'An array of CRM object types where this card should be displayed. HubSpot will call your target URL whenever a user visits a record page of the types defined here.',
        examples: [null],
      }),
    serverlessFunction: z
      .string()
      .meta({
        description: 'A deprecated field to specify serverless functionality with the card',
        examples: [null],
      })
      .exactOptional(),
    targetUrl: z
      .string()
      .meta({
        description:
          'URL to a service endpoint that will respond with details for this card. HubSpot will call this endpoint each time a user visits a CRM record page where this card should be displayed.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type CardFetchBodyPatch = z.infer<typeof CardFetchBodyPatchSchema>

export const CardMigrateViewsRequestSchema = z
  .object({
    allowDuplicateAppCardIds: z
      .boolean()
      .meta({
        description:
          'A boolean flag indicating whether duplicate app card IDs are allowed during the migration process.',
        examples: [null],
      }),
    appCardId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The unique identifier for the new app card to which views will be migrated. This is an integer in int64 format.',
        examples: [null],
      }),
    helpdeskAppCardId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The unique identifier for the helpdesk app card, if applicable. This is an integer in int64 format.',
        examples: [null],
      })
      .exactOptional(),
    legacyCrmCardId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The unique identifier for the legacy CRM card. This is an integer in int64 format.',
        examples: [null],
      }),
    tabAppCardId: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ examples: [null] })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type CardMigrateViewsRequest = z.infer<typeof CardMigrateViewsRequestSchema>

export const CardMigrateViewsResponseSchema = z
  .object({
    endedAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The timestamp for when the migration ended.', examples: [null] })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description: 'A human readable message describing the progress of the migration.',
        examples: [null],
      }),
    remainingPortalCount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description:
          'The number of portals that remain to be swapped from the Legacy CRM Card to the App Card',
        examples: [null],
      })
      .exactOptional(),
    startedAt: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({ description: 'The timestamp for when the migration started.', examples: [null] })
      .exactOptional(),
    totalPortalCount: z
      .union([z.bigint(), z.number().int(), z.string().regex(/^-?\d+$/)])
      .transform((val) => BigInt(val))
      .pipe(z.int64())
      .meta({
        description: 'The total number of portals that have access to the Legacy CRM Card',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type CardMigrateViewsResponse = z.infer<typeof CardMigrateViewsResponseSchema>

export const CardPatchRequestSchema = z
  .object({
    actions: CardActionsSchema.exactOptional(),
    display: CardDisplayBodySchema.exactOptional(),
    fetch: CardFetchBodyPatchSchema.exactOptional(),
    title: z
      .string()
      .meta({
        description: 'The top-level title for this card. Displayed to users in the CRM UI.',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type CardPatchRequest = z.infer<typeof CardPatchRequestSchema>

export const ErrorDetailSchema = z
  .object({
    code: z
      .string()
      .meta({ description: 'The status code associated with the error detail', examples: [null] })
      .exactOptional(),
    context: z
      .record(z.string(), z.array(z.string().meta({ examples: [null] })).meta({ examples: [null] }))
      .meta({
        description: 'Context about the error condition',
        examples: ['{missingScopes=[scope1, scope2]}'],
      })
      .exactOptional(),
    in: z
      .string()
      .meta({
        description: 'The name of the field or parameter in which the error was found.',
        examples: [null],
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A human readable message describing the error along with remediation steps where appropriate',
        examples: [null],
      }),
    subCategory: z
      .string()
      .meta({
        description: 'A specific category that contains more specific detail about the error',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
    description:
      'Represents detailed information about an error that occurred in the API. This component is used to provide additional context and specifics about errors, typically as part of an error response.',
    examples: [null],
  })

export type ErrorDetail = z.infer<typeof ErrorDetailSchema>

export const ErrorSchema = z
  .object({
    category: z.string().meta({ description: 'The error category', examples: [null] }),
    context: z
      .record(z.string(), z.array(z.string().meta({ examples: [null] })).meta({ examples: [null] }))
      .meta({
        description: 'Context about the error condition',
        examples: ['{invalidPropertyName=[propertyValue], missingScopes=[scope1, scope2]}'],
      })
      .exactOptional(),
    correlationId: z
      .uuid()
      .meta({
        description:
          'A unique identifier for the request. Include this value with any error reports or support tickets',
        examples: ['aeb5f871-7f07-4993-9211-075dc63e7cbf'],
      }),
    errors: z
      .array(ErrorDetailSchema)
      .meta({ description: 'further information about the error', examples: [null] })
      .exactOptional(),
    links: z
      .record(z.string(), z.string().meta({ examples: [null] }))
      .meta({
        description:
          'A map of link names to associated URIs containing documentation about the error or recommended remediation steps',
        examples: [null],
      })
      .exactOptional(),
    message: z
      .string()
      .meta({
        description:
          'A human readable message describing the error along with remediation steps where appropriate',
        examples: ['An error occurred'],
      }),
    subCategory: z
      .string()
      .meta({
        description: 'A specific category that contains more specific detail about the error',
        examples: [null],
      })
      .exactOptional(),
  })
  .meta({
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
  })

export type Error = z.infer<typeof ErrorSchema>

export const IFrameActionBodySchema = z
  .object({
    height: z
      .int32()
      .meta({ description: 'The height of the iframe in pixels.', examples: [null] }),
    label: z
      .string()
      .meta({
        description: "The label for this property as you'd like it displayed to users.",
        examples: [null],
      })
      .exactOptional(),
    propertyNamesIncluded: z
      .array(z.string().meta({ examples: [null] }))
      .meta({
        description: 'A list of property names that will be included on the url of the iframe.',
        examples: [null],
      }),
    type: z
      .literal('IFRAME')
      .default('IFRAME')
      .meta({ description: 'The type of status.', examples: [null] }),
    url: z
      .string()
      .meta({
        description: 'The URL endpoint that will be loaded in the iframe when triggered.',
        examples: [null],
      }),
    width: z.int32().meta({ description: 'The width of the iframe in pixels.', examples: [null] }),
  })
  .meta({ examples: [null] })

export type IFrameActionBody = z.infer<typeof IFrameActionBodySchema>

export const ObjectTokenSchema = z
  .object({
    dataType: z
      .enum([
        'BOOLEAN',
        'CURRENCY',
        'DATE',
        'DATETIME',
        'EMAIL',
        'LINK',
        'NUMERIC',
        'STATUS',
        'STRING',
      ])
      .meta({ description: 'Type of data represented by this property.', examples: [null] })
      .exactOptional(),
    label: z
      .string()
      .meta({
        description: "The label for this property as you'd like it displayed to users.",
        examples: [null],
      })
      .exactOptional(),
    name: z
      .string()
      .meta({
        description: 'An internal identifier for this property. This value must be unique TODO.',
        examples: [null],
      })
      .exactOptional(),
    value: z.string().meta({ description: 'The value of the property', examples: [null] }),
  })
  .meta({ examples: [null] })

export type ObjectToken = z.infer<typeof ObjectTokenSchema>

export const IntegratorObjectResultSchema = z
  .object({
    actions: z
      .array(z.xor([ActionHookActionBodySchema, IFrameActionBodySchema]).meta({ examples: [null] }))
      .meta({
        description:
          'A list of actions associated with the card, which can include action hooks, confirmation action hooks, or iframes.',
        examples: [null],
      }),
    id: z.string().meta({ description: 'The unique identifier for the card.', examples: [null] }),
    linkUrl: z
      .string()
      .meta({ description: 'A URL used on the title of the card', examples: [null] })
      .exactOptional(),
    title: z
      .string()
      .meta({
        description: 'The top-level title for this card. Displayed to users in the CRM UI.',
        examples: [null],
      }),
    tokens: z
      .array(ObjectTokenSchema)
      .meta({
        description: 'A collection of tokens representing specific properties related to the card.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type IntegratorObjectResult = z.infer<typeof IntegratorObjectResultSchema>

export const TopLevelActionsSchema = z
  .object({
    primary: z
      .xor([ActionHookActionBodySchema, IFrameActionBodySchema])
      .meta({
        description:
          'Defines the primary action for a card, which can be either an action hook or an iframe.',
        examples: [null],
      })
      .exactOptional(),
    secondary: z
      .array(z.xor([ActionHookActionBodySchema, IFrameActionBodySchema]).meta({ examples: [null] }))
      .meta({
        description:
          'Specifies a list of secondary actions for a card, each of which can be an action hook or an iframe.',
        examples: [null],
      }),
    settings: IFrameActionBodySchema.exactOptional(),
  })
  .meta({ examples: [null] })

export type TopLevelActions = z.infer<typeof TopLevelActionsSchema>

export const IntegratorCardPayloadResponseSchema = z
  .object({
    allItemsLinkUrl: z
      .string()
      .meta({
        description:
          'URL to a page the integrator has built that displays all details for this card. This URL will be displayed to users under a `See more [x]` link if there are more than five items in your response, where `[x]` is the value of `itemLabel`.',
        examples: [null],
      })
      .exactOptional(),
    cardLabel: z
      .string()
      .meta({
        description:
          "The label to be used for the `allItemsLinkUrl` link (e.g. 'See more tickets'). If not provided, this falls back to the card's title.",
        examples: [null],
      })
      .exactOptional(),
    responseVersion: z
      .enum(['v1', 'v3'])
      .meta({ description: 'The number version of the response.', examples: [null] }),
    sections: z
      .array(IntegratorObjectResultSchema)
      .meta({ description: 'A list of up to five valid card sub categories.', examples: [null] }),
    topLevelActions: TopLevelActionsSchema.exactOptional(),
    totalCount: z
      .int32()
      .meta({
        description: 'The total number of card properties that will be sent in this response.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type IntegratorCardPayloadResponse = z.infer<typeof IntegratorCardPayloadResponseSchema>

export const PublicCardFetchBodySchema = z
  .object({
    objectTypes: z
      .array(CardObjectTypeBodySchema)
      .meta({
        description:
          'An array of CRM object types where this card should be displayed. HubSpot will call your target URL whenever a user visits a record page of the types defined here.',
        examples: [null],
      }),
    targetUrl: z
      .string()
      .meta({
        description:
          'URL to a service endpoint that will respond with details for this card. HubSpot will call this endpoint each time a user visits a CRM record page where this card should be displayed.',
        examples: [null],
      }),
  })
  .meta({ examples: [null] })

export type PublicCardFetchBody = z.infer<typeof PublicCardFetchBodySchema>

export const PublicCardResponseSchema = z
  .object({
    actions: CardActionsSchema,
    auditHistory: z
      .array(CardAuditResponseSchema)
      .meta({
        description:
          'A list of actions performed on the card, including creation, deletion, and updates.',
        examples: [null],
      }),
    createdAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date and time when the card was created.', examples: [null] })
      .exactOptional(),
    display: CardDisplayBodySchema,
    fetch: PublicCardFetchBodySchema,
    id: z.string().meta({ description: 'The unique id of the card.', examples: [null] }),
    title: z
      .string()
      .meta({
        description: 'The top-level title for this card. Displayed to users in the CRM UI.',
        examples: [null],
      }),
    updatedAt: z.iso
      .datetime({ offset: true })
      .meta({ description: 'The date and time when the card was last updated.', examples: [null] })
      .exactOptional(),
  })
  .meta({ examples: [null] })

export type PublicCardResponse = z.infer<typeof PublicCardResponseSchema>

export const PublicCardListResponseSchema = z
  .object({
    results: z
      .array(PublicCardResponseSchema)
      .meta({ description: 'A list of card responses', examples: [null] }),
  })
  .meta({ examples: [null] })

export type PublicCardListResponse = z.infer<typeof PublicCardListResponseSchema>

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
  param: z.object({
    appId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] }),
  }),
  response: PublicCardListResponseSchema,
})

export const postCrmExtensionsCardsDev202609AppIdHandler = defineHandler({
  param: z.object({
    appId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] }),
  }),
  json: CardCreateRequestSchema,
  response: PublicCardResponseSchema,
})

export const postCrmExtensionsCardsDev202609AppIdViewsMigrateHandler = defineHandler({
  param: z.object({
    appId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] }),
  }),
  json: CardMigrateViewsRequestSchema,
  response: CardMigrateViewsResponseSchema,
})

export const getCrmExtensionsCardsDev202609AppIdCardIdHandler = defineHandler({
  param: z.object({
    appId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] }),
    cardId: z.string().meta({ examples: [null] }),
  }),
  response: PublicCardResponseSchema,
})

export const deleteCrmExtensionsCardsDev202609AppIdCardIdHandler = defineHandler({
  param: z.object({
    appId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] }),
    cardId: z.string().meta({ examples: [null] }),
  }),
})

export const patchCrmExtensionsCardsDev202609AppIdCardIdHandler = defineHandler({
  param: z.object({
    appId: z
      .preprocess(
        (val) => (typeof val === 'string' && /^-?(?:0|[1-9]\d*)$/.test(val) ? Number(val) : val),
        z.int32(),
      )
      .meta({ examples: [null] }),
    cardId: z.string().meta({ examples: [null] }),
  }),
  json: CardPatchRequestSchema,
  response: PublicCardResponseSchema,
})
