import { resolver } from 'hono-openapi'
import { Effect, Schema } from 'effect'

export const AdminAddClaimItemsSchema = Schema.Struct({
  items: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        id: Schema.String.annotate({ description: "The ID of the order's item." }),
        quantity: Schema.Number.annotate({
          description: "The quantity of the order's item to add to the claim.",
        }),
        reason: Schema.optionalKey(
          Schema.Literals(['missing_item', 'wrong_item', 'production_failure', 'other']).annotate({
            description: 'The reason the item is claimed.',
          }),
        ),
        description: Schema.optionalKey(
          Schema.String.annotate({ description: "The item's description." }),
        ),
        internal_note: Schema.optionalKey(
          Schema.String.annotate({ description: "A note that's only viewed by admin users." }),
        ),
        metadata: Schema.optionalKey(
          Schema.Struct({}).annotate({ description: 'Key-value pairs of custom data.' }),
        ),
      }).annotate({ description: "An item's details." }),
    ).annotate({ description: "The item's details." }),
  ),
})
  .annotate({ description: 'The details of the order items to add to the claim.' })
  .annotate({ identifier: 'AdminAddClaimItems' })

export type AdminAddClaimItems = Schema.Schema.Type<typeof AdminAddClaimItemsSchema>

export const AdminAddClaimOutboundItemsSchema = Schema.Struct({
  items: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        quantity: Schema.Number.annotate({ description: 'The quantity to send to the customer.' }),
        internal_note: Schema.optionalKey(
          Schema.String.annotate({ description: 'A note viewed only by admin users.' }),
        ),
        metadata: Schema.optionalKey(
          Schema.Struct({}).annotate({ description: 'Key-value pairs of custom data.' }),
        ),
        variant_id: Schema.String.annotate({
          description: 'The ID of the product variant to send to the customer.',
        }),
        unit_price: Schema.optionalKey(
          Schema.Number.annotate({ description: "The item's unit price." }),
        ),
      }).annotate({ description: "An item's details." }),
    ).annotate({ description: "The outbound item's details." }),
  ),
})
  .annotate({ description: 'The details of the outbound items to add to the claim.' })
  .annotate({ identifier: 'AdminAddClaimOutboundItems' })

export type AdminAddClaimOutboundItems = Schema.Schema.Type<typeof AdminAddClaimOutboundItemsSchema>

export const AdminAddDraftOrderItemsSchema = Schema.Struct({
  items: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        quantity: Schema.Number.annotate({ description: "The item's quantity." }),
        variant_id: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The ID of the variant to add to the draft order.',
          }),
        ),
        title: Schema.optionalKey(Schema.String.annotate({ description: "The item's title." })),
        unit_price: Schema.optionalKey(
          Schema.Number.annotate({ description: "The item's unit price." }),
        ),
        compare_at_unit_price: Schema.optionalKey(
          Schema.Number.annotate({
            description: 'The original price of the item before a promotion or sale.',
          }),
        ),
        internal_note: Schema.optionalKey(
          Schema.String.annotate({
            description: 'A note viewed only by admin users about the item.',
          }),
        ),
        allow_backorder: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: "Whether the item can be purchased if it's out of stock.",
          }),
        ),
        metadata: Schema.optionalKey(
          Schema.Struct({}).annotate({
            description: "The item's metadata, can hold custom key-value pairs.",
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/admin#manage-metadata',
              description: 'Learn how to manage metadata',
            },
          }),
        ),
      }).annotate({ description: "The item's details" }),
    ).annotate({ description: 'The items to add to the draft order.' }),
  ),
})
  .annotate({ description: 'The details of the items to add to a draft order.' })
  .annotate({ identifier: 'AdminAddDraftOrderItems' })

export type AdminAddDraftOrderItems = Schema.Schema.Type<typeof AdminAddDraftOrderItemsSchema>

export const AdminAddDraftOrderPromotionsSchema = Schema.Struct({
  promo_codes: Schema.Array(
    Schema.String.annotate({ description: "A promotion's code." }),
  ).annotate({ description: 'The list promotion codes to add to the draft order.' }),
})
  .annotate({ description: 'The details of the promotions to add to a draft order.' })
  .annotate({ identifier: 'AdminAddDraftOrderPromotions' })

export type AdminAddDraftOrderPromotions = Schema.Schema.Type<
  typeof AdminAddDraftOrderPromotionsSchema
>

export const AdminAddDraftOrderShippingMethodSchema = Schema.Struct({
  shipping_option_id: Schema.String.annotate({
    description: 'The ID of the shipping option that this method is created from.',
  }),
  custom_amount: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "A custom amount to be charged for this shipping method. If not provided, the shipping option's amount will be used.",
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: "The shipping method's description." }),
  ),
  internal_note: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A note viewed only by admin users about the shipping method.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The shipping method's metadata, can hold custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/admin#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
})
  .annotate({ description: 'The details of the shipping method to add to a draft order.' })
  .annotate({ identifier: 'AdminAddDraftOrderShippingMethod' })

export type AdminAddDraftOrderShippingMethod = Schema.Schema.Type<
  typeof AdminAddDraftOrderShippingMethodSchema
>

export const AdminAddExchangeInboundItemsSchema = Schema.Struct({
  items: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        id: Schema.String.annotate({ description: "The ID of the order's item." }),
        quantity: Schema.Number.annotate({ description: "The item's quantity." }),
        description: Schema.optionalKey(
          Schema.String.annotate({ description: "The item's description." }),
        ),
        internal_note: Schema.optionalKey(
          Schema.String.annotate({ description: 'A note viewed only by admin users.' }),
        ),
        reason_id: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The ID of the return reason to associate with the item.',
          }),
        ),
        metadata: Schema.optionalKey(
          Schema.Struct({}).annotate({
            description: "The item's metadata, can hold custom key-value pairs.",
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/admin#manage-metadata',
              description: 'Learn how to manage metadata',
            },
          }),
        ),
      }).annotate({ description: "An item's details." }),
    ).annotate({ description: 'The details of the inbound (return) items.' }),
  ),
  location_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the location to which outbound items are sent from.',
    }),
  ),
})
  .annotate({ description: 'The details of the inbound (return) items.' })
  .annotate({ identifier: 'AdminAddExchangeInboundItems' })

export type AdminAddExchangeInboundItems = Schema.Schema.Type<
  typeof AdminAddExchangeInboundItemsSchema
>

export const AdminAddExchangeOutboundItemsSchema = Schema.Struct({
  items: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        variant_id: Schema.String.annotate({
          description: 'The ID of the associated product variant.',
        }),
        quantity: Schema.Number.annotate({ description: "The item's quantity." }),
        unit_price: Schema.optionalKey(
          Schema.Number.annotate({ description: "The item's unit price." }),
        ),
        internal_note: Schema.optionalKey(
          Schema.String.annotate({ description: 'A note viewed only by admin users.' }),
        ),
        allow_backorder: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: "Whether the item can be added even if it's not in stock.",
          }),
        ),
        metadata: Schema.optionalKey(
          Schema.Struct({}).annotate({
            description: "The item's metadata, can hold custom key-value pairs.",
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/admin#manage-metadata',
              description: 'Learn how to manage metadata',
            },
          }),
        ),
      }).annotate({ description: "An item's details." }),
    ).annotate({ description: 'The details of outbound items.' }),
  ),
})
  .annotate({ description: 'The details of outbound items.' })
  .annotate({ identifier: 'AdminAddExchangeOutboundItems' })

export type AdminAddExchangeOutboundItems = Schema.Schema.Type<
  typeof AdminAddExchangeOutboundItemsSchema
>

export const AdminAddReturnItemSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The item's ID." }),
  quantity: Schema.Number.annotate({ description: "The item's quantity." }),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: "The item's description." }),
  ),
  internal_note: Schema.optionalKey(
    Schema.String.annotate({ description: 'A note viewed only by admin users.' }),
  ),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The item's metadata, can hold custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/admin#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
})
  .annotate({ description: "An item's details." })
  .annotate({ identifier: 'AdminAddReturnItem' })

export type AdminAddReturnItem = Schema.Schema.Type<typeof AdminAddReturnItemSchema>

export const AdminAddReturnItemsSchema = Schema.Struct({
  items: Schema.Array(AdminAddReturnItemSchema).annotate({ description: "The items' details." }),
})
  .annotate({ description: "The items' details." })
  .annotate({ identifier: 'AdminAddReturnItems' })

export type AdminAddReturnItems = Schema.Schema.Type<typeof AdminAddReturnItemsSchema>

export const AdminAddReturnShippingSchema = Schema.Struct({
  shipping_option_id: Schema.String.annotate({
    description: 'The ID of the associated shipping option.',
  }),
  custom_amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Set the price of the shipping method.' }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: "The shipping method's description." }),
  ),
  internal_note: Schema.optionalKey(
    Schema.String.annotate({ description: 'A note viewed only by admin users.' }),
  ),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The exchange's metadata, can hold custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/admin#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
})
  .annotate({ description: "The shipping method's details." })
  .annotate({ identifier: 'AdminAddReturnShipping' })

export type AdminAddReturnShipping = Schema.Schema.Type<typeof AdminAddReturnShippingSchema>

export const AdminApiKeySchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The api key's ID." }),
  token: Schema.String.annotate({ description: "The api key's token." }),
  redacted: Schema.String.annotate({
    description:
      "The redacted form of the API key's token. This is useful when showing portion of the token.",
    jsonSchemaExamples: ['sk_...123'],
  }),
  title: Schema.String.annotate({ description: "The api key's title." }),
  type: Schema.Literals(['secret', 'publishable']).annotate({
    description:
      "The api key's type. `secret` is used for a user's API key, whereas `publishable` is used for Publishable API keys.",
  }),
  last_used_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date and time the API key was last used.' }),
  created_by: Schema.String.annotate({
    description: 'The ID of the user that created the API key, if available.',
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date and time the API key was created.' }),
  revoked_by: Schema.String.annotate({
    description: 'The ID of the user that revoked the API key, if available.',
  }),
  revoked_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({
    description:
      'The date and time the API key was revoked. The API key is considered revoked when this property is set.',
  }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the API key was updated.' }),
  deleted_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the API key was deleted.' }),
})
  .annotate({ description: "The API key's details." })
  .annotate({ identifier: 'AdminApiKey' })

export type AdminApiKey = Schema.Schema.Type<typeof AdminApiKeySchema>

export const AdminApiKeyResponseSchema = Schema.Struct({ api_key: AdminApiKeySchema })
  .annotate({ description: "The API key's details." })
  .annotate({ identifier: 'AdminApiKeyResponse' })

export type AdminApiKeyResponse = Schema.Schema.Type<typeof AdminApiKeyResponseSchema>

export const BasePromotionRuleValueSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The value's ID." }),
  value: Schema.optionalKey(Schema.String.annotate({ description: 'The value.' })),
})
  .annotate({ description: "The rule value's details." })
  .annotate({ identifier: 'BasePromotionRuleValue' })

export type BasePromotionRuleValue = Schema.Schema.Type<typeof BasePromotionRuleValueSchema>

export const AdminPromotionRuleSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The promotion rule's ID." }),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: "The promotion rule's description." }),
  ),
  attribute: Schema.optionalKey(
    Schema.String.annotate({
      description: "The promotion rule's attribute.",
      jsonSchemaExamples: ['customer_group_id'],
    }),
  ),
  operator: Schema.optionalKey(
    Schema.Literals(['gt', 'lt', 'eq', 'ne', 'in', 'lte', 'gte']).annotate({
      description: "The rule's operator.",
    }),
  ),
  values: Schema.Array(BasePromotionRuleValueSchema).annotate({
    description: "The rule's values.",
    jsonSchemaExamples: [['cusgroup_123']],
  }),
})
  .annotate({ description: "The promotion rule's details." })
  .annotate({ identifier: 'AdminPromotionRule' })

export type AdminPromotionRule = Schema.Schema.Type<typeof AdminPromotionRuleSchema>

export const AdminApplicationMethodSchema = Schema.Struct({
  promotion: Schema.optionalKey(Schema.Struct({})),
  target_rules: Schema.optionalKey(
    Schema.Array(AdminPromotionRuleSchema).annotate({
      description: "The application method's target rules.",
    }),
  ),
  buy_rules: Schema.optionalKey(
    Schema.Array(AdminPromotionRuleSchema).annotate({
      description: "The application method's buy rules.",
    }),
  ),
  id: Schema.String.annotate({ description: "The application method's ID." }),
  type: Schema.optionalKey(
    Schema.Literals(['fixed', 'percentage']).annotate({
      description:
        "The application method's type. If it's `fixed`, the promotion discounts a fixed amount. If it's `percentage`, the promotion discounts a percentage.",
    }),
  ),
  target_type: Schema.optionalKey(
    Schema.Literals(['items', 'shipping_methods', 'order']).annotate({
      description:
        "Which item does the promotion apply to. `items` mean the promotion applies to the cart's items; `shipping_methods` means the promotion applies to the cart's shipping methods; `order` means the promotion applies on the entire order.",
    }),
  ),
  allocation: Schema.optionalKey(
    Schema.Literals(['each', 'across']).annotate({
      description:
        'How is the promotion amount discounted. `each` means the discounted amount is applied on each applicable item; `across` means the discounted amount is split accross the applicable items.',
    }),
  ),
  value: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The amount to be discounted.' }),
  ),
  currency_code: Schema.optionalKey(
    Schema.String.annotate({
      description: "The application method's currency code.",
      jsonSchemaExamples: ['usd'],
    }),
  ),
  max_quantity: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The max quantity allowed in the cart for the associated promotion to be applied.',
    }),
  ),
  buy_rules_min_quantity: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The minimum quantity required for a `buyget` promotion to be applied. For example, if the promotion is a "Buy 2 shirts get 1 free", the value of this attribute is `2`.',
    }),
  ),
  apply_to_quantity: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The quantity that results from matching the `buyget` promotion\'s condition. For example, if the promotion is a "Buy 2 shirts get 1 free", the value of this attribute is `1`.',
    }),
  ),
  target_selection_strategy: Schema.optionalKey(
    Schema.Literals(['most_expensive_first', 'cheapest_first']).annotate({
      description: "The application method's target selection strategy.",
    }),
  ),
})
  .annotate({ description: "The application method's details." })
  .annotate({ identifier: 'AdminApplicationMethod' })

export type AdminApplicationMethod = Schema.Schema.Type<typeof AdminApplicationMethodSchema>

export const AdminAssignUserRolesSchema = Schema.Struct({
  assignments: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        role_id: Schema.String.annotate({
          description: 'The ID of the role to assign to the user.',
        }),
        scope: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "The type of the scope's entity, such as `organization`. Must be passed with `scope_id`.",
          }),
        ),
        scope_id: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "The ID of the scope's entity, such as `org_123`. Must be passed with `scope`.",
          }),
        ),
      }).annotate({ description: 'A role to assign to the user.' }),
    ).annotate({ description: 'The roles to assign to the user.' }),
  ),
})
  .annotate({ description: 'The RBAC roles to assign to a user.' })
  .annotate({ identifier: 'AdminAssignUserRoles' })

export type AdminAssignUserRoles = Schema.Schema.Type<typeof AdminAssignUserRolesSchema>

export const AdminAuditLogRequestSchema = Schema.Struct({
  method: Schema.String.annotate({ description: 'The HTTP method, such as `POST`.' }),
  route: Schema.String.annotate({
    description: 'The route pattern, such as `/admin/orders/:id/cancel`.',
  }),
  path: Schema.String.annotate({ description: 'The request path without the query string.' }),
  status_code: Schema.Number.annotate({ description: 'The response status code.' }),
  request_id: Schema.String.annotate({
    description: 'The request ID, the same one that appears in the application logs.',
  }),
  ip_address: Schema.String.annotate({ description: 'The client IP address.' }),
  user_agent: Schema.String.annotate({ description: 'The client user agent.' }),
})
  .annotate({ description: 'The HTTP details of an audit log written for an API request.' })
  .annotate({ identifier: 'AdminAuditLogRequest' })

export type AdminAuditLogRequest = Schema.Schema.Type<typeof AdminAuditLogRequestSchema>

export const AdminAuditLogSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The audit log's ID." }),
  started_at: Schema.String.annotate({
    description: 'When the action started, such as when the request arrived.',
  }),
  ended_at: Schema.String.annotate({
    description: 'When the action ended, such as when the response was sent.',
  }),
  actor_type: Schema.String.annotate({
    description: 'The type of actor that performed the action.',
  }),
  actor_id: Schema.String.annotate({
    description: 'The ID of the user, API key, or customer that performed the action.',
  }),
  impersonator_id: Schema.String.annotate({
    description:
      'The ID of the Medusa staff member that performed the action while acting as the actor, on Cloud.',
  }),
  action: Schema.String.annotate({
    description:
      'The name of the action, such as `order.cancel` or `POST /admin/orders/:id/cancel`.',
  }),
  resource_type: Schema.String.annotate({
    description: 'The type of resource acted on, such as `order`.',
  }),
  resource_id: Schema.String.annotate({
    description:
      "The ID of the resource acted on. It's `null` when the action acts on several resources.",
  }),
  outcome: Schema.Literals(['succeeded', 'denied', 'failed']).annotate({
    description:
      'How the action ended. `denied` is a `401` or `403` response, and `failed` is any other `4xx` or `5xx` response.',
  }),
  request: AdminAuditLogRequestSchema,
  request_data: Schema.Struct({}).annotate({
    description: 'The request fields that the route chose to keep.',
  }),
  response_data: Schema.Struct({}).annotate({
    description: 'The response fields that the route chose to keep.',
  }),
  metadata: Schema.Struct({}).annotate({
    description: 'Any other data attached to the audit log.',
  }),
})
  .annotate({
    description: 'An audit log: one action, who performed it, on which resource, and how it ended.',
  })
  .annotate({ identifier: 'AdminAuditLog' })

export type AdminAuditLog = Schema.Schema.Type<typeof AdminAuditLogSchema>

export const AdminAuditLogDateRangeSchema = Schema.Struct({
  $gt: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Filter by values greater than this parameter. Useful for numbers and dates only.',
    }),
  ),
  $gte: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
    }),
  ),
  $lt: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Filter by values less than this parameter. Useful for numbers and dates only.',
    }),
  ),
  $lte: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
    }),
  ),
})
  .annotate({ description: 'A date range filter, with dates as ISO 8601 strings.' })
  .annotate({ identifier: 'AdminAuditLogDateRange' })

export type AdminAuditLogDateRange = Schema.Schema.Type<typeof AdminAuditLogDateRangeSchema>

export const AdminAuditLogResponseSchema = Schema.Struct({ audit_log: AdminAuditLogSchema })
  .annotate({ description: "The audit log's details." })
  .annotate({ identifier: 'AdminAuditLogResponse' })

export type AdminAuditLogResponse = Schema.Schema.Type<typeof AdminAuditLogResponseSchema>

export const AdminAuthorizeOrderPaymentSessionSchema = Schema.Struct({
  payment_session_id: Schema.String.annotate({ description: "The payment session's ID." }),
})
  .annotate({ description: 'The details for authorizing a payment session for an order.' })
  .annotate({ identifier: 'AdminAuthorizeOrderPaymentSession' })

export type AdminAuthorizeOrderPaymentSession = Schema.Schema.Type<
  typeof AdminAuthorizeOrderPaymentSessionSchema
>

export const AdminPaymentProviderSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The payment provider's ID." }),
  is_enabled: Schema.Boolean.annotate({ description: 'Whether the payment provider is enabled.' }),
})
  .annotate({ description: "The payment provider's details." })
  .annotate({ identifier: 'AdminPaymentProvider' })

export type AdminPaymentProvider = Schema.Schema.Type<typeof AdminPaymentProviderSchema>

export const BaseCaptureSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The payment capture's ID." }),
  amount: Schema.Number.annotate({ description: 'The captured amount.' }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the capture was created.' }),
  created_by: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the user that captured the payment.' }),
  ),
  payment: Schema.Struct({}),
})
  .annotate({ description: 'The details of a captured payment.' })
  .annotate({ identifier: 'BaseCapture' })

export type BaseCapture = Schema.Schema.Type<typeof BaseCaptureSchema>

export const BaseRefundReasonSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The refund reason's ID." }),
  label: Schema.String.annotate({ description: "The refund reason's label." }),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: "The refund reason's description." }),
  ),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The refund reason's metadata, can hold custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/store#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the refund reason was created.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the refund reason was updated.' }),
  code: Schema.String.annotate({ description: "The refund reason's code." }),
})
  .annotate({ description: "The refund reason's details." })
  .annotate({ identifier: 'BaseRefundReason' })

export type BaseRefundReason = Schema.Schema.Type<typeof BaseRefundReasonSchema>

export const BaseRefundSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The refund's ID." }),
  amount: Schema.Number.annotate({ description: "The refund's amount." }),
  refund_reason_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the refund reason.' }),
  ),
  note: Schema.optionalKey(
    Schema.String.annotate({ description: 'More details about the refund.' }),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the refund was created.' }),
  created_by: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the user that created the refund.' }),
  ),
  payment: Schema.Struct({}),
  refund_reason: Schema.optionalKey(BaseRefundReasonSchema),
  idempotency_key: Schema.optionalKey(
    Schema.String.annotate({ description: "The refund's idempotency key." }),
  ),
})
  .annotate({ description: "The refund's details." })
  .annotate({ identifier: 'BaseRefund' })

export type BaseRefund = Schema.Schema.Type<typeof BaseRefundSchema>

export const BasePaymentSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The payment's ID." }),
  amount: Schema.Number.annotate({ description: "The payment's amount." }),
  authorized_amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The amount authorized of the payment.' }),
  ),
  currency_code: Schema.String.annotate({ description: "The payment's currency code." }),
  provider_id: Schema.String.annotate({
    description: 'The ID of the payment provider used to process this payment.',
  }),
  data: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The payment's data, useful for processing by the payment provider.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/resources/commerce-modules/payment/payment#whats-a-payment',
      },
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date the payment was created.' }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date the payment was updated.' }),
  ),
  captured_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date the payment was captured.' }),
  ),
  canceled_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date the payment was canceled.' }),
  ),
  captured_amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The captured amount of the payment.' }),
  ),
  refunded_amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The refunded amount of the payment.' }),
  ),
  captures: Schema.optionalKey(
    Schema.Array(BaseCaptureSchema).annotate({ description: 'The details of payment captures.' }),
  ),
  refunds: Schema.optionalKey(
    Schema.Array(BaseRefundSchema).annotate({ description: 'The details of payment refunds.' }),
  ),
  payment_collection: Schema.optionalKey(Schema.Struct({})),
  payment_session: Schema.optionalKey(Schema.Struct({})),
})
  .annotate({ description: "The payment's details." })
  .annotate({ identifier: 'BasePayment' })

export type BasePayment = Schema.Schema.Type<typeof BasePaymentSchema>

export const AdminPaymentSessionSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The payment session's ID." }),
  amount: Schema.Number.annotate({ description: "The payment session's amount." }),
  currency_code: Schema.String.annotate({
    description: "The payment session's currency code.",
    jsonSchemaExamples: ['usd'],
  }),
  provider_id: Schema.String.annotate({
    description: 'The ID of the payment provider processing this session.',
  }),
  data: Schema.Struct({}).annotate({
    description:
      "The payment session's data, useful for the payment provider processing the payment.",
    jsonSchemaExternalDocs: {
      url: 'https://docs.medusajs.com/resources/commerce-modules/payment/payment-session#data-property',
    },
  }),
  context: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The context around the payment, such as the customer's details.",
      jsonSchemaExamples: [{ customer: { id: 'cus_123' } }],
    }),
  ),
  status: Schema.Literals([
    'authorized',
    'captured',
    'canceled',
    'pending',
    'requires_more',
    'error',
  ]).annotate({ description: "The payment session's status." }),
  authorized_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date the payment session was authorized.' }),
  ),
  payment_collection: Schema.optionalKey(Schema.Struct({})),
  payment: Schema.optionalKey(BasePaymentSchema),
})
  .annotate({ description: "The payment session's details." })
  .annotate({ identifier: 'AdminPaymentSession' })

export type AdminPaymentSession = Schema.Schema.Type<typeof AdminPaymentSessionSchema>

export const AdminRefundSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The refund's ID." }),
  amount: Schema.Number.annotate({ description: "The refund's amount." }),
  refund_reason_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the refund reason.' }),
  ),
  note: Schema.optionalKey(
    Schema.String.annotate({ description: 'More details about the refund.' }),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the refund was created.' }),
  created_by: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the user that created the refund.' }),
  ),
  payment: BasePaymentSchema,
  refund_reason: Schema.optionalKey(BaseRefundReasonSchema),
  idempotency_key: Schema.optionalKey(
    Schema.String.annotate({ description: "The refund's idempotency key." }),
  ),
})
  .annotate({ description: "The refund's details." })
  .annotate({ identifier: 'AdminRefund' })

export type AdminRefund = Schema.Schema.Type<typeof AdminRefundSchema>

export const AdminPaymentSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The payment's ID." }),
  amount: Schema.Number.annotate({ description: "The payment's amount." }),
  authorized_amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The amount authorized of the payment.' }),
  ),
  currency_code: Schema.String.annotate({ description: "The payment's currency code." }),
  provider_id: Schema.String.annotate({
    description: 'The ID of the payment provider used to process this payment.',
  }),
  data: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The payment's data, useful for processing by the payment provider.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/resources/commerce-modules/payment/payment#whats-a-payment',
      },
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date the payment was created.' }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date the payment was updated.' }),
  ),
  captured_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date the payment was captured.' }),
  ),
  canceled_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date the payment was canceled.' }),
  ),
  captured_amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The captured amount of the payment.' }),
  ),
  refunded_amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The refunded amount of the payment.' }),
  ),
  captures: Schema.optionalKey(
    Schema.Array(BaseCaptureSchema).annotate({ description: 'The details of payment captures.' }),
  ),
  refunds: Schema.optionalKey(
    Schema.Array(AdminRefundSchema).annotate({ description: 'The details of payment refunds.' }),
  ),
  payment_collection: Schema.optionalKey(Schema.Struct({})),
  payment_session: Schema.optionalKey(AdminPaymentSessionSchema),
})
  .annotate({ description: "The payment's details." })
  .annotate({ identifier: 'AdminPayment' })

export type AdminPayment = Schema.Schema.Type<typeof AdminPaymentSchema>

export const AdminPaymentCollectionSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The payment collection's ID." }),
  currency_code: Schema.String.annotate({ description: "The payment collection's currency code." }),
  amount: Schema.Number.annotate({ description: 'The total amount to be paid.' }),
  authorized_amount: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The total authorized amount of the collection's payments.",
    }),
  ),
  captured_amount: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The total captured amount of the collection's payments.",
    }),
  ),
  refunded_amount: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The total refunded amount of the collection's payments.",
    }),
  ),
  completed_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date the payment collection was completed.' }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date the payment collection was created.' }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date the payment collection was updated.' }),
  ),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The payment collection's metadata, can hold custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/admin#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
  status: Schema.Literals([
    'canceled',
    'not_paid',
    'awaiting',
    'authorized',
    'partially_authorized',
  ]).annotate({ description: "The payment collection's status." }),
  payment_providers: Schema.Array(AdminPaymentProviderSchema).annotate({
    description: "The payment provider used to process the collection's payments and sessions.",
  }),
  payment_sessions: Schema.optionalKey(
    Schema.Array(AdminPaymentSessionSchema).annotate({
      description: "The payment collection's payment sessions.",
    }),
  ),
  payments: Schema.optionalKey(
    Schema.Array(AdminPaymentSchema).annotate({
      description: "The payment collection's payments.",
    }),
  ),
})
  .annotate({ description: "The payment collection's details." })
  .annotate({ identifier: 'AdminPaymentCollection' })

export type AdminPaymentCollection = Schema.Schema.Type<typeof AdminPaymentCollectionSchema>

export const AdminOrderFulfillmentSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The fulfillment's ID." }),
  location_id: Schema.String.annotate({
    description: 'The ID of the location the items are fulfilled from.',
  }),
  packed_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the items were packed.' }),
  shipped_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the items were shipped.' }),
  delivered_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the items were delivered.' }),
  canceled_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the items were canceled.' }),
  data: Schema.Struct({}).annotate({
    description:
      'Data useful for the fulfillment provider handling it. This is taken from the associated shipping option.',
    jsonSchemaExternalDocs: {
      url: 'https://docs.medusajs.com/resources/commerce-modules/fulfillment/shipping-option#data-property',
    },
  }),
  provider_id: Schema.String.annotate({
    description: 'The ID of the fulfillment provider used to handle the fulfillment.',
  }),
  shipping_option_id: Schema.String.annotate({
    description: 'The ID of the associated shipping option.',
  }),
  metadata: Schema.Struct({}).annotate({
    description: "The fulfillment's metadata, can hold custom key-value pairs.",
    jsonSchemaExternalDocs: {
      url: 'https://docs.medusajs.com/api/admin#manage-metadata',
      description: 'Learn how to manage metadata',
    },
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the fulfillment was created.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the fulfillment was updated.' }),
  requires_shipping: Schema.Boolean.annotate({
    description: 'Whether the fulfillment requires shipping.',
  }),
  created_by: Schema.String.annotate({
    description: 'The ID of the user that created the fulfillment.',
  }),
  marked_shipped_by: Schema.String.annotate({
    description: 'The ID of the user that marked the fulfillment as shipped.',
  }),
})
  .annotate({ description: "The fulfillment's details." })
  .annotate({ identifier: 'AdminOrderFulfillment' })

export type AdminOrderFulfillment = Schema.Schema.Type<typeof AdminOrderFulfillmentSchema>

export const AdminSalesChannelSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The sales channel's ID." }),
  name: Schema.String.annotate({ description: "The sales channel's name." }),
  description: Schema.String.annotate({ description: "The sales channel's description." }),
  is_disabled: Schema.Boolean.annotate({ description: 'Whether the sales channel is disabled.' }),
  metadata: Schema.Struct({}).annotate({
    description: "The sales channel's metadata, can hold custom key-value pairs.",
    jsonSchemaExternalDocs: {
      url: 'https://docs.medusajs.com/api/admin#manage-metadata',
      description: 'Learn how to manage metadata',
    },
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the sales channel was created.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the sales channel was updated.' }),
  deleted_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the sales channel was deleted.' }),
})
  .annotate({ description: "The sales channel's details." })
  .annotate({ identifier: 'AdminSalesChannel' })

export type AdminSalesChannel = Schema.Schema.Type<typeof AdminSalesChannelSchema>

export const AdminCustomerGroupSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The customer group's ID." }),
  name: Schema.String.annotate({ description: "The customer group's name." }),
  customers: Schema.Array(Schema.Struct({})).annotate({
    description: "The customer group's customers.",
  }),
  metadata: Schema.Struct({}).annotate({
    description: "The customer group's metadata, used to store custom key-value pairs.",
    jsonSchemaExternalDocs: {
      url: 'https://docs.medusajs.com/api/admin#manage-metadata',
      description: 'Learn how to manage metadata',
    },
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: "The customer group's creation date." }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: "The customer group's update date." }),
})
  .annotate({ description: "The customer group's details." })
  .annotate({ identifier: 'AdminCustomerGroup' })

export type AdminCustomerGroup = Schema.Schema.Type<typeof AdminCustomerGroupSchema>

export const AdminCustomerAddressSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The address's ID." }),
  address_name: Schema.String.annotate({ description: "The address's name." }),
  is_default_shipping: Schema.Boolean.annotate({
    description: 'Whether the address is the default shipping address.',
  }),
  is_default_billing: Schema.Boolean.annotate({
    description: 'Whether the address is the default billing address.',
  }),
  customer_id: Schema.String.annotate({
    description: 'The ID of the customer that this address belongs to.',
  }),
  company: Schema.String.annotate({ description: "The customer's company." }),
  first_name: Schema.String.annotate({ description: "The customer's first name." }),
  last_name: Schema.String.annotate({ description: "The customer's last name." }),
  address_1: Schema.String.annotate({ description: "The address's first line." }),
  address_2: Schema.String.annotate({ description: "The address's second line." }),
  city: Schema.String.annotate({ description: "The address's city." }),
  country_code: Schema.String.annotate({
    description: "The address's country code.",
    jsonSchemaExamples: ['us'],
  }),
  province: Schema.String.annotate({
    description: "The address's lower-case ISO 3166-2 province code.",
    jsonSchemaExamples: ['us-ca'],
    jsonSchemaExternalDocs: {
      url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
      description: 'Learn more about ISO 3166-2',
    },
  }),
  postal_code: Schema.String.annotate({ description: "The address's postal code." }),
  phone: Schema.String.annotate({ description: "The address's phone." }),
  metadata: Schema.Struct({}).annotate({
    description: "The address's metadata, used to store custom key-value pairs.",
    jsonSchemaExternalDocs: {
      url: 'https://docs.medusajs.com/api/admin#manage-metadata',
      description: 'Learn how to manage metadata',
    },
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: "The address's creation date." }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: "The address's update date." }),
})
  .annotate({ description: "The customer's address." })
  .annotate({ identifier: 'AdminCustomerAddress' })

export type AdminCustomerAddress = Schema.Schema.Type<typeof AdminCustomerAddressSchema>

export const AdminCustomerSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The customer's ID." }),
  has_account: Schema.Boolean.annotate({ description: 'Whether the customer is registered.' }),
  groups: Schema.optionalKey(
    Schema.Array(AdminCustomerGroupSchema).annotate({ description: "The customer's groups." }),
  ),
  email: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
  ).annotate({ description: "The customer's email." }),
  default_billing_address_id: Schema.String.annotate({
    description: 'The ID of the address used as the default billing address.',
  }),
  default_shipping_address_id: Schema.String.annotate({
    description: 'The ID of the address used as the default shipping address.',
  }),
  company_name: Schema.String.annotate({ description: "The customer's company name." }),
  first_name: Schema.String.annotate({ description: "The customer's first name." }),
  last_name: Schema.String.annotate({ description: "The customer's last name." }),
  addresses: Schema.Array(AdminCustomerAddressSchema).annotate({
    description: "The customer's addresses.",
  }),
  phone: Schema.optionalKey(Schema.String.annotate({ description: "The customer's phone." })),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The customer's metadata, used to store custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/admin#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
  created_by: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the user that created this customer, if available.',
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: "The customer's creation date." }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: "The customer's update date." }),
  ),
  deleted_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: "The customer's deletion date." }),
  ),
})
  .annotate({ description: "The customer's details." })
  .annotate({ identifier: 'AdminCustomer' })

export type AdminCustomer = Schema.Schema.Type<typeof AdminCustomerSchema>

export const AdminRegionCountrySchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The country's ID." }),
  iso_2: Schema.optionalKey(
    Schema.String.annotate({ description: "The country's iso 2.", jsonSchemaExamples: ['us'] }),
  ),
  iso_3: Schema.optionalKey(
    Schema.String.annotate({ description: "The country's iso 3.", jsonSchemaExamples: ['usa'] }),
  ),
  num_code: Schema.optionalKey(
    Schema.String.annotate({ description: "The country's num code.", jsonSchemaExamples: [840] }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: "The country's name." })),
  display_name: Schema.optionalKey(
    Schema.String.annotate({ description: "The country's display name." }),
  ),
})
  .annotate({ description: "The country's details." })
  .annotate({ identifier: 'AdminRegionCountry' })

export type AdminRegionCountry = Schema.Schema.Type<typeof AdminRegionCountrySchema>

export const AdminOrderAddressSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The address's ID." }),
  customer_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the customer this address belongs to.' }),
  ),
  first_name: Schema.optionalKey(
    Schema.String.annotate({ description: "The address's first name." }),
  ),
  last_name: Schema.optionalKey(
    Schema.String.annotate({ description: "The address's last name." }),
  ),
  phone: Schema.optionalKey(Schema.String.annotate({ description: "The address's phone." })),
  company: Schema.optionalKey(Schema.String.annotate({ description: "The address's company." })),
  address_1: Schema.optionalKey(
    Schema.String.annotate({ description: "The address's first line." }),
  ),
  address_2: Schema.optionalKey(
    Schema.String.annotate({ description: "The address's second line." }),
  ),
  city: Schema.optionalKey(Schema.String.annotate({ description: "The address's city." })),
  country_code: Schema.optionalKey(
    Schema.String.annotate({
      description: "The address's country code.",
      jsonSchemaExamples: ['us'],
    }),
  ),
  country: Schema.optionalKey(AdminRegionCountrySchema),
  province: Schema.optionalKey(
    Schema.String.annotate({
      description: "The address's lower-case ISO 3166-2 province code.",
      jsonSchemaExamples: ['us-ca'],
      jsonSchemaExternalDocs: {
        url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
        description: 'Learn more about ISO 3166-2',
      },
    }),
  ),
  postal_code: Schema.optionalKey(
    Schema.String.annotate({ description: "The address's postal code." }),
  ),
  metadata: Schema.Struct({}).annotate({
    description: "The address's metadata, can hold custom key-value pairs.",
    jsonSchemaExternalDocs: {
      url: 'https://docs.medusajs.com/api/admin#manage-metadata',
      description: 'Learn how to manage metadata',
    },
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the address was created.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the address was updated.' }),
})
  .annotate({ description: 'An order address.' })
  .annotate({ identifier: 'AdminOrderAddress' })

export type AdminOrderAddress = Schema.Schema.Type<typeof AdminOrderAddressSchema>

export const AdminPriceSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The price's ID." }),
  title: Schema.String.annotate({ description: "The price's title." }),
  currency_code: Schema.String.annotate({
    description: "The price's currency code.",
    jsonSchemaExamples: ['usd'],
  }),
  amount: Schema.Number.annotate({ description: "The price's amount." }),
  raw_amount: Schema.Struct({}).annotate({ description: "The price's raw amount." }),
  min_quantity: Schema.Number.annotate({
    description:
      'The minimum quantity that must be available in the cart for the price to be applied.',
  }),
  max_quantity: Schema.Number.annotate({
    description:
      'The maximum quantity allowed to be available in the cart for the price to be applied.',
  }),
  price_set_id: Schema.String.annotate({ description: 'The ID of the associated price set.' }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the price was created.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the price was updated.' }),
  deleted_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the price was deleted.' }),
})
  .annotate({ description: "The price's details." })
  .annotate({ identifier: 'AdminPrice' })

export type AdminPrice = Schema.Schema.Type<typeof AdminPriceSchema>

export const AdminProductOptionSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The product option's ID." }),
  title: Schema.String.annotate({ description: "The product option's title." }),
  values: Schema.optionalKey(
    Schema.Array(Schema.Struct({})).annotate({ description: "The product option's values." }),
  ),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The product option's metadata, can hold custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/admin#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date the product option was created.' }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date the product option was updated.' }),
  ),
  deleted_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date the product option was deleted.' }),
  ),
  products: Schema.optionalKey(
    Schema.Array(Schema.Struct({})).annotate({ description: 'The products that use the option.' }),
  ),
  is_exclusive: Schema.Boolean.annotate({
    description: 'Whether the option is exclusive to a product.',
  }),
})
  .annotate({ description: "The product option's details." })
  .annotate({ identifier: 'AdminProductOption' })

export type AdminProductOption = Schema.Schema.Type<typeof AdminProductOptionSchema>

export const AdminProductOptionValueSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The value's ID." }),
  value: Schema.String.annotate({ description: 'The value.' }),
  option: Schema.optionalKey(AdminProductOptionSchema),
  option_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the option this value belongs to.' }),
  ),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The value's metadata, can hold custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/admin#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date the value was created.' }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date the value was updated.' }),
  ),
  deleted_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date the value was deleted.' }),
  ),
  rank: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The rank of the value among other option values.' }),
  ),
})
  .annotate({ description: "The product option value's details." })
  .annotate({ identifier: 'AdminProductOptionValue' })

export type AdminProductOptionValue = Schema.Schema.Type<typeof AdminProductOptionValueSchema>

export const BaseCalculatedPriceSetSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The calculated price's ID." }),
  is_calculated_price_price_list: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the calculated price belongs to a price list.',
    }),
  ),
  is_calculated_price_tax_inclusive: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the calculated price is tax inclusive.' }),
  ),
  calculated_amount: Schema.Number.annotate({
    description:
      "The amount of the calculated price, or `null` if there isn't a calculated price. This is the amount shown to the customer.",
  }),
  calculated_amount_with_tax: Schema.optionalKey(
    Schema.Number.annotate({ description: "The calculated price's amount with taxes applied." }),
  ),
  calculated_amount_without_tax: Schema.optionalKey(
    Schema.Number.annotate({ description: "The calculated price's amount without taxes applied." }),
  ),
  is_original_price_price_list: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the original price belongs to a price list.' }),
  ),
  is_original_price_tax_inclusive: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the original price is tax inclusive.' }),
  ),
  original_amount: Schema.Number.annotate({
    description:
      "The amount of the original price, or `null` if there isn't an original price. This amount is useful to compare with the `calculated_amount`, such as to check for discounted value.",
  }),
  currency_code: Schema.String.annotate({
    description: "The calculated price's currency code.",
    jsonSchemaExamples: ['usd'],
  }),
  calculated_price: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: "The calculated price's details." }),
  ),
  original_price: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: "The original price's details." }),
  ),
  original_amount_with_tax: Schema.Number.annotate({
    description: 'The amount of the original price with taxes applied.',
  }),
  original_amount_without_tax: Schema.Number.annotate({
    description: 'The amount of the original price without taxes.',
  }),
})
  .annotate({ description: "The calculated price's details." })
  .annotate({ identifier: 'BaseCalculatedPriceSet' })

export type BaseCalculatedPriceSet = Schema.Schema.Type<typeof BaseCalculatedPriceSetSchema>

export const AdminInventoryLevelSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The location level's ID." }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: "The location level's created at." }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: "The location level's updated at." }),
  deleted_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: "The location level's deleted at." }),
  inventory_item_id: Schema.String.annotate({
    description: "The location level's inventory item id.",
  }),
  location_id: Schema.String.annotate({ description: "The location level's location id." }),
  stocked_quantity: Schema.Number.annotate({
    description: "The location level's stocked quantity.",
  }),
  reserved_quantity: Schema.Number.annotate({
    description: "The location level's reserved quantity.",
  }),
  incoming_quantity: Schema.Number.annotate({
    description: "The location level's incoming quantity.",
  }),
  metadata: Schema.Struct({}).annotate({
    description: "The location level's metadata.",
    jsonSchemaExternalDocs: {
      url: 'https://docs.medusajs.com/api/admin#manage-metadata',
      description: 'Learn how to manage metadata',
    },
  }),
  inventory_item: Schema.optionalKey(Schema.Struct({})),
  available_quantity: Schema.Number.annotate({
    description: "The location level's available quantity.",
  }),
})
  .annotate({ description: "The location level's location levels." })
  .annotate({ identifier: 'AdminInventoryLevel' })

export type AdminInventoryLevel = Schema.Schema.Type<typeof AdminInventoryLevelSchema>

export const AdminInventoryItemSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The inventory item's ID." }),
  sku: Schema.optionalKey(Schema.String.annotate({ description: "The inventory item's sku." })),
  origin_country: Schema.optionalKey(
    Schema.String.annotate({ description: "The inventory item's origin country." }),
  ),
  hs_code: Schema.optionalKey(
    Schema.String.annotate({ description: "The inventory item's HS code." }),
  ),
  requires_shipping: Schema.Boolean.annotate({
    description: 'Whether the inventory item requires shipping.',
  }),
  mid_code: Schema.optionalKey(
    Schema.String.annotate({ description: "The inventory item's MID code." }),
  ),
  material: Schema.optionalKey(
    Schema.String.annotate({ description: "The inventory item's material." }),
  ),
  weight: Schema.optionalKey(
    Schema.Number.annotate({ description: "The inventory item's weight." }),
  ),
  length: Schema.optionalKey(
    Schema.Number.annotate({ description: "The inventory item's length." }),
  ),
  height: Schema.optionalKey(
    Schema.Number.annotate({ description: "The inventory item's height." }),
  ),
  width: Schema.optionalKey(Schema.Number.annotate({ description: "The inventory item's width." })),
  title: Schema.optionalKey(Schema.String.annotate({ description: "The inventory item's title." })),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: "The inventory item's description." }),
  ),
  thumbnail: Schema.optionalKey(
    Schema.String.annotate({ description: 'The thumbnail URL of the inventory item.' }),
  ),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        'Custom key-value pairs, used to store additional information about the inventory item.',
    }),
  ),
  location_levels: Schema.optionalKey(
    Schema.Array(AdminInventoryLevelSchema).annotate({
      description: "The inventory item's location levels.",
    }),
  ),
  stocked_quantity: Schema.Number.annotate({
    description: "The inventory item's stocked quantity.",
  }),
  reserved_quantity: Schema.Number.annotate({
    description: "The inventory item's reserved quantity.",
  }),
  unit_of_measure: Schema.optionalKey(
    Schema.String.annotate({
      description: "The inventory's unit of measure.",
      jsonSchemaExamples: ['kg'],
    }),
  ),
})
  .annotate({ description: "The inventory item's details." })
  .annotate({ identifier: 'AdminInventoryItem' })

export type AdminInventoryItem = Schema.Schema.Type<typeof AdminInventoryItemSchema>

export const AdminProductVariantInventoryItemLinkSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'The ID of the association.' }),
  variant_id: Schema.String.annotate({ description: "The associated product variant's ID." }),
  variant: Schema.optionalKey(Schema.Struct({})),
  inventory_item_id: Schema.String.annotate({ description: "The associated inventory item's ID." }),
  inventory: Schema.optionalKey(AdminInventoryItemSchema),
  required_quantity: Schema.optionalKey(
    Schema.Number.annotate({ description: "The inventory item's required quantity." }),
  ),
})
  .annotate({ description: 'An association between a product variant and an inventory item.' })
  .annotate({ identifier: 'AdminProductVariantInventoryItemLink' })

export type AdminProductVariantInventoryItemLink = Schema.Schema.Type<
  typeof AdminProductVariantInventoryItemLinkSchema
>

export const BaseProductImageSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The image's ID." }),
  url: Schema.String.annotate({ description: "The image's URL." }),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date the image was created.' }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date the image was updated.' }),
  ),
  deleted_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date the image was deleted.' }),
  ),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The image's metadata, can hold custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/admin#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
  rank: Schema.Number.annotate({ description: "The image's rank among its sibling images." }),
})
  .annotate({ description: "The image's details." })
  .annotate({ identifier: 'BaseProductImage' })

export type BaseProductImage = Schema.Schema.Type<typeof BaseProductImageSchema>

export const AdminTranslationSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The translation's ID." }),
  reference_id: Schema.String.annotate({
    description:
      'The ID of the resource that the translation belongs to. For example, the ID of a product.',
    jsonSchemaExamples: ['prod_123'],
  }),
  reference: Schema.String.annotate({
    description: 'The resource that the translation belongs to.',
    jsonSchemaExamples: ['product'],
  }),
  locale_code: Schema.String.annotate({
    description: "The translation's locale code in BCP 47 format.",
    jsonSchemaExamples: ['fr-FR'],
  }),
  translations: Schema.Struct({}).annotate({
    description:
      'The translation key-value pairs. Each key is a field in the resource, and the value is the translated text.',
    jsonSchemaExamples: [{ title: 'Chaussures', description: 'Des chaussures élégantes.' }],
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date that the translation was created.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date that the translation was updated.' }),
  deleted_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date that the translation was deleted.' }),
})
  .annotate({ description: "The translation's details." })
  .annotate({ identifier: 'AdminTranslation' })

export type AdminTranslation = Schema.Schema.Type<typeof AdminTranslationSchema>

export const AdminProductVariantSchema = Schema.Struct({
  prices: Schema.Array(AdminPriceSchema).annotate({ description: "The variant's prices." }),
  id: Schema.String.annotate({ description: "The variant's ID." }),
  title: Schema.String.annotate({ description: "The variant's title." }),
  sku: Schema.String.annotate({ description: "The variant's SKU." }),
  barcode: Schema.String.annotate({ description: "The variant's barcode." }),
  ean: Schema.String.annotate({ description: "The variant's EAN code." }),
  upc: Schema.String.annotate({ description: "The variant's UPC." }),
  allow_backorder: Schema.Boolean.annotate({
    description: "Whether the variant can be ordered even if it's out of stock.",
  }),
  manage_inventory: Schema.Boolean.annotate({
    description:
      "Whether the Medusa application manages the variant's inventory quantity and availablility. If disabled, the variant is always considered in stock.",
  }),
  inventory_quantity: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The variant's inventory quantity. This is only included if you pass in the `fields` query parameter a `+variants.inventory_quantity` parameter.",
    }),
  ),
  hs_code: Schema.String.annotate({ description: "The variant's HS code." }),
  origin_country: Schema.String.annotate({ description: "The variant's origin country." }),
  mid_code: Schema.String.annotate({ description: "The variant's MID code." }),
  material: Schema.String.annotate({ description: "The variant's material." }),
  weight: Schema.Number.annotate({ description: "The variant's weight." }),
  length: Schema.Number.annotate({ description: "The variant's length." }),
  height: Schema.Number.annotate({ description: "The variant's height." }),
  width: Schema.Number.annotate({ description: "The variant's width." }),
  variant_rank: Schema.optionalKey(
    Schema.Number.annotate({ description: "The variant's rank among its sibling variants." }),
  ),
  options: Schema.Array(AdminProductOptionValueSchema).annotate({
    description: "The variant's option values.",
  }),
  product: Schema.optionalKey(Schema.Struct({})),
  product_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the product that the variant belongs to.' }),
  ),
  calculated_price: Schema.optionalKey(BaseCalculatedPriceSetSchema),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the variant was created.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the variant was updated.' }),
  deleted_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the variant was deleted.' }),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The variant's metadata, can hold custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/admin#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
  inventory_items: Schema.optionalKey(
    Schema.Array(AdminProductVariantInventoryItemLinkSchema).annotate({
      description: "The variant's inventory items.",
    }),
  ),
  images: Schema.optionalKey(
    Schema.Array(BaseProductImageSchema).annotate({ description: "The variant's images." }),
  ),
  thumbnail: Schema.String.annotate({ description: "The variant's thumbnail." }),
  translations: Schema.optionalKey(
    Schema.Array(AdminTranslationSchema).annotate({ description: "The variant's translations." }),
  ),
})
  .annotate({ description: "The product variant's details." })
  .annotate({ identifier: 'AdminProductVariant' })

export type AdminProductVariant = Schema.Schema.Type<typeof AdminProductVariantSchema>

export const BaseCollectionSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The collection's ID." }),
  title: Schema.String.annotate({ description: "The collection's title." }),
  handle: Schema.String.annotate({ description: "The collection's handle." }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: "The collection's creation date." }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: "The collection's update date." }),
  deleted_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: "The collection's deletion date." }),
  products: Schema.optionalKey(
    Schema.Array(Schema.Struct({})).annotate({ description: "The collection's products." }),
  ),
  metadata: Schema.Struct({}).annotate({
    description: "The collection's metadata, used to store custom key-value pairs.",
    jsonSchemaExternalDocs: {
      url: 'https://docs.medusajs.com/api/store#manage-metadata',
      description: 'Learn how to manage metadata',
    },
  }),
  external_id: Schema.optionalKey(
    Schema.String.annotate({
      description: "The collection's external ID used to link it with external systems.",
    }),
  ),
})
  .annotate({ description: "The product collection's details." })
  .annotate({ identifier: 'BaseCollection' })

export type BaseCollection = Schema.Schema.Type<typeof BaseCollectionSchema>

export const AdminProductCategorySchema = Schema.Struct({
  category_children: Schema.Array(Schema.Struct({})).annotate({
    description: "The category's children.",
  }),
  parent_category: Schema.Struct({}),
  products: Schema.optionalKey(
    Schema.Array(Schema.Struct({})).annotate({ description: "The category's products." }),
  ),
  name: Schema.String.annotate({ description: "The category's name." }),
  description: Schema.String.annotate({ description: "The category's description." }),
  id: Schema.String.annotate({ description: "The category's ID." }),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The category's metadata, can hold custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/admin#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the category was created.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the category was updated.' }),
  handle: Schema.String.annotate({ description: "The category's unique handle." }),
  deleted_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the category was deleted.' }),
  is_active: Schema.Boolean.annotate({
    description:
      "Whether the category is active. If disabled, the category isn't shown in the storefront.",
  }),
  is_internal: Schema.Boolean.annotate({
    description:
      'Whether the category is internal. If enabled, the category is only seen by admin users.',
  }),
  rank: Schema.Number.annotate({ description: "The category's rank among sibling categories." }),
  parent_category_id: Schema.String.annotate({ description: "The ID of the category's parent." }),
})
  .annotate({ description: "The product category's details." })
  .annotate({ identifier: 'AdminProductCategory' })

export type AdminProductCategory = Schema.Schema.Type<typeof AdminProductCategorySchema>

export const BaseProductCategorySchema = Schema.Struct({
  category_children: Schema.Array(AdminProductCategorySchema).annotate({
    description: "The category's children.",
  }),
  parent_category: AdminProductCategorySchema,
  products: Schema.optionalKey(
    Schema.Array(Schema.Struct({})).annotate({ description: "The category's products." }),
  ),
  name: Schema.String.annotate({ description: "The category's name." }),
  description: Schema.String.annotate({ description: "The category's description." }),
  id: Schema.String.annotate({ description: "The category's ID." }),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The category's metadata, can hold custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/admin#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the category was created.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the category was updated.' }),
  handle: Schema.String.annotate({ description: "The category's unique handle." }),
  deleted_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the category was deleted.' }),
  is_active: Schema.Boolean.annotate({
    description:
      "Whether the category is active. If disabled, the category isn't shown in the storefront.",
  }),
  is_internal: Schema.Boolean.annotate({
    description:
      'Whether the category is internal. If enabled, the category is only seen by admin users.',
  }),
  rank: Schema.Number.annotate({ description: "The category's rank among sibling categories." }),
  parent_category_id: Schema.String.annotate({ description: "The ID of the category's parent." }),
})
  .annotate({ description: "The product category's details." })
  .annotate({ identifier: 'BaseProductCategory' })

export type BaseProductCategory = Schema.Schema.Type<typeof BaseProductCategorySchema>

export const BaseProductTypeSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The type's ID." }),
  value: Schema.String.annotate({ description: "The type's value." }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the type was created.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the type was updated.' }),
  deleted_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date the type was deleted.' }),
  ),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The type's metadata, can hold custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/store#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
  external_id: Schema.optionalKey(
    Schema.String.annotate({
      description: "The type's external ID used to link it with external systems.",
    }),
  ),
})
  .annotate({ description: "The product type's details." })
  .annotate({ identifier: 'BaseProductType' })

export type BaseProductType = Schema.Schema.Type<typeof BaseProductTypeSchema>

export const BaseProductTagSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The tag's ID." }),
  value: Schema.String.annotate({ description: "The tag's value." }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the tag was created.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the tag was updated.' }),
  deleted_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date the tag was deleted.' }),
  ),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The tag's metadata, can hold custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/store#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
  external_id: Schema.optionalKey(
    Schema.String.annotate({
      description: "The tag's external ID used to link it with external systems.",
    }),
  ),
})
  .annotate({ description: "The product tag's details." })
  .annotate({ identifier: 'BaseProductTag' })

export type BaseProductTag = Schema.Schema.Type<typeof BaseProductTagSchema>

export const BaseProductOptionValueSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The value's ID." }),
  value: Schema.String.annotate({ description: 'The value.' }),
  option: Schema.optionalKey(Schema.Struct({})),
  option_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the option this value belongs to.' }),
  ),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The value's metadata, can hold custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/store#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date the value was created.' }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date the value was updated.' }),
  ),
  deleted_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date the value was deleted.' }),
  ),
  rank: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The rank of the value among other option values.' }),
  ),
})
  .annotate({ description: "The product option value's details." })
  .annotate({ identifier: 'BaseProductOptionValue' })

export type BaseProductOptionValue = Schema.Schema.Type<typeof BaseProductOptionValueSchema>

export const BaseProductOptionSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The product option's ID." }),
  title: Schema.String.annotate({ description: "The product option's title." }),
  values: Schema.optionalKey(
    Schema.Array(BaseProductOptionValueSchema).annotate({
      description: "The product option's values.",
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The product option's metadata, can hold custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/store#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date the product option was created.' }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date the product option was updated.' }),
  ),
  deleted_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date the product option was deleted.' }),
  ),
  is_exclusive: Schema.Boolean.annotate({
    description: 'Whether the option is exclusive to a product.',
  }),
  products: Schema.optionalKey(
    Schema.Array(Schema.Struct({})).annotate({ description: 'The products that use the option.' }),
  ),
})
  .annotate({ description: "The product option's details." })
  .annotate({ identifier: 'BaseProductOption' })

export type BaseProductOption = Schema.Schema.Type<typeof BaseProductOptionSchema>

export const BaseProductSchema = Schema.Struct({
  collection: Schema.optionalKey(BaseCollectionSchema),
  categories: Schema.optionalKey(
    Schema.Array(BaseProductCategorySchema).annotate({ description: "The product's categories." }),
  ),
  variants: Schema.Array(Schema.Struct({})).annotate({ description: "The product's variants." }),
  type: Schema.optionalKey(BaseProductTypeSchema),
  tags: Schema.optionalKey(
    Schema.Array(BaseProductTagSchema).annotate({ description: "The product's tags." }),
  ),
  length: Schema.Number.annotate({ description: "The product's length." }),
  title: Schema.String.annotate({ description: "The product's title." }),
  status: Schema.Literals(['draft', 'proposed', 'published', 'rejected']).annotate({
    description: "The product's status.",
  }),
  options: Schema.Array(BaseProductOptionSchema).annotate({
    description: "The product's options.",
  }),
  description: Schema.String.annotate({ description: "The product's description." }),
  id: Schema.String.annotate({ description: "The product's ID." }),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The product's metadata, can hold custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/store#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the product was created.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the product was updated.' }),
  handle: Schema.String.annotate({ description: "The product's unique handle." }),
  subtitle: Schema.String.annotate({ description: "The product's subtitle." }),
  is_giftcard: Schema.Boolean.annotate({ description: 'Whether the product is a gift card.' }),
  thumbnail: Schema.String.annotate({ description: "The product's thumbnail." }),
  width: Schema.Number.annotate({ description: "The product's width." }),
  weight: Schema.Number.annotate({ description: "The product's weight." }),
  height: Schema.Number.annotate({ description: "The product's height." }),
  origin_country: Schema.String.annotate({ description: "The product's origin country." }),
  hs_code: Schema.String.annotate({ description: "The product's HS code." }),
  mid_code: Schema.String.annotate({ description: "The product's MID code." }),
  material: Schema.String.annotate({ description: "The product's material." }),
  collection_id: Schema.String.annotate({
    description: 'The ID of the collection that the product belongs to.',
  }),
  type_id: Schema.String.annotate({ description: "The ID of the product's type." }),
  images: Schema.Array(BaseProductImageSchema).annotate({ description: "The product's images." }),
  discountable: Schema.Boolean.annotate({
    description: 'Whether discounts can be applied on the product.',
  }),
  external_id: Schema.String.annotate({
    description: 'The ID of a product in an external system, such as an ERP or CMS.',
  }),
  deleted_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the product was deleted.' }),
})
  .annotate({ description: "The product's details." })
  .annotate({ identifier: 'BaseProduct' })

export type BaseProduct = Schema.Schema.Type<typeof BaseProductSchema>

export const AdminCollectionSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The collection's ID." }),
  title: Schema.String.annotate({ description: "The collection's title." }),
  handle: Schema.String.annotate({ description: "The collection's handle." }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: "The collection's creation date." }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: "The collection's update date." }),
  deleted_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: "The collection's deletion date." }),
  products: Schema.optionalKey(
    Schema.Array(BaseProductSchema).annotate({ description: "The collection's products." }),
  ),
  metadata: Schema.Struct({}).annotate({
    description: "The collection's metadata, used to store custom key-value pairs.",
    jsonSchemaExternalDocs: {
      url: 'https://docs.medusajs.com/api/admin#manage-metadata',
      description: 'Learn how to manage metadata',
    },
  }),
  translations: Schema.optionalKey(
    Schema.Array(AdminTranslationSchema).annotate({
      description: "The collection's translations.",
    }),
  ),
  external_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The collection's external ID, which can be used to link the collection to an external system or database.",
    }),
  ),
})
  .annotate({ description: "The product collection's details." })
  .annotate({ identifier: 'AdminCollection' })

export type AdminCollection = Schema.Schema.Type<typeof AdminCollectionSchema>

export const AdminProductTypeSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The type's ID." }),
  value: Schema.String.annotate({ description: "The type's value." }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the type was created.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the type was updated.' }),
  deleted_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date the type was deleted.' }),
  ),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The type's metadata, can hold custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/admin#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
  translations: Schema.optionalKey(
    Schema.Array(AdminTranslationSchema).annotate({ description: "The type's translations." }),
  ),
  external_id: Schema.optionalKey(
    Schema.String.annotate({
      description: "The type's external ID used for integration with third-party systems.",
    }),
  ),
})
  .annotate({ description: "The product type's details." })
  .annotate({ identifier: 'AdminProductType' })

export type AdminProductType = Schema.Schema.Type<typeof AdminProductTypeSchema>

export const AdminProductTagSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The tag's ID." }),
  value: Schema.String.annotate({ description: "The tag's value." }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the tag was created.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the tag was updated.' }),
  deleted_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date the tag was deleted.' }),
  ),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The tag's metadata, can hold custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/admin#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
  translations: Schema.optionalKey(
    Schema.Array(AdminTranslationSchema).annotate({ description: "The tag's translations." }),
  ),
  external_id: Schema.optionalKey(
    Schema.String.annotate({
      description: "The tag's external ID used for integration with third-party systems.",
    }),
  ),
})
  .annotate({ description: "The product tag's details." })
  .annotate({ identifier: 'AdminProductTag' })

export type AdminProductTag = Schema.Schema.Type<typeof AdminProductTagSchema>

export const AdminProductImageSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The image's ID." }),
  url: Schema.String.annotate({ description: "The image's URL." }),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date the image was created.' }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date the image was updated.' }),
  ),
  deleted_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date the image was deleted.' }),
  ),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The image's metadata, can hold custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/admin#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
  rank: Schema.Number.annotate({ description: "The image's rank among sibling images." }),
  product: Schema.optionalKey(Schema.Struct({})),
  variants: Schema.optionalKey(
    Schema.Array(Schema.Struct({})).annotate({
      description: 'The variants associated with the image.',
    }),
  ),
})
  .annotate({ description: "The image's details." })
  .annotate({ identifier: 'AdminProductImage' })

export type AdminProductImage = Schema.Schema.Type<typeof AdminProductImageSchema>

export const AdminShippingProfileSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The shipping profile's ID." }),
  name: Schema.String.annotate({ description: "The shipping profile's name." }),
  type: Schema.String.annotate({ description: "The shipping profile's type." }),
  metadata: Schema.Struct({}).annotate({
    description: "The shipping profile's metadata, holds custom key-value pairs.",
    jsonSchemaExternalDocs: {
      url: 'https://docs.medusajs.com/api/admin#manage-metadata',
      description: 'Learn how to manage metadata',
    },
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the shipping profile was created.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the shipping profile was updated.' }),
  deleted_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the shipping profile was deleted.' }),
})
  .annotate({ description: "The shipping profile's details.." })
  .annotate({ identifier: 'AdminShippingProfile' })

export type AdminShippingProfile = Schema.Schema.Type<typeof AdminShippingProfileSchema>

export const AdminProductSchema = Schema.Struct({
  collection: Schema.optionalKey(AdminCollectionSchema),
  categories: Schema.optionalKey(
    Schema.Array(AdminProductCategorySchema).annotate({ description: "The product's categories." }),
  ),
  sales_channels: Schema.optionalKey(
    Schema.Array(AdminSalesChannelSchema).annotate({
      description: 'The sales channels that the product is available in.',
    }),
  ),
  variants: Schema.Array(AdminProductVariantSchema).annotate({
    description: "The product's variants.",
  }),
  type: AdminProductTypeSchema,
  tags: Schema.optionalKey(
    Schema.Array(AdminProductTagSchema).annotate({ description: "The product's tags." }),
  ),
  length: Schema.Number.annotate({ description: "The product's length." }),
  title: Schema.String.annotate({ description: "The product's title." }),
  status: Schema.Literals(['draft', 'proposed', 'published', 'rejected']).annotate({
    description: "The product's status.",
  }),
  options: Schema.Array(AdminProductOptionSchema).annotate({
    description: "The product's options.",
  }),
  description: Schema.String.annotate({ description: "The product's description." }),
  id: Schema.String.annotate({ description: "The product's ID." }),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The product's metadata, can hold custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/admin#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the product was created.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the product was updated.' }),
  handle: Schema.String.annotate({ description: "The product's unique handle." }),
  subtitle: Schema.String.annotate({ description: "The product's subtitle." }),
  is_giftcard: Schema.Boolean.annotate({ description: 'Whether the product is a gift card.' }),
  thumbnail: Schema.String.annotate({ description: "The product's thumbnail." }),
  width: Schema.Number.annotate({ description: "The product's width." }),
  weight: Schema.Number.annotate({ description: "The product's weight." }),
  height: Schema.Number.annotate({ description: "The product's height." }),
  origin_country: Schema.String.annotate({ description: "The product's origin country." }),
  hs_code: Schema.String.annotate({ description: "The product's HS code." }),
  mid_code: Schema.String.annotate({ description: "The product's MID code." }),
  material: Schema.String.annotate({ description: "The product's material." }),
  collection_id: Schema.String.annotate({
    description: 'The ID of the collection that the product belongs to.',
  }),
  type_id: Schema.String.annotate({ description: "The ID of the product's type." }),
  images: Schema.Array(AdminProductImageSchema).annotate({ description: "The product's images." }),
  discountable: Schema.Boolean.annotate({
    description: 'Whether discounts can be applied on the product.',
  }),
  external_id: Schema.String.annotate({
    description: 'The ID of a product in an external system, such as an ERP or CMS.',
  }),
  deleted_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the product was deleted.' }),
  shipping_profile: Schema.optionalKey(AdminShippingProfileSchema),
  translations: Schema.optionalKey(
    Schema.Array(AdminTranslationSchema).annotate({ description: "The product's translations." }),
  ),
})
  .annotate({ description: "The product's details." })
  .annotate({ identifier: 'AdminProduct' })

export type AdminProduct = Schema.Schema.Type<typeof AdminProductSchema>

export const BaseOrderLineItemTaxLineSchema = Schema.Struct({
  item: Schema.Struct({}),
  item_id: Schema.String.annotate({ description: 'The ID of the associated line item.' }),
  total: Schema.Number.annotate({ description: "The tax line's total including promotions." }),
  subtotal: Schema.Number.annotate({
    description: "The tax line's subtotal excluding promotions.",
  }),
  id: Schema.String.annotate({ description: "The tax line's ID." }),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: "The tax line's description." }),
  ),
  tax_rate_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the applied tax rate.' }),
  ),
  code: Schema.String.annotate({ description: 'The code that the tax rate is identified by.' }),
  rate: Schema.Number.annotate({ description: 'The rate to charge.' }),
  provider_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the tax provider used to calculate the tax line.',
    }),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the tax line was created.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the tax line was updated.' }),
})
  .annotate({ description: "The tax line's tax lines." })
  .annotate({ identifier: 'BaseOrderLineItemTaxLine' })

export type BaseOrderLineItemTaxLine = Schema.Schema.Type<typeof BaseOrderLineItemTaxLineSchema>

export const BaseOrderLineItemAdjustmentSchema = Schema.Struct({
  item: Schema.Struct({}),
  item_id: Schema.String.annotate({
    description: 'The ID of the item this adjustment applies to.',
  }),
  id: Schema.String.annotate({ description: "The adjustment's ID." }),
  code: Schema.optionalKey(Schema.String.annotate({ description: "The adjustment's code." })),
  amount: Schema.Number.annotate({ description: "The adjustment's amount." }),
  order_id: Schema.String.annotate({ description: 'The ID of the associated order.' }),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: "The adjustment's description." }),
  ),
  promotion_id: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ID of the promotion that this applies on the order's item.",
    }),
  ),
  provider_id: Schema.optionalKey(
    Schema.String.annotate({ description: "The adjustment's provider ID." }),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the adjustment was created.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the adjustment was updated.' }),
})
  .annotate({ description: "The adjustment's details." })
  .annotate({ identifier: 'BaseOrderLineItemAdjustment' })

export type BaseOrderLineItemAdjustment = Schema.Schema.Type<
  typeof BaseOrderLineItemAdjustmentSchema
>

export const AdminOrderLineItemSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The item's ID." }),
  title: Schema.String.annotate({ description: "The item's title." }),
  subtitle: Schema.String.annotate({ description: "The item's subtitle." }),
  thumbnail: Schema.String.annotate({ description: "The URL of the item's thumbnail." }),
  variant: Schema.optionalKey(AdminProductVariantSchema),
  variant_id: Schema.String.annotate({ description: 'The ID of the associated variant.' }),
  product: Schema.optionalKey(AdminProductSchema),
  product_id: Schema.String.annotate({ description: 'The ID of the associated product.' }),
  product_title: Schema.String.annotate({ description: "The item's product title." }),
  product_description: Schema.String.annotate({ description: "The item's product description." }),
  product_subtitle: Schema.String.annotate({ description: "The item's product subtitle." }),
  product_type: Schema.String.annotate({ description: "The item's product type." }),
  product_collection: Schema.String.annotate({
    description: "The ID of the collection the item's product belongs to.",
  }),
  product_handle: Schema.String.annotate({ description: "The item's product handle." }),
  variant_sku: Schema.String.annotate({ description: "The item's variant SKU." }),
  variant_barcode: Schema.String.annotate({ description: "The item's variant barcode." }),
  variant_title: Schema.String.annotate({ description: "The item's variant title." }),
  variant_option_values: Schema.Struct({}).annotate({
    description: "The values of the item variant's options.",
    jsonSchemaExamples: [{ Color: 'Blue' }],
  }),
  requires_shipping: Schema.Boolean.annotate({
    description: 'Whether the item requires shipping.',
  }),
  is_discountable: Schema.Boolean.annotate({ description: 'Whether the item is discountable.' }),
  is_tax_inclusive: Schema.Boolean.annotate({ description: 'Whether the item is tax inclusive.' }),
  compare_at_unit_price: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The original price of the item before a promotion or sale.',
    }),
  ),
  unit_price: Schema.Number.annotate({ description: "The item's unit price." }),
  quantity: Schema.Number.annotate({ description: "The item's quantity." }),
  tax_lines: Schema.optionalKey(
    Schema.Array(BaseOrderLineItemTaxLineSchema).annotate({ description: "The item's tax lines." }),
  ),
  adjustments: Schema.optionalKey(
    Schema.Array(BaseOrderLineItemAdjustmentSchema).annotate({
      description: "The item's adjustments.",
    }),
  ),
  detail: Schema.Struct({}),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the item was created.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the item was updated.' }),
  metadata: Schema.Struct({}).annotate({
    description: "The item's metadata, can hold custom key-value pairs.",
    jsonSchemaExternalDocs: {
      url: 'https://docs.medusajs.com/api/admin#manage-metadata',
      description: 'Learn how to manage metadata',
    },
  }),
  original_total: Schema.Number.annotate({
    description: "The item's total including taxes, excluding promotions.",
  }),
  original_subtotal: Schema.Number.annotate({
    description: "The item's total excluding taxes, including promotions.",
  }),
  original_tax_total: Schema.Number.annotate({
    description: 'The total taxes of the item, excluding promotions.',
  }),
  item_total: Schema.Number.annotate({
    description: 'The total taxes of the item, including promotions.',
  }),
  item_subtotal: Schema.Number.annotate({
    description: "The item's total excluding taxes, including promotions.",
  }),
  item_tax_total: Schema.Number.annotate({
    description: 'The total taxes of the item, including promotions.',
  }),
  total: Schema.Number.annotate({
    description: "The item's total, including taxes and promotions.",
  }),
  subtotal: Schema.Number.annotate({
    description: "The item's subtotal excluding taxes, including promotions.",
  }),
  tax_total: Schema.Number.annotate({
    description: 'The tax total of the item including promotions.',
  }),
  discount_total: Schema.Number.annotate({ description: 'The total discount amount of the item.' }),
  discount_tax_total: Schema.Number.annotate({
    description: 'The total taxes applied on the discounted amount.',
  }),
  refundable_total: Schema.Number.annotate({
    description: "The total refundable amount of the item's total.",
  }),
  refundable_total_per_unit: Schema.Number.annotate({
    description: "The total refundable amount of the item's total for a single quantity.",
  }),
  product_type_id: Schema.String.annotate({
    description: "The ID of the associated product's type.",
  }),
})
  .annotate({ description: "The item's details." })
  .annotate({ identifier: 'AdminOrderLineItem' })

export type AdminOrderLineItem = Schema.Schema.Type<typeof AdminOrderLineItemSchema>

export const BaseOrderShippingMethodTaxLineSchema = Schema.Struct({
  shipping_method: Schema.Struct({}),
  shipping_method_id: Schema.String.annotate({
    description: 'The ID of the shipping method this tax line belongs to.',
  }),
  total: Schema.Number.annotate({
    description: "The shipping method's total including taxes and promotions.",
  }),
  subtotal: Schema.Number.annotate({
    description: "The shipping method's total excluding taxes, including promotions.",
  }),
  id: Schema.String.annotate({ description: "The tax line's ID." }),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: "The tax line's description." }),
  ),
  tax_rate_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the applied tax rate.' }),
  ),
  code: Schema.String.annotate({ description: 'The code that the tax rate is identified by.' }),
  rate: Schema.Number.annotate({ description: 'The rate to charge.' }),
  provider_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the tax provider handling the tax calculation.',
    }),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the tax line was created.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the tax line was updated.' }),
})
  .annotate({ description: "The tax line's details." })
  .annotate({ identifier: 'BaseOrderShippingMethodTaxLine' })

export type BaseOrderShippingMethodTaxLine = Schema.Schema.Type<
  typeof BaseOrderShippingMethodTaxLineSchema
>

export const BaseOrderShippingMethodAdjustmentSchema = Schema.Struct({
  shipping_method: Schema.Struct({}),
  shipping_method_id: Schema.String.annotate({
    description: 'The ID of the shipping method this adjustment applies on.',
  }),
  id: Schema.String.annotate({ description: "The adjustment's ID." }),
  code: Schema.optionalKey(Schema.String.annotate({ description: "The adjustment's code." })),
  amount: Schema.Number.annotate({ description: "The adjustment's amount." }),
  order_id: Schema.String.annotate({ description: 'The ID of the associated order.' }),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: "The adjustment's description." }),
  ),
  promotion_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the promotion applied by this adjustment.' }),
  ),
  provider_id: Schema.optionalKey(
    Schema.String.annotate({ description: "The adjustment's provider ID." }),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the adjustment was created.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the adjustment was updated.' }),
})
  .annotate({ description: "The adjustment's adjustments." })
  .annotate({ identifier: 'BaseOrderShippingMethodAdjustment' })

export type BaseOrderShippingMethodAdjustment = Schema.Schema.Type<
  typeof BaseOrderShippingMethodAdjustmentSchema
>

export const BaseOrderShippingDetailSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'The ID of the new changes to the shipping method.' }),
  shipping_method_id: Schema.String.annotate({ description: 'The ID of the shipping method.' }),
  shipping_method: Schema.Struct({}),
  claim_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the associated claim.' }),
  ),
  exchange_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the associated exchange.' }),
  ),
  return_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the associated return.' }),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the shipping method change was created.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the shipping method change was updated.' }),
})
  .annotate({ description: 'Details of changes to a shipping method.' })
  .annotate({ identifier: 'BaseOrderShippingDetail' })

export type BaseOrderShippingDetail = Schema.Schema.Type<typeof BaseOrderShippingDetailSchema>

export const AdminOrderShippingMethodSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The shipping method's ID." }),
  order_id: Schema.String.annotate({
    description: 'The ID of the order the shipping method belongs to.',
  }),
  name: Schema.String.annotate({ description: "The shipping method's name." }),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: "The shipping method's description." }),
  ),
  amount: Schema.Number.annotate({ description: "The shipping method's amount." }),
  is_tax_inclusive: Schema.Boolean.annotate({
    description: "Whether the shipping method's amount includes applied taxes.",
  }),
  shipping_option_id: Schema.String.annotate({
    description: 'The ID of the shipping option this method was created from.',
  }),
  data: Schema.Struct({}).annotate({
    description:
      "The shipping method's data, useful for fulfillment provider handling its fulfillment.",
    jsonSchemaExternalDocs: {
      url: 'https://docs.medusajs.com/resources/commerce-modules/fulfillment/shipping-option#data-property',
    },
  }),
  metadata: Schema.Struct({}).annotate({
    description: "The shipping method's metadata, can hold custom key-value pairs.",
    jsonSchemaExternalDocs: {
      url: 'https://docs.medusajs.com/api/admin#manage-metadata',
      description: 'Learn how to manage metadata',
    },
  }),
  tax_lines: Schema.optionalKey(
    Schema.Array(BaseOrderShippingMethodTaxLineSchema).annotate({
      description: "The shipping method's tax lines.",
    }),
  ),
  adjustments: Schema.optionalKey(
    Schema.Array(BaseOrderShippingMethodAdjustmentSchema).annotate({
      description: "The shipping method's adjustments.",
    }),
  ),
  original_total: Schema.Number.annotate({
    description: "The shipping method's total including taxes, excluding promotions.",
  }),
  original_subtotal: Schema.Number.annotate({
    description: "The shipping method's total excluding taxes, including promotions.",
  }),
  original_tax_total: Schema.Number.annotate({
    description: "The shipping method's total taxes excluding promotions.",
  }),
  total: Schema.Number.annotate({
    description: "The shipping method's total including taxes and promotions.",
  }),
  subtotal: Schema.Number.annotate({
    description: "The shipping method's total excluding taxes, including promotions.",
  }),
  tax_total: Schema.Number.annotate({
    description: "The shipping method's tax total including promotions.",
  }),
  discount_total: Schema.Number.annotate({
    description: 'The total discounts applied on the shipping method.',
  }),
  discount_tax_total: Schema.Number.annotate({
    description: 'The taxes applied on the discount amount.',
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the shipping method was created.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the shipping method was updated.' }),
  detail: Schema.optionalKey(BaseOrderShippingDetailSchema),
})
  .annotate({ description: "The shipping method's details." })
  .annotate({ identifier: 'AdminOrderShippingMethod' })

export type AdminOrderShippingMethod = Schema.Schema.Type<typeof AdminOrderShippingMethodSchema>

export const BaseOrderTransactionSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The transaction's ID." }),
  order_id: Schema.String.annotate({
    description: 'The ID of the order this transaction belongs to.',
  }),
  amount: Schema.Number.annotate({ description: "The transaction's amount." }),
  currency_code: Schema.String.annotate({
    description: "The transaction's currency code.",
    jsonSchemaExamples: ['usd'],
  }),
  reference: Schema.Literals(['capture', 'refund']).annotate({
    description:
      'The name of a table that this transaction references. If this transaction is for captured payment, its value is `capture`. If this transaction is for refunded payment, its value is `refund`.',
  }),
  reference_id: Schema.String.annotate({
    description: 'The ID of the referenced record in the referenced table.',
  }),
  metadata: Schema.Struct({}).annotate({
    description: "The transaction's metadata, can hold custom key-value pairs.",
    jsonSchemaExternalDocs: {
      url: 'https://docs.medusajs.com/api/store#manage-metadata',
      description: 'Learn how to manage metadata',
    },
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date that the transaction was created.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date that the transaction was updated.' }),
})
  .annotate({ description: "An order transaction's details." })
  .annotate({ identifier: 'BaseOrderTransaction' })

export type BaseOrderTransaction = Schema.Schema.Type<typeof BaseOrderTransactionSchema>

export const BaseOrderSummarySchema = Schema.Struct({
  paid_total: Schema.Number.annotate({ description: 'The total amount paid.' }),
  refunded_total: Schema.Number.annotate({ description: 'The total amount refunded.' }),
  pending_difference: Schema.Number.annotate({
    description:
      'The difference pending to be processed. If negative, the customer needs a refund. Otherwise, additional payment is required from the customer.',
  }),
  current_order_total: Schema.Number.annotate({
    description: "The order's current total, could be the total after a change in the order.",
  }),
  original_order_total: Schema.Number.annotate({ description: "The order's original total." }),
  transaction_total: Schema.Number.annotate({
    description: 'The total of the transactions made on the order.',
  }),
  accounting_total: Schema.Number.annotate({
    description: "The order's total without the credit-line total.",
  }),
})
  .annotate({ description: "The order's summary details." })
  .annotate({ identifier: 'BaseOrderSummary' })

export type BaseOrderSummary = Schema.Schema.Type<typeof BaseOrderSummarySchema>

export const AdminRegionSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The region's ID." }),
  name: Schema.String.annotate({ description: "The region's name." }),
  currency_code: Schema.String.annotate({
    description: "The region's currency code.",
    jsonSchemaExamples: ['usd'],
  }),
  automatic_taxes: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether taxes are applied automatically during checkout.',
    }),
  ),
  countries: Schema.optionalKey(
    Schema.Array(AdminRegionCountrySchema).annotate({ description: "The region's countries." }),
  ),
  payment_providers: Schema.optionalKey(
    Schema.Array(AdminPaymentProviderSchema).annotate({
      description: "The region's payment providers.",
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The region's metadata, can hold custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/admin#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date the region was created.' }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date the region was updated.' }),
  ),
})
  .annotate({ description: "The region's details." })
  .annotate({ identifier: 'AdminRegion' })

export type AdminRegion = Schema.Schema.Type<typeof AdminRegionSchema>

export const OrderCreditLineSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The credit line's ID." }),
  order_id: Schema.String.annotate({ description: 'The ID of the associated order.' }),
  order: Schema.Struct({}),
  reference: Schema.String.annotate({
    description: 'The table that this credit line references. For example, `payment_collection`.',
  }),
  reference_id: Schema.String.annotate({
    description: 'The ID of the record in the referenced table. For example, `paycol_123`.',
  }),
  metadata: Schema.Struct({}).annotate({
    description: "The credit line's metadata, can hold custom key-value pairs.",
    jsonSchemaExternalDocs: {
      url: 'https://docs.medusajs.com/api/store#manage-metadata',
      description: 'Learn how to manage metadata',
    },
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the credit line was created.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the credit line was updated.' }),
  amount: Schema.Number.annotate({ description: "The credit line's amount." }),
})
  .annotate({ description: "The credit line's details." })
  .annotate({ identifier: 'OrderCreditLine' })

export type OrderCreditLine = Schema.Schema.Type<typeof OrderCreditLineSchema>

export const AdminOrderSchema = Schema.Struct({
  payment_collections: Schema.Array(AdminPaymentCollectionSchema).annotate({
    description: "The order's payment collections.",
  }),
  fulfillments: Schema.optionalKey(
    Schema.Array(AdminOrderFulfillmentSchema).annotate({
      description: "The order's fulfillments.",
    }),
  ),
  sales_channel: Schema.optionalKey(AdminSalesChannelSchema),
  customer: Schema.optionalKey(AdminCustomerSchema),
  shipping_address: Schema.optionalKey(AdminOrderAddressSchema),
  billing_address: Schema.optionalKey(AdminOrderAddressSchema),
  id: Schema.String.annotate({ description: "The order's ID." }),
  version: Schema.Number.annotate({ description: "The order's version." }),
  region_id: Schema.String.annotate({
    description: 'The ID of the region associated with the order.',
  }),
  customer_id: Schema.String.annotate({
    description: 'The ID of the customer that placed the order.',
  }),
  sales_channel_id: Schema.String.annotate({
    description: 'The ID of the sales channel the order is placed in.',
  }),
  email: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
  ).annotate({ description: 'The email of the customer that placed the order.' }),
  currency_code: Schema.String.annotate({ description: "The order's currency code." }),
  display_id: Schema.optionalKey(
    Schema.Number.annotate({ description: "The order's display ID." }),
  ),
  items: Schema.Array(AdminOrderLineItemSchema).annotate({ description: "The order's items." }),
  shipping_methods: Schema.Array(AdminOrderShippingMethodSchema).annotate({
    description: "The order's shipping methods.",
  }),
  payment_status: Schema.Literals([
    'canceled',
    'not_paid',
    'awaiting',
    'authorized',
    'partially_authorized',
    'captured',
    'partially_captured',
    'partially_refunded',
    'refunded',
    'requires_action',
  ]).annotate({ description: "The order's payment status." }),
  fulfillment_status: Schema.Literals([
    'canceled',
    'not_fulfilled',
    'partially_fulfilled',
    'fulfilled',
    'partially_shipped',
    'shipped',
    'partially_delivered',
    'delivered',
  ]).annotate({ description: "The order's fulfillment status." }),
  transactions: Schema.optionalKey(
    Schema.Array(BaseOrderTransactionSchema).annotate({ description: "The order's transactions." }),
  ),
  summary: BaseOrderSummarySchema,
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The order's metadata, can hold custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/admin#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the order was created.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the order was updated.' }),
  original_item_total: Schema.Number.annotate({
    description: "The total of the order's items including taxes, excluding promotions.",
  }),
  original_item_subtotal: Schema.Number.annotate({
    description: "The total of the order's items excluding taxes, including promotions.",
  }),
  original_item_tax_total: Schema.Number.annotate({
    description: "The tax total of the order's items excluding promotions.",
  }),
  item_total: Schema.Number.annotate({
    description: "The total of the order's items including taxes and promotions.",
  }),
  item_subtotal: Schema.Number.annotate({
    description: "The total of the order's items excluding taxes, including promotions.",
  }),
  item_tax_total: Schema.Number.annotate({
    description: "The tax total of the order's items including promotions.",
  }),
  original_total: Schema.Number.annotate({
    description: "The order's total excluding promotions, including taxes.",
  }),
  original_subtotal: Schema.Number.annotate({
    description: "The order's total excluding taxes, including promotions.",
  }),
  original_tax_total: Schema.Number.annotate({
    description: "The order's tax total, excluding promotions.",
  }),
  total: Schema.Number.annotate({
    description: "The order's total including taxes and promotions.",
  }),
  subtotal: Schema.Number.annotate({
    description: "The order's total excluding taxes, including promotions.",
  }),
  tax_total: Schema.Number.annotate({ description: "The order's tax total including promotions." }),
  discount_total: Schema.Number.annotate({
    description: "The order's discount or promotions total.",
  }),
  discount_tax_total: Schema.Number.annotate({
    description: "The tax total of order's discount or promotion.",
  }),
  gift_card_total: Schema.Number.annotate({ description: "The order's gift card total." }),
  gift_card_tax_total: Schema.Number.annotate({
    description: "The tax total of the order's gift card.",
  }),
  shipping_total: Schema.Number.annotate({
    description: "The order's shipping total including taxes and promotions.",
  }),
  shipping_subtotal: Schema.Number.annotate({
    description: "The order's shipping total excluding taxes, including promotions.",
  }),
  shipping_tax_total: Schema.Number.annotate({
    description: "The tax total of the order's shipping.",
  }),
  original_shipping_total: Schema.Number.annotate({
    description: "The order's shipping total including taxes, excluding promotions.",
  }),
  original_shipping_subtotal: Schema.Number.annotate({
    description: "The order's shipping total excluding taxes, including promotions.",
  }),
  original_shipping_tax_total: Schema.Number.annotate({
    description: "The tax total of the order's shipping excluding promotions.",
  }),
  status: Schema.String.annotate({ description: "The order's status." }),
  region: Schema.optionalKey(AdminRegionSchema),
  credit_lines: Schema.optionalKey(
    Schema.Array(OrderCreditLineSchema).annotate({ description: "The order's credit lines." }),
  ),
  credit_line_total: Schema.Number.annotate({ description: "The order's credit line total." }),
  item_discount_total: Schema.Number.annotate({
    description: "The total discount amount applied on the order's items.",
  }),
  shipping_discount_total: Schema.Number.annotate({
    description: "The total discount amount applied on the order's shipping.",
  }),
  custom_display_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The custom display ID of the order.',
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/resources/commerce-modules/order/custom-display-id',
      },
    }),
  ),
})
  .annotate({ description: "The order's details." })
  .annotate({ identifier: 'AdminOrder' })

export type AdminOrder = Schema.Schema.Type<typeof AdminOrderSchema>

export const AdminAuthorizeOrderPaymentSessionResponseSchema = Schema.Struct({
  order: AdminOrderSchema,
  is_authorized: Schema.Boolean.annotate({
    description: 'Whether the payment session was successfully authorized.',
  }),
})
  .annotate({
    description: 'The details of the response after authorizing a payment session for an order.',
  })
  .annotate({ identifier: 'AdminAuthorizeOrderPaymentSessionResponse' })

export type AdminAuthorizeOrderPaymentSessionResponse = Schema.Schema.Type<
  typeof AdminAuthorizeOrderPaymentSessionResponseSchema
>

export const AdminBatchCreateInventoryItemLocationLevelsSchema = Schema.Struct({
  location_id: Schema.String.annotate({ description: 'The ID of the associated location.' }),
  stocked_quantity: Schema.optionalKey(
    Schema.Number.annotate({ description: "The inventory level's stocked quantity." }),
  ),
  incoming_quantity: Schema.optionalKey(
    Schema.Number.annotate({ description: "The inventory level's incoming quantity." }),
  ),
})
  .annotate({ description: "The inventory level's details." })
  .annotate({ identifier: 'AdminBatchCreateInventoryItemLocationLevels' })

export type AdminBatchCreateInventoryItemLocationLevels = Schema.Schema.Type<
  typeof AdminBatchCreateInventoryItemLocationLevelsSchema
>

export const AdminBatchCreateInventoryItemsLocationLevelsSchema = Schema.Struct({
  location_id: Schema.String.annotate({ description: 'The ID of the associated stock location.' }),
  inventory_item_id: Schema.String.annotate({
    description: 'The ID of the associated inventory item.',
  }),
  stocked_quantity: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The stocked quantity.' }),
  ),
  incoming_quantity: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The incoming quantity to be added to stock.' }),
  ),
})
  .annotate({ description: 'The details of an inventory level to create.' })
  .annotate({ identifier: 'AdminBatchCreateInventoryItemsLocationLevels' })

export type AdminBatchCreateInventoryItemsLocationLevels = Schema.Schema.Type<
  typeof AdminBatchCreateInventoryItemsLocationLevelsSchema
>

export const AdminBatchCreateVariantInventoryItemSchema = Schema.Struct({
  required_quantity: Schema.Number.annotate({
    description:
      'The number of units a single quantity is equivalent to. For example, if a customer orders one quantity of the variant, Medusa checks the availability of the quantity multiplied by the value set for `required_quantity`. When the customer orders the quantity, Medusa reserves the ordered quantity multiplied by the value set for `required_quantity`.',
  }),
  inventory_item_id: Schema.String.annotate({
    description: 'The ID of the inventory item to associate the variant with.',
  }),
  variant_id: Schema.String.annotate({ description: 'The ID of the variant.' }),
})
  .annotate({
    description: 'The associations to create between a product variant and an inventory item.',
  })
  .annotate({ identifier: 'AdminBatchCreateVariantInventoryItem' })

export type AdminBatchCreateVariantInventoryItem = Schema.Schema.Type<
  typeof AdminBatchCreateVariantInventoryItemSchema
>

export const AdminBatchDeleteVariantInventoryItemSchema = Schema.Struct({
  inventory_item_id: Schema.String.annotate({
    description: 'The ID of the inventory item associated with the variant.',
  }),
  variant_id: Schema.String.annotate({ description: 'The ID of the variant.' }),
})
  .annotate({ description: "Delete a product variant's association with an inventory item." })
  .annotate({ identifier: 'AdminBatchDeleteVariantInventoryItem' })

export type AdminBatchDeleteVariantInventoryItem = Schema.Schema.Type<
  typeof AdminBatchDeleteVariantInventoryItemSchema
>

export const AdminBatchImageVariantRequestSchema = Schema.Struct({
  add: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ description: 'The ID of the variant to add.' })).annotate(
      { description: 'The IDs of product variants to add the image to.' },
    ),
  ),
  remove: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({ description: 'The ID of the variant to remove.' }),
    ).annotate({ description: 'The IDs of product variants to remove the image from.' }),
  ),
})
  .annotate({
    description: 'Details of the associations between variants and a product image to manage.',
  })
  .annotate({ identifier: 'AdminBatchImageVariantRequest' })

export type AdminBatchImageVariantRequest = Schema.Schema.Type<
  typeof AdminBatchImageVariantRequestSchema
>

export const AdminBatchImageVariantResponseSchema = Schema.Struct({
  added: Schema.Array(
    Schema.String.annotate({ description: 'The ID of the variant added.' }),
  ).annotate({ description: 'The IDs of product variants added the image to.' }),
  removed: Schema.Array(
    Schema.String.annotate({ description: 'The ID of the variant removed.' }),
  ).annotate({ description: 'The IDs of product variants removed the image from.' }),
})
  .annotate({
    description: 'Result of managing the associations between variants and a product image.',
  })
  .annotate({ identifier: 'AdminBatchImageVariantResponse' })

export type AdminBatchImageVariantResponse = Schema.Schema.Type<
  typeof AdminBatchImageVariantResponseSchema
>

export const AdminBatchUpdateInventoryItemLocationLevelsSchema = Schema.Struct({
  stocked_quantity: Schema.optionalKey(
    Schema.Number.annotate({ description: "The inventory level's stocked quantity." }),
  ),
  incoming_quantity: Schema.optionalKey(
    Schema.Number.annotate({ description: "The inventory level's incoming quantity." }),
  ),
  location_id: Schema.String.annotate({ description: "The associated stock location's ID." }),
  id: Schema.optionalKey(Schema.String.annotate({ description: 'The ID of the location level.' })),
})
  .annotate({ description: "The inventory level's details." })
  .annotate({ identifier: 'AdminBatchUpdateInventoryItemLocationLevels' })

export type AdminBatchUpdateInventoryItemLocationLevels = Schema.Schema.Type<
  typeof AdminBatchUpdateInventoryItemLocationLevelsSchema
>

export const AdminBatchInventoryItemLocationLevelsSchema = Schema.Struct({
  create: Schema.optionalKey(
    Schema.Array(AdminBatchCreateInventoryItemLocationLevelsSchema).annotate({
      description: 'The inventory levels to create.',
    }),
  ),
  update: Schema.optionalKey(
    Schema.Array(AdminBatchUpdateInventoryItemLocationLevelsSchema).annotate({
      description: 'The inventory levels to update.',
    }),
  ),
  delete: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({ description: 'The ID of the inventory level to delete.' }),
    ).annotate({ description: 'The inventory levels to delete.' }),
  ),
  force: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether to delete specified inventory levels even if they have a non-zero stocked quantity.',
    }),
  ),
})
  .annotate({ description: 'The inventory levels to create, update, or delete.' })
  .annotate({ identifier: 'AdminBatchInventoryItemLocationLevels' })

export type AdminBatchInventoryItemLocationLevels = Schema.Schema.Type<
  typeof AdminBatchInventoryItemLocationLevelsSchema
>

export const AdminBatchUpdateInventoryItemsLocationLevelsSchema = Schema.Struct({
  location_id: Schema.String.annotate({ description: 'The ID of the associated stock location.' }),
  inventory_item_id: Schema.String.annotate({
    description: 'The ID of the associated inventory item.',
  }),
  stocked_quantity: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The stocked quantity.' }),
  ),
  incoming_quantity: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The incoming quantity to be added to stock.' }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: "The update's ID." })),
})
  .annotate({ description: 'The details of an inventory level to update.' })
  .annotate({ identifier: 'AdminBatchUpdateInventoryItemsLocationLevels' })

export type AdminBatchUpdateInventoryItemsLocationLevels = Schema.Schema.Type<
  typeof AdminBatchUpdateInventoryItemsLocationLevelsSchema
>

export const AdminBatchInventoryItemsLocationLevelsSchema = Schema.Struct({
  create: Schema.optionalKey(
    Schema.Array(AdminBatchCreateInventoryItemsLocationLevelsSchema).annotate({
      description: 'The inventory levels to create.',
    }),
  ),
  update: Schema.optionalKey(
    Schema.Array(AdminBatchUpdateInventoryItemsLocationLevelsSchema).annotate({
      description: 'The inventory levels to update.',
    }),
  ),
  delete: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({ description: 'The ID of the inventory level to delete.' }),
    ).annotate({ description: 'The IDs of the inventory levels to delete.' }),
  ),
  force: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether to delete specified inventory levels even if they have a non-zero stocked quantity.',
    }),
  ),
})
  .annotate({ description: 'The inventory levels to manage.' })
  .annotate({ identifier: 'AdminBatchInventoryItemsLocationLevels' })

export type AdminBatchInventoryItemsLocationLevels = Schema.Schema.Type<
  typeof AdminBatchInventoryItemsLocationLevelsSchema
>

export const AdminBatchInventoryItemsLocationLevelsResponseSchema = Schema.Struct({
  created: Schema.optionalKey(
    Schema.Array(AdminInventoryLevelSchema).annotate({
      description: 'The created inventory levels.',
    }),
  ),
  updated: Schema.optionalKey(
    Schema.Array(AdminInventoryLevelSchema).annotate({
      description: 'The updated inventory levels.',
    }),
  ),
  deleted: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({ description: 'The ID of a deleted inventory level.' }),
    ).annotate({ description: 'The IDs of deleted inventory levels.' }),
  ),
})
  .annotate({ description: 'The result of managing inventory levels.' })
  .annotate({ identifier: 'AdminBatchInventoryItemsLocationLevelsResponse' })

export type AdminBatchInventoryItemsLocationLevelsResponse = Schema.Schema.Type<
  typeof AdminBatchInventoryItemsLocationLevelsResponseSchema
>

export const AdminBatchLinkSchema = Schema.Struct({
  add: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ description: "The entity's ID." })).annotate({
      description: 'The IDs of an entity to add to the other.',
    }),
  ),
  remove: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ description: "The entity's ID." })).annotate({
      description: 'The IDs of an entity to remove from the other.',
    }),
  ),
})
  .annotate({ description: 'A batch operation to manage the associations between two entities.' })
  .annotate({ identifier: 'AdminBatchLink' })

export type AdminBatchLink = Schema.Schema.Type<typeof AdminBatchLinkSchema>

export const AdminCreateProductOptionSchema = Schema.Struct({
  title: Schema.String.annotate({ description: "The product option's title." }),
  values: Schema.Array(
    Schema.String.annotate({ description: 'An option value.', jsonSchemaExamples: ['Red'] }),
  ).annotate({ description: "The product option's values." }),
  ranks: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        "The ranking of the option's values. The keys are the value names and the values are their respective ranks.",
      jsonSchemaExamples: [{ Small: 1, Medium: 2, Large: 3 }],
    }),
  ),
  is_exclusive: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the option is exclusive to the product.' }),
  ),
})
  .annotate({ description: "The product option's details." })
  .annotate({ identifier: 'AdminCreateProductOption' })

export type AdminCreateProductOption = Schema.Schema.Type<typeof AdminCreateProductOptionSchema>

export const AdminCreateProductVariantPriceSchema = Schema.Struct({
  currency_code: Schema.String.annotate({ description: "The price's currency code." }),
  amount: Schema.Number.annotate({ description: "The price's amount." }),
  min_quantity: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The minimum quantity that must be available in the cart for this price to apply.',
    }),
  ),
  max_quantity: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The maximum quantity that must not be surpassed in the cart for this price to apply.',
    }),
  ),
  rules: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The price's rules.",
      jsonSchemaExamples: [{ region_id: 'reg_123' }],
    }),
  ),
})
  .annotate({ description: "The details of a variant's price." })
  .annotate({ identifier: 'AdminCreateProductVariantPrice' })

export type AdminCreateProductVariantPrice = Schema.Schema.Type<
  typeof AdminCreateProductVariantPriceSchema
>

export const AdminCreateProductVariantInventoryKitSchema = Schema.Struct({
  inventory_item_id: Schema.String.annotate({ description: "The inventory item's ID." }),
  required_quantity: Schema.Number.annotate({
    description:
      'The number of units a single quantity is equivalent to. For example, if a customer orders one quantity of the variant, Medusa checks the availability of the quantity multiplied by the value set for `required_quantity`. When the customer orders the quantity, Medusa reserves the ordered quantity multiplied by the value set for `required_quantity`.',
  }),
})
  .annotate({ description: "The details of a variant's inventory item." })
  .annotate({ identifier: 'AdminCreateProductVariantInventoryKit' })

export type AdminCreateProductVariantInventoryKit = Schema.Schema.Type<
  typeof AdminCreateProductVariantInventoryKitSchema
>

export const AdminCreateProductVariantSchema = Schema.Struct({
  title: Schema.String.annotate({ description: "The variant's title." }),
  sku: Schema.optionalKey(Schema.String.annotate({ description: "The variant's SKU." })),
  ean: Schema.optionalKey(Schema.String.annotate({ description: "The variant's EAN." })),
  upc: Schema.optionalKey(Schema.String.annotate({ description: "The variant's UPC." })),
  barcode: Schema.optionalKey(Schema.String.annotate({ description: "The variant's barcode." })),
  hs_code: Schema.optionalKey(Schema.String.annotate({ description: "The variant's HS code." })),
  mid_code: Schema.optionalKey(Schema.String.annotate({ description: "The variant's MID code." })),
  allow_backorder: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Whether it's allowed to order this variant when it's out of stock.",
    }),
  ),
  manage_inventory: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether Medusa manages the variant's inventory quantity. If disabled, the product variant is always considered in stock.",
    }),
  ),
  variant_rank: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The sorting order of the variant among other variants in the product.',
    }),
  ),
  weight: Schema.optionalKey(Schema.Number.annotate({ description: "The variant's weight." })),
  length: Schema.optionalKey(Schema.Number.annotate({ description: "The variant's length." })),
  height: Schema.optionalKey(Schema.Number.annotate({ description: "The variant's height." })),
  width: Schema.optionalKey(Schema.Number.annotate({ description: "The variant's width." })),
  origin_country: Schema.optionalKey(
    Schema.String.annotate({ description: "The variant's origin country." }),
  ),
  material: Schema.optionalKey(Schema.String.annotate({ description: "The variant's material." })),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The variant's metadata, used to store custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/admin#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
  prices: Schema.Array(AdminCreateProductVariantPriceSchema).annotate({
    description: "The variant's prices.",
  }),
  options: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        "The variant's options, where the key is an option's name, and the value is the option's value.",
      jsonSchemaExamples: [{ Color: 'Black' }],
    }),
  ),
  inventory_items: Schema.optionalKey(
    Schema.Array(AdminCreateProductVariantInventoryKitSchema).annotate({
      description: "The variant's inventory items to create.",
    }),
  ),
})
  .annotate({ description: "The product variant's details." })
  .annotate({ identifier: 'AdminCreateProductVariant' })

export type AdminCreateProductVariant = Schema.Schema.Type<typeof AdminCreateProductVariantSchema>

export const AdminCreateProductSchema = Schema.Struct({
  title: Schema.String.annotate({ description: "The product's title." }),
  subtitle: Schema.optionalKey(Schema.String.annotate({ description: "The product's subtitle." })),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: "The product's description." }),
  ),
  is_giftcard: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the product is a gift card.' }),
  ),
  discountable: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the product is discountable.' }),
  ),
  images: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({ url: Schema.String.annotate({ description: "The image's URL." }) }).annotate({
        description: "A product's image details.",
      }),
    ).annotate({ description: "The product's images." }),
  ),
  thumbnail: Schema.optionalKey(
    Schema.String.annotate({ description: "The URL of the product's thumbnail." }),
  ),
  handle: Schema.optionalKey(Schema.String.annotate({ description: "The product's handle." })),
  status: Schema.optionalKey(
    Schema.Literals(['draft', 'proposed', 'published', 'rejected']).annotate({
      description: "The product's status.",
    }),
  ),
  type_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the type the product belongs to.' }),
  ),
  collection_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the collection the product belongs to.' }),
  ),
  categories: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({ id: Schema.String.annotate({ description: "The category's ID." }) }).annotate(
        { description: "A category's details." },
      ),
    ).annotate({ description: 'The categories the product belongs to.' }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({ id: Schema.String.annotate({ description: "The tag's ID." }) }).annotate({
        description: "A tag's details.",
      }),
    ).annotate({ description: "The product's tags." }),
  ),
  options: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        AdminCreateProductOptionSchema,
        Schema.Struct({
          id: Schema.String.annotate({ description: "The option's ID." }),
          value_ids: Schema.optionalKey(
            Schema.Array(Schema.String.annotate({ description: "The value's ID." })).annotate({
              description:
                'The IDs of the option values to associate with the product. This is useful to associate specific values from a global option.',
            }),
          ),
        }).annotate({ description: 'Existing global options to associate with the product.' }),
      ]).annotate({ description: "The product option's details." }),
    ).annotate({ description: "The product's options." }),
  ),
  variants: Schema.optionalKey(
    Schema.Array(AdminCreateProductVariantSchema).annotate({
      description: "The product's variants.",
    }),
  ),
  sales_channels: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        id: Schema.String.annotate({ description: "The sales channel's ID." }),
      }).annotate({ description: "A sales channel's details." }),
    ).annotate({ description: 'The sales channels the product is available in.' }),
  ),
  weight: Schema.optionalKey(Schema.Number.annotate({ description: "The product's weight." })),
  length: Schema.optionalKey(Schema.Number.annotate({ description: "The product's length." })),
  height: Schema.optionalKey(Schema.Number.annotate({ description: "The product's height." })),
  width: Schema.optionalKey(Schema.Number.annotate({ description: "The product's width." })),
  hs_code: Schema.optionalKey(Schema.String.annotate({ description: "The product's HS code." })),
  mid_code: Schema.optionalKey(Schema.String.annotate({ description: "The product's MID code." })),
  origin_country: Schema.optionalKey(
    Schema.String.annotate({ description: "The product's origin country." }),
  ),
  material: Schema.optionalKey(Schema.String.annotate({ description: "The product's material." })),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The product's metadata, used to store custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/admin#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
  external_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the product in an external or third-party system.',
    }),
  ),
  shipping_profile_id: Schema.optionalKey(
    Schema.String.annotate({ description: "The ID of the product's shipping profile." }),
  ),
})
  .annotate({ description: "The product's details." })
  .annotate({ identifier: 'AdminCreateProduct' })

export type AdminCreateProduct = Schema.Schema.Type<typeof AdminCreateProductSchema>

export const AdminUpdateProductVariantSchema = Schema.Struct({
  title: Schema.optionalKey(
    Schema.String.annotate({ description: "The product variant's title." }),
  ),
  sku: Schema.optionalKey(Schema.String.annotate({ description: "The product variant's SKU." })),
  ean: Schema.optionalKey(Schema.String.annotate({ description: "The product variant's EAN." })),
  upc: Schema.optionalKey(Schema.String.annotate({ description: "The product variant's UPC." })),
  barcode: Schema.optionalKey(
    Schema.String.annotate({ description: "The product variant's barcode." }),
  ),
  hs_code: Schema.optionalKey(
    Schema.String.annotate({ description: "The product variant's HS code." }),
  ),
  mid_code: Schema.optionalKey(
    Schema.String.annotate({ description: "The product variant's MID code." }),
  ),
  allow_backorder: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Whether customers can order the variant even if it's not in stock.",
    }),
  ),
  manage_inventory: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether the Medusa application manages the variant's inventory. If disabled, the product variant is always considered in stock.",
    }),
  ),
  variant_rank: Schema.optionalKey(
    Schema.Number.annotate({ description: "The product variant's rank among its siblings." }),
  ),
  weight: Schema.optionalKey(
    Schema.Number.annotate({ description: "The product variant's weight." }),
  ),
  length: Schema.optionalKey(
    Schema.Number.annotate({ description: "The product variant's length." }),
  ),
  height: Schema.optionalKey(
    Schema.Number.annotate({ description: "The product variant's height." }),
  ),
  width: Schema.optionalKey(
    Schema.Number.annotate({ description: "The product variant's width." }),
  ),
  origin_country: Schema.optionalKey(
    Schema.String.annotate({ description: "The product variant's origin country." }),
  ),
  material: Schema.optionalKey(
    Schema.String.annotate({ description: "The product variant's material." }),
  ),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The product variant's metadata, can hold custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/admin#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
  prices: Schema.optionalKey(
    Schema.Array(AdminCreateProductVariantPriceSchema).annotate({
      description: "The product variant's prices.",
    }),
  ),
  options: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: "The product variant's options." }),
  ),
})
  .annotate({ description: 'The properties to update of a product variant.' })
  .annotate({ identifier: 'AdminUpdateProductVariant' })

export type AdminUpdateProductVariant = Schema.Schema.Type<typeof AdminUpdateProductVariantSchema>

export const AdminBatchUpdateProductSchema = Schema.Struct({
  title: Schema.optionalKey(Schema.String.annotate({ description: "The product's title." })),
  subtitle: Schema.optionalKey(Schema.String.annotate({ description: "The product's subtitle." })),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: "The product's description." }),
  ),
  is_giftcard: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the product is a gift card.' }),
  ),
  discountable: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether discounts can be applied on the product.' }),
  ),
  images: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        url: Schema.String.annotate({ description: "The image's URL." }),
        id: Schema.optionalKey(Schema.String.annotate({ description: "The image's ID." })),
      }).annotate({ description: "The image's details." }),
    ).annotate({ description: "The product's images." }),
  ),
  thumbnail: Schema.optionalKey(
    Schema.String.annotate({ description: "The product's thumbnail URL." }),
  ),
  handle: Schema.optionalKey(
    Schema.String.annotate({ description: "The product's unique handle." }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['draft', 'proposed', 'published', 'rejected']).annotate({
      description: "The product's status.",
    }),
  ),
  type_id: Schema.optionalKey(
    Schema.String.annotate({ description: "The ID of the product's type." }),
  ),
  collection_id: Schema.optionalKey(
    Schema.String.annotate({ description: "The ID of the product's collection." }),
  ),
  categories: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({ id: Schema.String.annotate({ description: "The category's ID." }) }).annotate(
        { description: "The product's category." },
      ),
    ).annotate({ description: "The product's categories." }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({ id: Schema.String.annotate({ description: "The tag's ID." }) }).annotate({
        description: "The product's tag.",
      }),
    ).annotate({ description: "The product's tags." }),
  ),
  variants: Schema.optionalKey(
    Schema.Array(
      Schema.Union([AdminCreateProductVariantSchema, AdminUpdateProductVariantSchema]),
    ).annotate({
      description:
        "The product's variants. This replaces the product's full variant list, so existing variants that aren't included are deleted. Pass a variant's `id` to update it, or omit the `id` to create a new variant.",
    }),
  ),
  sales_channels: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        id: Schema.String.annotate({ description: "The sales channel's ID." }),
      }).annotate({ description: "The sales channel's details." }),
    ).annotate({ description: 'The sales channels that the product is available in.' }),
  ),
  weight: Schema.optionalKey(Schema.Number.annotate({ description: "The product's weight." })),
  length: Schema.optionalKey(Schema.Number.annotate({ description: "The product's length." })),
  height: Schema.optionalKey(Schema.Number.annotate({ description: "The product's height." })),
  width: Schema.optionalKey(Schema.Number.annotate({ description: "The product's width." })),
  hs_code: Schema.optionalKey(Schema.String.annotate({ description: "The product's HS code." })),
  mid_code: Schema.optionalKey(Schema.String.annotate({ description: "The product's MID code." })),
  origin_country: Schema.optionalKey(
    Schema.String.annotate({ description: "The product's origin country." }),
  ),
  material: Schema.optionalKey(Schema.String.annotate({ description: "The product's material." })),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The product's metadata, can hold custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/admin#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
  external_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the product in an external or third-party system.',
    }),
  ),
  id: Schema.String.annotate({ description: "The product's ID." }),
  shipping_profile_id: Schema.optionalKey(
    Schema.String.annotate({ description: "The ID of the product's shipping profile." }),
  ),
  option_ids: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ description: "The product option's ID." })).annotate({
      description: "The ID of the product's options.",
    }),
  ),
})
  .annotate({ description: "The product's details." })
  .annotate({ identifier: 'AdminBatchUpdateProduct' })

export type AdminBatchUpdateProduct = Schema.Schema.Type<typeof AdminBatchUpdateProductSchema>

export const AdminBatchProductRequestSchema = Schema.Struct({
  create: Schema.optionalKey(
    Schema.Array(AdminCreateProductSchema).annotate({ description: 'The products to create.' }),
  ),
  update: Schema.optionalKey(
    Schema.Array(AdminBatchUpdateProductSchema).annotate({
      description: 'The products to update.',
    }),
  ),
  delete: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ description: "A product's ID." })).annotate({
      description: 'The products to delete.',
    }),
  ),
})
  .annotate({ description: 'The products to create, update, or delete.' })
  .annotate({ identifier: 'AdminBatchProductRequest' })

export type AdminBatchProductRequest = Schema.Schema.Type<typeof AdminBatchProductRequestSchema>

export const AdminBatchProductResponseSchema = Schema.Struct({
  created: Schema.Array(AdminProductSchema).annotate({ description: 'The created products' }),
  updated: Schema.Array(AdminProductSchema).annotate({ description: 'The updated products.' }),
  deleted: Schema.Struct({
    ids: Schema.Array(
      Schema.String.annotate({ description: 'The ID of a deleted product.' }),
    ).annotate({ description: 'The IDs of deleted products.' }),
    object: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('product'))).annotate({
      description: 'The name of the deleted objects.',
    }),
    deleted: Schema.Boolean.annotate({ description: 'Whether the products were deleted.' }),
  }).annotate({ description: "The deleted products' details." }),
})
  .annotate({ description: 'The details of the products created, updated, or deleted.' })
  .annotate({ identifier: 'AdminBatchProductResponse' })

export type AdminBatchProductResponse = Schema.Schema.Type<typeof AdminBatchProductResponseSchema>

export const AdminUpdateProductVariantPriceSchema = Schema.Struct({
  currency_code: Schema.optionalKey(
    Schema.String.annotate({ description: "The price's currency code." }),
  ),
  amount: Schema.optionalKey(Schema.Number.annotate({ description: "The price's amount." })),
  min_quantity: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The minimum quantity that must be available in the cart for this price to apply.',
    }),
  ),
  max_quantity: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The maximum quantity that must not be surpassed in the cart for this price to apply.',
    }),
  ),
  rules: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The price's rules.",
      jsonSchemaExamples: [{ region_id: 'reg_123' }],
    }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: "The price's ID." })),
})
  .annotate({ description: "The details of a variant's price." })
  .annotate({ identifier: 'AdminUpdateProductVariantPrice' })

export type AdminUpdateProductVariantPrice = Schema.Schema.Type<
  typeof AdminUpdateProductVariantPriceSchema
>

export const AdminBatchUpdateProductVariantSchema = Schema.Struct({
  title: Schema.optionalKey(
    Schema.String.annotate({ description: "The product variant's title." }),
  ),
  sku: Schema.optionalKey(Schema.String.annotate({ description: "The product variant's SKU." })),
  ean: Schema.optionalKey(Schema.String.annotate({ description: "The product variant's EAN." })),
  upc: Schema.optionalKey(Schema.String.annotate({ description: "The product variant's UPC." })),
  barcode: Schema.optionalKey(
    Schema.String.annotate({ description: "The product variant's barcode." }),
  ),
  hs_code: Schema.optionalKey(
    Schema.String.annotate({ description: "The product variant's HS code." }),
  ),
  mid_code: Schema.optionalKey(
    Schema.String.annotate({ description: "The product variant's MID code." }),
  ),
  allow_backorder: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Whether customers can order the variant even if it's not in stock.",
    }),
  ),
  manage_inventory: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether the Medusa application manages the variant's inventory. If disabled, the product variant is always considered in stock.",
    }),
  ),
  variant_rank: Schema.optionalKey(
    Schema.Number.annotate({ description: "The product variant's rank among its siblings." }),
  ),
  weight: Schema.optionalKey(
    Schema.Number.annotate({ description: "The product variant's weight." }),
  ),
  length: Schema.optionalKey(
    Schema.Number.annotate({ description: "The product variant's length." }),
  ),
  height: Schema.optionalKey(
    Schema.Number.annotate({ description: "The product variant's height." }),
  ),
  width: Schema.optionalKey(
    Schema.Number.annotate({ description: "The product variant's width." }),
  ),
  origin_country: Schema.optionalKey(
    Schema.String.annotate({ description: "The product variant's origin country." }),
  ),
  material: Schema.optionalKey(
    Schema.String.annotate({ description: "The product variant's material." }),
  ),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The product variant's metadata, can hold custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/admin#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
  prices: Schema.optionalKey(
    Schema.Array(AdminUpdateProductVariantPriceSchema).annotate({
      description: "The product variant's prices.",
    }),
  ),
  options: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: "The product variant's options." }),
  ),
  id: Schema.String.annotate({ description: "The update's ID." }),
  thumbnail: Schema.optionalKey(
    Schema.String.annotate({ description: "The variant's thumbnail." }),
  ),
})
  .annotate({ description: 'The properties to update of a product variant.' })
  .annotate({ identifier: 'AdminBatchUpdateProductVariant' })

export type AdminBatchUpdateProductVariant = Schema.Schema.Type<
  typeof AdminBatchUpdateProductVariantSchema
>

export const AdminBatchProductVariantRequestSchema = Schema.Struct({
  create: Schema.optionalKey(
    Schema.Array(AdminCreateProductVariantSchema).annotate({
      description: 'The product variants to create.',
    }),
  ),
  update: Schema.optionalKey(
    Schema.Array(AdminBatchUpdateProductVariantSchema).annotate({
      description: 'The product variants to update.',
    }),
  ),
  delete: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ description: "A product variant's ID." })).annotate({
      description: 'The product variants to delete.',
    }),
  ),
})
  .annotate({ description: 'The product variants to create, update, or delete.' })
  .annotate({ identifier: 'AdminBatchProductVariantRequest' })

export type AdminBatchProductVariantRequest = Schema.Schema.Type<
  typeof AdminBatchProductVariantRequestSchema
>

export const AdminBatchProductVariantResponseSchema = Schema.Struct({
  created: Schema.Array(AdminProductVariantSchema).annotate({
    description: 'The created product variants.',
  }),
  updated: Schema.Array(AdminProductVariantSchema).annotate({
    description: 'The updated product variants.',
  }),
  deleted: Schema.Struct({
    ids: Schema.Array(
      Schema.String.annotate({ description: 'The ID of a deleted variant.' }),
    ).annotate({ description: 'The IDs of the deleted product variants.' }),
    object: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('variant'))).annotate({
      description: 'The name of the deleted objects.',
    }),
    deleted: Schema.Boolean.annotate({ description: 'Whether the product variants were deleted.' }),
  }).annotate({ description: 'The details of the deleted product variants.' }),
})
  .annotate({ description: 'The details of the product variants created, updated, or deleted.' })
  .annotate({ identifier: 'AdminBatchProductVariantResponse' })

export type AdminBatchProductVariantResponse = Schema.Schema.Type<
  typeof AdminBatchProductVariantResponseSchema
>

export const AdminPropertyLabelSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The property label's ID." }),
  entity: Schema.String.annotate({ description: 'The entity the property label belongs to.' }),
  property: Schema.String.annotate({ description: 'The property the label is associated with.' }),
  label: Schema.String.annotate({ description: 'The label for the property.' }),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: "The property label's description." }),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the property label was created.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the property label was last updated.' }),
})
  .annotate({ description: "The property label's details." })
  .annotate({ identifier: 'AdminPropertyLabel' })

export type AdminPropertyLabel = Schema.Schema.Type<typeof AdminPropertyLabelSchema>

export const AdminBatchPropertyLabelResponseSchema = Schema.Struct({
  created: Schema.Array(AdminPropertyLabelSchema).annotate({
    description: 'The created property labels.',
  }),
  updated: Schema.Array(AdminPropertyLabelSchema).annotate({
    description: 'The updated property labels.',
  }),
  deleted: Schema.Array(
    Schema.Struct({
      id: Schema.String.annotate({ description: 'The ID of the deleted property label.' }),
      object: Schema.String.annotate({ description: 'The type of the deleted object.' }),
      deleted: Schema.Boolean.annotate({
        description: 'Indicates if the property label was deleted.',
      }),
    }).annotate({ description: 'Details of a deleted property label.' }),
  ).annotate({ description: 'The deleted property labels.' }),
})
  .annotate({ description: 'The response of managing property labels.' })
  .annotate({ identifier: 'AdminBatchPropertyLabelResponse' })

export type AdminBatchPropertyLabelResponse = Schema.Schema.Type<
  typeof AdminBatchPropertyLabelResponseSchema
>

export const AdminBatchPropertyLabelsSchema = Schema.Struct({
  create: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        entity: Schema.String.annotate({
          description: 'The name of the entity the property label belongs to.',
        }),
        property: Schema.String.annotate({ description: 'The property the label is for.' }),
        label: Schema.String.annotate({ description: 'The label to use for the property.' }),
        description: Schema.optionalKey(
          Schema.String.annotate({ description: 'The description of the property label.' }),
        ),
      }).annotate({ description: 'The details of a property label to create.' }),
    ).annotate({ description: 'The property labels to create.' }),
  ),
  update: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        id: Schema.String.annotate({ description: 'The ID of the property label to update.' }),
        label: Schema.optionalKey(
          Schema.String.annotate({ description: 'The updated label of the property label.' }),
        ),
        description: Schema.optionalKey(
          Schema.String.annotate({ description: 'The updated description of the property label.' }),
        ),
      }).annotate({ description: 'The details of a property label to update.' }),
    ).annotate({ description: 'The property labels to update.' }),
  ),
  delete: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({ description: 'The ID of the property label to delete.' }),
    ).annotate({ description: 'The property labels to delete.' }),
  ),
})
  .annotate({ description: 'The property labels to manage.' })
  .annotate({ identifier: 'AdminBatchPropertyLabels' })

export type AdminBatchPropertyLabels = Schema.Schema.Type<typeof AdminBatchPropertyLabelsSchema>

export const AdminCreateTranslationSettingsSchema = Schema.Struct({
  entity_type: Schema.String.annotate({
    description: 'The entity type to create the translation settings for.',
    jsonSchemaExamples: ['product'],
  }),
  fields: Schema.Array(
    Schema.String.annotate({
      description: 'A field to support translations for.',
      jsonSchemaExamples: ['title'],
    }),
  ).annotate({ description: 'The fields to support translations for.' }),
  is_active: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether translations are active for the given entity type.',
    }),
  ),
})
  .annotate({ description: 'The translation settings to create.' })
  .annotate({ identifier: 'AdminCreateTranslationSettings' })

export type AdminCreateTranslationSettings = Schema.Schema.Type<
  typeof AdminCreateTranslationSettingsSchema
>

export const AdminUpdateTranslationSettingsSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'The ID of the translation settings to update.' }),
  entity_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The entity type to update the translation settings for.',
    }),
  ),
  fields: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({ description: 'A field to update translations for.' }),
    ).annotate({ description: 'The fields to update translations for.' }),
  ),
  is_active: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether translations are active for the given entity type.',
    }),
  ),
})
  .annotate({ description: 'The translation settings to update.' })
  .annotate({ identifier: 'AdminUpdateTranslationSettings' })

export type AdminUpdateTranslationSettings = Schema.Schema.Type<
  typeof AdminUpdateTranslationSettingsSchema
>

export const AdminBatchTranslationSettingsSchema = Schema.Struct({
  create: Schema.optionalKey(
    Schema.Array(AdminCreateTranslationSettingsSchema).annotate({
      description: 'The translation settings to create.',
    }),
  ),
  update: Schema.optionalKey(
    Schema.Array(AdminUpdateTranslationSettingsSchema).annotate({
      description: 'The translation settings to update.',
    }),
  ),
  delete: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({ description: 'The IDs of the translation settings to delete.' }),
    ).annotate({ description: 'The translation settings to delete.' }),
  ),
})
  .annotate({ description: 'The translation settings to create, update, or delete in batch.' })
  .annotate({ identifier: 'AdminBatchTranslationSettings' })

export type AdminBatchTranslationSettings = Schema.Schema.Type<
  typeof AdminBatchTranslationSettingsSchema
>

export const AdminTranslationSettingsSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'The ID of the translation settings.' }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the translation settings was created.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the translation settings was updated.' }),
  deleted_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the translation settings was deleted.' }),
  entity_type: Schema.String.annotate({
    description: 'The entity type the translation settings are for.',
    jsonSchemaExamples: ['product'],
  }),
  fields: Schema.Array(
    Schema.String.annotate({ description: 'A field supported for translations.' }),
  ).annotate({ description: 'The fields supported for translations.' }),
  is_active: Schema.Boolean.annotate({
    description: 'Whether translations are active for the given entity type.',
  }),
})
  .annotate({ description: 'The translation settings details.' })
  .annotate({ identifier: 'AdminTranslationSettings' })

export type AdminTranslationSettings = Schema.Schema.Type<typeof AdminTranslationSettingsSchema>

export const AdminBatchTranslationSettingsResponseSchema = Schema.Struct({
  created: Schema.Array(AdminTranslationSettingsSchema).annotate({
    description: 'The created translation settings.',
  }),
  updated: Schema.Array(AdminTranslationSettingsSchema).annotate({
    description: 'The updated translation settings.',
  }),
  deleted: Schema.Struct({
    ids: Schema.Array(
      Schema.String.annotate({ description: 'The ID of a deleted translation settings.' }),
    ).annotate({ description: 'The IDs of the deleted translation settings.' }),
    object: Schema.String.annotate({ description: 'The type of object deleted.' }),
    deleted: Schema.Boolean.annotate({ description: 'Whether the deletion was successful.' }),
  }).annotate({ description: 'The deletion result.' }),
})
  .annotate({ description: 'The result of managing the translation settings in batch.' })
  .annotate({ identifier: 'AdminBatchTranslationSettingsResponse' })

export type AdminBatchTranslationSettingsResponse = Schema.Schema.Type<
  typeof AdminBatchTranslationSettingsResponseSchema
>

export const AdminBatchUpdateVariantInventoryItemSchema = Schema.Struct({
  required_quantity: Schema.Number.annotate({
    description:
      'The number of units a single quantity is equivalent to. For example, if a customer orders one quantity of the variant, Medusa checks the availability of the quantity multiplied by the value set for `required_quantity`. When the customer orders the quantity, Medusa reserves the ordered quantity multiplied by the value set for `required_quantity`.',
  }),
  inventory_item_id: Schema.String.annotate({
    description: 'The ID of the inventory item the variant is associated with.',
  }),
  variant_id: Schema.String.annotate({ description: 'The ID of the variant.' }),
})
  .annotate({ description: "Update a product variant's association with an inventory item." })
  .annotate({ identifier: 'AdminBatchUpdateVariantInventoryItem' })

export type AdminBatchUpdateVariantInventoryItem = Schema.Schema.Type<
  typeof AdminBatchUpdateVariantInventoryItemSchema
>

export const AdminBatchVariantImagesRequestSchema = Schema.Struct({
  add: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ description: 'The ID of the image to add.' })).annotate({
      description: 'The IDs of product images to add to the variant.',
    }),
  ),
  remove: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({ description: 'The ID of the image to remove.' }),
    ).annotate({ description: 'The IDs of product images to remove from the variant.' }),
  ),
})
  .annotate({
    description: 'Details of the associations between images and a product variant to manage.',
  })
  .annotate({ identifier: 'AdminBatchVariantImagesRequest' })

export type AdminBatchVariantImagesRequest = Schema.Schema.Type<
  typeof AdminBatchVariantImagesRequestSchema
>

export const AdminBatchVariantImagesResponseSchema = Schema.Struct({
  added: Schema.Array(
    Schema.String.annotate({ description: 'The ID of the image added.' }),
  ).annotate({ description: 'The IDs of product images added to the variant.' }),
  removed: Schema.Array(
    Schema.String.annotate({ description: 'The ID of the image removed.' }),
  ).annotate({ description: 'The IDs of product images removed from the variant.' }),
})
  .annotate({
    description: 'Result of managing the associations between images and a product variant.',
  })
  .annotate({ identifier: 'AdminBatchVariantImagesResponse' })

export type AdminBatchVariantImagesResponse = Schema.Schema.Type<
  typeof AdminBatchVariantImagesResponseSchema
>

export const AdminBatchVariantInventoryItemsSchema = Schema.Struct({
  create: Schema.optionalKey(
    Schema.Array(AdminBatchCreateVariantInventoryItemSchema).annotate({
      description: 'The associations to create between product variants and inventory items.',
    }),
  ),
  update: Schema.optionalKey(
    Schema.Array(AdminBatchUpdateVariantInventoryItemSchema).annotate({
      description: 'The product variants to update their association with inventory items.',
    }),
  ),
  delete: Schema.optionalKey(
    Schema.Array(AdminBatchDeleteVariantInventoryItemSchema).annotate({
      description: 'The product variants to delete their association with inventory items.',
    }),
  ),
})
  .annotate({ description: 'The product variant inventories to manage.' })
  .annotate({ identifier: 'AdminBatchVariantInventoryItems' })

export type AdminBatchVariantInventoryItems = Schema.Schema.Type<
  typeof AdminBatchVariantInventoryItemsSchema
>

export const AdminCampaignSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The campaign's ID." }),
  name: Schema.String.annotate({ description: "The campaign's name." }),
  description: Schema.String.annotate({ description: "The campaign's description." }),
  currency: Schema.String.annotate({ description: "The campaign's currency." }),
  campaign_identifier: Schema.String.annotate({ description: "The campaign's identifier." }),
  starts_at: Schema.String.annotate({ description: 'The date and time that the campaign starts.' }),
  ends_at: Schema.String.annotate({ description: 'The date and time that the campaign ends.' }),
  budget: Schema.Struct({
    id: Schema.String.annotate({ description: "The budget's ID." }),
    type: Schema.Literals(['spend', 'usage']).annotate({
      description:
        "The budget's type. `spend` means the limit is set on the total amount discounted by the campaign's promotions; `usage` means the limit is set on the total number of times the campaign's promotions can be used.\n",
    }),
    currency_code: Schema.String.annotate({ description: "The budget's currency code." }),
    limit: Schema.Number.annotate({ description: "The budget's limit." }),
    used: Schema.Number.annotate({
      description:
        "How much of the budget has been used. If the limit is `spend`, this property holds the total amount discounted so far. If the limit is `usage`, it holds the number of times the campaign's promotions have been used so far.\n",
    }),
    attribute: Schema.String.annotate({
      description: 'The cart attribute to limit the budget by.',
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/resources/commerce-modules/promotion/campaign#attribute-based-budgets',
      },
    }),
  }).annotate({ description: "The campaign's budget." }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the campaign was created.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the campaign was updated.' }),
  deleted_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the campaign was deleted.' }),
})
  .annotate({ description: "The campaign's details." })
  .annotate({ identifier: 'AdminCampaign' })

export type AdminCampaign = Schema.Schema.Type<typeof AdminCampaignSchema>

export const AdminCampaignResponseSchema = Schema.Struct({ campaign: AdminCampaignSchema })
  .annotate({ description: "The campaign's details." })
  .annotate({ identifier: 'AdminCampaignResponse' })

export type AdminCampaignResponse = Schema.Schema.Type<typeof AdminCampaignResponseSchema>

export const AdminCapturePaymentSchema = Schema.Struct({
  amount: Schema.optionalKey(Schema.Number.annotate({ description: 'The amount to capture.' })),
})
  .annotate({ description: "The payment's details." })
  .annotate({ identifier: 'AdminCapturePayment' })

export type AdminCapturePayment = Schema.Schema.Type<typeof AdminCapturePaymentSchema>

export const BaseClaimItemSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The claim item's ID." }),
  claim_id: Schema.String.annotate({ description: 'The ID of the claim this item belongs to.' }),
  order_id: Schema.String.annotate({ description: 'The ID of the order this item belongs to.' }),
  item_id: Schema.String.annotate({ description: 'The ID of the item in the order.' }),
  quantity: Schema.Number.annotate({ description: 'The quantity claimed.' }),
  reason: Schema.Literals(['missing_item', 'wrong_item', 'production_failure', 'other']).annotate({
    description: "The claim's reason.",
  }),
  raw_quantity: Schema.Struct({
    value: Schema.Union([
      Schema.String.annotate({ description: "The raw quantity's value." }),
      Schema.Number.annotate({ description: "The raw quantity's value." }),
    ]),
  }).annotate({ description: 'The quantity claimed.' }),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The item's metadata, can hold custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/store#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date the claim was created.' }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date the claim was updated.' }),
  ),
  item: Schema.optionalKey(AdminOrderLineItemSchema),
})
  .annotate({ description: "The claim item's details." })
  .annotate({ identifier: 'BaseClaimItem' })

export type BaseClaimItem = Schema.Schema.Type<typeof BaseClaimItemSchema>

export const AdminReturnItemSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The return item's ID." }),
  quantity: Schema.Number.annotate({ description: "The return item's quantity." }),
  received_quantity: Schema.Number.annotate({
    description:
      'The received quantity of the item. This quantity is added to the stocked inventory quantity of the item.',
  }),
  damaged_quantity: Schema.Number.annotate({
    description:
      "The received damaged quantity of the item, which isn't added to the stocked inventory quantity of the item.",
  }),
  reason_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the return reason associated with the item.',
    }),
  ),
  note: Schema.optionalKey(
    Schema.String.annotate({ description: 'A note about why the item was returned.' }),
  ),
  item_id: Schema.String.annotate({ description: 'The ID of the associated order item.' }),
  return_id: Schema.String.annotate({
    description: 'The ID of the return this return item belongs to.',
  }),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The return item's metadata, can hold custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/admin#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
})
  .annotate({ description: "The return item's details." })
  .annotate({ identifier: 'AdminReturnItem' })

export type AdminReturnItem = Schema.Schema.Type<typeof AdminReturnItemSchema>

export const AdminReturnSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The return's ID." }),
  status: Schema.optionalKey(
    Schema.Literals(['canceled', 'requested', 'received', 'partially_received']).annotate({
      description: "The return's status.",
    }),
  ),
  refund_amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The amount refunded by this return.' }),
  ),
  order_id: Schema.String.annotate({ description: 'The ID of the associated order.' }),
  items: Schema.Array(AdminReturnItemSchema).annotate({ description: "The return's items." }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the return was created.' }),
  canceled_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the return was canceled.' }),
  exchange_id: Schema.optionalKey(
    Schema.String.annotate({ description: "The return's exchange id." }),
  ),
  location_id: Schema.optionalKey(
    Schema.String.annotate({ description: "The return's location id." }),
  ),
  claim_id: Schema.optionalKey(Schema.String.annotate({ description: "The return's claim id." })),
  order_version: Schema.Number.annotate({ description: "The return's order version." }),
  display_id: Schema.Number.annotate({ description: "The return's display id." }),
  no_notification: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Whether the customer should receive notifications about the return's updates.",
    }),
  ),
  received_at: Schema.String.annotate({ description: 'The date the return was received.' }),
  created_by: Schema.String.annotate({
    description: 'The ID of the user that created the return.',
  }),
  requested_at: Schema.String.annotate({ description: 'The date the return was requested.' }),
})
  .annotate({ description: "The return's details." })
  .annotate({ identifier: 'AdminReturn' })

export type AdminReturn = Schema.Schema.Type<typeof AdminReturnSchema>

export const AdminClaimSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The claim's ID." }),
  order_id: Schema.String.annotate({
    description: 'The ID of the order associated with the claim.',
  }),
  claim_items: Schema.Array(BaseClaimItemSchema).annotate({
    description: 'The order items targetted by the claim.',
  }),
  additional_items: Schema.Array(BaseClaimItemSchema).annotate({
    description: 'The outbound or new items of the claim.',
  }),
  return: AdminReturnSchema,
  return_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the associated return.' }),
  ),
  no_notification: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the customer should be notified about changes in the claim.',
    }),
  ),
  refund_amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The amount to be refunded.' }),
  ),
  display_id: Schema.Number.annotate({ description: "The claim's display ID." }),
  shipping_methods: Schema.optionalKey(
    Schema.Array(AdminOrderShippingMethodSchema).annotate({
      description: "The claim's shipping methods.",
    }),
  ),
  transactions: Schema.optionalKey(
    Schema.Array(BaseOrderTransactionSchema).annotate({
      description: "The claim's transactions.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/resources/commerce-modules/order/transactions',
        description: 'Learn more about transactions of orders and associated models.',
      },
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The claim's metadata, used to store custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/admin#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: "The claim's creation date." }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: "The claim's update date." }),
  order: AdminOrderSchema,
  type: Schema.Literals(['replace', 'refund']).annotate({ description: "The claim's type." }),
  order_version: Schema.String.annotate({
    description: 'The version of the order when the claim is applied.',
  }),
  created_by: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the user that created the claim.' }),
  ),
  canceled_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the claim was canceled.' }),
  deleted_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date the claim was deleted.' }),
  ),
})
  .annotate({ description: "The claim's details." })
  .annotate({ identifier: 'AdminClaim' })

export type AdminClaim = Schema.Schema.Type<typeof AdminClaimSchema>

export const AdminClaimAddOutboundShippingSchema = Schema.Struct({
  shipping_option_id: Schema.String.annotate({
    description: 'The ID of the associated shipping option.',
  }),
  custom_amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Set a custom price for the shipping method.' }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: "The shipping method's description." }),
  ),
  internal_note: Schema.optionalKey(
    Schema.String.annotate({ description: 'A note only viewed by admin users.' }),
  ),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The claim's metadata, can hold custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/admin#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
})
  .annotate({ description: 'The details of the shipping method used to ship outbound items.' })
  .annotate({ identifier: 'AdminClaimAddOutboundShipping' })

export type AdminClaimAddOutboundShipping = Schema.Schema.Type<
  typeof AdminClaimAddOutboundShippingSchema
>

export const AdminClaimDeleteResponseSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The claim's ID." }),
  object: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('claim'))).annotate({
    description: 'The name of the deleted object.',
  }),
  deleted: Schema.Boolean.annotate({ description: 'Whether the claim was deleted.' }),
})
  .annotate({ description: 'The details of the deleted claim.' })
  .annotate({ identifier: 'AdminClaimDeleteResponse' })

export type AdminClaimDeleteResponse = Schema.Schema.Type<typeof AdminClaimDeleteResponseSchema>

export const AdminClaimListResponseSchema = Schema.Struct({
  limit: Schema.Number.annotate({ description: 'The maximum number of items returned.' }),
  offset: Schema.Number.annotate({
    description: 'The number of items skipped before retrieving the returned items.',
  }),
  count: Schema.Number.annotate({ description: 'The total number of items.' }),
  claims: Schema.Array(AdminClaimSchema).annotate({ description: 'The list of claims.' }),
  estimate_count: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
      jsonSchemaDeprecated: true,
    }),
  ),
})
  .annotate({ description: 'The paginated list of claims.' })
  .annotate({ identifier: 'AdminClaimListResponse' })

export type AdminClaimListResponse = Schema.Schema.Type<typeof AdminClaimListResponseSchema>

export const OrderAddressSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The address's ID." }),
  customer_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the customer the address belongs to.' }),
  ),
  first_name: Schema.optionalKey(
    Schema.String.annotate({ description: "The address's first name." }),
  ),
  last_name: Schema.optionalKey(
    Schema.String.annotate({ description: "The address's last name." }),
  ),
  phone: Schema.optionalKey(Schema.String.annotate({ description: "The address's phone." })),
  company: Schema.optionalKey(Schema.String.annotate({ description: "The address's company." })),
  address_1: Schema.optionalKey(
    Schema.String.annotate({ description: "The address's first line." }),
  ),
  address_2: Schema.optionalKey(
    Schema.String.annotate({ description: "The address's second line." }),
  ),
  city: Schema.optionalKey(Schema.String.annotate({ description: "The address's city." })),
  country_code: Schema.optionalKey(
    Schema.String.annotate({
      description: "The address's country code.",
      jsonSchemaExamples: ['us'],
    }),
  ),
  province: Schema.optionalKey(
    Schema.String.annotate({
      description: "The address's lower-case ISO 3166-2 province code.",
      jsonSchemaExamples: ['us-ca'],
      jsonSchemaExternalDocs: {
        url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
        description: 'Learn more about ISO 3166-2',
      },
    }),
  ),
  postal_code: Schema.optionalKey(
    Schema.String.annotate({ description: "The address's postal code." }),
  ),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The address's metadata, can hold custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/store#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the address was created.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the address was updated.' }),
})
  .annotate({ description: "The address's details." })
  .annotate({ identifier: 'OrderAddress' })

export type OrderAddress = Schema.Schema.Type<typeof OrderAddressSchema>

export const OrderLineItemTaxLineSchema = Schema.Struct({
  item: Schema.Struct({}),
  item_id: Schema.String.annotate({
    description: 'The ID of the line item that the tax line belongs to.',
  }),
  total: Schema.Number.annotate({
    description: "The item's total including taxes and promotions.",
  }),
  subtotal: Schema.Number.annotate({
    description: "The item's total excluding taxes, including promotions.",
  }),
  id: Schema.String.annotate({ description: "The tax line's ID." }),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: "The tax line's description." }),
  ),
  tax_rate_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the applied tax rate.' }),
  ),
  code: Schema.String.annotate({ description: 'The code that the tax rate is identified by.' }),
  rate: Schema.Number.annotate({ description: 'The rate to charge.' }),
  provider_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the tax provider used to calculate the tax lines.',
    }),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the tax line was created.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the tax line was updated.' }),
  data: Schema.optionalKey(Schema.Struct({}).annotate({ description: "The tax line's data." })),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The tax line's metadata, can hold custom key-value pairs.",
    }),
  ),
})
  .annotate({ description: "The line item tax line's details." })
  .annotate({ identifier: 'OrderLineItemTaxLine' })

export type OrderLineItemTaxLine = Schema.Schema.Type<typeof OrderLineItemTaxLineSchema>

export const OrderLineItemAdjustmentSchema = Schema.Struct({
  item: Schema.Struct({}),
  item_id: Schema.String.annotate({ description: 'The ID of the item this adjustment is for.' }),
  id: Schema.String.annotate({ description: "The adjustment's ID." }),
  code: Schema.optionalKey(Schema.String.annotate({ description: "The adjustment's code." })),
  amount: Schema.Number.annotate({ description: "The adjustment's amount." }),
  order_id: Schema.String.annotate({ description: 'The ID of the associated order.' }),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: "The adjustment's description." }),
  ),
  promotion_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the promotion applied by this adjustment.' }),
  ),
  provider_id: Schema.optionalKey(
    Schema.String.annotate({ description: "The adjustment's provider ID." }),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the adjustment was created.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the adjustment was updated.' }),
  version: Schema.Number.annotate({ description: "The adjustment's version." }),
})
  .annotate({ description: "The line item adjustment's details." })
  .annotate({ identifier: 'OrderLineItemAdjustment' })

export type OrderLineItemAdjustment = Schema.Schema.Type<typeof OrderLineItemAdjustmentSchema>

export const OrderItemSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The item's ID." }),
  item_id: Schema.String.annotate({ description: 'The ID of the associated line item.' }),
  item: Schema.Struct({}),
  quantity: Schema.Number.annotate({ description: "The item's quantity." }),
  fulfilled_quantity: Schema.Number.annotate({ description: "The item's fulfilled quantity." }),
  delivered_quantity: Schema.Number.annotate({ description: "The item's delivered quantity." }),
  shipped_quantity: Schema.Number.annotate({ description: "The item's shipped quantity." }),
  return_requested_quantity: Schema.Number.annotate({
    description: "The item's quantity that's requested to be returned.",
  }),
  return_received_quantity: Schema.Number.annotate({
    description: "The item's quantity that's received through a return.",
  }),
  return_dismissed_quantity: Schema.Number.annotate({
    description: "The item's quantity that's returned but dismissed because it's damaged.",
  }),
  written_off_quantity: Schema.Number.annotate({
    description: "The item's quantity that's removed due to an order change.",
  }),
  metadata: Schema.Struct({}).annotate({
    description: "The item's metadata, can hold custom key-value pairs.",
    jsonSchemaExternalDocs: {
      url: 'https://docs.medusajs.com/api/store#manage-metadata',
      description: 'Learn how to manage metadata',
    },
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the item was created.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the item was updated.' }),
})
  .annotate({ description: "The order item's detail." })
  .annotate({ identifier: 'OrderItem' })

export type OrderItem = Schema.Schema.Type<typeof OrderItemSchema>

export const OrderLineItemSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The item's ID." }),
  title: Schema.String.annotate({ description: "The item's title." }),
  subtitle: Schema.optionalKey(Schema.String.annotate({ description: "The item's subtitle." })),
  thumbnail: Schema.optionalKey(
    Schema.String.annotate({ description: "The item's thumbnail URL." }),
  ),
  variant_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the associated variant.' }),
  ),
  product_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the associated product.' }),
  ),
  product_title: Schema.optionalKey(
    Schema.String.annotate({ description: "The item's product title." }),
  ),
  product_description: Schema.optionalKey(
    Schema.String.annotate({ description: "The item's product description." }),
  ),
  product_subtitle: Schema.optionalKey(
    Schema.String.annotate({ description: "The item's product subtitle." }),
  ),
  product_type: Schema.optionalKey(
    Schema.String.annotate({ description: "The ID of the associated product's type." }),
  ),
  product_collection: Schema.optionalKey(
    Schema.String.annotate({ description: "The ID of the associated product's collection." }),
  ),
  product_handle: Schema.optionalKey(
    Schema.String.annotate({ description: "The item's product handle." }),
  ),
  variant_sku: Schema.optionalKey(
    Schema.String.annotate({ description: "The item's variant SKU." }),
  ),
  variant_barcode: Schema.optionalKey(
    Schema.String.annotate({ description: "The item's variant barcode." }),
  ),
  variant_title: Schema.optionalKey(
    Schema.String.annotate({ description: "The item's variant title." }),
  ),
  variant_option_values: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The associated variant's values for the associated product's options.",
      jsonSchemaExamples: [{ Color: 'Red' }],
    }),
  ),
  requires_shipping: Schema.Boolean.annotate({
    description: 'Whether the item requires shipping.',
  }),
  is_discountable: Schema.Boolean.annotate({ description: 'Whether the item is discountable.' }),
  is_tax_inclusive: Schema.Boolean.annotate({
    description: "Whether the item's price includes taxes.",
  }),
  compare_at_unit_price: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The original price of the item before a promotion or sale.',
    }),
  ),
  unit_price: Schema.Number.annotate({ description: "The item's price for a single quantity." }),
  quantity: Schema.Number.annotate({ description: "The item's quantity." }),
  tax_lines: Schema.optionalKey(
    Schema.Array(OrderLineItemTaxLineSchema).annotate({ description: "The item's tax lines." }),
  ),
  adjustments: Schema.optionalKey(
    Schema.Array(OrderLineItemAdjustmentSchema).annotate({
      description: "The item's adjustments.",
    }),
  ),
  detail: OrderItemSchema,
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the item was created.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the item was updated.' }),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The item's metadata, can hold custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/store#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
  original_total: Schema.Number.annotate({
    description: "The item's total including taxes and promotions.",
  }),
  original_subtotal: Schema.Number.annotate({
    description: "The item's total excluding taxes, including promotions.",
  }),
  original_tax_total: Schema.Number.annotate({
    description: 'The total taxes of the item excluding promotions.',
  }),
  item_total: Schema.Number.annotate({
    description: "The item's total for a single quantity, including taxes and promotions.",
  }),
  item_subtotal: Schema.Number.annotate({
    description:
      "The item's total for a single quantity, excluding taxes and including promotions.",
  }),
  item_tax_total: Schema.Number.annotate({
    description: 'The total taxes of a single quantity of the item, including promotions.',
  }),
  total: Schema.Number.annotate({
    description: "The item's total including taxes and promotions.",
  }),
  subtotal: Schema.Number.annotate({
    description: "The item's total excluding taxes, including promotions.",
  }),
  tax_total: Schema.Number.annotate({
    description: 'The total taxes of the item, including promotions.',
  }),
  discount_total: Schema.Number.annotate({ description: "The item's discount total." }),
  discount_tax_total: Schema.Number.annotate({
    description: 'The total taxes on the discounted amount.',
  }),
  refundable_total: Schema.Number.annotate({
    description: 'The total amount of the item that can be refunded.',
  }),
  refundable_total_per_unit: Schema.Number.annotate({
    description: 'The total amount that can be refunded of a single quantity of the item.',
  }),
  product_type_id: Schema.optionalKey(
    Schema.String.annotate({ description: "The ID of the associated product's type." }),
  ),
  is_giftcard: Schema.Boolean.annotate({ description: 'Whether the item is a gift card.' }),
  line_item_metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "Custom key-value pairs on the order's line items.",
    }),
  ),
  is_custom_price: Schema.Boolean.annotate({
    description: "Indicates whether the line item's unit price is a custom price.",
  }),
})
  .annotate({ description: "The order line item's details." })
  .annotate({ identifier: 'OrderLineItem' })

export type OrderLineItem = Schema.Schema.Type<typeof OrderLineItemSchema>

export const OrderShippingMethodTaxLineSchema = Schema.Struct({
  shipping_method: Schema.Struct({}),
  shipping_method_id: Schema.String.annotate({
    description: 'The ID of the shipping method that this tax line is for.',
  }),
  total: Schema.Number.annotate({
    description: "The shipping method's total including taxes and promotions.",
  }),
  subtotal: Schema.Number.annotate({
    description: "The shipping method's total excluding taxes, including promotions.",
  }),
  id: Schema.String.annotate({ description: "The tax line's ID." }),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: "The tax line's description." }),
  ),
  tax_rate_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the applied tax rate.' }),
  ),
  code: Schema.String.annotate({ description: 'The code that the tax rate is identified by.' }),
  rate: Schema.Number.annotate({ description: 'The rate to charge.' }),
  provider_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the tax provider used to calculate taxes.' }),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the tax line was created.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the tax line was updated.' }),
  data: Schema.optionalKey(Schema.Struct({}).annotate({ description: "The tax line's data." })),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The tax line's metadata. Can hold custom key-value pairs.",
    }),
  ),
})
  .annotate({ description: "The shipping method tax line's details." })
  .annotate({ identifier: 'OrderShippingMethodTaxLine' })

export type OrderShippingMethodTaxLine = Schema.Schema.Type<typeof OrderShippingMethodTaxLineSchema>

export const OrderShippingMethodAdjustmentSchema = Schema.Struct({
  shipping_method: Schema.Struct({}),
  shipping_method_id: Schema.String.annotate({
    description: 'The ID of the shipping method this adjustment is for.',
  }),
  id: Schema.String.annotate({ description: "The adjustment's ID." }),
  code: Schema.optionalKey(Schema.String.annotate({ description: "The adjustment's code." })),
  amount: Schema.Number.annotate({ description: "The adjustment's amount." }),
  order_id: Schema.String.annotate({ description: 'The ID of the associated order.' }),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: "The adjustment's description." }),
  ),
  promotion_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the promotion this adjustment applies.' }),
  ),
  provider_id: Schema.optionalKey(
    Schema.String.annotate({ description: "The adjustment's provider ID." }),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the adjustment was created.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the adjustment was updated.' }),
  version: Schema.Number.annotate({ description: "The adjustment's version." }),
})
  .annotate({ description: "The shipping method adjustment's details." })
  .annotate({ identifier: 'OrderShippingMethodAdjustment' })

export type OrderShippingMethodAdjustment = Schema.Schema.Type<
  typeof OrderShippingMethodAdjustmentSchema
>

export const OrderShippingMethodSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The shipping method's ID." }),
  order_id: Schema.String.annotate({
    description: 'The ID of the order that the shipping method belongs to.',
  }),
  name: Schema.String.annotate({ description: "The shipping method's name." }),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: "The shipping method's description." }),
  ),
  amount: Schema.Number.annotate({ description: "The shipping method's amount." }),
  is_tax_inclusive: Schema.Boolean.annotate({
    description: "Whether the shipping method's amount includes taxes.",
  }),
  shipping_option_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the shipping option this method was created from.',
    }),
  ),
  data: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        "The shipping method's data, useful for the fulfillment provider handling the fulfillment.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/resources/commerce-modules/order/concepts#data-property',
      },
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The shipping method's metadata, can hold custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/store#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
  tax_lines: Schema.optionalKey(
    Schema.Array(OrderShippingMethodTaxLineSchema).annotate({
      description: "The shipping method's tax lines.",
    }),
  ),
  adjustments: Schema.optionalKey(
    Schema.Array(OrderShippingMethodAdjustmentSchema).annotate({
      description: "The shipping method's adjustments.",
    }),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the shipping method was created.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the shipping method was updated.' }),
  original_total: Schema.Number.annotate({
    description: "The shipping method's total including taxes, excluding promotions.",
  }),
  original_subtotal: Schema.Number.annotate({
    description: "The shipping method's subtotal excluding taxes, including promotions.",
  }),
  original_tax_total: Schema.Number.annotate({
    description: 'The total taxes of the shipping method excluding promotions.',
  }),
  total: Schema.Number.annotate({
    description: "The shipping method's total including taxes and promotions.",
  }),
  subtotal: Schema.Number.annotate({
    description: "The shipping method's total excluding taxes, including promotions.",
  }),
  tax_total: Schema.Number.annotate({
    description: 'The total taxes of the shipping method, including promotions.',
  }),
  discount_total: Schema.Number.annotate({ description: "The shipping method's discount total." }),
  discount_tax_total: Schema.Number.annotate({
    description: 'The total taxes of the discount amount.',
  }),
  is_custom_amount: Schema.Boolean.annotate({
    description: 'Whether the shipping method price is custom amount or not.',
  }),
})
  .annotate({ description: "The shipping method's details." })
  .annotate({ identifier: 'OrderShippingMethod' })

export type OrderShippingMethod = Schema.Schema.Type<typeof OrderShippingMethodSchema>

export const OrderTransactionSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The transaction's ID." }),
  order_id: Schema.String.annotate({
    description: 'The ID of the order this transaction belongs to.',
  }),
  amount: Schema.Number.annotate({ description: "The transaction's amount." }),
  currency_code: Schema.String.annotate({
    description: "The transaction's currency code.",
    jsonSchemaExamples: ['usd'],
  }),
  reference: Schema.Literals(['capture', 'refund']).annotate({
    description:
      'The name of a table that this transaction references. If this transaction is for captured payment, its value is `capture`. If this transaction is for refunded payment, its value is `refund`.',
  }),
  reference_id: Schema.String.annotate({
    description: 'The ID of the referenced record in the referenced table.',
  }),
  metadata: Schema.Struct({}).annotate({
    description: "The transaction's metadata, can hold custom key-value pairs.",
    jsonSchemaExternalDocs: {
      url: 'https://docs.medusajs.com/api/store#manage-metadata',
      description: 'Learn how to manage metadata',
    },
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date that the transaction was created.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date that the transaction was updated.' }),
  order: Schema.Struct({}),
  version: Schema.Number.annotate({
    description: 'The order version that the transaction belongs to.',
  }),
})
  .annotate({ description: "The transaction's details." })
  .annotate({ identifier: 'OrderTransaction' })

export type OrderTransaction = Schema.Schema.Type<typeof OrderTransactionSchema>

export const OrderSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The order's ID." }),
  version: Schema.Number.annotate({ description: "The order's version." }),
  order_change: Schema.optionalKey(Schema.Struct({})),
  status: Schema.Literals([
    'canceled',
    'requires_action',
    'pending',
    'completed',
    'draft',
    'archived',
  ]).annotate({ description: "The order's status." }),
  region_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the region the order belongs to.' }),
  ),
  customer_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the customer that placed the order.' }),
  ),
  sales_channel_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the sales channel the order was placed in.' }),
  ),
  email: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    ).annotate({ description: 'The email of the customer that placed the order.' }),
  ),
  currency_code: Schema.String.annotate({
    description: "The order's currency code.",
    jsonSchemaExamples: ['usd'],
  }),
  shipping_address: Schema.optionalKey(OrderAddressSchema),
  billing_address: Schema.optionalKey(OrderAddressSchema),
  items: Schema.optionalKey(
    Schema.Array(OrderLineItemSchema).annotate({ description: "The order's items." }),
  ),
  shipping_methods: Schema.optionalKey(
    Schema.Array(OrderShippingMethodSchema).annotate({
      description: "The order's shipping methods.",
    }),
  ),
  transactions: Schema.optionalKey(
    Schema.Array(OrderTransactionSchema).annotate({ description: "The order's transactions." }),
  ),
  summary: Schema.optionalKey(
    Schema.Struct({
      pending_difference: Schema.Number.annotate({
        description: 'The remaining amount to be paid or refunded.',
      }),
      current_order_total: Schema.Number.annotate({ description: "The order's current total." }),
      original_order_total: Schema.Number.annotate({
        description: "The order's total before any changes.",
      }),
      transaction_total: Schema.Number.annotate({
        description: 'The total of the transactions (payments and refunds) made on the order.',
      }),
      paid_total: Schema.Number.annotate({ description: 'The total paid amount.' }),
      refunded_total: Schema.Number.annotate({ description: 'The total refunded amount.' }),
      credit_line_total: Schema.Number.annotate({ description: 'The total credit line amount.' }),
      accounting_total: Schema.Number.annotate({
        description: 'The total amount for accounting purposes.',
      }),
      raw_pending_difference: Schema.Struct({}).annotate({
        description: "The summary's raw pending difference.",
      }),
      raw_current_order_total: Schema.Struct({}).annotate({
        description: "The summary's raw current order total.",
      }),
      raw_original_order_total: Schema.Struct({}).annotate({
        description: "The summary's raw original order total.",
      }),
      raw_transaction_total: Schema.Struct({}).annotate({
        description: "The summary's raw transaction total.",
      }),
      raw_paid_total: Schema.Struct({}).annotate({ description: "The summary's raw paid total." }),
      raw_refunded_total: Schema.Struct({}).annotate({
        description: "The summary's raw refunded total.",
      }),
      raw_credit_line_total: Schema.Struct({}).annotate({
        description: "The summary's raw credit line total.",
      }),
      raw_accounting_total: Schema.Struct({}).annotate({
        description: "The summary's raw accounting total.",
      }),
    }).annotate({ description: "The order's summary." }),
  ),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The order's metadata, can hold custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/store#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
  canceled_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date the order was canceled.' }),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the order was created.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the order was updated.' }),
  original_item_total: Schema.Number.annotate({
    description: "The order items' total including taxes, excluding promotions.",
  }),
  original_item_subtotal: Schema.Number.annotate({
    description: "The order items' total excluding taxes, including promotions.",
  }),
  original_item_tax_total: Schema.Number.annotate({
    description: 'The taxes total for order items, excluding promotions.',
  }),
  item_total: Schema.Number.annotate({
    description: "The order items' total including taxes and promotions.",
  }),
  item_subtotal: Schema.Number.annotate({
    description: "The order items' total excluding taxes, including promotions.",
  }),
  item_tax_total: Schema.Number.annotate({
    description: 'The tax total of the order items including promotions.',
  }),
  original_total: Schema.Number.annotate({
    description: "The order's total including taxes, excluding promotions.",
  }),
  original_subtotal: Schema.Number.annotate({
    description: "The order's total excluding taxes, including promotions.",
  }),
  original_tax_total: Schema.Number.annotate({
    description: 'The tax total of the order excluding promotions.',
  }),
  total: Schema.Number.annotate({
    description: "The order's total including taxes and promotions.",
  }),
  subtotal: Schema.Number.annotate({
    description: "The order's subtotal excluding taxes, including promotions.",
  }),
  tax_total: Schema.Number.annotate({
    description: 'The tax total of the order including promotions.',
  }),
  discount_subtotal: Schema.Number.annotate({ description: 'The total discount excluding taxes.' }),
  discount_total: Schema.Number.annotate({ description: 'The total discount including taxes.' }),
  discount_tax_total: Schema.Number.annotate({
    description: 'The tax total applied on the discount.',
  }),
  gift_card_total: Schema.Number.annotate({ description: "The order's gift card total." }),
  gift_card_tax_total: Schema.Number.annotate({ description: "The order's gift card tax total." }),
  shipping_total: Schema.Number.annotate({
    description: "The order's shipping total including taxes and promotions.",
  }),
  shipping_subtotal: Schema.Number.annotate({
    description: "The order's shipping total excluding taxes, including promotions.",
  }),
  shipping_tax_total: Schema.Number.annotate({
    description: "The total taxes of the order's shipping including taxes.",
  }),
  original_shipping_total: Schema.Number.annotate({
    description: "The order's shipping total including taxes, excluding promotions.",
  }),
  original_shipping_subtotal: Schema.Number.annotate({
    description: "The order's shipping total excluding taxes, including promotions.",
  }),
  original_shipping_tax_total: Schema.Number.annotate({
    description: "The total taxes of the order's shipping excluding promotions.",
  }),
  display_id: Schema.Number.annotate({ description: "The order's display ID." }),
  credit_lines: Schema.optionalKey(
    Schema.Array(OrderCreditLineSchema).annotate({
      description:
        "The order's credit lines, useful to add additional payment amounts for an order.",
    }),
  ),
  is_draft_order: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the order is a draft order.' }),
  ),
  deleted_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date the order was deleted.' }),
  ),
  credit_line_total: Schema.Number.annotate({ description: "The order's credit line total." }),
  item_discount_total: Schema.Number.annotate({
    description: "The total discount amount applied on the order's items.",
  }),
  shipping_discount_total: Schema.Number.annotate({
    description: "The total discount amount applied on the order's shipping.",
  }),
  custom_display_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The custom display ID of the order.',
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/resources/commerce-modules/order/custom-display-id',
      },
    }),
  ),
  locale: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The order's locale in [BCP 47](https://gist.github.com/typpo/b2b828a35e683b9bf8db91b5404f1bd1) format.",
      jsonSchemaExamples: ['en-US'],
    }),
  ),
})
  .annotate({ description: "The order change's order." })
  .annotate({ identifier: 'Order' })

export type Order = Schema.Schema.Type<typeof OrderSchema>

export const AdminClaimOrderResponseSchema = Schema.Struct({
  order: OrderSchema,
  claim: AdminClaimSchema,
})
  .annotate({ description: "The created claim's details." })
  .annotate({ identifier: 'AdminClaimOrderResponse' })

export type AdminClaimOrderResponse = Schema.Schema.Type<typeof AdminClaimOrderResponseSchema>

export const BaseExchangeItemSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The item's ID." }),
  exchange_id: Schema.String.annotate({
    description: 'The ID of the exchange this item belongs to.',
  }),
  order_id: Schema.String.annotate({ description: 'The ID of the order this item belongs to.' }),
  item_id: Schema.String.annotate({ description: 'The ID of the item in the order.' }),
  quantity: Schema.Number.annotate({ description: "The item's quantity." }),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The item's metadata, can hold custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/store#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the item was created.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the item was updated.' }),
  item: Schema.optionalKey(AdminOrderLineItemSchema),
})
  .annotate({ description: "The item's details." })
  .annotate({ identifier: 'BaseExchangeItem' })

export type BaseExchangeItem = Schema.Schema.Type<typeof BaseExchangeItemSchema>

export const BaseOrderShippingMethodSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The shipping method's ID." }),
  order_id: Schema.String.annotate({
    description: 'The ID of the order the shipping method belongs to.',
  }),
  name: Schema.String.annotate({ description: "The shipping method's name." }),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: "The shipping method's description." }),
  ),
  amount: Schema.Number.annotate({ description: "The shipping method's amount." }),
  is_tax_inclusive: Schema.Boolean.annotate({
    description: "Whether the shipping method's amount includes applied taxes.",
  }),
  shipping_option_id: Schema.String.annotate({
    description: 'The ID of the shipping option this method was created from.',
  }),
  data: Schema.Struct({}).annotate({
    description:
      "The shipping method's data, useful for fulfillment provider handling its fulfillment.",
    jsonSchemaExternalDocs: {
      url: 'https://docs.medusajs.com/resources/commerce-modules/fulfillment/shipping-option#data-property',
    },
  }),
  metadata: Schema.Struct({}).annotate({
    description: "The shipping method's metadata, can hold custom key-value pairs.",
    jsonSchemaExternalDocs: {
      url: 'https://docs.medusajs.com/api/store#manage-metadata',
      description: 'Learn how to manage metadata',
    },
  }),
  tax_lines: Schema.optionalKey(
    Schema.Array(BaseOrderShippingMethodTaxLineSchema).annotate({
      description: "The shipping method's tax lines.",
    }),
  ),
  adjustments: Schema.optionalKey(
    Schema.Array(BaseOrderShippingMethodAdjustmentSchema).annotate({
      description: "The shipping method's adjustments.",
    }),
  ),
  original_total: Schema.Number.annotate({
    description: "The shipping method's total including taxes, excluding promotions.",
  }),
  original_subtotal: Schema.Number.annotate({
    description: "The shipping method's total excluding taxes, including promotions.",
  }),
  original_tax_total: Schema.Number.annotate({
    description: "The shipping method's total taxes excluding promotions.",
  }),
  total: Schema.Number.annotate({
    description: "The shipping method's total including taxes and promotions.",
  }),
  subtotal: Schema.Number.annotate({
    description: "The shipping method's total excluding taxes, including promotions.",
  }),
  tax_total: Schema.Number.annotate({
    description: "The shipping method's tax total including promotions.",
  }),
  discount_total: Schema.Number.annotate({
    description: 'The total discounts applied on the shipping method.',
  }),
  discount_tax_total: Schema.Number.annotate({
    description: 'The taxes applied on the discount amount.',
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the shipping method was created.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the shipping method was updated.' }),
  detail: Schema.optionalKey(BaseOrderShippingDetailSchema),
})
  .annotate({ description: "The shipping method's details." })
  .annotate({ identifier: 'BaseOrderShippingMethod' })

export type BaseOrderShippingMethod = Schema.Schema.Type<typeof BaseOrderShippingMethodSchema>

export const BasePaymentProviderSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The payment provider's ID." }),
})
  .annotate({ description: "The payment provider's details." })
  .annotate({ identifier: 'BasePaymentProvider' })

export type BasePaymentProvider = Schema.Schema.Type<typeof BasePaymentProviderSchema>

export const BasePaymentSessionSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The payment session's ID." }),
  amount: Schema.Number.annotate({ description: "The payment session's amount." }),
  currency_code: Schema.String.annotate({
    description: "The payment session's currency code.",
    jsonSchemaExamples: ['usd'],
  }),
  provider_id: Schema.String.annotate({
    description: 'The ID of the payment provider processing this session.',
  }),
  data: Schema.Struct({}).annotate({
    description:
      "The payment session's data, useful for the payment provider processing the payment.",
    jsonSchemaExternalDocs: {
      url: 'https://docs.medusajs.com/resources/commerce-modules/payment/payment-session#data-property',
    },
  }),
  context: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The context around the payment, such as the customer's details.",
      jsonSchemaExamples: [{ customer: { id: 'cus_123' } }],
    }),
  ),
  status: Schema.Literals([
    'error',
    'authorized',
    'canceled',
    'captured',
    'pending',
    'requires_more',
  ]).annotate({ description: "The payment session's status." }),
  authorized_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date the payment session was authorized.' }),
  ),
  payment_collection: Schema.optionalKey(Schema.Struct({})),
  payment: Schema.optionalKey(BasePaymentSchema),
})
  .annotate({ description: "The payment session's details." })
  .annotate({ identifier: 'BasePaymentSession' })

export type BasePaymentSession = Schema.Schema.Type<typeof BasePaymentSessionSchema>

export const BasePaymentCollectionSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The payment collection's ID." }),
  currency_code: Schema.String.annotate({ description: "The payment collection's currency code." }),
  amount: Schema.Number.annotate({ description: 'The total amount to be paid.' }),
  authorized_amount: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The total authorized amount of the collection's payments.",
    }),
  ),
  captured_amount: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The total captured amount of the collection's payments.",
    }),
  ),
  refunded_amount: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The total refunded amount of the collection's payments.",
    }),
  ),
  completed_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date the payment collection was completed.' }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date the payment collection was created.' }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date the payment collection was updated.' }),
  ),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The payment collection's metadata, can hold custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/store#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
  status: Schema.Literals([
    'canceled',
    'not_paid',
    'awaiting',
    'authorized',
    'partially_authorized',
    'completed',
    'failed',
  ]).annotate({ description: "The payment collection's status." }),
  payment_providers: Schema.Array(BasePaymentProviderSchema).annotate({
    description: "The payment provider used to process the collection's payments and sessions.",
  }),
  payment_sessions: Schema.optionalKey(
    Schema.Array(BasePaymentSessionSchema).annotate({
      description: "The payment collection's payment sessions.",
    }),
  ),
  payments: Schema.optionalKey(
    Schema.Array(BasePaymentSchema).annotate({ description: "The payment collection's payments." }),
  ),
})
  .annotate({ description: "The payment collection's details." })
  .annotate({ identifier: 'BasePaymentCollection' })

export type BasePaymentCollection = Schema.Schema.Type<typeof BasePaymentCollectionSchema>

export const BaseOrderFulfillmentSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The fulfillment's ID." }),
  location_id: Schema.String.annotate({
    description: 'The ID of the location the items are fulfilled from.',
  }),
  packed_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the items were packed.' }),
  shipped_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the items were shipped.' }),
  delivered_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the items were delivered.' }),
  canceled_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the items were canceled.' }),
  data: Schema.Struct({}).annotate({
    description:
      'Data useful for the fulfillment provider handling it. This is taken from the associated shipping option.',
    jsonSchemaExternalDocs: {
      url: 'https://docs.medusajs.com/resources/commerce-modules/fulfillment/shipping-option#data-property',
    },
  }),
  provider_id: Schema.String.annotate({
    description: 'The ID of the fulfillment provider used to handle the fulfillment.',
  }),
  shipping_option_id: Schema.String.annotate({
    description: 'The ID of the associated shipping option.',
  }),
  metadata: Schema.Struct({}).annotate({
    description: "The fulfillment's metadata, can hold custom key-value pairs.",
    jsonSchemaExternalDocs: {
      url: 'https://docs.medusajs.com/api/store#manage-metadata',
      description: 'Learn how to manage metadata',
    },
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the fulfillment was created.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the fulfillment was updated.' }),
  requires_shipping: Schema.Boolean.annotate({
    description: 'Whether the fulfillment requires shipping.',
  }),
  created_by: Schema.String.annotate({
    description: 'The ID of the user that created the fulfillment.',
  }),
  marked_shipped_by: Schema.String.annotate({
    description: 'The ID of the user that marked the fulfillment as shipped.',
  }),
})
  .annotate({ description: "The fulfillment's details." })
  .annotate({ identifier: 'BaseOrderFulfillment' })

export type BaseOrderFulfillment = Schema.Schema.Type<typeof BaseOrderFulfillmentSchema>

export const BaseOrderAddressSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The address's ID." }),
  customer_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the customer this address belongs to.' }),
  ),
  first_name: Schema.optionalKey(
    Schema.String.annotate({ description: "The address's first name." }),
  ),
  last_name: Schema.optionalKey(
    Schema.String.annotate({ description: "The address's last name." }),
  ),
  phone: Schema.optionalKey(Schema.String.annotate({ description: "The address's phone." })),
  company: Schema.optionalKey(Schema.String.annotate({ description: "The address's company." })),
  address_1: Schema.optionalKey(
    Schema.String.annotate({ description: "The address's first line." }),
  ),
  address_2: Schema.optionalKey(
    Schema.String.annotate({ description: "The address's second line." }),
  ),
  city: Schema.optionalKey(Schema.String.annotate({ description: "The address's city." })),
  country_code: Schema.optionalKey(
    Schema.String.annotate({
      description: "The address's country code.",
      jsonSchemaExamples: ['us'],
    }),
  ),
  province: Schema.optionalKey(
    Schema.String.annotate({
      description: "The address's lower-case ISO 3166-2 province code.",
      jsonSchemaExamples: ['us-ca'],
      jsonSchemaExternalDocs: {
        url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
        description: 'Learn more about ISO 3166-2',
      },
    }),
  ),
  postal_code: Schema.optionalKey(
    Schema.String.annotate({ description: "The address's postal code." }),
  ),
  metadata: Schema.Struct({}).annotate({
    description: "The address's metadata, can hold custom key-value pairs.",
    jsonSchemaExternalDocs: {
      url: 'https://docs.medusajs.com/api/store#manage-metadata',
      description: 'Learn how to manage metadata',
    },
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the address was created.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the address was updated.' }),
})
  .annotate({ description: 'An order address.' })
  .annotate({ identifier: 'BaseOrderAddress' })

export type BaseOrderAddress = Schema.Schema.Type<typeof BaseOrderAddressSchema>

export const BaseProductVariantSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The variant's ID." }),
  title: Schema.String.annotate({ description: "The variant's title." }),
  sku: Schema.String.annotate({ description: "The variant's SKU." }),
  barcode: Schema.String.annotate({ description: "The variant's barcode." }),
  ean: Schema.String.annotate({ description: "The variant's EAN code." }),
  upc: Schema.String.annotate({ description: "The variant's UPC." }),
  allow_backorder: Schema.Boolean.annotate({
    description: "Whether the variant can be ordered even if it's out of stock.",
  }),
  manage_inventory: Schema.Boolean.annotate({
    description:
      "Whether the Medusa application manages the variant's inventory quantity and availablility. If disabled, the variant is always considered in stock.",
  }),
  inventory_quantity: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The variant's inventory quantity. This is only included if you pass in the `fields` query parameter a `+variants.inventory_quantity` parameter.",
    }),
  ),
  hs_code: Schema.String.annotate({ description: "The variant's HS code." }),
  origin_country: Schema.String.annotate({ description: "The variant's origin country." }),
  mid_code: Schema.String.annotate({ description: "The variant's MID code." }),
  material: Schema.String.annotate({ description: "The variant's material." }),
  weight: Schema.Number.annotate({ description: "The variant's weight." }),
  length: Schema.Number.annotate({ description: "The variant's length." }),
  height: Schema.Number.annotate({ description: "The variant's height." }),
  width: Schema.Number.annotate({ description: "The variant's width." }),
  variant_rank: Schema.optionalKey(
    Schema.Number.annotate({ description: "The variant's rank among its sibling variants." }),
  ),
  options: Schema.Array(BaseProductOptionValueSchema).annotate({
    description: "The variant's option values.",
  }),
  product: Schema.optionalKey(BaseProductSchema),
  product_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the product that the variant belongs to.' }),
  ),
  calculated_price: Schema.optionalKey(BaseCalculatedPriceSetSchema),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the variant was created.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the variant was updated.' }),
  deleted_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the variant was deleted.' }),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The variant's metadata, can hold custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/store#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
  thumbnail: Schema.String.annotate({ description: "The variant's thumbnail." }),
  images: Schema.optionalKey(
    Schema.Array(BaseProductImageSchema).annotate({ description: "The variant's images." }),
  ),
})
  .annotate({ description: "The product variant's details." })
  .annotate({ identifier: 'BaseProductVariant' })

export type BaseProductVariant = Schema.Schema.Type<typeof BaseProductVariantSchema>

export const BaseOrderItemDetailSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "the detail's ID." }),
  item_id: Schema.String.annotate({ description: 'the ID of the associated line item.' }),
  item: Schema.Struct({}),
  quantity: Schema.Number.annotate({ description: "The item's quantity." }),
  fulfilled_quantity: Schema.Number.annotate({ description: "The item's fulfilled quantity." }),
  delivered_quantity: Schema.Number.annotate({ description: "The item's delivered quantity." }),
  shipped_quantity: Schema.Number.annotate({ description: "The item's shipped quantity." }),
  return_requested_quantity: Schema.Number.annotate({
    description: "The item's quantity that's requested to be returned.",
  }),
  return_received_quantity: Schema.Number.annotate({
    description:
      "The item's quantity that's returned and added to the underlying variant's stocked quantity.",
  }),
  return_dismissed_quantity: Schema.Number.annotate({
    description:
      "The item's quantity that's returned but damaged. So, it's not added to the underlying variant's stocked quantity.",
  }),
  written_off_quantity: Schema.Number.annotate({
    description: "The item's quantity that's removed from the order.",
  }),
  metadata: Schema.Struct({}).annotate({
    description: "The item's metadata, can hold custom key-value pairs.",
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the detail was created.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the detail was updated.' }),
})
  .annotate({ description: "The item's detail." })
  .annotate({ identifier: 'BaseOrderItemDetail' })

export type BaseOrderItemDetail = Schema.Schema.Type<typeof BaseOrderItemDetailSchema>

export const BaseOrderLineItemSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The item's ID." }),
  title: Schema.String.annotate({ description: "The item's title." }),
  subtitle: Schema.String.annotate({ description: "The item's subtitle." }),
  thumbnail: Schema.String.annotate({ description: "The URL of the item's thumbnail." }),
  variant: Schema.optionalKey(BaseProductVariantSchema),
  variant_id: Schema.String.annotate({ description: 'The ID of the associated variant.' }),
  product: Schema.optionalKey(BaseProductSchema),
  product_id: Schema.String.annotate({ description: 'The ID of the associated product.' }),
  product_title: Schema.String.annotate({ description: "The item's product title." }),
  product_description: Schema.String.annotate({ description: "The item's product description." }),
  product_subtitle: Schema.String.annotate({ description: "The item's product subtitle." }),
  product_type: Schema.String.annotate({ description: "The item's product type." }),
  product_collection: Schema.String.annotate({
    description: "The ID of the collection the item's product belongs to.",
  }),
  product_handle: Schema.String.annotate({ description: "The item's product handle." }),
  variant_sku: Schema.String.annotate({ description: "The item's variant SKU." }),
  variant_barcode: Schema.String.annotate({ description: "The item's variant barcode." }),
  variant_title: Schema.String.annotate({ description: "The item's variant title." }),
  variant_option_values: Schema.Struct({}).annotate({
    description: "The values of the item variant's options.",
    jsonSchemaExamples: [{ Color: 'Blue' }],
  }),
  requires_shipping: Schema.Boolean.annotate({
    description: 'Whether the item requires shipping.',
  }),
  is_discountable: Schema.Boolean.annotate({ description: 'Whether the item is discountable.' }),
  is_tax_inclusive: Schema.Boolean.annotate({ description: 'Whether the item is tax inclusive.' }),
  compare_at_unit_price: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The original price of the item before a promotion or sale.',
    }),
  ),
  unit_price: Schema.Number.annotate({ description: "The item's unit price." }),
  quantity: Schema.Number.annotate({ description: "The item's quantity." }),
  tax_lines: Schema.optionalKey(
    Schema.Array(BaseOrderLineItemTaxLineSchema).annotate({ description: "The item's tax lines." }),
  ),
  adjustments: Schema.optionalKey(
    Schema.Array(BaseOrderLineItemAdjustmentSchema).annotate({
      description: "The item's adjustments.",
    }),
  ),
  detail: BaseOrderItemDetailSchema,
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the item was created.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the item was updated.' }),
  metadata: Schema.Struct({}).annotate({
    description: "The item's metadata, can hold custom key-value pairs.",
    jsonSchemaExternalDocs: {
      url: 'https://docs.medusajs.com/api/store#manage-metadata',
      description: 'Learn how to manage metadata',
    },
  }),
  original_total: Schema.Number.annotate({
    description: "The line item's original total before discounts, including taxes.",
  }),
  original_subtotal: Schema.Number.annotate({
    description: "The line item's original subtotal before discounts, excluding taxes.",
  }),
  original_tax_total: Schema.Number.annotate({
    description: "The line item's original tax total before discounts.",
  }),
  item_total: Schema.Number.annotate({
    description: "The line item's total after discounts, including taxes.",
  }),
  item_subtotal: Schema.Number.annotate({
    description: "The line item's subtotal before discounts, excluding taxes.",
  }),
  item_tax_total: Schema.Number.annotate({
    description: "The line item's tax total after discounts.",
  }),
  total: Schema.Number.annotate({
    description: "The line item's total after discounts, including taxes.",
  }),
  subtotal: Schema.Number.annotate({
    description: "The line item's subtotal before discounts, excluding taxes.",
  }),
  tax_total: Schema.Number.annotate({ description: "The line item's tax total after discounts." }),
  discount_total: Schema.Number.annotate({
    description:
      'The total amount of discounts applied to the line item, including the tax portion of discounts.',
  }),
  discount_tax_total: Schema.Number.annotate({
    description:
      "The total amount of discounts applied to the line item's tax. Represents the tax portion of discounts.",
  }),
  refundable_total: Schema.Number.annotate({
    description: "The total refundable amount of the item's total.",
  }),
  refundable_total_per_unit: Schema.Number.annotate({
    description: "The total refundable amount of the item's total for a single quantity.",
  }),
  product_type_id: Schema.String.annotate({
    description: "The ID of the associated product's type.",
  }),
})
  .annotate({ description: "The item's items." })
  .annotate({ identifier: 'BaseOrderLineItem' })

export type BaseOrderLineItem = Schema.Schema.Type<typeof BaseOrderLineItemSchema>

export const BaseOrderSchema = Schema.Struct({
  payment_collections: Schema.optionalKey(
    Schema.Array(BasePaymentCollectionSchema).annotate({
      description: "The order's payment collections.",
    }),
  ),
  fulfillments: Schema.optionalKey(
    Schema.Array(BaseOrderFulfillmentSchema).annotate({ description: "The order's fulfillments." }),
  ),
  shipping_address: Schema.optionalKey(BaseOrderAddressSchema),
  billing_address: Schema.optionalKey(BaseOrderAddressSchema),
  id: Schema.String.annotate({ description: "The order's ID." }),
  version: Schema.Number.annotate({ description: "The order's version." }),
  region_id: Schema.String.annotate({
    description: 'The ID of the region associated with the order.',
  }),
  customer_id: Schema.String.annotate({
    description: 'The ID of the customer that placed the order.',
  }),
  sales_channel_id: Schema.String.annotate({
    description: 'The ID of the sales channel the order is placed in.',
  }),
  email: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
  ).annotate({ description: 'The email of the customer that placed the order.' }),
  currency_code: Schema.String.annotate({ description: "The order's currency code." }),
  display_id: Schema.optionalKey(
    Schema.Number.annotate({ description: "The order's display ID." }),
  ),
  items: Schema.Array(BaseOrderLineItemSchema).annotate({ description: "The order's items." }),
  shipping_methods: Schema.Array(BaseOrderShippingMethodSchema).annotate({
    description: "The order's shipping methods.",
  }),
  payment_status: Schema.Literals([
    'canceled',
    'not_paid',
    'awaiting',
    'authorized',
    'partially_authorized',
    'captured',
    'partially_captured',
    'partially_refunded',
    'refunded',
    'requires_action',
  ]).annotate({ description: "The order's payment status." }),
  fulfillment_status: Schema.Literals([
    'canceled',
    'not_fulfilled',
    'partially_fulfilled',
    'fulfilled',
    'partially_shipped',
    'shipped',
    'partially_delivered',
    'delivered',
  ]).annotate({ description: "The order's fulfillment status." }),
  transactions: Schema.optionalKey(
    Schema.Array(BaseOrderTransactionSchema).annotate({ description: "The order's transactions." }),
  ),
  summary: BaseOrderSummarySchema,
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The order's metadata, can hold custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/store#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the order was created.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the order was updated.' }),
  original_item_total: Schema.Number.annotate({
    description: "The sum of all line items' original totals before discounts, including taxes.",
  }),
  original_item_subtotal: Schema.Number.annotate({
    description: "The sum of all line items' original subtotals before discounts, excluding taxes.",
  }),
  original_item_tax_total: Schema.Number.annotate({
    description: "The sum of all line items' original tax totals before discounts.",
  }),
  item_total: Schema.Number.annotate({
    description: "The sum of all line items' totals after discounts, including taxes.",
  }),
  item_subtotal: Schema.Number.annotate({
    description: "The sum of all line items' subtotals before discounts, excluding taxes.",
  }),
  item_tax_total: Schema.Number.annotate({
    description: "The sum of all line items' tax totals after discounts.",
  }),
  original_total: Schema.Number.annotate({
    description:
      "The order's total before discounts, including taxes. Calculated as the sum of `original_item_total` and `original_shipping_total`.",
  }),
  original_subtotal: Schema.Number.annotate({
    description:
      "The order's subtotal before discounts, excluding taxes. Calculated as the sum of `original_item_subtotal` and `original_shipping_subtotal`.",
  }),
  original_tax_total: Schema.Number.annotate({
    description:
      "The order's tax total before discounts. Calculated as the sum of `original_item_tax_total` and `original_shipping_tax_total`.",
  }),
  total: Schema.Number.annotate({
    description: "The order's final total after discounts and credit lines, including taxes.",
  }),
  subtotal: Schema.Number.annotate({
    description:
      "The order's subtotal before discounts, excluding taxes. Calculated as the sum of `item_subtotal` and `shipping_subtotal`.",
  }),
  tax_total: Schema.Number.annotate({
    description:
      "The order's tax total after discounts. Calculated as the sum of `item_tax_total` and `shipping_tax_total`.",
  }),
  discount_total: Schema.Number.annotate({
    description:
      'The total amount of discounts applied to the order, including the tax portion of discounts.',
  }),
  discount_tax_total: Schema.Number.annotate({
    description:
      "The total amount of discounts applied to the order's tax. Represents the tax portion of discounts.",
  }),
  gift_card_total: Schema.Number.annotate({ description: "The order's gift card total." }),
  gift_card_tax_total: Schema.Number.annotate({
    description: "The tax total of the order's gift card.",
  }),
  shipping_total: Schema.Number.annotate({
    description: "The sum of all shipping methods' totals after discounts, including taxes.",
  }),
  shipping_subtotal: Schema.Number.annotate({
    description: "The sum of all shipping methods' subtotals before discounts, excluding taxes.",
  }),
  shipping_tax_total: Schema.Number.annotate({
    description: "The sum of all shipping methods' tax totals after discounts.",
  }),
  original_shipping_total: Schema.Number.annotate({
    description:
      "The sum of all shipping methods' original totals before discounts, including taxes.",
  }),
  original_shipping_subtotal: Schema.Number.annotate({
    description:
      "The sum of all shipping methods' original subtotals before discounts, excluding taxes.",
  }),
  original_shipping_tax_total: Schema.Number.annotate({
    description: "The sum of all shipping methods' original tax totals before discounts.",
  }),
  status: Schema.String.annotate({ description: "The order's status." }),
  credit_line_total: Schema.Number.annotate({
    description:
      'The total amount of credit lines applied to the order, including taxes. Subtracted from the final total.',
  }),
  item_discount_total: Schema.Number.annotate({
    description:
      'The sum of all discounts applied to line items, including the tax portion of discounts.',
  }),
  shipping_discount_total: Schema.Number.annotate({
    description:
      'The sum of all discounts applied to shipping methods, including the tax portion of discounts.',
  }),
  custom_display_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The custom display ID of the order.',
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/resources/commerce-modules/order/custom-display-id',
      },
    }),
  ),
})
  .annotate({ description: "The order's details." })
  .annotate({ identifier: 'BaseOrder' })

export type BaseOrder = Schema.Schema.Type<typeof BaseOrderSchema>

export const AdminExchangeSchema = Schema.Struct({
  order_id: Schema.String.annotate({
    description: 'The ID of the order the exchange is created for.',
  }),
  return_items: Schema.Array(AdminReturnItemSchema).annotate({
    description: 'The items returned (inbound) by the exchange.',
  }),
  additional_items: Schema.Array(BaseExchangeItemSchema).annotate({
    description: 'The new items (outbound) sent by the exchange.',
  }),
  no_notification: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether to send the customer notifications when the exchange is updated.',
    }),
  ),
  difference_due: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The amount to be exchanged or refunded. If the amount is negative, it must be refunded. If positive, additional payment is required from the customer.',
    }),
  ),
  return: Schema.optionalKey(AdminReturnSchema),
  return_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the associated exchange.' }),
  ),
  id: Schema.String.annotate({ description: "The exchange's ID." }),
  display_id: Schema.optionalKey(
    Schema.String.annotate({ description: "The exchange's display ID." }),
  ),
  shipping_methods: Schema.optionalKey(
    Schema.Array(BaseOrderShippingMethodSchema).annotate({
      description: 'The shipping methods used to send the new (outbound) items.',
    }),
  ),
  transactions: Schema.optionalKey(
    Schema.Array(BaseOrderTransactionSchema).annotate({
      description: "The exchange's transactions.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/resources/commerce-modules/order/transactions',
      },
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The exchange's metadata, can hold custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/admin#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date that the exchange was created.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date that the exchange was updated.' }),
  order_version: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The version of the order once the exchange is applied.',
    }),
  ),
  created_by: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the user that created the exchange.' }),
  ),
  canceled_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the exchange was canceled.' }),
  deleted_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the exchange was deleted.' }),
  order: Schema.optionalKey(BaseOrderSchema),
  allow_backorder: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether variants that are out-of-stock can still be added as additional or outbound items.',
    }),
  ),
})
  .annotate({ description: "The exchange's details." })
  .annotate({ identifier: 'AdminExchange' })

export type AdminExchange = Schema.Schema.Type<typeof AdminExchangeSchema>

export const AdminOrderChangeActionSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The action's ID." }),
  order_change_id: Schema.String.annotate({
    description: 'The ID of the order change that the action belongs to.',
  }),
  order_change: Schema.Struct({}),
  order_id: Schema.String.annotate({
    description: 'The ID of the order the associated change is for.',
  }),
  return_id: Schema.String.annotate({ description: 'The ID of the associated return.' }),
  claim_id: Schema.String.annotate({ description: 'The ID of the associated claim.' }),
  exchange_id: Schema.String.annotate({ description: 'The ID of the associated exchange.' }),
  order: AdminOrderSchema,
  reference: Schema.Literals(['claim', 'exchange', 'return', 'order_shipping_method']).annotate({
    description: 'The name of the table this action applies on.',
  }),
  reference_id: Schema.String.annotate({
    description: 'The ID of the record in the referenced table.',
  }),
  action: Schema.Literals([
    'CANCEL_RETURN_ITEM',
    'FULFILL_ITEM',
    'DELIVER_ITEM',
    'CANCEL_ITEM_FULFILLMENT',
    'ITEM_ADD',
    'ITEM_REMOVE',
    'ITEM_UPDATE',
    'RECEIVE_DAMAGED_RETURN_ITEM',
    'RECEIVE_RETURN_ITEM',
    'RETURN_ITEM',
    'SHIPPING_ADD',
    'SHIPPING_REMOVE',
    'SHIP_ITEM',
    'WRITE_OFF_ITEM',
    'REINSTATE_ITEM',
  ]).annotate({ description: 'The applied action.' }),
  details: Schema.Struct({}).annotate({
    description: "The action's details.",
    jsonSchemaExamples: [{ reference_id: 123, quantity: 1 }],
  }),
  internal_note: Schema.String.annotate({
    description: "A note that's viewed only by admin users.",
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the action was created.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the action was updated.' }),
  ordering: Schema.Number.annotate({
    description: "The action's order in the sequence of actions.",
  }),
})
  .annotate({ description: "The order change action's details." })
  .annotate({ identifier: 'AdminOrderChangeAction' })

export type AdminOrderChangeAction = Schema.Schema.Type<typeof AdminOrderChangeActionSchema>

export const AdminOrderChangeSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The order change's ID." }),
  version: Schema.Number.annotate({
    description:
      "The order change's version. This will be the order's version when the change is applied.",
  }),
  change_type: Schema.optionalKey(
    Schema.Literals(['return', 'exchange', 'claim', 'edit']).annotate({
      description: "The order change's type.",
    }),
  ),
  order_id: Schema.String.annotate({ description: 'The ID of the order this change applies on.' }),
  return_id: Schema.String.annotate({ description: 'The ID of the associated return.' }),
  exchange_id: Schema.String.annotate({ description: 'The ID of the associated exchange.' }),
  claim_id: Schema.String.annotate({ description: 'The ID of the associated claim.' }),
  order: AdminOrderSchema,
  return_order: AdminReturnSchema,
  exchange: AdminExchangeSchema,
  claim: AdminClaimSchema,
  actions: Schema.Array(AdminOrderChangeActionSchema).annotate({
    description: "The order change's actions.",
  }),
  status: Schema.Literals(['canceled', 'requested', 'pending', 'confirmed', 'declined']).annotate({
    description: "The order change's status.",
  }),
  requested_by: Schema.String.annotate({
    description: 'The ID of the user that requested the change.',
  }),
  requested_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the order change was requested.' }),
  confirmed_by: Schema.String.annotate({
    description: 'The ID of the user that confirmed the order change.',
  }),
  confirmed_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the order change was confirmed.' }),
  declined_by: Schema.String.annotate({
    description: 'The ID of the user that declined the order change.',
  }),
  declined_reason: Schema.String.annotate({
    description: 'The reason the order change was declined.',
  }),
  metadata: Schema.Struct({}).annotate({
    description: "The order change's metadata, can hold custom key-value pairs.",
    jsonSchemaExternalDocs: {
      url: 'https://docs.medusajs.com/api/admin#manage-metadata',
      description: 'Learn how to manage metadata',
    },
  }),
  declined_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the order change was declined.' }),
  canceled_by: Schema.String.annotate({
    description: 'The ID of the user that canceled the order change.',
  }),
  canceled_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the order change was canceled.' }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the order change was created.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the order change was updated.' }),
  carry_over_promotions: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether promotions from the original order should be carried over to the order change (specifically, exchanges).',
    }),
  ),
  created_by: Schema.String.annotate({
    description: 'The ID of the user that created the order change.',
  }),
  internal_note: Schema.String.annotate({ description: "The order change's internal note." }),
  no_notification: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether to send notifications to the customer regarding the order change's updates.",
    }),
  ),
})
  .annotate({ description: "The order change's details." })
  .annotate({ identifier: 'AdminOrderChange' })

export type AdminOrderChange = Schema.Schema.Type<typeof AdminOrderChangeSchema>

export const AdminOrderLinePreviewSchema = Schema.Struct({
  actions: Schema.optionalKey(
    Schema.Array(AdminOrderChangeActionSchema).annotate({ description: "The item's actions." }),
  ),
  return_requested_total: Schema.Number.annotate({
    description: "The item's return requested total.",
  }),
  variant: Schema.optionalKey(AdminProductVariantSchema),
  product: Schema.optionalKey(AdminProductSchema),
  title: Schema.String.annotate({ description: "The item's title." }),
  id: Schema.String.annotate({ description: "The item's ID." }),
  metadata: Schema.Struct({}).annotate({
    description: "The item's metadata, can hold custom key-value pairs.",
    jsonSchemaExternalDocs: {
      url: 'https://docs.medusajs.com/api/admin#manage-metadata',
      description: 'Learn how to manage metadata',
    },
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the item was created.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the item was updated.' }),
  item_total: Schema.Number.annotate({
    description: 'The total taxes of the item, including promotions.',
  }),
  item_subtotal: Schema.Number.annotate({
    description: "The item's total excluding taxes, including promotions.",
  }),
  item_tax_total: Schema.Number.annotate({
    description: 'The total taxes of the item, including promotions.',
  }),
  original_total: Schema.Number.annotate({
    description: "The item's total including taxes, excluding promotions.",
  }),
  original_subtotal: Schema.Number.annotate({
    description: "The item's total excluding taxes, including promotions.",
  }),
  original_tax_total: Schema.Number.annotate({
    description: 'The total taxes of the item, excluding promotions.',
  }),
  total: Schema.Number.annotate({
    description: "The item's total, including taxes and promotions.",
  }),
  subtotal: Schema.Number.annotate({
    description: "The item's subtotal excluding taxes, including promotions.",
  }),
  tax_total: Schema.Number.annotate({
    description: 'The tax total of the item including promotions.',
  }),
  discount_total: Schema.Number.annotate({ description: 'The total discount amount of the item.' }),
  discount_tax_total: Schema.Number.annotate({
    description: 'The total taxes applied on the discounted amount.',
  }),
  subtitle: Schema.String.annotate({ description: "The item's subtitle." }),
  thumbnail: Schema.String.annotate({ description: "The URL of the item's thumbnail." }),
  variant_id: Schema.String.annotate({ description: 'The ID of the associated variant.' }),
  product_id: Schema.String.annotate({ description: 'The ID of the associated product.' }),
  product_title: Schema.String.annotate({ description: "The item's product title." }),
  product_description: Schema.String.annotate({ description: "The item's product description." }),
  product_subtitle: Schema.String.annotate({ description: "The item's product subtitle." }),
  product_type_id: Schema.String.annotate({
    description: "The ID of the associated product's type.",
  }),
  product_type: Schema.String.annotate({ description: "The item's product type." }),
  product_collection: Schema.String.annotate({
    description: "The ID of the collection the item's product belongs to.",
  }),
  product_handle: Schema.String.annotate({ description: "The item's product handle." }),
  variant_sku: Schema.String.annotate({ description: "The item's variant SKU." }),
  variant_barcode: Schema.String.annotate({ description: "The item's variant barcode." }),
  variant_title: Schema.String.annotate({ description: "The item's variant title." }),
  variant_option_values: Schema.Struct({}).annotate({
    description: "The values of the item variant's options.",
    jsonSchemaExamples: [{ Color: 'Blue' }],
  }),
  requires_shipping: Schema.Boolean.annotate({
    description: 'Whether the item requires shipping.',
  }),
  is_discountable: Schema.Boolean.annotate({ description: 'Whether the item is discountable.' }),
  is_tax_inclusive: Schema.Boolean.annotate({ description: 'Whether the item is tax inclusive.' }),
  compare_at_unit_price: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The original price of the item before a promotion or sale.',
    }),
  ),
  unit_price: Schema.Number.annotate({ description: "The item's unit price." }),
  quantity: Schema.Number.annotate({ description: "The item's quantity." }),
  tax_lines: Schema.optionalKey(
    Schema.Array(BaseOrderLineItemTaxLineSchema).annotate({ description: "The item's tax lines." }),
  ),
  adjustments: Schema.optionalKey(
    Schema.Array(BaseOrderLineItemAdjustmentSchema).annotate({
      description: "The item's adjustments.",
    }),
  ),
  detail: BaseOrderItemDetailSchema,
  refundable_total: Schema.Number.annotate({
    description: "The total refundable amount of the item's total.",
  }),
  refundable_total_per_unit: Schema.Number.annotate({
    description: "The total refundable amount of the item's total for a single quantity.",
  }),
}).annotate({ identifier: 'AdminOrderLinePreview' })

export type AdminOrderLinePreview = Schema.Schema.Type<typeof AdminOrderLinePreviewSchema>

export const BaseOrderChangeActionSchema = Schema.Struct({})
  .annotate({ description: "The action's details." })
  .annotate({ identifier: 'BaseOrderChangeAction' })

export type BaseOrderChangeAction = Schema.Schema.Type<typeof BaseOrderChangeActionSchema>

export const AdminOrderPreviewSchema = Schema.Struct({
  return_requested_total: Schema.Number.annotate({
    description: 'The total of the requested return.',
  }),
  order_change: AdminOrderChangeSchema,
  items: Schema.Array(AdminOrderLinePreviewSchema).annotate({ description: "The order's items." }),
  shipping_methods: Schema.optionalKey(
    Schema.Array(
      (() => {
        const M0 = BaseOrderShippingMethodSchema
        const M1 = Schema.Struct({
          actions: Schema.optionalKey(
            Schema.Array(BaseOrderChangeActionSchema).annotate({
              description: 'The actions applied on the shipping method.',
            }),
          ),
        }).annotate({ description: "The shipping method's details." })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ).annotate({ description: "The order's shipping methods." }),
  ),
  currency_code: Schema.String.annotate({ description: "The order's currency code." }),
  version: Schema.Number.annotate({
    description: "The order's version when this preview is applied.",
  }),
  id: Schema.String.annotate({ description: "The order's ID." }),
  region_id: Schema.String.annotate({ description: "The ID of the order's associated region." }),
  customer_id: Schema.String.annotate({
    description: 'The ID of the customer that placed the order.',
  }),
  sales_channel_id: Schema.String.annotate({
    description: 'The ID of the sales channel that the order was placed in.',
  }),
  email: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
  ).annotate({ description: 'The email of the customer that placed the order.' }),
  display_id: Schema.optionalKey(
    Schema.Number.annotate({ description: "The order's display ID." }),
  ),
  shipping_address: Schema.optionalKey(AdminOrderAddressSchema),
  billing_address: Schema.optionalKey(AdminOrderAddressSchema),
  payment_collections: Schema.Array(AdminPaymentCollectionSchema).annotate({
    description: "The order's payment collections.",
  }),
  payment_status: Schema.Literals([
    'canceled',
    'not_paid',
    'awaiting',
    'authorized',
    'partially_authorized',
    'captured',
    'partially_captured',
    'partially_refunded',
    'refunded',
    'requires_action',
  ]).annotate({ description: "The order's payment status." }),
  fulfillments: Schema.optionalKey(
    Schema.Array(AdminOrderFulfillmentSchema).annotate({
      description: "The order's fulfillments.",
    }),
  ),
  fulfillment_status: Schema.Literals([
    'canceled',
    'not_fulfilled',
    'partially_fulfilled',
    'fulfilled',
    'partially_shipped',
    'shipped',
    'partially_delivered',
    'delivered',
  ]).annotate({ description: "The order's fulfillment status." }),
  transactions: Schema.optionalKey(
    Schema.Array(BaseOrderTransactionSchema).annotate({ description: "The order's transactions." }),
  ),
  summary: BaseOrderSummarySchema,
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The order's metadata, can hold custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/admin#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the order was created.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the order was updated.' }),
  original_item_total: Schema.Number.annotate({
    description: "The total of the order's items including taxes, excluding promotions.",
  }),
  original_item_subtotal: Schema.Number.annotate({
    description: "The total of the order's items excluding taxes, including promotions.",
  }),
  original_item_tax_total: Schema.Number.annotate({
    description: "The tax total of the order's items excluding promotions.",
  }),
  item_total: Schema.Number.annotate({
    description: "The total of the order's items including taxes and promotions.",
  }),
  item_subtotal: Schema.Number.annotate({
    description: "The total of the order's items excluding taxes, including promotions.",
  }),
  item_tax_total: Schema.Number.annotate({
    description: "The tax total of the order's items including promotions.",
  }),
  original_total: Schema.Number.annotate({
    description: "The order's total excluding promotions, including taxes.",
  }),
  original_subtotal: Schema.Number.annotate({
    description: "The order's total excluding taxes, including promotions.",
  }),
  original_tax_total: Schema.Number.annotate({
    description: "The order's tax total, excluding promotions.",
  }),
  total: Schema.Number.annotate({
    description: "The order's total including taxes and promotions.",
  }),
  subtotal: Schema.Number.annotate({
    description: "The order's total excluding taxes, including promotions.",
  }),
  tax_total: Schema.Number.annotate({ description: "The order's tax total including promotions." }),
  discount_total: Schema.Number.annotate({
    description: "The order's discount or promotions total.",
  }),
  discount_tax_total: Schema.Number.annotate({
    description: "The tax total of order's discount or promotion.",
  }),
  gift_card_total: Schema.Number.annotate({ description: "The order's gift card total." }),
  gift_card_tax_total: Schema.Number.annotate({
    description: "The tax total of the order's gift card.",
  }),
  shipping_total: Schema.Number.annotate({
    description: "The order's shipping total including taxes and promotions.",
  }),
  shipping_subtotal: Schema.Number.annotate({
    description: "The order's shipping total excluding taxes, including promotions.",
  }),
  shipping_tax_total: Schema.Number.annotate({
    description: "The tax total of the order's shipping.",
  }),
  original_shipping_total: Schema.Number.annotate({
    description: "The order's shipping total including taxes, excluding promotions.",
  }),
  original_shipping_subtotal: Schema.Number.annotate({
    description: "The order's shipping total excluding taxes, including promotions.",
  }),
  original_shipping_tax_total: Schema.Number.annotate({
    description: "The tax total of the order's shipping excluding promotions.",
  }),
  customer: Schema.optionalKey(AdminCustomerSchema),
  sales_channel: Schema.optionalKey(AdminSalesChannelSchema),
  status: Schema.String.annotate({ description: "The order's status." }),
  region: Schema.optionalKey(AdminRegionSchema),
  credit_lines: Schema.optionalKey(
    Schema.Array(OrderCreditLineSchema).annotate({
      description: "The order preview's credit lines.",
    }),
  ),
  credit_line_total: Schema.Number.annotate({
    description: "The order preview's credit line total.",
  }),
  item_discount_total: Schema.Number.annotate({
    description: "The total discount amount applied on the order's items.",
  }),
  shipping_discount_total: Schema.Number.annotate({
    description: "The total discount amount applied on the order's shipping.",
  }),
  custom_display_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The custom display ID of the order.',
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/resources/commerce-modules/order/custom-display-id',
      },
    }),
  ),
})
  .annotate({
    description:
      'A preview of an order if a change, such as exchange, return, edit, or claim is applied on it.',
  })
  .annotate({ identifier: 'AdminOrderPreview' })

export type AdminOrderPreview = Schema.Schema.Type<typeof AdminOrderPreviewSchema>

export const AdminClaimPreviewResponseSchema = Schema.Struct({
  order_preview: AdminOrderPreviewSchema,
  claim: AdminClaimSchema,
})
  .annotate({
    description:
      'The details of the claim, as well as a preview of the order when the claim is applied.',
  })
  .annotate({ identifier: 'AdminClaimPreviewResponse' })

export type AdminClaimPreviewResponse = Schema.Schema.Type<typeof AdminClaimPreviewResponseSchema>

export const AdminClaimRequestResponseSchema = Schema.Struct({
  return: AdminReturnSchema,
  order_preview: AdminOrderPreviewSchema,
  claim: AdminClaimSchema,
})
  .annotate({
    description:
      'The details of the claim, its return, and a preview of the order when the claim is applied.',
  })
  .annotate({ identifier: 'AdminClaimRequestResponse' })

export type AdminClaimRequestResponse = Schema.Schema.Type<typeof AdminClaimRequestResponseSchema>

export const AdminClaimResponseSchema = Schema.Struct({ claim: AdminClaimSchema })
  .annotate({ description: "The claim's details." })
  .annotate({ identifier: 'AdminClaimResponse' })

export type AdminClaimResponse = Schema.Schema.Type<typeof AdminClaimResponseSchema>

export const AdminClaimReturnPreviewResponseSchema = Schema.Struct({
  order_preview: AdminOrderPreviewSchema,
  return: AdminReturnSchema,
})
  .annotate({
    description:
      "The details of the claim's return, with a preview of the order when the claim's return is applied.",
  })
  .annotate({ identifier: 'AdminClaimReturnPreviewResponse' })

export type AdminClaimReturnPreviewResponse = Schema.Schema.Type<
  typeof AdminClaimReturnPreviewResponseSchema
>

export const AdminClaimUpdateInboundShippingSchema = Schema.Struct({
  custom_amount: Schema.optionalKey(
    Schema.Number.annotate({ description: "The shipping method's custom amount." }),
  ),
  internal_note: Schema.optionalKey(
    Schema.String.annotate({ description: 'A note only viewed by admin users.' }),
  ),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The claim's metadata, can hold custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/admin#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
})
  .annotate({ description: 'The details to update in the shipping method.' })
  .annotate({ identifier: 'AdminClaimUpdateInboundShipping' })

export type AdminClaimUpdateInboundShipping = Schema.Schema.Type<
  typeof AdminClaimUpdateInboundShippingSchema
>

export const AdminClaimUpdateOutboundShippingSchema = Schema.Struct({
  custom_amount: Schema.optionalKey(
    Schema.Number.annotate({ description: "The shipping method's custom amount." }),
  ),
  internal_note: Schema.optionalKey(
    Schema.String.annotate({ description: 'A note only viewed by admin users.' }),
  ),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The claim's metadata, can hold custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/admin#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
})
  .annotate({ description: 'The details to update in the shipping method.' })
  .annotate({ identifier: 'AdminClaimUpdateOutboundShipping' })

export type AdminClaimUpdateOutboundShipping = Schema.Schema.Type<
  typeof AdminClaimUpdateOutboundShippingSchema
>

export const AdminCollectionDeleteResponseSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The collection's ID." }),
  object: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('collection'))).annotate({
    description: 'The name of the deleted object.',
  }),
  deleted: Schema.Boolean.annotate({ description: 'Whether the collection was deleted.' }),
})
  .annotate({ description: 'The details of the deleted collection.' })
  .annotate({ identifier: 'AdminCollectionDeleteResponse' })

export type AdminCollectionDeleteResponse = Schema.Schema.Type<
  typeof AdminCollectionDeleteResponseSchema
>

export const AdminCollectionListResponseSchema = Schema.Struct({
  limit: Schema.Number.annotate({ description: 'The maximum number of items returned.' }),
  offset: Schema.Number.annotate({
    description: 'The number of items skipped before retrieving the returned results.',
  }),
  count: Schema.Number.annotate({ description: 'The total number of items.' }),
  collections: Schema.Array(AdminCollectionSchema).annotate({
    description: 'The list of product collections.',
  }),
  estimate_count: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
      jsonSchemaDeprecated: true,
    }),
  ),
})
  .annotate({ description: 'The paginated list of product collections.' })
  .annotate({ identifier: 'AdminCollectionListResponse' })

export type AdminCollectionListResponse = Schema.Schema.Type<
  typeof AdminCollectionListResponseSchema
>

export const AdminCollectionResponseSchema = Schema.Struct({ collection: AdminCollectionSchema })
  .annotate({ description: "The collection's details." })
  .annotate({ identifier: 'AdminCollectionResponse' })

export type AdminCollectionResponse = Schema.Schema.Type<typeof AdminCollectionResponseSchema>

export const RelationshipFilterConfigSchema = Schema.Struct({
  entity: Schema.String.annotate({ description: 'The entity the relationship filter is for.' }),
  value_field: Schema.String.annotate({ description: "The relationship filter's value field." }),
  display_field: Schema.String.annotate({
    description: "The relationship filter's display field.",
  }),
  multiple: Schema.Boolean.annotate({
    description: 'Whether the relationship filter allows multiple selections.',
  }),
  endpoint: Schema.String.annotate({ description: "The relationship filter's endpoint." }),
  filter_key: Schema.optionalKey(
    Schema.String.annotate({ description: "The relationship's filter key." }),
  ),
})
  .annotate({
    description:
      "The filter's relationship details. Only available if the filter is a relationship filter.",
  })
  .annotate({ identifier: 'RelationshipFilterConfig' })

export type RelationshipFilterConfig = Schema.Schema.Type<typeof RelationshipFilterConfigSchema>

export const AdminColumnSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The column's ID." }),
  name: Schema.String.annotate({
    description: "The column's name. This is displayed in the view header.",
  }),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: "The column's description." }),
  ),
  field: Schema.String.annotate({ description: "The column's field in the entity." }),
  sortable: Schema.Boolean.annotate({ description: 'Whether the column is sortable.' }),
  hideable: Schema.Boolean.annotate({ description: 'Whether the column is hideable.' }),
  default_visible: Schema.Boolean.annotate({
    description: 'Whether the column is visible by default.',
  }),
  data_type: Schema.Literals([
    'string',
    'number',
    'boolean',
    'object',
    'date',
    'currency',
    'enum',
  ]).annotate({ description: "The data type of the column's value." }),
  semantic_type: Schema.optionalKey(
    Schema.String.annotate({
      description: "The column's semantic type. It can be `computed`, or other primitive types.",
    }),
  ),
  context: Schema.optionalKey(
    Schema.String.annotate({
      description: "The column's context. It can be `display` or `generic`.",
    }),
  ),
  computed: Schema.optionalKey(
    Schema.Struct({
      type: Schema.String.annotate({ description: "The computed's type for rendering." }),
      required_fields: Schema.Array(
        Schema.String.annotate({ description: 'A required field in the computed column.' }),
      ).annotate({ description: 'The required fields in the computed column.' }),
      optional_fields: Schema.Array(
        Schema.String.annotate({ description: 'An optional field in the computed column.' }),
      ).annotate({ description: 'The optional fields in the computed column.' }),
    }).annotate({
      description:
        "A computed column's details. Only available if the column's `semantic_type` is `computed`.",
    }),
  ),
  relationship: Schema.optionalKey(
    Schema.Struct({
      entity: Schema.String.annotate({ description: 'The related entity.' }),
      field: Schema.String.annotate({ description: 'The field in the related entity.' }),
    }).annotate({
      description: 'The relationship details. Only available for relationship columns.',
    }),
  ),
  default_order: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The column's sort order in the default view configuration.",
    }),
  ),
  category: Schema.optionalKey(
    Schema.Literals([
      'status',
      'metadata',
      'identifier',
      'timestamp',
      'metric',
      'relationship',
    ]).annotate({ description: "The column's category." }),
  ),
  render_mode: Schema.optionalKey(
    Schema.String.annotate({ description: "The column's render mode." }),
  ),
  filter: Schema.optionalKey(
    Schema.Struct({
      enabled: Schema.Boolean.annotate({ description: "Whether the column's filter is enabled." }),
      operators: Schema.optionalKey(
        Schema.Array(
          Schema.String.annotate({ description: "An operator for the column's filter." }),
        ).annotate({ description: "The filter's operators." }),
      ),
      enumValues: Schema.optionalKey(
        Schema.Array(
          Schema.String.annotate({ description: "An enum value for the column's filter." }),
        ).annotate({ description: "The filter's enum values, if the filter supports enums." }),
      ),
      relationship: Schema.optionalKey(RelationshipFilterConfigSchema),
    }).annotate({ description: "The column's filter." }),
  ),
  source: Schema.optionalKey(
    Schema.Struct({
      module: Schema.String.annotate({ description: "The source's module." }),
      entity: Schema.String.annotate({ description: "The source's entity." }),
    }).annotate({
      description: "The column's source details. Only available if the column is from a source.",
    }),
  ),
  custom_label: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the column has a custom label.' }),
  ),
  label_id: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ID of the column's label, if it has a custom label.",
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: "The column's metadata." }),
  ),
})
  .annotate({ description: 'The details of a column in a view configuration.' })
  .annotate({ identifier: 'AdminColumn' })

export type AdminColumn = Schema.Schema.Type<typeof AdminColumnSchema>

export const AdminConfirmReceiveReturnSchema = Schema.Struct({
  no_notification: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether to send the customer a notification about the confirmation.',
    }),
  ),
})
  .annotate({ description: "The confirmation's details." })
  .annotate({ identifier: 'AdminConfirmReceiveReturn' })

export type AdminConfirmReceiveReturn = Schema.Schema.Type<typeof AdminConfirmReceiveReturnSchema>

export const AdminConfirmReturnRequestSchema = Schema.Struct({
  no_notification: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether to send the customer a notification about the confirmation.',
    }),
  ),
})
  .annotate({ description: "The confirmation's details." })
  .annotate({ identifier: 'AdminConfirmReturnRequest' })

export type AdminConfirmReturnRequest = Schema.Schema.Type<typeof AdminConfirmReturnRequestSchema>

export const AdminCreateApiKeySchema = Schema.Struct({
  title: Schema.String.annotate({ description: "The API key's title." }),
  type: Schema.Literals(['publishable', 'secret']).annotate({
    description:
      "The API key's type. Use `secret` for a user's API key; Use `publishable` for Publishable API keys.",
  }),
})
  .annotate({ description: "The API key's details." })
  .annotate({ identifier: 'AdminCreateApiKey' })

export type AdminCreateApiKey = Schema.Schema.Type<typeof AdminCreateApiKeySchema>

export const AdminCreateShippingOptionTypeSchema = Schema.Struct({
  label: Schema.String.annotate({ description: "The type's label." }),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: "The type's description." }),
  ),
  code: Schema.String.annotate({ description: "The type's code." }),
})
  .annotate({ description: "The shipping option type's details." })
  .annotate({ identifier: 'AdminCreateShippingOptionType' })

export type AdminCreateShippingOptionType = Schema.Schema.Type<
  typeof AdminCreateShippingOptionTypeSchema
>

export const AdminCreateShippingOptionRuleSchema = Schema.Struct({
  operator: Schema.Literals(['gt', 'lt', 'eq', 'ne', 'in', 'lte', 'gte', 'nin']).annotate({
    description: 'The operator used to check whether a rule applies.',
  }),
  attribute: Schema.String.annotate({
    description: 'The name of a property or table that the rule applies to.',
    jsonSchemaExamples: ['customer_group'],
  }),
  value: Schema.Union([
    Schema.String.annotate({
      description: 'A value of the attribute that enables this rule.',
      jsonSchemaExamples: ['cusgroup_123'],
    }),
    Schema.Array(
      Schema.String.annotate({
        description: 'A value of the attribute that enables this rule.',
        jsonSchemaExamples: ['cusgroup_123'],
      }),
    ).annotate({ description: 'Values of the attribute that enable this rule.' }),
  ]),
})
  .annotate({ description: 'The details of the shipping option rule.' })
  .annotate({ identifier: 'AdminCreateShippingOptionRule' })

export type AdminCreateShippingOptionRule = Schema.Schema.Type<
  typeof AdminCreateShippingOptionRuleSchema
>

export const AdminCreateCalculatedShippingOptionSchema = Schema.Struct({
  price_type: Schema.Literals(['calculated', 'flat']).annotate({
    description: "The calculated shipping option's price type.",
  }),
  name: Schema.String.annotate({ description: "The calculated shipping option's name." }),
  service_zone_id: Schema.String.annotate({
    description: 'The ID of the associated service zone.',
  }),
  shipping_profile_id: Schema.String.annotate({
    description: 'The ID of the associated shipping profile.',
  }),
  data: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The calculated shipping option's data.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/resources/commerce-modules/fulfillment/shipping-option#data-property',
      },
    }),
  ),
  provider_id: Schema.String.annotate({
    description: 'The ID of the fulfillment provider handling this calculated shipping option.',
  }),
  type: Schema.optionalKey(AdminCreateShippingOptionTypeSchema),
  type_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the shipping option type that this shipping option belongs to.',
    }),
  ),
  rules: Schema.optionalKey(
    Schema.Array(AdminCreateShippingOptionRuleSchema).annotate({
      description: "The calculated shipping option's rules.",
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The shipping option's metadata, can hold custom key-value pairs.",
    }),
  ),
})
  .annotate({ description: "The calculated shipping option's details." })
  .annotate({ identifier: 'AdminCreateCalculatedShippingOption' })

export type AdminCreateCalculatedShippingOption = Schema.Schema.Type<
  typeof AdminCreateCalculatedShippingOptionSchema
>

export const AdminCreateClaimSchema = Schema.Struct({
  type: Schema.Literals(['refund', 'replace']).annotate({ description: "The claim's type." }),
  order_id: Schema.String.annotate({
    description: 'The ID of the order the claim is created for.',
  }),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: "The claim's description." }),
  ),
  internal_note: Schema.optionalKey(
    Schema.String.annotate({ description: 'A note viewed only by admin users.' }),
  ),
  reason_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the associated return reason.' }),
  ),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The claim's metadata, can hold custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/admin#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
})
  .annotate({ description: "The claim's details." })
  .annotate({ identifier: 'AdminCreateClaim' })

export type AdminCreateClaim = Schema.Schema.Type<typeof AdminCreateClaimSchema>

export const AdminCreateCustomerGroupSchema = Schema.Struct({
  name: Schema.String.annotate({ description: "The customer group's name." }),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The customer group's metadata, used to store custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/admin#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
})
  .annotate({ description: "The customer group's details." })
  .annotate({ identifier: 'AdminCreateCustomerGroup' })

export type AdminCreateCustomerGroup = Schema.Schema.Type<typeof AdminCreateCustomerGroupSchema>

export const AdminCreateExchangeSchema = Schema.Struct({
  order_id: Schema.String.annotate({
    description: 'The ID of the order this exchange is created for.',
  }),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: "The exchange's description." }),
  ),
  internal_note: Schema.optionalKey(
    Schema.String.annotate({ description: 'A note viewed only by admin users.' }),
  ),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The exchange's metadata, can hold custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/admin#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
})
  .annotate({ description: "The exchange's details." })
  .annotate({ identifier: 'AdminCreateExchange' })

export type AdminCreateExchange = Schema.Schema.Type<typeof AdminCreateExchangeSchema>

export const AdminCreateFlatRateShippingOptionSchema = Schema.Struct({
  name: Schema.String.annotate({ description: "The flat-rate shipping option's name." }),
  service_zone_id: Schema.String.annotate({
    description: 'The ID of the associated service zone.',
  }),
  shipping_profile_id: Schema.String.annotate({
    description: 'The ID of the associated shipping profile.',
  }),
  data: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        "The flat-rate shipping option's data, useful for the fulfillment provider handling its processing.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/resources/commerce-modules/fulfillment/shipping-option#data-property',
      },
    }),
  ),
  price_type: Schema.Literals(['flat', 'calculated']).annotate({
    description:
      "The shipping option's price type. If `flat`, the shipping option has a fixed price set in `prices`. Otherwise, the shipping option's price is calculated by the fulfillment provider.",
  }),
  provider_id: Schema.String.annotate({
    description: 'The ID of the fulfillment provider handling this shipping option.',
  }),
  type: Schema.optionalKey(AdminCreateShippingOptionTypeSchema),
  prices: Schema.Array(
    Schema.Union([
      Schema.Struct({
        currency_code: Schema.String.annotate({
          description: "The price's currency code.",
          jsonSchemaExamples: ['usd'],
        }),
        amount: Schema.Number.annotate({ description: "The price's amount." }),
        rules: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              attribute: Schema.String.annotate({ description: "The rule's attribute." }),
              operator: Schema.Literals(['gt', 'lt', 'eq', 'lte', 'gte']).annotate({
                description: "The rule's operator.",
              }),
              value: Schema.Number.annotate({ description: "The rule's value." }),
            }).annotate({ description: "The rule's details." }),
          ).annotate({ description: "The price's rules." }),
        ),
      }).annotate({ description: "The price's details." }),
      Schema.Struct({
        region_id: Schema.String.annotate({
          description: 'The ID of the region this price is used in.',
        }),
        amount: Schema.Number.annotate({ description: "The price's amount." }),
        rules: Schema.optionalKey(
          Schema.Array(
            Schema.Struct({
              attribute: Schema.String.annotate({ description: "The rule's attribute." }),
              operator: Schema.Literals(['gt', 'lt', 'eq', 'lte', 'gte']).annotate({
                description: "The rule's operator.",
              }),
              value: Schema.Number.annotate({ description: "The rule's value." }),
            }).annotate({ description: "The rule's details." }),
          ).annotate({ description: "The price's rules." }),
        ),
      }).annotate({ description: "The price's details." }),
    ]),
  ).annotate({ description: "The shipping option's prices." }),
  type_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the shipping option type that this shipping option belongs to.',
    }),
  ),
  rules: Schema.optionalKey(
    Schema.Array(AdminCreateShippingOptionRuleSchema).annotate({
      description: "The shipping option's rules.",
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: "The shipping option's metadata." }),
  ),
})
  .annotate({ description: "The flat rate shipping option's details." })
  .annotate({ identifier: 'AdminCreateFlatRateShippingOption' })

export type AdminCreateFlatRateShippingOption = Schema.Schema.Type<
  typeof AdminCreateFlatRateShippingOptionSchema
>

export const AdminFulfillmentDeliveryAddressSchema = Schema.Struct({
  first_name: Schema.optionalKey(
    Schema.String.annotate({ description: "The customer's first name." }),
  ),
  last_name: Schema.optionalKey(
    Schema.String.annotate({ description: "The customer's last name." }),
  ),
  phone: Schema.optionalKey(Schema.String.annotate({ description: "The customer's phone." })),
  company: Schema.optionalKey(
    Schema.String.annotate({ description: "The delivery address's company." }),
  ),
  address_1: Schema.optionalKey(
    Schema.String.annotate({ description: "The delivery address's first line." }),
  ),
  address_2: Schema.optionalKey(
    Schema.String.annotate({ description: "The delivery address's second line." }),
  ),
  city: Schema.optionalKey(Schema.String.annotate({ description: "The delivery address's city." })),
  country_code: Schema.optionalKey(
    Schema.String.annotate({ description: "The delivery address's country code." }),
  ),
  province: Schema.optionalKey(
    Schema.String.annotate({
      description: "The delivery address's ISO 3166-2 province code. Must be lower-case.",
      jsonSchemaExamples: ['us-ca'],
      jsonSchemaExternalDocs: {
        url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
        description: 'Learn more about ISO 3166-2',
      },
    }),
  ),
  postal_code: Schema.optionalKey(
    Schema.String.annotate({ description: "The delivery address's postal code." }),
  ),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The delivery address's metadata, used to store custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/admin#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
})
  .annotate({ description: 'The address to deliver the items to.' })
  .annotate({ identifier: 'AdminFulfillmentDeliveryAddress' })

export type AdminFulfillmentDeliveryAddress = Schema.Schema.Type<
  typeof AdminFulfillmentDeliveryAddressSchema
>

export const AdminCreateFulfillmentItemSchema = Schema.Struct({
  title: Schema.String.annotate({ description: "The item's title." }),
  sku: Schema.String.annotate({ description: "The item's SKU." }),
  quantity: Schema.Number.annotate({ description: 'The quantity to fulfill of the item.' }),
  barcode: Schema.String.annotate({ description: "The item's barcode." }),
  line_item_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the associated line item.' }),
  ),
  inventory_item_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the inventory item associated with the underlying variant.',
    }),
  ),
})
  .annotate({ description: 'An item to fulfill.' })
  .annotate({ identifier: 'AdminCreateFulfillmentItem' })

export type AdminCreateFulfillmentItem = Schema.Schema.Type<typeof AdminCreateFulfillmentItemSchema>

export const AdminCreateFulfillmentLabelSchema = Schema.Struct({
  tracking_number: Schema.String.annotate({ description: "The label's tracking number." }),
  tracking_url: Schema.String.annotate({ description: "The label's tracking URL." }),
  label_url: Schema.String.annotate({ description: "The label's URL." }),
})
  .annotate({ description: 'Details of the fulfillment label to create.' })
  .annotate({ identifier: 'AdminCreateFulfillmentLabel' })

export type AdminCreateFulfillmentLabel = Schema.Schema.Type<
  typeof AdminCreateFulfillmentLabelSchema
>

export const AdminCreateFulfillmentSchema = Schema.Struct({
  location_id: Schema.String.annotate({
    description: 'The ID of the location the items are fulfilled from.',
  }),
  provider_id: Schema.String.annotate({
    description: 'The ID of the provider handling this fulfillment.',
  }),
  delivery_address: AdminFulfillmentDeliveryAddressSchema,
  items: Schema.Array(AdminCreateFulfillmentItemSchema).annotate({
    description: 'The items to fulfill.',
  }),
  labels: Schema.Array(AdminCreateFulfillmentLabelSchema).annotate({
    description: "The labels for the fulfillment's shipments.",
  }),
  order_id: Schema.String.annotate({
    description: 'The ID of the order this fulfillment is created for.',
  }),
  shipping_option_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the shipping option used in the order.' }),
  ),
  data: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'Any data useful for the fulfillment provider to handle the fulfillment.',
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/resources/commerce-modules/fulfillment/shipping-option#data-property',
        description: 'Learn more about the data property.',
      },
    }),
  ),
  packed_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date and time the fulfillment was packed.' }),
  ),
  shipped_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date and time the fulfillment was shipped.' }),
  ),
  delivered_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date and time the fulfillment was delivered.' }),
  ),
  canceled_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date and time the fulfillment was canceled.' }),
  ),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The fulfillment's metadata, used to store custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/admin#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
})
  .annotate({ description: "The filfillment's details." })
  .annotate({ identifier: 'AdminCreateFulfillment' })

export type AdminCreateFulfillment = Schema.Schema.Type<typeof AdminCreateFulfillmentSchema>

export const AdminCreateFulfillmentSetServiceZoneSchema = Schema.Struct({
  name: Schema.String.annotate({ description: "The service zone's name." }),
  geo_zones: Schema.Array(
    Schema.Union([
      Schema.Struct({
        metadata: Schema.Struct({}).annotate({
          description: "The geo zone's metadata.",
          jsonSchemaExternalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
        country_code: Schema.String.annotate({ description: "The geo zone's country code." }),
        type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('country'))).annotate({
          description: "The geo zone's type.",
        }),
      }).annotate({ description: 'A country geo zone.' }),
      Schema.Struct({
        metadata: Schema.Struct({}).annotate({
          description: "The geo zone's metadata.",
          jsonSchemaExternalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
        country_code: Schema.String.annotate({ description: "The geo zone's country code." }),
        type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('province'))).annotate({
          description: "The geo zone's type.",
        }),
        province_code: Schema.String.annotate({
          description: "The geo zone's ISO 3166-2 province code. Must be lower-case.",
          jsonSchemaExamples: ['us-ca'],
          jsonSchemaExternalDocs: {
            url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
            description: 'Learn more about ISO 3166-2',
          },
        }),
      }).annotate({ description: 'A province geo zone.' }),
      Schema.Struct({
        metadata: Schema.Struct({}).annotate({
          description: "The geo zone's metadata.",
          jsonSchemaExternalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
        country_code: Schema.String.annotate({ description: "The geo zone's country code." }),
        type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('city'))).annotate({
          description: "The geo zone's type.",
        }),
        province_code: Schema.String.annotate({
          description: "The geo zone's ISO 3166-2 province code. Must be lower-case.",
          jsonSchemaExamples: ['us-ca'],
          jsonSchemaExternalDocs: {
            url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
            description: 'Learn more about ISO 3166-2',
          },
        }),
        city: Schema.String.annotate({ description: "The geo zone's city." }),
      }).annotate({ description: 'A city geo zone' }),
      Schema.Struct({
        metadata: Schema.Struct({}).annotate({
          description: "The geo zone's metadata.",
          jsonSchemaExternalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
        country_code: Schema.String.annotate({ description: "The geo zone's country code." }),
        type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('zip'))).annotate({
          description: "The geo zone's type.",
        }),
        province_code: Schema.String.annotate({
          description: "The geo zone's ISO 3166-2 province code. Must be lower-case.",
          jsonSchemaExamples: ['us-ca'],
          jsonSchemaExternalDocs: {
            url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
            description: 'Learn more about ISO 3166-2',
          },
        }),
        city: Schema.String.annotate({ description: "The geo zone's city." }),
        postal_expression: Schema.Struct({}).annotate({
          description: "The geo zone's postal expression or ZIP code.",
        }),
      }).annotate({ description: 'A ZIP geo zone.' }),
    ]),
  ).annotate({ description: "The service zone's geo zones." }),
})
  .annotate({ description: 'Details of the service zone to create for the fulfillment set.' })
  .annotate({ identifier: 'AdminCreateFulfillmentSetServiceZone' })

export type AdminCreateFulfillmentSetServiceZone = Schema.Schema.Type<
  typeof AdminCreateFulfillmentSetServiceZoneSchema
>

export const AdminCreateFulfillmentShipmentSchema = Schema.Struct({
  labels: Schema.Array(AdminCreateFulfillmentLabelSchema).annotate({
    description: "The shipment's labels.",
  }),
})
  .annotate({ description: 'Details of the shipment to create for a fulfillment.' })
  .annotate({ identifier: 'AdminCreateFulfillmentShipment' })

export type AdminCreateFulfillmentShipment = Schema.Schema.Type<
  typeof AdminCreateFulfillmentShipmentSchema
>

export const AdminCreateGiftCardParamsSchema = Schema.Struct({
  code: Schema.String.annotate({ description: "The gift card's code." }),
  value: Schema.Number.annotate({
    description: "The gift card's amount.",
    jsonSchemaExamples: [20],
  }),
  currency_code: Schema.String.annotate({
    description: "The gift card's currency code.",
    jsonSchemaExamples: ['usd'],
  }),
  expires_at: Schema.String.annotate({ description: 'The date the gift card expires at.' }),
  reference_id: Schema.String.annotate({ description: "The gift card's reference ID." }),
  reference: Schema.String.annotate({ description: "The gift card's reference." }),
  line_item_id: Schema.String.annotate({
    description: 'The ID of the line item associated with the gift card.',
  }),
  customer_id: Schema.String.annotate({
    description: 'The ID of the customer associated with the gift card.',
  }),
  metadata: Schema.Struct({}).annotate({
    description: "The gift card's metadata, can hold custom key-value pairs.",
    jsonSchemaExternalDocs: {
      url: 'https://docs.medusajs.com/api/admin#manage-metadata',
      description: 'Learn how to manage metadata',
    },
  }),
})
  .annotate({ description: 'The details of the gift card to create.' })
  .annotate({ identifier: 'AdminCreateGiftCardParams' })

export type AdminCreateGiftCardParams = Schema.Schema.Type<typeof AdminCreateGiftCardParamsSchema>

export const AdminCreateInventoryItemSchema = Schema.Struct({
  sku: Schema.optionalKey(Schema.String.annotate({ description: "The inventory item's SKU." })),
  hs_code: Schema.optionalKey(
    Schema.String.annotate({ description: "The inventory item's HS code." }),
  ),
  weight: Schema.optionalKey(
    Schema.Number.annotate({ description: "The inventory item's weight." }),
  ),
  length: Schema.optionalKey(
    Schema.Number.annotate({ description: "The inventory item's length." }),
  ),
  height: Schema.optionalKey(
    Schema.Number.annotate({ description: "The inventory item's height." }),
  ),
  width: Schema.optionalKey(Schema.Number.annotate({ description: "The inventory item's width." })),
  origin_country: Schema.optionalKey(
    Schema.String.annotate({ description: "The inventory item's origin country." }),
  ),
  mid_code: Schema.optionalKey(
    Schema.String.annotate({ description: "The inventory item's mid code." }),
  ),
  material: Schema.optionalKey(
    Schema.String.annotate({ description: "The inventory item's material." }),
  ),
  title: Schema.optionalKey(Schema.String.annotate({ description: "The inventory item's title." })),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The description of the variant associated with the inventory item.',
    }),
  ),
  requires_shipping: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the item requires shipping.' }),
  ),
  thumbnail: Schema.optionalKey(
    Schema.String.annotate({ description: "The inventory item's thumbnail." }),
  ),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The inventory item's metadata, used to store custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/admin#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
  location_levels: Schema.optionalKey(
    Schema.Array(AdminBatchCreateInventoryItemLocationLevelsSchema).annotate({
      description: "The inventory item's location levels.",
    }),
  ),
  unit_of_measure: Schema.optionalKey(
    Schema.String.annotate({
      description: "The inventory item's unit of measure.",
      jsonSchemaExamples: ['kg'],
    }),
  ),
})
  .annotate({ description: "The inventory item's details." })
  .annotate({ identifier: 'AdminCreateInventoryItem' })

export type AdminCreateInventoryItem = Schema.Schema.Type<typeof AdminCreateInventoryItemSchema>

export const AdminCreateOrderCreditLineSchema = Schema.Struct({
  amount: Schema.Number.annotate({
    description: 'The amount of the credit line.',
    jsonSchemaExamples: [100],
  }),
  reference: Schema.String.annotate({
    description: 'The name of the table that the credit line is referencing.',
    jsonSchemaExamples: ['order'],
  }),
  reference_id: Schema.String.annotate({
    description: 'The ID of a record in the table that the credit line is referencing.',
    jsonSchemaExamples: ['order_123'],
  }),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The credit line's metadata, can hold custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/admin#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
})
  .annotate({ description: 'The details of a credit line to add to an order.' })
  .annotate({ identifier: 'AdminCreateOrderCreditLine' })

export type AdminCreateOrderCreditLine = Schema.Schema.Type<typeof AdminCreateOrderCreditLineSchema>

export const AdminCreatePaymentCollectionSchema = Schema.Struct({
  order_id: Schema.String.annotate({ description: 'The ID of the associated order.' }),
  amount: Schema.Number.annotate({ description: 'The amount to be paid.' }),
})
  .annotate({ description: "The payment collection's details." })
  .annotate({ identifier: 'AdminCreatePaymentCollection' })

export type AdminCreatePaymentCollection = Schema.Schema.Type<
  typeof AdminCreatePaymentCollectionSchema
>

export const AdminCreatePriceListPriceSchema = Schema.Struct({
  currency_code: Schema.String.annotate({ description: "The price's currency code." }),
  amount: Schema.Number.annotate({ description: "The price's amount." }),
  variant_id: Schema.String.annotate({
    description: 'The ID of the product variant this price is for.',
  }),
  min_quantity: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The minimum quantity required in the cart for this price to be applied.',
    }),
  ),
  max_quantity: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The maximum quantity in the cart that shouldn't be crossed for this price to be applied.",
    }),
  ),
  rules: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The price's rules.",
      jsonSchemaExamples: [{ region_id: 'reg_123' }],
    }),
  ),
})
  .annotate({ description: 'The details of a price to be created within a price list.' })
  .annotate({ identifier: 'AdminCreatePriceListPrice' })

export type AdminCreatePriceListPrice = Schema.Schema.Type<typeof AdminCreatePriceListPriceSchema>

export const AdminCreatePriceListSchema = Schema.Struct({
  title: Schema.String.annotate({ description: "The price list's title." }),
  description: Schema.String.annotate({ description: "The price list's description." }),
  starts_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date and time the price list starts at.' }),
  ),
  ends_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date and time the price list ends at.' }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['active', 'draft']).annotate({ description: "The price list's status." }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['sale', 'override']).annotate({ description: "The price list's type." }),
  ),
  rules: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The price list's rules.",
      jsonSchemaExamples: [{ product_category_id: 'pcat_123' }],
    }),
  ),
  prices: Schema.optionalKey(
    Schema.Array(AdminCreatePriceListPriceSchema).annotate({
      description: "The price list's prices.",
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'Key-value pairs of custom data.' }),
  ),
})
  .annotate({ description: "The price list's details." })
  .annotate({ identifier: 'AdminCreatePriceList' })

export type AdminCreatePriceList = Schema.Schema.Type<typeof AdminCreatePriceListSchema>

export const AdminCreatePricePreferenceSchema = Schema.Struct({
  attribute: Schema.String.annotate({
    description: 'The name of the attribute the price preference applies on.',
    jsonSchemaExamples: ['currency_code'],
  }),
  value: Schema.String.annotate({
    description: "The attribute's value.",
    jsonSchemaExamples: ['usd'],
  }),
  is_tax_inclusive: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the price is tax inclusive if the value of the specified attribute matches the specified value.',
    }),
  ),
})
  .annotate({ description: "The price preference's details." })
  .annotate({ identifier: 'AdminCreatePricePreference' })

export type AdminCreatePricePreference = Schema.Schema.Type<typeof AdminCreatePricePreferenceSchema>

export const AdminCreateProductCategorySchema = Schema.Struct({
  name: Schema.String.annotate({ description: "The product category's name." }),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: "The product category's description." }),
  ),
  handle: Schema.optionalKey(
    Schema.String.annotate({ description: "The product category's handle." }),
  ),
  is_internal: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the product category is only used and seen by admin users.',
    }),
  ),
  is_active: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the product category is active.' }),
  ),
  parent_category_id: Schema.optionalKey(
    Schema.String.annotate({ description: "The ID of a category that's the parent of this one." }),
  ),
  rank: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The sorting order of the product category among sibling categories.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The product category's metadata, used to store custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/admin#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
  external_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the product category in an external or third-party system.',
    }),
  ),
})
  .annotate({ description: "The product category's details." })
  .annotate({ identifier: 'AdminCreateProductCategory' })

export type AdminCreateProductCategory = Schema.Schema.Type<typeof AdminCreateProductCategorySchema>

export const AdminCreateProductTagSchema = Schema.Struct({
  value: Schema.String.annotate({ description: "The product tag's value." }),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The product tag's metadata, used to store custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/admin#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
  external_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the product tag in an external or third-party system.',
    }),
  ),
})
  .annotate({ description: "The product tag's details." })
  .annotate({ identifier: 'AdminCreateProductTag' })

export type AdminCreateProductTag = Schema.Schema.Type<typeof AdminCreateProductTagSchema>

export const AdminCreateProductTypeSchema = Schema.Struct({
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The product's metadata, used to store custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/admin#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
  value: Schema.String.annotate({ description: "The product type's value." }),
  external_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the product type in an external or third-party system.',
    }),
  ),
})
  .annotate({ description: 'The details of the product type to create.' })
  .annotate({ identifier: 'AdminCreateProductType' })

export type AdminCreateProductType = Schema.Schema.Type<typeof AdminCreateProductTypeSchema>

export const AdminCreatePromotionRuleSchema = Schema.Struct({
  operator: Schema.Literals(['gte', 'lte', 'gt', 'lt', 'eq', 'ne', 'in']).annotate({
    description:
      "The operator used to check whether the buy rule applies on a cart. For example, `eq` means that the cart's value for the specified attribute must match the specified value.",
  }),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: "The rule's description." }),
  ),
  attribute: Schema.String.annotate({
    description:
      'The attribute to compare against when checking whether a promotion can be applied on a cart.',
    jsonSchemaExamples: ['items.product.id'],
  }),
  values: Schema.Union([
    Schema.String.annotate({
      description: "The attribute's value.",
      jsonSchemaExamples: ['prod_123'],
    }),
    Schema.Array(
      Schema.String.annotate({
        description: 'An attribute value.',
        jsonSchemaExamples: ['prod_123'],
      }),
    ).annotate({ description: 'The allowed attribute values.' }),
  ]),
})
  .annotate({ description: "The promotion rule's details." })
  .annotate({ identifier: 'AdminCreatePromotionRule' })

export type AdminCreatePromotionRule = Schema.Schema.Type<typeof AdminCreatePromotionRuleSchema>

export const AdminCreatePropertyLabelSchema = Schema.Struct({
  entity: Schema.String.annotate({
    description: 'The name of the entity the property label belongs to.',
  }),
  property: Schema.String.annotate({ description: 'The property the label is for.' }),
  label: Schema.String.annotate({ description: 'The label to use for the property.' }),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'The description of the property label.' }),
  ),
})
  .annotate({ description: 'The details of a property label to create.' })
  .annotate({ identifier: 'AdminCreatePropertyLabel' })

export type AdminCreatePropertyLabel = Schema.Schema.Type<typeof AdminCreatePropertyLabelSchema>

export const AdminCreateRefundReasonSchema = Schema.Struct({
  label: Schema.String.annotate({ description: "The refund reason's label." }),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: "The refund reason's description." }),
  ),
  code: Schema.String.annotate({ description: "The refund reason's code." }),
})
  .annotate({ description: "The refund reason's details." })
  .annotate({ identifier: 'AdminCreateRefundReason' })

export type AdminCreateRefundReason = Schema.Schema.Type<typeof AdminCreateRefundReasonSchema>

export const AdminCreateRegionSchema = Schema.Struct({
  name: Schema.String.annotate({ description: "The region's name." }),
  currency_code: Schema.String.annotate({
    description: "The region's currency code.",
    jsonSchemaExamples: ['usd'],
  }),
  countries: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({ description: 'A country code.', jsonSchemaExamples: ['us'] }),
    ).annotate({ description: "The region's countries." }),
  ),
  automatic_taxes: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether taxes are calculated automatically during checkout in this region.',
    }),
  ),
  is_tax_inclusive: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether prices in this region are tax inclusive.' }),
  ),
  payment_providers: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({
        description: "A payment provider's ID.",
        jsonSchemaExamples: ['pp_stripe_stripe'],
      }),
    ).annotate({ description: 'The payment providers enabled in this region.' }),
  ),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The region's metadata, used to store custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/admin#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
})
  .annotate({ description: "The region's details." })
  .annotate({ identifier: 'AdminCreateRegion' })

export type AdminCreateRegion = Schema.Schema.Type<typeof AdminCreateRegionSchema>

export const AdminCreateReservationSchema = Schema.Struct({
  line_item_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the line item this reservation is created for.',
    }),
  ),
  location_id: Schema.String.annotate({
    description: 'The ID of the location the quantity is reserved from.',
  }),
  inventory_item_id: Schema.String.annotate({
    description: "The ID of the inventory item associated with the line item's variant.",
  }),
  quantity: Schema.Number.annotate({ description: 'The reserved quantity.' }),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: "The reservation's description." }),
  ),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The reservation's metadata, used to store custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/admin#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
})
  .annotate({ description: "The reservation's details." })
  .annotate({ identifier: 'AdminCreateReservation' })

export type AdminCreateReservation = Schema.Schema.Type<typeof AdminCreateReservationSchema>

export const AdminCreateReturnReasonSchema = Schema.Struct({
  value: Schema.String.annotate({ description: "The return reason's value." }),
  label: Schema.String.annotate({ description: "The return reason's label." }),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: "The return reason's description." }),
  ),
  parent_return_reason_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the parent return reason.' }),
  ),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The return reason's metadata, can hold custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/admin#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
})
  .annotate({ description: 'The details of the return reason to create.' })
  .annotate({ identifier: 'AdminCreateReturnReason' })

export type AdminCreateReturnReason = Schema.Schema.Type<typeof AdminCreateReturnReasonSchema>

export const AdminCreateSalesChannelSchema = Schema.Struct({
  name: Schema.String.annotate({ description: "The sales channel's name." }),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: "The sales channel's description." }),
  ),
  is_disabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the sales channel is disabled.' }),
  ),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The sales channel's metadata, used to store custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/admin#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
})
  .annotate({ description: "The sales channel's details." })
  .annotate({ identifier: 'AdminCreateSalesChannel' })

export type AdminCreateSalesChannel = Schema.Schema.Type<typeof AdminCreateSalesChannelSchema>

export const AdminCreateShippingProfileSchema = Schema.Struct({
  name: Schema.String.annotate({ description: "The shipping profile's name." }),
  type: Schema.String.annotate({ description: "The shipping profile's type." }),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The shipping profile's metadata, used to store custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/admin#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
})
  .annotate({ description: "The shipping profile's details." })
  .annotate({ identifier: 'AdminCreateShippingProfile' })

export type AdminCreateShippingProfile = Schema.Schema.Type<typeof AdminCreateShippingProfileSchema>

export const AdminUpsertStockLocationAddressSchema = Schema.Struct({
  address_1: Schema.String.annotate({ description: "The address's first line." }),
  address_2: Schema.optionalKey(
    Schema.String.annotate({ description: "The address's second line." }),
  ),
  company: Schema.optionalKey(Schema.String.annotate({ description: "The address's company." })),
  country_code: Schema.String.annotate({
    description: "The address's country code.",
    jsonSchemaExamples: ['usd'],
  }),
  city: Schema.optionalKey(Schema.String.annotate({ description: "The address's city." })),
  phone: Schema.optionalKey(Schema.String.annotate({ description: "The address's phone." })),
  postal_code: Schema.optionalKey(
    Schema.String.annotate({ description: "The address's postal code." }),
  ),
  province: Schema.optionalKey(
    Schema.String.annotate({
      description: "The address's ISO 3166-2 province code. Must be lower-case.",
      jsonSchemaExamples: ['us-ca'],
      jsonSchemaExternalDocs: {
        url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
        description: 'Learn more about ISO 3166-2',
      },
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: "The address's metadata." }),
  ),
})
  .annotate({ description: 'The details of the stock location address to create.' })
  .annotate({ identifier: 'AdminUpsertStockLocationAddress' })

export type AdminUpsertStockLocationAddress = Schema.Schema.Type<
  typeof AdminUpsertStockLocationAddressSchema
>

export const AdminCreateStockLocationSchema = Schema.Struct({
  name: Schema.String.annotate({ description: "The stock location's name." }),
  address_id: Schema.optionalKey(
    Schema.String.annotate({ description: "The ID of the stock location's address." }),
  ),
  address: Schema.optionalKey(AdminUpsertStockLocationAddressSchema),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The stock location's metadata, used to store custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/admin#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
})
  .annotate({ description: "The stock location's details." })
  .annotate({ identifier: 'AdminCreateStockLocation' })

export type AdminCreateStockLocation = Schema.Schema.Type<typeof AdminCreateStockLocationSchema>

export const AdminCreateStockLocationFulfillmentSetSchema = Schema.Struct({
  name: Schema.String.annotate({ description: "The fulfillment set's name." }),
  type: Schema.String.annotate({ description: "The fulfillment set's type." }),
})
  .annotate({ description: 'The fulfillment set to create.' })
  .annotate({ identifier: 'AdminCreateStockLocationFulfillmentSet' })

export type AdminCreateStockLocationFulfillmentSet = Schema.Schema.Type<
  typeof AdminCreateStockLocationFulfillmentSetSchema
>

export const AdminCreateStoreCreditAccountSchema = Schema.Struct({
  currency_code: Schema.String.annotate({
    description: "The store credit account's currency code.",
    jsonSchemaExamples: ['usd'],
  }),
  customer_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the customer that the store credit account belongs to.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The store credit account's metadata, can hold custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/admin#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
})
  .annotate({ description: 'The details of the store credit account to create.' })
  .annotate({ identifier: 'AdminCreateStoreCreditAccount' })

export type AdminCreateStoreCreditAccount = Schema.Schema.Type<
  typeof AdminCreateStoreCreditAccountSchema
>

export const AdminCreateTaxRateRuleSchema = Schema.Struct({
  reference: Schema.String.annotate({
    description: 'The name of a table in the database that this rule points to.',
    jsonSchemaExamples: ['product_type'],
  }),
  reference_id: Schema.String.annotate({
    description: 'The ID of a record in the table specified in reference.',
    jsonSchemaExamples: ['ptype_123'],
  }),
})
  .annotate({ description: "The tax rate rule's details." })
  .annotate({ identifier: 'AdminCreateTaxRateRule' })

export type AdminCreateTaxRateRule = Schema.Schema.Type<typeof AdminCreateTaxRateRuleSchema>

export const AdminCreateTaxRateSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: "The tax rate's name.",
    jsonSchemaExamples: ['VAT'],
  }),
  tax_region_id: Schema.String.annotate({
    description: 'The ID of the tax region this rate belongs to.',
  }),
  rate: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The rate to charge.', jsonSchemaExamples: [10] }),
  ),
  code: Schema.String.annotate({ description: 'The code the tax rate is identified by.' }),
  rules: Schema.optionalKey(
    Schema.Array(AdminCreateTaxRateRuleSchema).annotate({ description: "The tax rate's rules." }),
  ),
  is_default: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the tax rate is the default in its tax region.',
    }),
  ),
  is_combinable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the tax rate should be combined with parent rates.',
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/resources/commerce-modules/tax/tax-rates-and-rules#combinable-tax-rates',
      },
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The tax rate's metadata, used to store custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/admin#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
})
  .annotate({ description: "The tax rate's details." })
  .annotate({ identifier: 'AdminCreateTaxRate' })

export type AdminCreateTaxRate = Schema.Schema.Type<typeof AdminCreateTaxRateSchema>

export const AdminCreateTaxRegionSchema = Schema.Struct({
  country_code: Schema.String.annotate({
    description: "The tax region's country code.",
    jsonSchemaExamples: ['us'],
  }),
  province_code: Schema.optionalKey(
    Schema.String.annotate({
      description: "The tax region's ISO 3166-2 province code. Must be lower-case.",
      jsonSchemaExamples: ['us-ca'],
      jsonSchemaExternalDocs: {
        url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
        description: 'Learn more about ISO 3166-2',
      },
    }),
  ),
  parent_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the parent tax region.' }),
  ),
  default_tax_rate: Schema.optionalKey(
    Schema.Struct({
      rate: Schema.optionalKey(
        Schema.Number.annotate({ description: 'The rate to charge.', jsonSchemaExamples: [10] }),
      ),
      code: Schema.String.annotate({ description: 'The code the tax rate is identified by' }),
      name: Schema.String.annotate({
        description: "The default tax rate's name.",
        jsonSchemaExamples: ['VAT'],
      }),
      is_combinable: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Whether the tax rate should be combined with parent rates.',
          jsonSchemaExternalDocs: {
            url: 'https://docs.medusajs.com/resources/commerce-modules/tax/tax-rates-and-rules#combinable-tax-rates',
          },
        }),
      ),
      metadata: Schema.optionalKey(
        Schema.Struct({}).annotate({
          description: "The default tax rate's metadata, used to store custom key-value pairs.",
          jsonSchemaExternalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
      ),
    }).annotate({ description: "The tax region's default tax rate." }),
  ),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The tax region's metadata, used to store custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/admin#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
  provider_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the tax provider used to calculate the tax rate in this tax region.',
    }),
  ),
})
  .annotate({ description: "The tax region's details." })
  .annotate({ identifier: 'AdminCreateTaxRegion' })

export type AdminCreateTaxRegion = Schema.Schema.Type<typeof AdminCreateTaxRegionSchema>

export const AdminCreateTranslationSchema = Schema.Struct({
  reference: Schema.String.annotate({
    description: 'The resource that the translation belongs to.',
    jsonSchemaExamples: ['product'],
  }),
  reference_id: Schema.String.annotate({
    description:
      'The ID of the resource that the translation belongs to. For example, the ID of a product.',
    jsonSchemaExamples: ['prod_123'],
  }),
  locale_code: Schema.String.annotate({
    description: "The translation's locale code in BCP 47 format.",
    jsonSchemaExamples: ['fr-FR'],
  }),
  translations: Schema.Struct({}).annotate({
    description:
      'The translation key-value pairs. Each key is a field in the resource, and the value is the translated text.',
    jsonSchemaExamples: [{ title: 'Chaussures', description: 'Des chaussures élégantes.' }],
  }),
})
  .annotate({ description: "The translation's details." })
  .annotate({ identifier: 'AdminCreateTranslation' })

export type AdminCreateTranslation = Schema.Schema.Type<typeof AdminCreateTranslationSchema>

export const AdminCreateVariantInventoryItemSchema = Schema.Struct({
  required_quantity: Schema.Number.annotate({
    description: 'The quantity of the variant in the inventory item.',
  }),
  inventory_item_id: Schema.String.annotate({ description: "The inventory item's ID." }),
})
  .annotate({ description: 'The details of the variant-inventory item association.' })
  .annotate({ identifier: 'AdminCreateVariantInventoryItem' })

export type AdminCreateVariantInventoryItem = Schema.Schema.Type<
  typeof AdminCreateVariantInventoryItemSchema
>

export const AdminCreateViewConfigurationSchema = Schema.Struct({
  is_system_default: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether the view is the system default. If so, it will be used as the default view for all users that don't have a custom active view set.",
    }),
  ),
  set_active: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the view is set as active.' }),
  ),
  configuration: Schema.optionalKey(
    Schema.Struct({
      visible_columns: Schema.Array(
        Schema.String.annotate({ description: "The visible column's name." }),
      ).annotate({ description: "The configuration's visible columns." }),
      column_order: Schema.Array(
        Schema.String.annotate({ description: "The column's name." }),
      ).annotate({ description: 'The columns in the order they should be displayed.' }),
      search: Schema.optionalKey(
        Schema.String.annotate({ description: 'The search query used in the view.' }),
      ),
      column_widths: Schema.optionalKey(
        Schema.Struct({}).annotate({ description: 'The column widths in the view.' }),
      ),
      filters: Schema.optionalKey(
        Schema.Struct({}).annotate({ description: 'The filters applied to the view.' }),
      ),
      sorting: Schema.optionalKey(
        Schema.Struct({
          id: Schema.String.annotate({ description: 'The ID of the sorting column.' }),
          desc: Schema.Boolean.annotate({ description: 'Whether the sorting is descending.' }),
        }).annotate({ description: 'The sorting applied to the view.' }),
      ),
    }).annotate({ description: "The view's configuration." }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: "The view's name." })),
})
  .annotate({ description: 'The details of a view configuration to create.' })
  .annotate({ identifier: 'AdminCreateViewConfiguration' })

export type AdminCreateViewConfiguration = Schema.Schema.Type<
  typeof AdminCreateViewConfigurationSchema
>

export const AdminCreateWorkflowsAsyncResponseSchema = Schema.Struct({
  transaction_id: Schema.String.annotate({
    description: "The workflows execution's transaction ID.",
  }),
  step_id: Schema.String.annotate({ description: 'The ID of the step whose status was changed.' }),
  response: Schema.optionalKey(
    Schema.Unknown.annotate({ description: "Sets the step's response. It accepts any type." }),
  ),
  compensate_input: Schema.optionalKey(
    Schema.Unknown.annotate({
      description: "Sets the compensation function's input. It accepts any response.",
    }),
  ),
  action: Schema.optionalKey(
    Schema.Literals(['invoke', 'compensate']).annotate({
      description: 'Whether to invoke or compensate the step.',
    }),
  ),
})
  .annotate({ description: "The details of changing a workflow execution's step status." })
  .annotate({ identifier: 'AdminCreateWorkflowsAsyncResponse' })

export type AdminCreateWorkflowsAsyncResponse = Schema.Schema.Type<
  typeof AdminCreateWorkflowsAsyncResponseSchema
>

export const AdminCreateWorkflowsRunSchema = Schema.Struct({
  input: Schema.optionalKey(
    Schema.Unknown.annotate({
      description: 'The input to pass to the workflow. Can be of any type.',
    }),
  ),
  transaction_id: Schema.optionalKey(
    Schema.String.annotate({ description: "The ID of the workflow execution's transaction." }),
  ),
})
  .annotate({ description: 'The details of the workflow to execute.' })
  .annotate({ identifier: 'AdminCreateWorkflowsRun' })

export type AdminCreateWorkflowsRun = Schema.Schema.Type<typeof AdminCreateWorkflowsRunSchema>

export const AdminCreditStoreCreditAccountParamsSchema = Schema.Struct({
  amount: Schema.Number.annotate({
    description: 'The amount to credit the store credit account with.',
  }),
  note: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An additional note to add to the store credit transaction.',
    }),
  ),
})
  .annotate({ description: 'The details of crediting a store credit account.' })
  .annotate({ identifier: 'AdminCreditStoreCreditAccountParams' })

export type AdminCreditStoreCreditAccountParams = Schema.Schema.Type<
  typeof AdminCreditStoreCreditAccountParamsSchema
>

export const AdminCurrencySchema = Schema.Struct({
  code: Schema.String.annotate({
    description: "The currency's code.",
    jsonSchemaExamples: ['usd'],
  }),
  symbol: Schema.String.annotate({
    description: "The currency's symbol.",
    jsonSchemaExamples: ['$'],
  }),
  symbol_native: Schema.String.annotate({
    description: "The currency's native symbol, if different than the symbol.",
    jsonSchemaExamples: ['$'],
  }),
  name: Schema.String.annotate({ description: "The currency's name." }),
  decimal_digits: Schema.Number.annotate({
    description: 'The number of digits after the decimal for prices in this currency.',
  }),
  rounding: Schema.Number.annotate({
    description: 'The rounding percision applied on prices in this currency.',
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: "The currency's creation date." }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: "The currency's update date." }),
  deleted_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: "The currency's deletion date." }),
})
  .annotate({ description: "The currency's currencies." })
  .annotate({ identifier: 'AdminCurrency' })

export type AdminCurrency = Schema.Schema.Type<typeof AdminCurrencySchema>

export const AdminCurrencyListResponseSchema = Schema.Struct({
  limit: Schema.Number.annotate({ description: 'The maximum number of items returned.' }),
  offset: Schema.Number.annotate({
    description: 'The number of items skipped before retrieving the returned items.',
  }),
  count: Schema.Number.annotate({ description: 'The total number of items.' }),
  currencies: Schema.Array(AdminCurrencySchema).annotate({
    description: 'The list of currencies.',
  }),
  estimate_count: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
      jsonSchemaDeprecated: true,
    }),
  ),
})
  .annotate({ description: 'The paginated list of currencies.' })
  .annotate({ identifier: 'AdminCurrencyListResponse' })

export type AdminCurrencyListResponse = Schema.Schema.Type<typeof AdminCurrencyListResponseSchema>

export const AdminCurrencyResponseSchema = Schema.Struct({ currency: AdminCurrencySchema })
  .annotate({ description: "The currency's details." })
  .annotate({ identifier: 'AdminCurrencyResponse' })

export type AdminCurrencyResponse = Schema.Schema.Type<typeof AdminCurrencyResponseSchema>

export const AdminCustomerAddressResponseSchema = Schema.Struct({
  address: AdminCustomerAddressSchema,
})
  .annotate({ description: "The address's details." })
  .annotate({ identifier: 'AdminCustomerAddressResponse' })

export type AdminCustomerAddressResponse = Schema.Schema.Type<
  typeof AdminCustomerAddressResponseSchema
>

export const AdminCustomerGroupResponseSchema = Schema.Struct({
  customer_group: AdminCustomerGroupSchema,
})
  .annotate({ description: "The customer group's details." })
  .annotate({ identifier: 'AdminCustomerGroupResponse' })

export type AdminCustomerGroupResponse = Schema.Schema.Type<typeof AdminCustomerGroupResponseSchema>

export const AdminCustomerInGroupFiltersSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.Union([
      Schema.String.annotate({ description: "Filter by a customer's ID." }),
      Schema.Array(Schema.String.annotate({ description: "A customer's ID." })).annotate({
        description: 'Filter by customer IDs.',
      }),
    ]),
  ),
  email: Schema.optionalKey(
    Schema.Union([
      Schema.String.check(
        Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
      ).annotate({ description: "Filter by a customer's email." }),
      Schema.Array(
        Schema.String.check(
          Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
        ).annotate({ description: "A customer's email." }),
      ).annotate({ description: 'Filter by customer emails.' }),
      Schema.Struct({
        $and: Schema.optionalKey(
          Schema.Array(Schema.Struct({})).annotate({
            description:
              "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
          }),
        ),
        $or: Schema.optionalKey(
          Schema.Array(Schema.Struct({})).annotate({
            description:
              "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
          }),
        ),
        $eq: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({ description: 'Filter by an exact match.' }),
            Schema.Array(
              Schema.String.annotate({ description: 'Filter by an exact match.' }),
            ).annotate({ description: 'Filter by exact matches' }),
          ]),
        ),
        $ne: Schema.optionalKey(
          Schema.String.annotate({ description: 'Filter by values not equal to this parameter.' }),
        ),
        $in: Schema.optionalKey(
          Schema.Array(
            Schema.String.annotate({ description: 'Filter by values in this array.' }),
          ).annotate({ description: 'Filter by values in this array.' }),
        ),
        $nin: Schema.optionalKey(
          Schema.Array(
            Schema.String.annotate({ description: 'Filter by values not in this array.' }),
          ).annotate({ description: 'Filter by values not in this array.' }),
        ),
        $not: Schema.optionalKey(
          Schema.Union([
            Schema.String.annotate({
              description: 'Filter by values not matching the conditions in this parameter.',
            }),
            Schema.Struct({}).annotate({
              description: 'Filter by values not matching the conditions in this parameter.',
            }),
            Schema.Array(
              Schema.String.annotate({
                description: 'Filter by values not matching the conditions in this parameter.',
              }),
            ).annotate({
              description: 'Filter by values not matching the conditions in this parameter.',
            }),
          ]),
        ),
        $gt: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Filter by values greater than this parameter. Useful for numbers and dates only.',
          }),
        ),
        $gte: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
          }),
        ),
        $lt: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Filter by values less than this parameter. Useful for numbers and dates only.',
          }),
        ),
        $lte: Schema.optionalKey(
          Schema.String.annotate({
            description:
              'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
          }),
        ),
        $like: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Apply a `like` filter. Useful for strings only.',
          }),
        ),
        $re: Schema.optionalKey(
          Schema.String.annotate({ description: 'Apply a regex filter. Useful for strings only.' }),
        ),
        $ilike: Schema.optionalKey(
          Schema.String.annotate({
            description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
          }),
        ),
        $fulltext: Schema.optionalKey(
          Schema.String.annotate({ description: 'Filter to apply on full-text properties.' }),
        ),
        $overlap: Schema.optionalKey(
          Schema.Array(
            Schema.String.annotate({
              description: 'Filter arrays that have overlapping values with this parameter.',
            }),
          ).annotate({
            description: 'Filter arrays that have overlapping values with this parameter.',
          }),
        ),
        $contains: Schema.optionalKey(
          Schema.Array(
            Schema.String.annotate({
              description: 'Filter arrays that contain some of the values of this parameter.',
            }),
          ).annotate({
            description: 'Filter arrays that contain some of the values of this parameter.',
          }),
        ),
        $contained: Schema.optionalKey(
          Schema.Array(
            Schema.String.annotate({
              description: 'Filter arrays that contain all values of this parameter.',
            }),
          ).annotate({ description: 'Filter arrays that contain all values of this parameter.' }),
        ),
        $exists: Schema.optionalKey(
          Schema.Boolean.annotate({
            description: 'Filter by whether a value for this parameter exists (not `null`).',
          }),
        ),
      }).annotate({ description: "Apply filters on the customer's email." }),
    ]),
  ),
  default_billing_address_id: Schema.optionalKey(
    Schema.Union([
      Schema.String.annotate({
        description: "Filter by the ID of a customer's default billing address.",
      }),
      Schema.Array(
        Schema.String.annotate({ description: "The ID of a customer's default billing address." }),
      ).annotate({ description: "Filter by the IDs of a customers' default billing address." }),
    ]),
  ),
  default_shipping_address_id: Schema.optionalKey(
    Schema.Union([
      Schema.String.annotate({
        description: "Filter by the ID of a customer's default shipping address.",
      }),
      Schema.Array(
        Schema.String.annotate({ description: "The ID of a customer's default shipping address." }),
      ).annotate({ description: "Filter by the IDs of a customers' default shipping address." }),
    ]),
  ),
  company_name: Schema.optionalKey(
    Schema.Union([
      Schema.String.annotate({ description: "Filter by a customer's company name." }),
      Schema.Array(Schema.String.annotate({ description: 'A company name.' })).annotate({
        description: "Filter by customers' company names.",
      }),
    ]),
  ),
  first_name: Schema.optionalKey(
    Schema.Union([
      Schema.String.annotate({ description: "Filter by a customer's first name." }),
      Schema.Array(Schema.String.annotate({ description: 'A first name.' })).annotate({
        description: "Filter by customers' first names.",
      }),
    ]),
  ),
  last_name: Schema.optionalKey(
    Schema.Union([
      Schema.String.annotate({ description: "Filter by a customer's last name." }),
      Schema.Array(Schema.String.annotate({ description: 'A last name.' })).annotate({
        description: "Filter by customers' last names.",
      }),
    ]),
  ),
  created_by: Schema.optionalKey(
    Schema.Union([
      Schema.String.annotate({
        description:
          'Filter by the ID of a user to retrieve the groups of the customers they created.',
      }),
      Schema.Array(Schema.String.annotate({ description: "A user's ID." })).annotate({
        description:
          'Filter by the ID of users to retrieve the groups of the customers they created.',
      }),
    ]),
  ),
  created_at: Schema.optionalKey(
    Schema.Struct({
      $and: Schema.optionalKey(
        Schema.Array(Schema.Struct({})).annotate({
          description:
            "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
        }),
      ),
      $or: Schema.optionalKey(
        Schema.Array(Schema.Struct({})).annotate({
          description:
            "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
        }),
      ),
      $eq: Schema.optionalKey(
        Schema.Union([
          Schema.String.annotate({ description: 'Filter by an exact match.' }),
          Schema.Array(
            Schema.String.annotate({ description: 'Filter by an exact match.' }),
          ).annotate({ description: 'Filter by exact matches' }),
        ]),
      ),
      $ne: Schema.optionalKey(
        Schema.String.annotate({ description: 'Filter by values not equal to this parameter.' }),
      ),
      $in: Schema.optionalKey(
        Schema.Array(
          Schema.String.annotate({ description: 'Filter by values in this array.' }),
        ).annotate({ description: 'Filter by values in this array.' }),
      ),
      $nin: Schema.optionalKey(
        Schema.Array(
          Schema.String.annotate({ description: 'Filter by values not in this array.' }),
        ).annotate({ description: 'Filter by values not in this array.' }),
      ),
      $not: Schema.optionalKey(
        Schema.Union([
          Schema.String.annotate({
            description: 'Filter by values not matching the conditions in this parameter.',
          }),
          Schema.Struct({}).annotate({
            description: 'Filter by values not matching the conditions in this parameter.',
          }),
          Schema.Array(
            Schema.String.annotate({
              description: 'Filter by values not matching the conditions in this parameter.',
            }),
          ).annotate({
            description: 'Filter by values not matching the conditions in this parameter.',
          }),
        ]),
      ),
      $gt: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Filter by values greater than this parameter. Useful for numbers and dates only.',
        }),
      ),
      $gte: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
        }),
      ),
      $lt: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Filter by values less than this parameter. Useful for numbers and dates only.',
        }),
      ),
      $lte: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
        }),
      ),
      $like: Schema.optionalKey(
        Schema.String.annotate({ description: 'Apply a `like` filter. Useful for strings only.' }),
      ),
      $re: Schema.optionalKey(
        Schema.String.annotate({ description: 'Apply a regex filter. Useful for strings only.' }),
      ),
      $ilike: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
        }),
      ),
      $fulltext: Schema.optionalKey(
        Schema.String.annotate({ description: 'Filter to apply on full-text properties.' }),
      ),
      $overlap: Schema.optionalKey(
        Schema.Array(
          Schema.String.annotate({
            description: 'Filter arrays that have overlapping values with this parameter.',
          }),
        ).annotate({
          description: 'Filter arrays that have overlapping values with this parameter.',
        }),
      ),
      $contains: Schema.optionalKey(
        Schema.Array(
          Schema.String.annotate({
            description: 'Filter arrays that contain some of the values of this parameter.',
          }),
        ).annotate({
          description: 'Filter arrays that contain some of the values of this parameter.',
        }),
      ),
      $contained: Schema.optionalKey(
        Schema.Array(
          Schema.String.annotate({
            description: 'Filter arrays that contain all values of this parameter.',
          }),
        ).annotate({ description: 'Filter arrays that contain all values of this parameter.' }),
      ),
      $exists: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Filter by whether a value for this parameter exists (not `null`).',
        }),
      ),
    }).annotate({ description: "Filter the customer's creation date." }),
  ),
  updated_at: Schema.optionalKey(
    Schema.Struct({
      $and: Schema.optionalKey(
        Schema.Array(Schema.Struct({})).annotate({
          description:
            "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
        }),
      ),
      $or: Schema.optionalKey(
        Schema.Array(Schema.Struct({})).annotate({
          description:
            "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
        }),
      ),
      $eq: Schema.optionalKey(
        Schema.Union([
          Schema.String.annotate({ description: 'Filter by an exact match.' }),
          Schema.Array(
            Schema.String.annotate({ description: 'Filter by an exact match.' }),
          ).annotate({ description: 'Filter by an exact match.' }),
        ]),
      ),
      $ne: Schema.optionalKey(
        Schema.String.annotate({ description: 'Filter by values not equal to this parameter.' }),
      ),
      $in: Schema.optionalKey(
        Schema.Array(
          Schema.String.annotate({ description: 'Filter by values in this array.' }),
        ).annotate({ description: 'Filter by values in this array.' }),
      ),
      $nin: Schema.optionalKey(
        Schema.Array(
          Schema.String.annotate({ description: 'Filter by values not in this array.' }),
        ).annotate({ description: 'Filter by values not in this array.' }),
      ),
      $not: Schema.optionalKey(
        Schema.Union([
          Schema.String.annotate({
            description: 'Filter by values not matching the conditions in this parameter.',
          }),
          Schema.Struct({}).annotate({
            description: 'Filter by values not matching the conditions in this parameter.',
          }),
          Schema.Array(
            Schema.String.annotate({
              description: 'Filter by values not matching the conditions in this parameter.',
            }),
          ).annotate({
            description: 'Filter by values not matching the conditions in this parameter.',
          }),
        ]),
      ),
      $gt: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Filter by values greater than this parameter. Useful for numbers and dates only.',
        }),
      ),
      $gte: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
        }),
      ),
      $lt: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Filter by values less than this parameter. Useful for numbers and dates only.',
        }),
      ),
      $lte: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
        }),
      ),
      $like: Schema.optionalKey(
        Schema.String.annotate({ description: 'Apply a `like` filter. Useful for strings only.' }),
      ),
      $re: Schema.optionalKey(
        Schema.String.annotate({ description: 'Apply a regex filter. Useful for strings only.' }),
      ),
      $ilike: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
        }),
      ),
      $fulltext: Schema.optionalKey(
        Schema.String.annotate({ description: 'Filter to apply on full-text properties.' }),
      ),
      $overlap: Schema.optionalKey(
        Schema.Array(
          Schema.String.annotate({
            description: 'Filter arrays that have overlapping values with this parameter.',
          }),
        ).annotate({
          description: 'Filter arrays that have overlapping values with this parameter.',
        }),
      ),
      $contains: Schema.optionalKey(
        Schema.Array(
          Schema.String.annotate({
            description: 'Filter arrays that contain some of the values of this parameter.',
          }),
        ).annotate({
          description: 'Filter arrays that contain some of the values of this parameter.',
        }),
      ),
      $contained: Schema.optionalKey(
        Schema.Array(
          Schema.String.annotate({
            description: 'Filter arrays that contain all values of this parameter.',
          }),
        ).annotate({ description: 'Filter arrays that contain all values of this parameter.' }),
      ),
      $exists: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Filter by whether a value for this parameter exists (not `null`).',
        }),
      ),
    }).annotate({ description: "Filter the customer's update date." }),
  ),
  deleted_at: Schema.optionalKey(
    Schema.Struct({
      $and: Schema.optionalKey(
        Schema.Array(Schema.Struct({})).annotate({
          description:
            "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
        }),
      ),
      $or: Schema.optionalKey(
        Schema.Array(Schema.Struct({})).annotate({
          description:
            "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
        }),
      ),
      $eq: Schema.optionalKey(
        Schema.Union([
          Schema.String.annotate({ description: 'Filter by an exact match.' }),
          Schema.Array(
            Schema.String.annotate({ description: 'Filter by an exact match.' }),
          ).annotate({ description: 'Filter by an exact match.' }),
        ]),
      ),
      $ne: Schema.optionalKey(
        Schema.String.annotate({ description: 'Filter by values not equal to this parameter.' }),
      ),
      $in: Schema.optionalKey(
        Schema.Array(
          Schema.String.annotate({ description: 'Filter by values in this array.' }),
        ).annotate({ description: 'Filter by values in this array.' }),
      ),
      $nin: Schema.optionalKey(
        Schema.Array(
          Schema.String.annotate({ description: 'Filter by values not in this array.' }),
        ).annotate({ description: 'Filter by values not in this array.' }),
      ),
      $not: Schema.optionalKey(
        Schema.Union([
          Schema.String.annotate({
            description: 'Filter by values not matching the conditions in this parameter.',
          }),
          Schema.Struct({}).annotate({
            description: 'Filter by values not matching the conditions in this parameter.',
          }),
          Schema.Array(
            Schema.String.annotate({
              description: 'Filter by values not matching the conditions in this parameter.',
            }),
          ).annotate({
            description: 'Filter by values not matching the conditions in this parameter.',
          }),
        ]),
      ),
      $gt: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Filter by values greater than this parameter. Useful for numbers and dates only.',
        }),
      ),
      $gte: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
        }),
      ),
      $lt: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Filter by values less than this parameter. Useful for numbers and dates only.',
        }),
      ),
      $lte: Schema.optionalKey(
        Schema.String.annotate({
          description:
            'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
        }),
      ),
      $like: Schema.optionalKey(
        Schema.String.annotate({ description: 'Apply a `like` filter. Useful for strings only.' }),
      ),
      $re: Schema.optionalKey(
        Schema.String.annotate({ description: 'Apply a regex filter. Useful for strings only.' }),
      ),
      $ilike: Schema.optionalKey(
        Schema.String.annotate({
          description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
        }),
      ),
      $fulltext: Schema.optionalKey(
        Schema.String.annotate({ description: 'Filter to apply on full-text properties.' }),
      ),
      $overlap: Schema.optionalKey(
        Schema.Array(
          Schema.String.annotate({
            description: 'Filter arrays that have overlapping values with this parameter.',
          }),
        ).annotate({
          description: 'Filter arrays that have overlapping values with this parameter.',
        }),
      ),
      $contains: Schema.optionalKey(
        Schema.Array(
          Schema.String.annotate({
            description: 'Filter arrays that contain some of the values of this parameter.',
          }),
        ).annotate({
          description: 'Filter arrays that contain some of the values of this parameter.',
        }),
      ),
      $contained: Schema.optionalKey(
        Schema.Array(
          Schema.String.annotate({
            description: 'Filter arrays that contain all values of this parameter.',
          }),
        ).annotate({ description: 'Filter arrays that contain all values of this parameter.' }),
      ),
      $exists: Schema.optionalKey(
        Schema.Boolean.annotate({
          description: 'Filter by whether a value for this parameter exists (not `null`).',
        }),
      ),
    }).annotate({ description: "Filter the customer's deletion date." }),
  ),
})
  .annotate({ description: 'Filters to apply on customers to retrieve their groups.' })
  .annotate({ identifier: 'AdminCustomerInGroupFilters' })

export type AdminCustomerInGroupFilters = Schema.Schema.Type<
  typeof AdminCustomerInGroupFiltersSchema
>

export const AdminCustomerResponseSchema = Schema.Struct({ customer: AdminCustomerSchema })
  .annotate({ description: "The customer's details." })
  .annotate({ identifier: 'AdminCustomerResponse' })

export type AdminCustomerResponse = Schema.Schema.Type<typeof AdminCustomerResponseSchema>

export const AdminDebitStoreCreditAccountParamsSchema = Schema.Struct({
  amount: Schema.Number.annotate({
    description:
      "The amount to debit from the store credit account, in the major currency unit. It's deducted from the customer's store credit balance.",
  }),
  note: Schema.optionalKey(
    Schema.String.annotate({
      description: 'An additional note to add to the store credit transaction.',
    }),
  ),
})
  .annotate({ description: 'The details of debiting a store credit account.' })
  .annotate({ identifier: 'AdminDebitStoreCreditAccountParams' })

export type AdminDebitStoreCreditAccountParams = Schema.Schema.Type<
  typeof AdminDebitStoreCreditAccountParamsSchema
>

export const AdminDeletePaymentCollectionResponseSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The payment collection's ID." }),
  object: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('payment-collection')),
  ).annotate({ description: 'The name of the object that was deleted.' }),
  deleted: Schema.Boolean.annotate({ description: 'Whether the object was deleted.' }),
})
  .annotate({ description: 'The result of deleting the payment collection.' })
  .annotate({ identifier: 'AdminDeletePaymentCollectionResponse' })

export type AdminDeletePaymentCollectionResponse = Schema.Schema.Type<
  typeof AdminDeletePaymentCollectionResponseSchema
>

export const AdminDismissItemsSchema = Schema.Struct({
  items: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        id: Schema.String.annotate({ description: 'The ID of the item in the order.' }),
        quantity: Schema.Number.annotate({ description: "The item's quantity." }),
        internal_note: Schema.optionalKey(
          Schema.String.annotate({ description: 'A note viewed only by admin users.' }),
        ),
      }).annotate({ description: "An item's details." }),
    ).annotate({ description: 'The items details.' }),
  ),
})
  .annotate({ description: 'The items details.' })
  .annotate({ identifier: 'AdminDismissItems' })

export type AdminDismissItems = Schema.Schema.Type<typeof AdminDismissItemsSchema>

export const AdminDraftOrderSchema = Schema.Struct({
  payment_collections: Schema.Array(AdminPaymentCollectionSchema).annotate({
    description: "The draft order's payment collections.",
  }),
  fulfillments: Schema.optionalKey(
    Schema.Array(AdminOrderFulfillmentSchema).annotate({
      description: "The draft order's fulfillments.",
    }),
  ),
  sales_channel: Schema.optionalKey(AdminSalesChannelSchema),
  customer: Schema.optionalKey(AdminCustomerSchema),
  shipping_address: Schema.optionalKey(AdminOrderAddressSchema),
  billing_address: Schema.optionalKey(AdminOrderAddressSchema),
  items: Schema.Array(AdminOrderLineItemSchema).annotate({
    description: "The draft order's items.",
  }),
  shipping_methods: Schema.Array(AdminOrderShippingMethodSchema).annotate({
    description: "The draft order's shipping methods.",
  }),
  status: Schema.String.annotate({ description: "The draft order's status." }),
  currency_code: Schema.String.annotate({
    description: "The draft order's currency code.",
    jsonSchemaExamples: ['usd'],
  }),
  id: Schema.String.annotate({ description: "The draft order's ID." }),
  version: Schema.Number.annotate({ description: "The draft order's version." }),
  region_id: Schema.String.annotate({
    description: 'The ID of the region associated with the draft order.',
  }),
  customer_id: Schema.String.annotate({
    description: 'The ID of the customer that the draft order belongs to.',
  }),
  sales_channel_id: Schema.String.annotate({
    description: 'The ID of the sales channel that the draft order is placed in.',
  }),
  email: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
  ).annotate({ description: 'The customer email associated with the draft order.' }),
  display_id: Schema.optionalKey(
    Schema.Number.annotate({ description: "The draft order's display ID." }),
  ),
  payment_status: Schema.Literals([
    'not_paid',
    'awaiting',
    'authorized',
    'partially_authorized',
    'canceled',
    'captured',
    'partially_captured',
    'partially_refunded',
    'refunded',
    'requires_action',
  ]).annotate({ description: "The draft order's payment status." }),
  fulfillment_status: Schema.Literals([
    'canceled',
    'not_fulfilled',
    'partially_fulfilled',
    'fulfilled',
    'partially_shipped',
    'shipped',
    'partially_delivered',
    'delivered',
  ]).annotate({ description: "The draft order's fulfillment status." }),
  transactions: Schema.optionalKey(
    Schema.Array(BaseOrderTransactionSchema).annotate({
      description: "The draft order's transactions.",
    }),
  ),
  summary: BaseOrderSummarySchema,
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The draft order's metadata, can hold custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/admin#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the draft order was created.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the draft order was updated.' }),
  original_item_total: Schema.Number.annotate({
    description: "The total of the draft order's items including taxes, excluding promotions.",
  }),
  original_item_subtotal: Schema.Number.annotate({
    description: "The total of the draft order's items excluding taxes, including promotions.",
  }),
  original_item_tax_total: Schema.Number.annotate({
    description: "The tax total of the draft order's items excluding promotions.",
  }),
  item_total: Schema.Number.annotate({
    description: "The total of the draft order's items including taxes and promotions.",
  }),
  item_subtotal: Schema.Number.annotate({
    description: "The total of the draft order's items excluding taxes, including promotions.",
  }),
  item_tax_total: Schema.Number.annotate({
    description: "The tax total of the draft order's items including promotions.",
  }),
  original_total: Schema.Number.annotate({
    description: "The draft order's total excluding promotions, including taxes.",
  }),
  original_subtotal: Schema.Number.annotate({
    description: "The draft order's total excluding taxes, including promotions.",
  }),
  original_tax_total: Schema.Number.annotate({
    description: "The draft order's tax total, excluding promotions.",
  }),
  total: Schema.Number.annotate({
    description: "The draft order's total including taxes and promotions.",
  }),
  subtotal: Schema.Number.annotate({
    description: "The draft order's total excluding taxes, including promotions.",
  }),
  tax_total: Schema.Number.annotate({
    description: "The draft order's tax total including promotions.",
  }),
  discount_total: Schema.Number.annotate({
    description: "The draft order's discount or promotions total.",
  }),
  discount_tax_total: Schema.Number.annotate({
    description: "The tax total of draft order's discount or promotion.",
  }),
  gift_card_total: Schema.Number.annotate({ description: "The draft order's gift card total." }),
  gift_card_tax_total: Schema.Number.annotate({
    description: "The tax total of the draft order's gift card.",
  }),
  shipping_total: Schema.Number.annotate({
    description: "The draft order's shipping total including taxes and promotions.",
  }),
  shipping_subtotal: Schema.Number.annotate({
    description: "The draft order's shipping total excluding taxes, including promotions.",
  }),
  shipping_tax_total: Schema.Number.annotate({
    description: "The tax total of the draft order's shipping.",
  }),
  original_shipping_total: Schema.Number.annotate({
    description: "The draft order's shipping total including taxes, excluding promotions.",
  }),
  original_shipping_subtotal: Schema.Number.annotate({
    description: "The draft order's shipping total excluding taxes, including promotions.",
  }),
  original_shipping_tax_total: Schema.Number.annotate({
    description: "The tax total of the draft order's shipping excluding promotions.",
  }),
  region: Schema.optionalKey(AdminRegionSchema),
  credit_lines: Schema.optionalKey(
    Schema.Array(OrderCreditLineSchema).annotate({
      description: "The draft order's credit lines.",
    }),
  ),
  credit_line_total: Schema.Number.annotate({
    description: "The draft order's credit line total.",
  }),
  item_discount_total: Schema.Number.annotate({
    description: "The total discount amount applied on the draft order's items.",
  }),
  shipping_discount_total: Schema.Number.annotate({
    description: "The total discount amount applied on the draft order's shipping.",
  }),
  custom_display_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The custom display ID of the draft order.',
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/resources/commerce-modules/order/custom-display-id',
      },
    }),
  ),
})
  .annotate({ description: "The draft order's details." })
  .annotate({ identifier: 'AdminDraftOrder' })

export type AdminDraftOrder = Schema.Schema.Type<typeof AdminDraftOrderSchema>

export const AdminDraftOrderListResponseSchema = Schema.Struct({
  limit: Schema.Number.annotate({ description: 'The maximum number of items retrieved.' }),
  offset: Schema.Number.annotate({
    description: 'The number of items skipped before retrieving the returned items.',
  }),
  count: Schema.Number.annotate({ description: 'The total count of items available.' }),
  draft_orders: Schema.Array(AdminDraftOrderSchema).annotate({
    description: 'The list of draft orders.',
  }),
  estimate_count: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
      jsonSchemaDeprecated: true,
    }),
  ),
})
  .annotate({ description: 'The list of draft orders with pagination fields.' })
  .annotate({ identifier: 'AdminDraftOrderListResponse' })

export type AdminDraftOrderListResponse = Schema.Schema.Type<
  typeof AdminDraftOrderListResponseSchema
>

export const AdminDraftOrderParamsSchema = Schema.Struct({
  fields: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
    }),
  ),
})
  .annotate({ description: 'The parameters for retrieving draft orders.' })
  .annotate({ identifier: 'AdminDraftOrderParams' })

export type AdminDraftOrderParams = Schema.Schema.Type<typeof AdminDraftOrderParamsSchema>

export const AdminDraftOrderPreviewSchema = Schema.Struct({
  return_requested_total: Schema.Number.annotate({
    description: 'The total of the requested return.',
  }),
  order_change: AdminOrderChangeSchema,
  items: Schema.Array(AdminOrderLinePreviewSchema).annotate({ description: "The order's items." }),
  shipping_methods: Schema.optionalKey(
    Schema.Array(
      (() => {
        const M0 = BaseOrderShippingMethodSchema
        const M1 = Schema.Struct({
          actions: Schema.optionalKey(
            Schema.Array(BaseOrderChangeActionSchema).annotate({
              description: 'The actions applied on the shipping method.',
            }),
          ),
        }).annotate({ description: "The shipping method's details." })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ).annotate({ description: "The order's shipping methods." }),
  ),
  currency_code: Schema.String.annotate({ description: "The order's currency code." }),
  version: Schema.Number.annotate({
    description: "The order's version when this preview is applied.",
  }),
  id: Schema.String.annotate({ description: "The order's ID." }),
  region_id: Schema.String.annotate({ description: "The ID of the order's associated region." }),
  customer_id: Schema.String.annotate({
    description: 'The ID of the customer that placed the order.',
  }),
  sales_channel_id: Schema.String.annotate({
    description: 'The ID of the sales channel that the order was placed in.',
  }),
  email: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
  ).annotate({ description: 'The email of the customer that placed the order.' }),
  display_id: Schema.optionalKey(
    Schema.Number.annotate({ description: "The order's display ID." }),
  ),
  shipping_address: Schema.optionalKey(AdminOrderAddressSchema),
  billing_address: Schema.optionalKey(AdminOrderAddressSchema),
  payment_collections: Schema.Array(AdminPaymentCollectionSchema).annotate({
    description: "The order's payment collections.",
  }),
  payment_status: Schema.Literals([
    'canceled',
    'not_paid',
    'awaiting',
    'authorized',
    'partially_authorized',
    'captured',
    'partially_captured',
    'partially_refunded',
    'refunded',
    'requires_action',
  ]).annotate({ description: "The order's payment status." }),
  fulfillments: Schema.optionalKey(
    Schema.Array(AdminOrderFulfillmentSchema).annotate({
      description: "The order's fulfillments.",
    }),
  ),
  fulfillment_status: Schema.Literals([
    'canceled',
    'not_fulfilled',
    'partially_fulfilled',
    'fulfilled',
    'partially_shipped',
    'shipped',
    'partially_delivered',
    'delivered',
  ]).annotate({ description: "The order's fulfillment status." }),
  transactions: Schema.optionalKey(
    Schema.Array(BaseOrderTransactionSchema).annotate({ description: "The order's transactions." }),
  ),
  summary: BaseOrderSummarySchema,
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The order's metadata, can hold custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/admin#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the order was created.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the order was updated.' }),
  original_item_total: Schema.Number.annotate({
    description: "The total of the order's items including taxes, excluding promotions.",
  }),
  original_item_subtotal: Schema.Number.annotate({
    description: "The total of the order's items excluding taxes, including promotions.",
  }),
  original_item_tax_total: Schema.Number.annotate({
    description: "The tax total of the order's items excluding promotions.",
  }),
  item_total: Schema.Number.annotate({
    description: "The total of the order's items including taxes and promotions.",
  }),
  item_subtotal: Schema.Number.annotate({
    description: "The total of the order's items excluding taxes, including promotions.",
  }),
  item_tax_total: Schema.Number.annotate({
    description: "The tax total of the order's items including promotions.",
  }),
  original_total: Schema.Number.annotate({
    description: "The order's total excluding promotions, including taxes.",
  }),
  original_subtotal: Schema.Number.annotate({
    description: "The order's total excluding taxes, including promotions.",
  }),
  original_tax_total: Schema.Number.annotate({
    description: "The order's tax total, excluding promotions.",
  }),
  total: Schema.Number.annotate({
    description: "The order's total including taxes and promotions.",
  }),
  subtotal: Schema.Number.annotate({
    description: "The order's total excluding taxes, including promotions.",
  }),
  tax_total: Schema.Number.annotate({ description: "The order's tax total including promotions." }),
  discount_total: Schema.Number.annotate({
    description: "The order's discount or promotions total.",
  }),
  discount_tax_total: Schema.Number.annotate({
    description: "The tax total of order's discount or promotion.",
  }),
  gift_card_total: Schema.Number.annotate({ description: "The order's gift card total." }),
  gift_card_tax_total: Schema.Number.annotate({
    description: "The tax total of the order's gift card.",
  }),
  shipping_total: Schema.Number.annotate({
    description: "The order's shipping total including taxes and promotions.",
  }),
  shipping_subtotal: Schema.Number.annotate({
    description: "The order's shipping total excluding taxes, including promotions.",
  }),
  shipping_tax_total: Schema.Number.annotate({
    description: "The tax total of the order's shipping.",
  }),
  original_shipping_total: Schema.Number.annotate({
    description: "The order's shipping total including taxes, excluding promotions.",
  }),
  original_shipping_subtotal: Schema.Number.annotate({
    description: "The order's shipping total excluding taxes, including promotions.",
  }),
  original_shipping_tax_total: Schema.Number.annotate({
    description: "The tax total of the order's shipping excluding promotions.",
  }),
  customer: Schema.optionalKey(AdminCustomerSchema),
  sales_channel: Schema.optionalKey(AdminSalesChannelSchema),
  status: Schema.String.annotate({ description: "The order's status." }),
  region: Schema.optionalKey(AdminRegionSchema),
  credit_lines: Schema.optionalKey(
    Schema.Array(OrderCreditLineSchema).annotate({
      description: "The order preview's credit lines.",
    }),
  ),
  credit_line_total: Schema.Number.annotate({
    description: "The draft order preview's credit line total.",
  }),
  item_discount_total: Schema.Number.annotate({
    description: "The total discount amount applied on the draft order's items.",
  }),
  shipping_discount_total: Schema.Number.annotate({
    description: "The total discount amount applied on the draft order's shipping.",
  }),
  custom_display_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The custom display ID of the draft order.',
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/resources/commerce-modules/order/custom-display-id',
      },
    }),
  ),
})
  .annotate({ description: "The draft order preview's details." })
  .annotate({ identifier: 'AdminDraftOrderPreview' })

export type AdminDraftOrderPreview = Schema.Schema.Type<typeof AdminDraftOrderPreviewSchema>

export const AdminDraftOrderPreviewResponseSchema = Schema.Struct({
  draft_order_preview: AdminDraftOrderPreviewSchema,
})
  .annotate({ description: 'The details of the preview on the draft order.' })
  .annotate({ identifier: 'AdminDraftOrderPreviewResponse' })

export type AdminDraftOrderPreviewResponse = Schema.Schema.Type<
  typeof AdminDraftOrderPreviewResponseSchema
>

export const AdminDraftOrderResponseSchema = Schema.Struct({ draft_order: AdminDraftOrderSchema })
  .annotate({ description: "The draft order's details." })
  .annotate({ identifier: 'AdminDraftOrderResponse' })

export type AdminDraftOrderResponse = Schema.Schema.Type<typeof AdminDraftOrderResponseSchema>

export const AdminEntityInfoSchema = Schema.Struct({
  name: Schema.String.annotate({ description: "The entity's name." }),
  pluralName: Schema.String.annotate({ description: "The entity's plural name." }),
  module: Schema.String.annotate({ description: 'The module the entity belongs to.' }),
  propertyCount: Schema.Number.annotate({
    description: 'The number of properties the entity has.',
  }),
  hasOverrides: Schema.Boolean.annotate({ description: 'Whether the entity has overrides.' }),
})
  .annotate({ description: 'The details of an entity.' })
  .annotate({ identifier: 'AdminEntityInfo' })

export type AdminEntityInfo = Schema.Schema.Type<typeof AdminEntityInfoSchema>

export const AdminEntityListResponseSchema = Schema.Struct({
  entities: Schema.Array(AdminEntityInfoSchema).annotate({ description: 'The list of entities.' }),
})
  .annotate({ description: 'The list of entities in the view.' })
  .annotate({ identifier: 'AdminEntityListResponse' })

export type AdminEntityListResponse = Schema.Schema.Type<typeof AdminEntityListResponseSchema>

export const AdminExchangeAddOutboundShippingSchema = Schema.Struct({
  shipping_option_id: Schema.String.annotate({
    description: 'The ID of the associated shipping option.',
  }),
  custom_amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Set a custom amount for the shipping method.' }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: "The shipping method's description." }),
  ),
  internal_note: Schema.optionalKey(
    Schema.String.annotate({ description: 'A note viewed by admin users only.' }),
  ),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The exchange's metadata, can hold custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/admin#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
})
  .annotate({ description: "The outbound shipping method's details." })
  .annotate({ identifier: 'AdminExchangeAddOutboundShipping' })

export type AdminExchangeAddOutboundShipping = Schema.Schema.Type<
  typeof AdminExchangeAddOutboundShippingSchema
>

export const AdminExchangeDeleteResponseSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The exchange's ID." }),
  object: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('exchange'))).annotate({
    description: 'The name of the deleted object.',
  }),
  deleted: Schema.Boolean.annotate({ description: 'Whether the exchange was deleted.' }),
})
  .annotate({ description: 'The details of deleting an exchange.' })
  .annotate({ identifier: 'AdminExchangeDeleteResponse' })

export type AdminExchangeDeleteResponse = Schema.Schema.Type<
  typeof AdminExchangeDeleteResponseSchema
>

export const AdminExchangeOrderResponseSchema = Schema.Struct({
  order: OrderSchema,
  exchange: AdminExchangeSchema,
})
  .annotate({ description: "The exchange's details." })
  .annotate({ identifier: 'AdminExchangeOrderResponse' })

export type AdminExchangeOrderResponse = Schema.Schema.Type<typeof AdminExchangeOrderResponseSchema>

export const AdminExchangePreviewResponseSchema = Schema.Struct({
  order_preview: AdminOrderPreviewSchema,
  exchange: AdminExchangeSchema,
})
  .annotate({ description: 'A preview of the order once the exchange is applied.' })
  .annotate({ identifier: 'AdminExchangePreviewResponse' })

export type AdminExchangePreviewResponse = Schema.Schema.Type<
  typeof AdminExchangePreviewResponseSchema
>

export const AdminExchangeRequestResponseSchema = Schema.Struct({
  return: AdminReturnSchema,
  order_preview: AdminOrderPreviewSchema,
  exchange: AdminExchangeSchema,
})
  .annotate({ description: 'The details of a requested exchange.' })
  .annotate({ identifier: 'AdminExchangeRequestResponse' })

export type AdminExchangeRequestResponse = Schema.Schema.Type<
  typeof AdminExchangeRequestResponseSchema
>

export const AdminExchangeResponseSchema = Schema.Struct({ exchange: AdminExchangeSchema })
  .annotate({ description: "The exchange's details." })
  .annotate({ identifier: 'AdminExchangeResponse' })

export type AdminExchangeResponse = Schema.Schema.Type<typeof AdminExchangeResponseSchema>

export const AdminExchangeReturnResponseSchema = Schema.Struct({
  order_preview: AdminOrderPreviewSchema,
  return: AdminReturnSchema,
})
  .annotate({ description: "The details of an exchange's return." })
  .annotate({ identifier: 'AdminExchangeReturnResponse' })

export type AdminExchangeReturnResponse = Schema.Schema.Type<
  typeof AdminExchangeReturnResponseSchema
>

export const AdminExchangeUpdateInboundShippingSchema = Schema.Struct({
  custom_amount: Schema.optionalKey(
    Schema.Number.annotate({ description: "The shipping method's custom amount." }),
  ),
  internal_note: Schema.optionalKey(
    Schema.String.annotate({ description: 'A note viewed by admin users only.' }),
  ),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The exchange's metadata, can hold custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/admin#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
})
  .annotate({ description: 'The details of the shipping method to update.' })
  .annotate({ identifier: 'AdminExchangeUpdateInboundShipping' })

export type AdminExchangeUpdateInboundShipping = Schema.Schema.Type<
  typeof AdminExchangeUpdateInboundShippingSchema
>

export const AdminExchangeUpdateOutboundShippingSchema = Schema.Struct({
  custom_amount: Schema.optionalKey(
    Schema.Number.annotate({ description: "The shipping method's custom amount." }),
  ),
  internal_note: Schema.optionalKey(
    Schema.String.annotate({ description: 'A note viewed by admin users only.' }),
  ),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The exchange's metadata, can hold custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/admin#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
})
  .annotate({ description: 'The details of the shipping method to update.' })
  .annotate({ identifier: 'AdminExchangeUpdateOutboundShipping' })

export type AdminExchangeUpdateOutboundShipping = Schema.Schema.Type<
  typeof AdminExchangeUpdateOutboundShippingSchema
>

export const AdminExportCustomerRequestSchema = Schema.Struct({
  format: Schema.optionalKey(
    Schema.Literals(['csv', 'json']).annotate({
      description: 'The format of the exported file. Defaults to `json`.',
    }),
  ),
  batch_size: Schema.optionalKey(
    Schema.Union([
      Schema.String.annotate({
        description:
          'The number of customers to retrieve in each batch while generating the export.',
      }),
      Schema.Number.annotate({
        description:
          'The number of customers to retrieve in each batch while generating the export.',
      }),
    ]),
  ),
})
  .annotate({ description: 'The details of the customer export.' })
  .annotate({ identifier: 'AdminExportCustomerRequest' })

export type AdminExportCustomerRequest = Schema.Schema.Type<typeof AdminExportCustomerRequestSchema>

export const AdminExportCustomerResponseSchema = Schema.Struct({
  transaction_id: Schema.String.annotate({
    description: "The ID of the export customer workflow's transaction.",
  }),
})
  .annotate({ description: "The details of the customer export's workflow execution." })
  .annotate({ identifier: 'AdminExportCustomerResponse' })

export type AdminExportCustomerResponse = Schema.Schema.Type<
  typeof AdminExportCustomerResponseSchema
>

export const AdminExportInventoryItemResponseSchema = Schema.Struct({
  transaction_id: Schema.String.annotate({
    description:
      "The ID of the workflow execution's transaction. Use it to check the status of the export by sending a GET request to `/admin/workflows-executions/export-inventory-items/:transaction-id`",
  }),
})
  .annotate({ description: 'The response for initiating an export inventory items workflow.' })
  .annotate({ identifier: 'AdminExportInventoryItemResponse' })

export type AdminExportInventoryItemResponse = Schema.Schema.Type<
  typeof AdminExportInventoryItemResponseSchema
>

export const AdminExportOrderResponseSchema = Schema.Struct({
  transaction_id: Schema.String.annotate({
    description:
      "The ID of the workflow execution's transaction. Use it to check the status of the export by sending a GET request to `/admin/workflows-executions/export-orders/:transaction-id`",
  }),
})
  .annotate({ description: 'The details of the order export.' })
  .annotate({ identifier: 'AdminExportOrderResponse' })

export type AdminExportOrderResponse = Schema.Schema.Type<typeof AdminExportOrderResponseSchema>

export const AdminExportProductResponseSchema = Schema.Struct({
  transaction_id: Schema.String.annotate({
    description:
      "The ID of the workflow execution's transaction. Use it to check the status of the export by sending a GET request to `/admin/workflows-executions/export-products/:transaction-id`",
  }),
})
  .annotate({ description: 'The details of the product export.' })
  .annotate({ identifier: 'AdminExportProductResponse' })

export type AdminExportProductResponse = Schema.Schema.Type<typeof AdminExportProductResponseSchema>

export const AdminFileSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The file's ID." }),
  url: Schema.String.annotate({ description: "The file's URL." }),
})
  .annotate({ description: "A file's details." })
  .annotate({ identifier: 'AdminFile' })

export type AdminFile = Schema.Schema.Type<typeof AdminFileSchema>

export const AdminFileListResponseSchema = Schema.Struct({
  files: Schema.Array(AdminFileSchema).annotate({ description: 'The list of uploaded files.' }),
})
  .annotate({ description: 'The list of uploaded files.' })
  .annotate({ identifier: 'AdminFileListResponse' })

export type AdminFileListResponse = Schema.Schema.Type<typeof AdminFileListResponseSchema>

export const AdminFileResponseSchema = Schema.Struct({ file: AdminFileSchema })
  .annotate({ description: "A file's details." })
  .annotate({ identifier: 'AdminFileResponse' })

export type AdminFileResponse = Schema.Schema.Type<typeof AdminFileResponseSchema>

export const AdminFulfillmentProviderSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The provider's ID." }),
  is_enabled: Schema.Boolean.annotate({ description: "The provider's is enabled." }),
})
  .annotate({ description: "The fulfillment provider's details." })
  .annotate({ identifier: 'AdminFulfillmentProvider' })

export type AdminFulfillmentProvider = Schema.Schema.Type<typeof AdminFulfillmentProviderSchema>

export const AdminFulfillmentAddressSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The address's ID." }),
  fulfillment_id: Schema.String.annotate({
    description: 'The ID of the fulfillment that the address belongs to.',
  }),
  company: Schema.String.annotate({ description: "The address's company." }),
  first_name: Schema.String.annotate({ description: "The address's first name." }),
  last_name: Schema.String.annotate({ description: "The address's last name." }),
  address_1: Schema.String.annotate({ description: "The address's first line." }),
  address_2: Schema.String.annotate({ description: "The address's second line." }),
  city: Schema.String.annotate({ description: "The address's city." }),
  country_code: Schema.String.annotate({ description: "The address's country code." }),
  province: Schema.String.annotate({
    description: "The address's lower-case ISO 3166-2 province code.",
    jsonSchemaExamples: ['us-ca'],
    jsonSchemaExternalDocs: {
      url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
      description: 'Learn more about ISO 3166-2',
    },
  }),
  postal_code: Schema.String.annotate({ description: "The address's postal code." }),
  phone: Schema.String.annotate({ description: "The address's phone." }),
  metadata: Schema.Struct({}).annotate({
    description: "The address's metadata, can hold custom key-value pairs.",
    jsonSchemaExternalDocs: {
      url: 'https://docs.medusajs.com/api/admin#manage-metadata',
      description: 'Learn how to manage metadata',
    },
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the address was created.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the address was updated.' }),
  deleted_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the address was deleted.' }),
})
  .annotate({ description: "An address's details." })
  .annotate({ identifier: 'AdminFulfillmentAddress' })

export type AdminFulfillmentAddress = Schema.Schema.Type<typeof AdminFulfillmentAddressSchema>

export const AdminFulfillmentItemSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The item's ID." }),
  title: Schema.String.annotate({ description: "The item's title." }),
  quantity: Schema.Number.annotate({ description: "The item's quantity to be fulfilled." }),
  sku: Schema.String.annotate({ description: "The item's SKU." }),
  barcode: Schema.String.annotate({ description: "The item's barcode." }),
  line_item_id: Schema.String.annotate({
    description: "The ID of the order's line item to be fulfilled.",
  }),
  inventory_item_id: Schema.String.annotate({
    description: 'The ID of the inventory item of the underlying product variant.',
  }),
  fulfillment_id: Schema.String.annotate({
    description: 'The ID of the fulfillment the item belongs to.',
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the item was created.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the item was updated.' }),
  deleted_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the item was deleted.' }),
})
  .annotate({ description: "The details of a fulfillment's item." })
  .annotate({ identifier: 'AdminFulfillmentItem' })

export type AdminFulfillmentItem = Schema.Schema.Type<typeof AdminFulfillmentItemSchema>

export const AdminFulfillmentLabelSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The label's ID." }),
  tracking_number: Schema.String.annotate({ description: "The label's tracking number." }),
  tracking_url: Schema.String.annotate({ description: "The label's tracking URL." }),
  label_url: Schema.String.annotate({ description: "The label's URL." }),
  fulfillment_id: Schema.String.annotate({
    description: 'The ID of the fulfillment the label is associated with.',
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the label was created.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the label was updated.' }),
  deleted_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the label was deleted.' }),
})
  .annotate({ description: "The details of a fulfillmet's shipment label." })
  .annotate({ identifier: 'AdminFulfillmentLabel' })

export type AdminFulfillmentLabel = Schema.Schema.Type<typeof AdminFulfillmentLabelSchema>

export const AdminFulfillmentSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The fulfillment's ID." }),
  location_id: Schema.String.annotate({
    description: "The ID of the location the fulfillment's items are shipped from.",
  }),
  provider_id: Schema.String.annotate({
    description: 'The ID of the fulfillment provider handling this fulfillment.',
  }),
  shipping_option_id: Schema.String.annotate({
    description: 'The ID of the shipping option this fulfillment is created for.',
  }),
  provider: AdminFulfillmentProviderSchema,
  delivery_address: AdminFulfillmentAddressSchema,
  items: Schema.Array(AdminFulfillmentItemSchema).annotate({
    description: "The fulfillment's items.",
  }),
  labels: Schema.Array(AdminFulfillmentLabelSchema).annotate({
    description: "The fulfillment's shipment labels.",
  }),
  packed_at: Schema.String.annotate({ description: 'The date the fulfillment was packed at.' }),
  shipped_at: Schema.String.annotate({ description: 'The date the fulfillment was shipped at.' }),
  delivered_at: Schema.String.annotate({
    description: 'The date the fulfillment was delivered at.',
  }),
  canceled_at: Schema.String.annotate({ description: 'The date the fulfillment was canceled at.' }),
  data: Schema.Struct({}).annotate({
    description:
      "The fulfillment's data, useful for the third-party provider handling the fulfillment.",
    jsonSchemaExternalDocs: {
      url: 'https://docs.medusajs.com/resources/commerce-modules/fulfillment/shipping-option#data-property',
    },
  }),
  metadata: Schema.Struct({}).annotate({
    description: "The fulfillment's metadata, can hold custom key-value pairs.",
    jsonSchemaExternalDocs: {
      url: 'https://docs.medusajs.com/api/admin#manage-metadata',
      description: 'Learn how to manage metadata',
    },
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the fulfillment was created at.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the fulfillment was updated at.' }),
  deleted_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the fulfillment was deleted at.' }),
})
  .annotate({ description: "The fulfillment's details." })
  .annotate({ identifier: 'AdminFulfillment' })

export type AdminFulfillment = Schema.Schema.Type<typeof AdminFulfillmentSchema>

export const AdminFulfillmentProviderListResponseSchema = Schema.Struct({
  limit: Schema.Number.annotate({ description: 'The maximum number of items returned.' }),
  offset: Schema.Number.annotate({
    description: 'The number of items skipped before retrieving the returned items.',
  }),
  count: Schema.Number.annotate({ description: 'The total count of items.' }),
  fulfillment_providers: Schema.Array(AdminFulfillmentProviderSchema).annotate({
    description: 'The list of fulfillment providers.',
  }),
  estimate_count: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
      jsonSchemaDeprecated: true,
    }),
  ),
})
  .annotate({ description: 'The paginated list of fulfillment providers.' })
  .annotate({ identifier: 'AdminFulfillmentProviderListResponse' })

export type AdminFulfillmentProviderListResponse = Schema.Schema.Type<
  typeof AdminFulfillmentProviderListResponseSchema
>

export const AdminFulfillmentProviderOptionSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The fulfillment option's ID." }),
  is_return: Schema.Boolean.annotate({
    description: 'Whether the fulfillment option is used for returns.',
  }),
})
  .annotate({ description: "The fulfillment option's details." })
  .annotate({ identifier: 'AdminFulfillmentProviderOption' })

export type AdminFulfillmentProviderOption = Schema.Schema.Type<
  typeof AdminFulfillmentProviderOptionSchema
>

export const AdminFulfillmentProviderOptionsListResponseSchema = Schema.Struct({
  limit: Schema.Number.annotate({ description: 'The maximum number of items returned.' }),
  offset: Schema.Number.annotate({
    description: 'The number of items skipped before retrieving the returned items.',
  }),
  count: Schema.Number.annotate({ description: 'The total number of items.' }),
  fulfillment_options: Schema.Array(AdminFulfillmentProviderOptionSchema).annotate({
    description: 'The list of fulfillment options.',
  }),
  estimate_count: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
      jsonSchemaDeprecated: true,
    }),
  ),
})
  .annotate({ description: 'The paginated list of fulfillment options.' })
  .annotate({ identifier: 'AdminFulfillmentProviderOptionsListResponse' })

export type AdminFulfillmentProviderOptionsListResponse = Schema.Schema.Type<
  typeof AdminFulfillmentProviderOptionsListResponseSchema
>

export const AdminFulfillmentResponseSchema = Schema.Struct({ fulfillment: AdminFulfillmentSchema })
  .annotate({ description: "A fulfillment's details." })
  .annotate({ identifier: 'AdminFulfillmentResponse' })

export type AdminFulfillmentResponse = Schema.Schema.Type<typeof AdminFulfillmentResponseSchema>

export const AdminStockLocationAddressSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The address's ID." }),
  address_1: Schema.String.annotate({ description: "The address's first line." }),
  address_2: Schema.String.annotate({ description: "The address's second line." }),
  company: Schema.String.annotate({ description: "The address's company." }),
  country_code: Schema.String.annotate({
    description: "The address's country code.",
    jsonSchemaExamples: ['us'],
  }),
  city: Schema.String.annotate({ description: "The address's city." }),
  phone: Schema.String.annotate({ description: "The address's phone." }),
  postal_code: Schema.String.annotate({ description: "The address's postal code." }),
  province: Schema.String.annotate({
    description: "The address's lower-case ISO 3166-2 province code.",
    jsonSchemaExamples: ['us-ca'],
    jsonSchemaExternalDocs: {
      url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
      description: 'Learn more about ISO 3166-2',
    },
  }),
  metadata: Schema.Struct({}).annotate({ description: "The address's metadata." }),
})
  .annotate({ description: 'The details of the stock location address.' })
  .annotate({ identifier: 'AdminStockLocationAddress' })

export type AdminStockLocationAddress = Schema.Schema.Type<typeof AdminStockLocationAddressSchema>

export const AdminStockLocationSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The location's ID." }),
  name: Schema.String.annotate({ description: "The location's name." }),
  address_id: Schema.String.annotate({ description: 'The ID of the associated address.' }),
  address: Schema.optionalKey(AdminStockLocationAddressSchema),
  sales_channels: Schema.optionalKey(
    Schema.Array(AdminSalesChannelSchema).annotate({
      description: 'The sales channels associated with the location.',
    }),
  ),
  fulfillment_providers: Schema.optionalKey(
    Schema.Array(AdminFulfillmentProviderSchema).annotate({
      description: 'The fulfillment providers associated with the location.',
    }),
  ),
  fulfillment_sets: Schema.optionalKey(
    Schema.Array(Schema.Struct({})).annotate({
      description: 'The fulfillment sets associated with the location.',
    }),
  ),
  metadata: Schema.Struct({}).annotate({ description: 'Key-value pairs of custom data.' }),
})
  .annotate({ description: "The stock location's details." })
  .annotate({ identifier: 'AdminStockLocation' })

export type AdminStockLocation = Schema.Schema.Type<typeof AdminStockLocationSchema>

export const AdminGeoZoneSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The geo zone's ID." }),
  type: Schema.Literals(['country', 'province', 'city', 'zip']).annotate({
    description: "The geo zone's type.",
  }),
  country_code: Schema.String.annotate({ description: "The geo zone's country code." }),
  province_code: Schema.String.annotate({
    description: "The geo zone's lower-case ISO 3166-2 province code.",
    jsonSchemaExamples: ['us-ca'],
    jsonSchemaExternalDocs: {
      url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
      description: 'Learn more about ISO 3166-2',
    },
  }),
  city: Schema.String.annotate({ description: "The geo zone's city." }),
  postal_expression: Schema.Struct({}).annotate({
    description: "The geo zone's postal expression.",
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: "The geo zone's created at." }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: "The geo zone's updated at." }),
  deleted_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: "The geo zone's deleted at." }),
})
  .annotate({ description: "The geo zone's geo zones." })
  .annotate({ identifier: 'AdminGeoZone' })

export type AdminGeoZone = Schema.Schema.Type<typeof AdminGeoZoneSchema>

export const AdminShippingOptionTypeSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The shipping option's ID." }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the shipping option was created.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the shipping option was updated.' }),
  deleted_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the shipping option was deleted.' }),
  label: Schema.String.annotate({ description: "The type's label." }),
  description: Schema.String.annotate({ description: "The type's description." }),
  code: Schema.String.annotate({ description: "The type's code." }),
  shipping_option_id: Schema.String.annotate({ description: "The type's shipping option id." }),
})
  .annotate({ description: "The shipping option's details." })
  .annotate({ identifier: 'AdminShippingOptionType' })

export type AdminShippingOptionType = Schema.Schema.Type<typeof AdminShippingOptionTypeSchema>

export const AdminShippingOptionRuleSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The shipping option rule's ID." }),
  attribute: Schema.String.annotate({
    description: "The shipping option rule's attribute.",
    jsonSchemaExamples: ['is_return'],
  }),
  operator: Schema.Literals(['gt', 'lt', 'eq', 'ne', 'in', 'lte', 'gte', 'nin']).annotate({
    description: "The rule's operator.",
  }),
  value: Schema.Union([
    Schema.String.annotate({
      description: "The shipping option rule's value.",
      jsonSchemaExamples: ['true'],
    }),
    Schema.Array(
      Schema.String.annotate({
        description: 'A value of the shipping option rule.',
        jsonSchemaExamples: ['true'],
      }),
    ).annotate({ description: "The shipping option rule's values." }),
  ]),
  shipping_option_id: Schema.String.annotate({
    description: 'The ID of the shipping option this rule is for.',
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the shipping option rule was created.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the shipping option rule was updated.' }),
  deleted_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the shipping option rule was deleted.' }),
})
  .annotate({ description: "The shipping option rule's details." })
  .annotate({ identifier: 'AdminShippingOptionRule' })

export type AdminShippingOptionRule = Schema.Schema.Type<typeof AdminShippingOptionRuleSchema>

export const AdminShippingOptionPriceRuleSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The price rule's ID." }),
  value: Schema.Union([
    Schema.String.annotate({ description: "The price rule's value." }),
    Schema.Number.annotate({ description: "The price rule's value." }),
  ]).annotate({ description: "The price rule's value." }),
  operator: Schema.Literals(['gt', 'lt', 'eq', 'ne', 'in', 'lte', 'gte', 'nin']).annotate({
    description: "The price rule's operator.",
  }),
  attribute: Schema.String.annotate({ description: "The price rule's attribute." }),
  price_id: Schema.String.annotate({ description: 'The ID of the price this rule applies to.' }),
  priority: Schema.Number.annotate({ description: "The price rule's priority." }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the price rule was created.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the price rule was updated.' }),
  deleted_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the price rule was deleted.' }),
})
  .annotate({ description: "The details of a shipping option price's rule." })
  .annotate({ identifier: 'AdminShippingOptionPriceRule' })

export type AdminShippingOptionPriceRule = Schema.Schema.Type<
  typeof AdminShippingOptionPriceRuleSchema
>

export const AdminShippingOptionPriceSchema = Schema.Struct({
  price_rules: Schema.Array(AdminShippingOptionPriceRuleSchema).annotate({
    description: "The price's rules.",
  }),
  rules_count: Schema.Number.annotate({ description: 'The number of rules the price has.' }),
  id: Schema.String.annotate({ description: "The price's ID." }),
  title: Schema.String.annotate({ description: "The price's title." }),
  currency_code: Schema.String.annotate({
    description: "The price's currency code.",
    jsonSchemaExamples: ['usd'],
  }),
  amount: Schema.Number.annotate({ description: "The price's amount." }),
  raw_amount: Schema.Struct({}).annotate({ description: "The price's raw amount." }),
  min_quantity: Schema.Number.annotate({
    description: 'The minimum quantity required in the cart for this price to apply.',
  }),
  max_quantity: Schema.Number.annotate({
    description:
      "The maximum quantity that the cart's items must not surpass for this price to apply.",
  }),
  price_set_id: Schema.String.annotate({
    description: 'The ID of the price set this price belongs to.',
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the price was created.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the price was updated.' }),
  deleted_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the price was deleted.' }),
})
  .annotate({ description: "The details of the shipping option's price." })
  .annotate({ identifier: 'AdminShippingOptionPrice' })

export type AdminShippingOptionPrice = Schema.Schema.Type<typeof AdminShippingOptionPriceSchema>

export const AdminShippingOptionSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The shipping option's ID." }),
  name: Schema.String.annotate({ description: "The shipping option's name." }),
  price_type: Schema.Literals(['calculated', 'flat']).annotate({
    description:
      "The shipping option's price type. If it's `flat`, the price is fixed and is set in the `prices` property. If it's `calculated`, the price is calculated on checkout by the associated fulfillment provider.",
  }),
  service_zone_id: Schema.String.annotate({
    description: 'The ID of the service zone this option belongs to.',
  }),
  service_zone: Schema.Struct({}),
  provider_id: Schema.String.annotate({
    description: 'The ID of the provider handling fulfillments created from this shipping option.',
  }),
  provider: AdminFulfillmentProviderSchema,
  shipping_option_type_id: Schema.String.annotate({
    description: 'The ID of the associated shipping option type.',
  }),
  type: AdminShippingOptionTypeSchema,
  shipping_profile_id: Schema.String.annotate({
    description: 'The ID of the associated shipping profile.',
  }),
  shipping_profile: AdminShippingProfileSchema,
  rules: Schema.Array(AdminShippingOptionRuleSchema).annotate({
    description: "The shipping option's rules.",
  }),
  prices: Schema.Array(AdminShippingOptionPriceSchema).annotate({
    description:
      "The shipping option's prices. If the `price_type` is `calculated`, this array will be empty since the price is calculated by the fulfillment provider during checkout.",
  }),
  data: Schema.Struct({}).annotate({
    description:
      "The shipping option's data, useful for the fulfillment provider handling fulfillments created from this option.",
    jsonSchemaExternalDocs: {
      url: 'https://docs.medusajs.com/resources/commerce-modules/fulfillment/shipping-option#data-property',
    },
  }),
  metadata: Schema.Struct({}).annotate({
    description: "The shipping option's metadata, can hold custom key-value pairs.",
    jsonSchemaExternalDocs: {
      url: 'https://docs.medusajs.com/api/admin#manage-metadata',
      description: 'Learn how to manage metadata',
    },
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the shipping option was created.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the shipping option was updated.' }),
  deleted_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the shipping option was deleted.' }),
})
  .annotate({ description: "The shipping option's details." })
  .annotate({ identifier: 'AdminShippingOption' })

export type AdminShippingOption = Schema.Schema.Type<typeof AdminShippingOptionSchema>

export const AdminServiceZoneSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The service zone's ID." }),
  name: Schema.String.annotate({ description: "The service zone's name." }),
  fulfillment_set_id: Schema.String.annotate({
    description: "The service zone's fulfillment set id.",
  }),
  fulfillment_set: Schema.Struct({}),
  geo_zones: Schema.Array(AdminGeoZoneSchema).annotate({
    description: "The service zone's geo zones.",
  }),
  shipping_options: Schema.Array(AdminShippingOptionSchema).annotate({
    description: "The service zone's shipping options.",
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: "The service zone's created at." }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: "The service zone's updated at." }),
  deleted_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: "The service zone's deleted at." }),
})
  .annotate({ description: "The shipping option's service zone." })
  .annotate({ identifier: 'AdminServiceZone' })

export type AdminServiceZone = Schema.Schema.Type<typeof AdminServiceZoneSchema>

export const AdminFulfillmentSetSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The fulfillment set's ID." }),
  name: Schema.String.annotate({ description: "The fulfillment set's name." }),
  type: Schema.String.annotate({ description: "The fulfillment set's type." }),
  location: AdminStockLocationSchema,
  service_zones: Schema.Array(AdminServiceZoneSchema).annotate({
    description: "The fulfillment set's service zones.",
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: "The fulfillment set's created at." }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: "The fulfillment set's updated at." }),
  deleted_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: "The fulfillment set's deleted at." }),
})
  .annotate({ description: "The service zone's fulfillment set." })
  .annotate({ identifier: 'AdminFulfillmentSet' })

export type AdminFulfillmentSet = Schema.Schema.Type<typeof AdminFulfillmentSetSchema>

export const AdminFulfillmentSetDeleteResponseSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The fulfillment set's ID." }),
  object: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('fulfillment_set')),
  ).annotate({ description: 'The name of the deleted object.' }),
  deleted: Schema.Boolean.annotate({ description: 'Whether the fulfillment set was deleted.' }),
})
  .annotate({ description: 'The deletion details.' })
  .annotate({ identifier: 'AdminFulfillmentSetDeleteResponse' })

export type AdminFulfillmentSetDeleteResponse = Schema.Schema.Type<
  typeof AdminFulfillmentSetDeleteResponseSchema
>

export const AdminFulfillmentSetResponseSchema = Schema.Struct({
  fulfillment_set: AdminFulfillmentSetSchema,
})
  .annotate({ description: "The fulfillment set's details." })
  .annotate({ identifier: 'AdminFulfillmentSetResponse' })

export type AdminFulfillmentSetResponse = Schema.Schema.Type<
  typeof AdminFulfillmentSetResponseSchema
>

export const AdminGetInviteAcceptParamsSchema = Schema.Struct({
  email: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    ).annotate({ description: "The invite's email." }),
  ),
  first_name: Schema.optionalKey(
    Schema.String.annotate({ description: "The invited user's first name." }),
  ),
  last_name: Schema.optionalKey(
    Schema.String.annotate({ description: "The invited user's last name." }),
  ),
})
  .annotate({ description: 'The details of the user to be created.' })
  .annotate({ identifier: 'AdminGetInviteAcceptParams' })

export type AdminGetInviteAcceptParams = Schema.Schema.Type<typeof AdminGetInviteAcceptParamsSchema>

export const AdminGiftCardSchema = Schema.Struct({
  line_item: AdminOrderLineItemSchema,
  customer: AdminCustomerSchema,
  id: Schema.String.annotate({ description: "The gift card's ID." }),
  code: Schema.String.annotate({ description: "The gift card's code." }),
  status: Schema.Literals(['pending', 'redeemed']).annotate({
    description: "The gift card's status.",
  }),
  value: Schema.Number.annotate({ description: "The gift card's amount." }),
  currency_code: Schema.String.annotate({
    description: "The gift card's currency code.",
    jsonSchemaExamples: ['usd'],
  }),
  customer_id: Schema.String.annotate({
    description: 'The ID of the customer associated with the gift card.',
  }),
  reference_id: Schema.String.annotate({ description: "The gift card's reference ID." }),
  note: Schema.String.annotate({ description: "The gift card's note." }),
  reference: Schema.String.annotate({ description: "The gift card's reference." }),
  expires_at: Schema.String.annotate({ description: 'The date the gift card expires at.' }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the gift card was created at.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the gift card was updated at.' }),
})
  .annotate({ description: "The gift card's details." })
  .annotate({ identifier: 'AdminGiftCard' })

export type AdminGiftCard = Schema.Schema.Type<typeof AdminGiftCardSchema>

export const AdminGiftCardResponseSchema = Schema.Struct({ gift_card: AdminGiftCardSchema })
  .annotate({ description: "The gift card's details." })
  .annotate({ identifier: 'AdminGiftCardResponse' })

export type AdminGiftCardResponse = Schema.Schema.Type<typeof AdminGiftCardResponseSchema>

export const AdminGiftCardsResponseSchema = Schema.Struct({
  limit: Schema.Number.annotate({ description: 'The maximum number of gift cards to return.' }),
  offset: Schema.Number.annotate({
    description: 'The number of gift cards to skip before retrieving the results.',
  }),
  count: Schema.Number.annotate({ description: 'The total number of gift cards available.' }),
  gift_cards: Schema.Array(AdminGiftCardSchema).annotate({
    description: 'The list of gift cards.',
  }),
  estimate_count: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The gift card's estimate count.",
      jsonSchemaDeprecated: true,
    }),
  ),
})
  .annotate({ description: 'The paginated list of gift cards.' })
  .annotate({ identifier: 'AdminGiftCardsResponse' })

export type AdminGiftCardsResponse = Schema.Schema.Type<typeof AdminGiftCardsResponseSchema>

export const AdminImportProductRequestSchema = Schema.Struct({
  file: Schema.Struct({}).annotate({
    description: 'A File to upload.',
    jsonSchemaExternalDocs: {
      url: 'https://developer.mozilla.org/en-US/docs/Web/API/File',
      description: 'Learn more about the File API',
    },
  }),
})
  .annotate({ description: "The import's details." })
  .annotate({ identifier: 'AdminImportProductRequest' })

export type AdminImportProductRequest = Schema.Schema.Type<typeof AdminImportProductRequestSchema>

export const AdminImportProductResponseSchema = Schema.Struct({
  transaction_id: Schema.String.annotate({
    description:
      "The ID of the workflow execution's transaction. This is useful to confirm the import using the `/admin/products/:transaction-id/import` API route.",
  }),
  summary: Schema.Struct({
    toCreate: Schema.Number.annotate({
      description: 'The number of products that will be created by this import.',
    }),
    toUpdate: Schema.Number.annotate({
      description: 'The number of products that will be updated by this import.',
    }),
  }).annotate({ description: "The import's summary." }),
})
  .annotate({ description: "The import process's details." })
  .annotate({ identifier: 'AdminImportProductResponse' })

export type AdminImportProductResponse = Schema.Schema.Type<typeof AdminImportProductResponseSchema>

export const AdminImportProductsSchema = Schema.Struct({
  file_key: Schema.String.annotate({
    description: 'The name of the file as stored in the configured File Module Provider.',
  }),
  originalname: Schema.String.annotate({ description: "The file's original name." }),
  extension: Schema.String.annotate({
    description: "The file's extension.",
    jsonSchemaExamples: ['csv'],
  }),
  size: Schema.Number.annotate({ description: "The file's size in bytes." }),
  mime_type: Schema.String.annotate({
    description: "The file's mime type.",
    jsonSchemaExamples: ['text/csv'],
  }),
})
  .annotate({ description: "The details of the product's import file." })
  .annotate({ identifier: 'AdminImportProducts' })

export type AdminImportProducts = Schema.Schema.Type<typeof AdminImportProductsSchema>

export const IndexInfoSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The index's ID." }),
  entity: Schema.String.annotate({ description: "The index's entity." }),
  status: Schema.Literals(['pending', 'error', 'done', 'processing']).annotate({
    description: "The index's syncing or ingesting status.",
  }),
  fields: Schema.Array(Schema.String.annotate({ description: "The index's fields." })).annotate({
    description: "The index's fields.",
  }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the index was last updated.' }),
  last_synced_key: Schema.String.annotate({ description: 'The key of the last index sync.' }),
})
  .annotate({ description: "The index's metadata information." })
  .annotate({ identifier: 'IndexInfo' })

export type IndexInfo = Schema.Schema.Type<typeof IndexInfoSchema>

export const AdminIndexDetailsResponseSchema = Schema.Struct({
  metadata: Schema.Array(IndexInfoSchema).annotate({ description: "The index's metadata." }),
})
  .annotate({ description: "The index's metadata details." })
  .annotate({ identifier: 'AdminIndexDetailsResponse' })

export type AdminIndexDetailsResponse = Schema.Schema.Type<typeof AdminIndexDetailsResponseSchema>

export const AdminIndexSyncPayloadSchema = Schema.Struct({
  strategy: Schema.Literals(['full', 'reset']).annotate({
    description:
      'The syncing strategy. `full` indicates a full reindex, while `reset` truncates tables and performs a fresh sync.',
  }),
})
  .annotate({ description: 'The details of the index sync.' })
  .annotate({ identifier: 'AdminIndexSyncPayload' })

export type AdminIndexSyncPayload = Schema.Schema.Type<typeof AdminIndexSyncPayloadSchema>

export const AdminInitializePaymentSessionSchema = Schema.Struct({
  provider_id: Schema.String.annotate({
    description: 'The ID of the payment provider to initialize the session with.',
    jsonSchemaExamples: ['pp_stripe_stripe'],
  }),
  data: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'Any data necessary for the payment provider to process the payment.',
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/resources/commerce-modules/payment/payment-session#data-property',
        description: "Learn more about the payment session's data property",
      },
    }),
  ),
})
  .annotate({
    description: 'The details of the payment session to initialize in the payment collection.',
  })
  .annotate({ identifier: 'AdminInitializePaymentSession' })

export type AdminInitializePaymentSession = Schema.Schema.Type<
  typeof AdminInitializePaymentSessionSchema
>

export const AdminInitiateReceiveReturnSchema = Schema.Struct({
  internal_note: Schema.optionalKey(
    Schema.String.annotate({ description: 'A note viewed only by admin users.' }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: "The return's description." }),
  ),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The return's metadata, can hold custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/admin#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
})
  .annotate({ description: 'The return receival details.' })
  .annotate({ identifier: 'AdminInitiateReceiveReturn' })

export type AdminInitiateReceiveReturn = Schema.Schema.Type<typeof AdminInitiateReceiveReturnSchema>

export const AdminInitiateReturnRequestSchema = Schema.Struct({
  order_id: Schema.String.annotate({ description: 'The ID of the order the return belongs to.' }),
  location_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the location the items are returned to.' }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: "The return's description." }),
  ),
  internal_note: Schema.optionalKey(
    Schema.String.annotate({ description: 'A note viewed only by admin users.' }),
  ),
  no_notification: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether to send the customer a notification about the created return.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The return's metadata, can hold custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/admin#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
})
  .annotate({ description: "The return's details." })
  .annotate({ identifier: 'AdminInitiateReturnRequest' })

export type AdminInitiateReturnRequest = Schema.Schema.Type<typeof AdminInitiateReturnRequestSchema>

export const AdminInventoryItemResponseSchema = Schema.Struct({
  inventory_item: AdminInventoryItemSchema,
})
  .annotate({ description: "The inventory item's details." })
  .annotate({ identifier: 'AdminInventoryItemResponse' })

export type AdminInventoryItemResponse = Schema.Schema.Type<typeof AdminInventoryItemResponseSchema>

export const AdminRbacPolicySchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The policy's ID." }),
  key: Schema.String.annotate({ description: "The policy's key." }),
  resource: Schema.String.annotate({
    description: 'The resource that the policy applies to.',
    jsonSchemaExamples: ['product'],
  }),
  operation: Schema.String.annotate({
    description: 'The operation that the policy allows or denies.',
    jsonSchemaExamples: ['create'],
  }),
  name: Schema.String.annotate({ description: "The policy's name. Used for display purposes." }),
  description: Schema.String.annotate({ description: "The policy's description." }),
  metadata: Schema.Struct({}).annotate({
    description: 'Key-value pairs that hold additional information about the policy.',
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the policy was created.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the policy was last updated.' }),
  deleted_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the policy was deleted.' }),
})
  .annotate({ description: 'The details of an RBAC policy.' })
  .annotate({ identifier: 'AdminRbacPolicy' })

export type AdminRbacPolicy = Schema.Schema.Type<typeof AdminRbacPolicySchema>

export const AdminRbacRoleSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'The ID of the RBAC role.' }),
  name: Schema.String.annotate({ description: 'The name of the RBAC role.' }),
  description: Schema.String.annotate({ description: 'The description of the RBAC role.' }),
  metadata: Schema.Struct({}).annotate({
    description: 'Key-value pairs that hold additional information about the RBAC role.',
  }),
  policies: Schema.optionalKey(
    Schema.Array(AdminRbacPolicySchema).annotate({ description: "The RBAC role's policies." }),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the RBAC role was created.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the RBAC role was last updated.' }),
  deleted_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the RBAC role was deleted.' }),
  scope: Schema.optionalKey(
    Schema.Struct({
      type: Schema.String.annotate({
        description: "The type of the scope's entity, such as `organization`.",
      }),
      id: Schema.String.annotate({
        description: "The ID of the scope's entity, such as `org_123`.",
      }),
    }).annotate({ description: 'The scope the role is constrained to, if any.' }),
  ),
})
  .annotate({ description: 'The details of an RBAC role.' })
  .annotate({ identifier: 'AdminRbacRole' })

export type AdminRbacRole = Schema.Schema.Type<typeof AdminRbacRoleSchema>

export const AdminInviteSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The invite's ID." }),
  email: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
  ).annotate({ description: "The invite's email." }),
  accepted: Schema.Boolean.annotate({ description: 'Whether the invite has been accepted.' }),
  token: Schema.optionalKey(Schema.String.annotate({ description: "The invite's token." })),
  expires_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: "The invite's expiry date." }),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The invite's metadata, can hold custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/admin#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the invite was created.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the invite was updated.' }),
  rbac_roles: Schema.optionalKey(
    Schema.Array(AdminRbacRoleSchema).annotate({ description: 'The roles of the invited user.' }),
  ),
})
  .annotate({ description: "The invite's details." })
  .annotate({ identifier: 'AdminInvite' })

export type AdminInvite = Schema.Schema.Type<typeof AdminInviteSchema>

export const AdminInviteResponseSchema = Schema.Struct({ invite: AdminInviteSchema })
  .annotate({ description: "The invite's details." })
  .annotate({ identifier: 'AdminInviteResponse' })

export type AdminInviteResponse = Schema.Schema.Type<typeof AdminInviteResponseSchema>

export const AdminLayoutConfigurationSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The layout configuration's ID." }),
  zone: Schema.String.annotate({ description: "The layout configuration's zone." }),
  user_id: Schema.String.annotate({
    description: 'The ID of the user who created the layout configuration.',
  }),
  is_system_default: Schema.Boolean.annotate({
    description: 'Whether the layout configuration is a system default.',
  }),
  configuration: Schema.Struct({
    widgets: Schema.Record(
      Schema.String,
      Schema.Struct({
        hidden: Schema.optionalKey(
          Schema.Boolean.annotate({ description: 'Whether the widget is hidden.' }),
        ),
        section: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The section of the layout where the widget is placed.',
          }),
        ),
        order: Schema.optionalKey(Schema.Number.annotate({ description: "The widget's order." })),
      }),
    ).annotate({
      description:
        "The configurations of the widgets in the layout. The object's keys are the widget IDs, and the values are objects containing the widget's configuration details.",
    }),
  }).annotate({ description: "The configuration's details." }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the layout configuration was created.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the layout configuration was last updated.' }),
})
  .annotate({ description: "The layout configuration's details." })
  .annotate({ identifier: 'AdminLayoutConfiguration' })

export type AdminLayoutConfiguration = Schema.Schema.Type<typeof AdminLayoutConfigurationSchema>

export const AdminLayoutConfigurationResponseSchema = Schema.Struct({
  personal_configuration: AdminLayoutConfigurationSchema,
  default_configuration: AdminLayoutConfigurationSchema,
  active_scope: Schema.Literals(['default', 'personal']).annotate({
    description: 'The active scope of the layout configuration.',
  }),
})
  .annotate({ description: 'The details for a layout configuration response.' })
  .annotate({ identifier: 'AdminLayoutConfigurationResponse' })

export type AdminLayoutConfigurationResponse = Schema.Schema.Type<
  typeof AdminLayoutConfigurationResponseSchema
>

export const AdminLinkPriceListProductsSchema = Schema.Struct({
  remove: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ description: 'The ID of a product.' })).annotate({
      description: 'The products to remove from the price list.',
    }),
  ),
})
  .annotate({ description: 'The products removal details.' })
  .annotate({ identifier: 'AdminLinkPriceListProducts' })

export type AdminLinkPriceListProducts = Schema.Schema.Type<typeof AdminLinkPriceListProductsSchema>

export const AdminLinkProductOptionWithValuesSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The option's ID." }),
  value_ids: Schema.Array(Schema.String.annotate({ description: "The value's ID." })).annotate({
    description: 'The values to add to the product.',
  }),
})
  .annotate({ description: 'The details for linking a product option with its values.' })
  .annotate({ identifier: 'AdminLinkProductOptionWithValues' })

export type AdminLinkProductOptionWithValues = Schema.Schema.Type<
  typeof AdminLinkProductOptionWithValuesSchema
>

export const AdminUpdateProductOptionValuesSchema = Schema.Struct({
  product_option_id: Schema.String.annotate({
    description: 'The ID of the product option to update.',
  }),
  add: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.String.annotate({ description: 'The value to add to the product option.' }),
        Schema.Struct({
          value: Schema.String.annotate({ description: 'The value to add to the product option.' }),
        }).annotate({ description: 'The details of the value to add to the product option.' }),
      ]),
    ).annotate({ description: 'The values to add to the product option.' }),
  ),
  remove: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({
        description: 'The ID of the value to remove from the product option.',
      }),
    ).annotate({ description: 'The values to remove from the product option.' }),
  ),
})
  .annotate({ description: "The details to update a product option's values." })
  .annotate({ identifier: 'AdminUpdateProductOptionValues' })

export type AdminUpdateProductOptionValues = Schema.Schema.Type<
  typeof AdminUpdateProductOptionValuesSchema
>

export const AdminLinkProductOptionsSchema = Schema.Struct({
  add: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.String.annotate({ description: 'The details of the product option to add.' }),
        AdminCreateProductOptionSchema,
        AdminLinkProductOptionWithValuesSchema,
      ]),
    ).annotate({ description: 'The options to add to the product.' }),
  ),
  remove: Schema.optionalKey(
    Schema.Array(
      Schema.String.annotate({ description: 'The ID of the product option to remove.' }),
    ).annotate({ description: 'The IDs of the product options to remove from the product.' }),
  ),
  update: Schema.optionalKey(
    Schema.Array(AdminUpdateProductOptionValuesSchema).annotate({
      description: "The product's update.",
    }),
  ),
})
  .annotate({ description: 'The details of linking product options to a product.' })
  .annotate({ identifier: 'AdminLinkProductOptions' })

export type AdminLinkProductOptions = Schema.Schema.Type<typeof AdminLinkProductOptionsSchema>

export const AdminLocaleSchema = Schema.Struct({
  code: Schema.String.annotate({
    description: "The locale's code in BCP 47 format.",
    jsonSchemaExamples: ['fr-FR'],
  }),
  name: Schema.String.annotate({ description: "The locale's display name." }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date and time at which the locale was created.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date and time at which the locale was last updated.' }),
  deleted_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date and time at which the locale was deleted.' }),
})
  .annotate({ description: "The locale's details." })
  .annotate({ identifier: 'AdminLocale' })

export type AdminLocale = Schema.Schema.Type<typeof AdminLocaleSchema>

export const AdminLocaleListResponseSchema = Schema.Struct({
  limit: Schema.Number.annotate({ description: 'The maximum number of locales returned.' }),
  offset: Schema.Number.annotate({
    description: 'The number of locales skipped before retrieving the returned locales.',
  }),
  count: Schema.Number.annotate({ description: 'The total number of locales matching the query.' }),
  estimate_count: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
      jsonSchemaDeprecated: true,
    }),
  ),
  locales: Schema.Array(AdminLocaleSchema).annotate({ description: 'The list of locales.' }),
})
  .annotate({ description: 'The list of locales with pagination details.' })
  .annotate({ identifier: 'AdminLocaleListResponse' })

export type AdminLocaleListResponse = Schema.Schema.Type<typeof AdminLocaleListResponseSchema>

export const AdminLocaleResponseSchema = Schema.Struct({ locale: AdminLocaleSchema })
  .annotate({ description: "The locale's details." })
  .annotate({ identifier: 'AdminLocaleResponse' })

export type AdminLocaleResponse = Schema.Schema.Type<typeof AdminLocaleResponseSchema>

export const AdminMarkOrderFulfillmentAsDeliveredSchema = Schema.Struct({
  no_notification: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether to send a notification to the customer about the fulfillment being marked as delivered.',
    }),
  ),
})
  .annotate({ description: 'The details of marking an order fulfillment as delivered.' })
  .annotate({ identifier: 'AdminMarkOrderFulfillmentAsDelivered' })

export type AdminMarkOrderFulfillmentAsDelivered = Schema.Schema.Type<
  typeof AdminMarkOrderFulfillmentAsDeliveredSchema
>

export const AdminMarkPaymentCollectionAsPaidSchema = Schema.Struct({
  order_id: Schema.String.annotate({
    description: 'The ID of the order associated with the payment collection.',
  }),
  provider_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the payment provider to use for marking the payment collection as paid. If not provided, the `system` provider will be used.',
    }),
  ),
})
  .annotate({ description: 'The payment details.' })
  .annotate({ identifier: 'AdminMarkPaymentCollectionAsPaid' })

export type AdminMarkPaymentCollectionAsPaid = Schema.Schema.Type<
  typeof AdminMarkPaymentCollectionAsPaidSchema
>

export const AdminModuleSchema = Schema.Struct({
  key: Schema.String.annotate({
    description: "The module's key, such as `rbac` or a custom module's name.",
  }),
})
  .annotate({ description: 'A module installed in the Medusa application.' })
  .annotate({ identifier: 'AdminModule' })

export type AdminModule = Schema.Schema.Type<typeof AdminModuleSchema>

export const AdminModulesListResponseSchema = Schema.Struct({
  modules: Schema.Array(AdminModuleSchema).annotate({
    description: 'The modules installed in the Medusa application.',
  }),
})
  .annotate({ description: 'The list of installed modules.' })
  .annotate({ identifier: 'AdminModulesListResponse' })

export type AdminModulesListResponse = Schema.Schema.Type<typeof AdminModulesListResponseSchema>

export const AdminNotificationSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The notification's ID." }),
  to: Schema.String.annotate({
    description:
      'Where to send the notification to. For example, if `channel` is `email`, this can be an email number.',
  }),
  channel: Schema.String.annotate({
    description: 'Through which channel is the notification sent through.',
    jsonSchemaExamples: ['email'],
  }),
  template: Schema.String.annotate({
    description:
      "The ID of the template in a third-party service used as the notification's shape.",
  }),
  data: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'Data payload to send with the notification.' }),
  ),
  trigger_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'What triggered this notification.',
      jsonSchemaExamples: ['order.created'],
    }),
  ),
  resource_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the associated resource. For example, if the notification was triggered because an order was created, this would be the ID of the order.',
    }),
  ),
  resource_type: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The type of the resource that triggered the notification.',
      jsonSchemaExamples: ['order'],
    }),
  ),
  receiver_id: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ID of the user or customer that's receiving this notification.",
    }),
  ),
  original_notification_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the original notification, if this notification is resent.',
    }),
  ),
  external_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the notification in an external or third-party system.',
    }),
  ),
  provider_id: Schema.String.annotate({
    description: 'The ID of the provider used to send the notification.',
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the notification was created.' }),
})
  .annotate({ description: "The notification's details." })
  .annotate({ identifier: 'AdminNotification' })

export type AdminNotification = Schema.Schema.Type<typeof AdminNotificationSchema>

export const AdminNotificationListResponseSchema = Schema.Struct({
  limit: Schema.Number.annotate({ description: 'The maximum number of items returned.' }),
  offset: Schema.Number.annotate({
    description: 'The number of items skipped before retrieving the returned items.',
  }),
  count: Schema.Number.annotate({ description: 'The total count of items.' }),
  notifications: Schema.Array(AdminNotificationSchema).annotate({
    description: 'The list of notifications.',
  }),
  estimate_count: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
      jsonSchemaDeprecated: true,
    }),
  ),
})
  .annotate({ description: 'The paginated list of notifications.' })
  .annotate({ identifier: 'AdminNotificationListResponse' })

export type AdminNotificationListResponse = Schema.Schema.Type<
  typeof AdminNotificationListResponseSchema
>

export const AdminNotificationResponseSchema = Schema.Struct({
  notification: AdminNotificationSchema,
})
  .annotate({ description: "The notification's details." })
  .annotate({ identifier: 'AdminNotificationResponse' })

export type AdminNotificationResponse = Schema.Schema.Type<typeof AdminNotificationResponseSchema>

export const AdminOrderChangeResponseSchema = Schema.Struct({
  order_change: AdminOrderChangeSchema,
})
  .annotate({ description: 'The details of the order change.' })
  .annotate({ identifier: 'AdminOrderChangeResponse' })

export type AdminOrderChangeResponse = Schema.Schema.Type<typeof AdminOrderChangeResponseSchema>

export const AdminOrderChangesResponseSchema = Schema.Struct({
  order_changes: Schema.Array(AdminOrderChangeSchema).annotate({
    description: "An order's changes.",
  }),
})
  .annotate({ description: "The details of an order's changes." })
  .annotate({ identifier: 'AdminOrderChangesResponse' })

export type AdminOrderChangesResponse = Schema.Schema.Type<typeof AdminOrderChangesResponseSchema>

export const AdminOrderEditPreviewResponseSchema = Schema.Struct({
  order_preview: AdminOrderPreviewSchema,
})
  .annotate({ description: 'The preview of an order edit.' })
  .annotate({ identifier: 'AdminOrderEditPreviewResponse' })

export type AdminOrderEditPreviewResponse = Schema.Schema.Type<
  typeof AdminOrderEditPreviewResponseSchema
>

export const AdminOrderEditResponseSchema = Schema.Struct({ order_change: AdminOrderChangeSchema })
  .annotate({ description: "An order edit's details." })
  .annotate({ identifier: 'AdminOrderEditResponse' })

export type AdminOrderEditResponse = Schema.Schema.Type<typeof AdminOrderEditResponseSchema>

export const AdminOrderItemSchema = Schema.Struct({
  order_id: Schema.String.annotate({ description: 'The ID of the order this item belongs to.' }),
  item_id: Schema.String.annotate({ description: 'The ID of the associated line item.' }),
  version: Schema.Number.annotate({ description: "The order item's version." }),
  history: Schema.Struct({
    version: Schema.Struct({
      from: Schema.Number.annotate({ description: 'The original version.' }),
      to: Schema.Number.annotate({ description: 'The new version.' }),
    }).annotate({ description: 'The version changes of the item.' }),
  }).annotate({ description: "The order item's history." }),
  item: AdminOrderLineItemSchema,
})
  .annotate({ description: "The order item's details." })
  .annotate({ identifier: 'AdminOrderItem' })

export type AdminOrderItem = Schema.Schema.Type<typeof AdminOrderItemSchema>

export const AdminOrderPreviewResponseSchema = Schema.Struct({ order: AdminOrderPreviewSchema })
  .annotate({ description: 'The preview of an order.' })
  .annotate({ identifier: 'AdminOrderPreviewResponse' })

export type AdminOrderPreviewResponse = Schema.Schema.Type<typeof AdminOrderPreviewResponseSchema>

export const AdminOrderResponseSchema = Schema.Struct({ order: AdminOrderSchema })
  .annotate({ description: "An order's details." })
  .annotate({ identifier: 'AdminOrderResponse' })

export type AdminOrderResponse = Schema.Schema.Type<typeof AdminOrderResponseSchema>

export const AdminOrderReturnResponseSchema = Schema.Struct({
  order: OrderSchema,
  return: AdminReturnSchema,
})
  .annotate({ description: 'The order return details.' })
  .annotate({ identifier: 'AdminOrderReturnResponse' })

export type AdminOrderReturnResponse = Schema.Schema.Type<typeof AdminOrderReturnResponseSchema>

export const AdminPaymentCollectionResponseSchema = Schema.Struct({
  payment_collection: AdminPaymentCollectionSchema,
})
  .annotate({ description: "The payment collection's details." })
  .annotate({ identifier: 'AdminPaymentCollectionResponse' })

export type AdminPaymentCollectionResponse = Schema.Schema.Type<
  typeof AdminPaymentCollectionResponseSchema
>

export const AdminPaymentResponseSchema = Schema.Struct({ payment: AdminPaymentSchema })
  .annotate({ description: "The payment's details." })
  .annotate({ identifier: 'AdminPaymentResponse' })

export type AdminPaymentResponse = Schema.Schema.Type<typeof AdminPaymentResponseSchema>

export const AdminPluginSchema = Schema.Struct({
  name: Schema.String.annotate({ description: "The plugin's name." }),
})
  .annotate({ description: "The plugin's details." })
  .annotate({ identifier: 'AdminPlugin' })

export type AdminPlugin = Schema.Schema.Type<typeof AdminPluginSchema>

export const AdminPluginsListResponseSchema = Schema.Struct({
  plugins: Schema.Array(AdminPluginSchema).annotate({ description: 'The list of plugins.' }),
})
  .annotate({ description: 'The list of plugins.' })
  .annotate({ identifier: 'AdminPluginsListResponse' })

export type AdminPluginsListResponse = Schema.Schema.Type<typeof AdminPluginsListResponseSchema>

export const AdminPostCancelClaimReqSchemaSchema = Schema.Struct({
  no_notification: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Whether to send the customer a notification about the claim's cancelation.",
    }),
  ),
})
  .annotate({ description: 'The details of canceling a claim.' })
  .annotate({ identifier: 'AdminPostCancelClaimReqSchema' })

export type AdminPostCancelClaimReqSchema = Schema.Schema.Type<
  typeof AdminPostCancelClaimReqSchemaSchema
>

export const AdminPostCancelExchangeReqSchemaSchema = Schema.Struct({
  no_notification: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether to send a notification to the customer about the exchange's cancelation.",
    }),
  ),
})
  .annotate({ description: 'The details of canceling an exchange.' })
  .annotate({ identifier: 'AdminPostCancelExchangeReqSchema' })

export type AdminPostCancelExchangeReqSchema = Schema.Schema.Type<
  typeof AdminPostCancelExchangeReqSchemaSchema
>

export const AdminPostCancelReturnReqSchemaSchema = Schema.Struct({
  no_notification: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Whether to send the customer a notification about the return's cancelation.",
    }),
  ),
})
  .annotate({ description: 'The details of canceling a return.' })
  .annotate({ identifier: 'AdminPostCancelReturnReqSchema' })

export type AdminPostCancelReturnReqSchema = Schema.Schema.Type<
  typeof AdminPostCancelReturnReqSchemaSchema
>

export const AdminPostExchangesRequestItemsReturnActionReqSchemaSchema = Schema.Struct({
  quantity: Schema.optionalKey(Schema.Number.annotate({ description: "The item's quantity." })),
  internal_note: Schema.optionalKey(
    Schema.String.annotate({ description: 'A note viewed only by admin users.' }),
  ),
  reason_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the associated return reason.' }),
  ),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The exchange's metadata, can hold custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/admin#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
})
  .annotate({ description: 'The details to update in an inbound (returned) item.' })
  .annotate({ identifier: 'AdminPostExchangesRequestItemsReturnActionReqSchema' })

export type AdminPostExchangesRequestItemsReturnActionReqSchema = Schema.Schema.Type<
  typeof AdminPostExchangesRequestItemsReturnActionReqSchemaSchema
>

export const AdminPostOrderEditsAddItemsReqSchemaSchema = Schema.Struct({
  items: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        variant_id: Schema.String.annotate({
          description: 'The ID of the associated product variant.',
        }),
        quantity: Schema.Number.annotate({ description: "The item's quantity." }),
        unit_price: Schema.optionalKey(
          Schema.Number.annotate({ description: "The item's unit price." }),
        ),
        internal_note: Schema.optionalKey(
          Schema.String.annotate({ description: 'A note viewed only by admin users.' }),
        ),
        allow_backorder: Schema.optionalKey(
          Schema.Boolean.annotate({
            description:
              "Whether the item can be added even if there's no available invenotory quantity of the variant.",
          }),
        ),
        metadata: Schema.optionalKey(
          Schema.Struct({}).annotate({
            description: "The item's metadata, can hold custom key-value pairs.",
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/admin#manage-metadata',
              description: 'Learn how to manage metadata',
            },
          }),
        ),
        compare_at_unit_price: Schema.optionalKey(
          Schema.Number.annotate({
            description: 'The original price of the item before a promotion or sale.',
          }),
        ),
      }).annotate({ description: "An item's details." }),
    ).annotate({ description: 'The details of items to be edited.' }),
  ),
})
  .annotate({ description: 'The details of items to be edited.' })
  .annotate({ identifier: 'AdminPostOrderEditsAddItemsReqSchema' })

export type AdminPostOrderEditsAddItemsReqSchema = Schema.Schema.Type<
  typeof AdminPostOrderEditsAddItemsReqSchemaSchema
>

export const AdminPostOrderEditsItemsActionReqSchemaSchema = Schema.Struct({
  quantity: Schema.optionalKey(Schema.Number.annotate({ description: "The item's quantity." })),
  internal_note: Schema.optionalKey(
    Schema.String.annotate({ description: 'A note viewed only by admin users.' }),
  ),
  unit_price: Schema.optionalKey(Schema.Number.annotate({ description: "The item's unit price." })),
  compare_at_unit_price: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The original price of the item before a promotion or sale.',
    }),
  ),
})
  .annotate({ description: 'The details to update in the item.' })
  .annotate({ identifier: 'AdminPostOrderEditsItemsActionReqSchema' })

export type AdminPostOrderEditsItemsActionReqSchema = Schema.Schema.Type<
  typeof AdminPostOrderEditsItemsActionReqSchemaSchema
>

export const AdminPostOrderEditsReqSchemaSchema = Schema.Struct({
  order_id: Schema.String.annotate({ description: 'The ID of the order this edit is for.' }),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: "The order edit's description." }),
  ),
  internal_note: Schema.optionalKey(
    Schema.String.annotate({ description: 'A note viewed only by admin users.' }),
  ),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The order edit's metadata, can hold custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/admin#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
})
  .annotate({ description: "The order edit's details." })
  .annotate({ identifier: 'AdminPostOrderEditsReqSchema' })

export type AdminPostOrderEditsReqSchema = Schema.Schema.Type<
  typeof AdminPostOrderEditsReqSchemaSchema
>

export const AdminPostOrderEditsShippingActionReqSchemaSchema = Schema.Struct({
  custom_amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Set a custom price for the shipping method.' }),
  ),
  internal_note: Schema.optionalKey(
    Schema.String.annotate({ description: 'A note viewed only by admin users.' }),
  ),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The order edit's metadata, can hold custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/admin#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
})
  .annotate({ description: "The shipping method's details." })
  .annotate({ identifier: 'AdminPostOrderEditsShippingActionReqSchema' })

export type AdminPostOrderEditsShippingActionReqSchema = Schema.Schema.Type<
  typeof AdminPostOrderEditsShippingActionReqSchemaSchema
>

export const AdminPostOrderEditsShippingReqSchemaSchema = Schema.Struct({
  shipping_option_id: Schema.String.annotate({
    description: 'The ID of the associated shipping option.',
  }),
  custom_amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Set a custom price for the shipping method.' }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: "The shipping method's description." }),
  ),
  internal_note: Schema.optionalKey(
    Schema.String.annotate({ description: 'A note viewed only by admin users.' }),
  ),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The shipping method's metadata, can hold custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/admin#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
})
  .annotate({ description: "The shipping method's details." })
  .annotate({ identifier: 'AdminPostOrderEditsShippingReqSchema' })

export type AdminPostOrderEditsShippingReqSchema = Schema.Schema.Type<
  typeof AdminPostOrderEditsShippingReqSchemaSchema
>

export const AdminPostOrderEditsUpdateItemQuantityReqSchemaSchema = Schema.Struct({
  quantity: Schema.Number.annotate({ description: "The item's quantity." }),
  internal_note: Schema.optionalKey(
    Schema.String.annotate({ description: 'A note viewed only by admin users.' }),
  ),
  unit_price: Schema.optionalKey(Schema.Number.annotate({ description: "The item's unit price." })),
  compare_at_unit_price: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The original price of the item before a promotion or sale.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'Key-value pairs of custom data.' }),
  ),
})
  .annotate({ description: "The order item's details to update." })
  .annotate({ identifier: 'AdminPostOrderEditsUpdateItemQuantityReqSchema' })

export type AdminPostOrderEditsUpdateItemQuantityReqSchema = Schema.Schema.Type<
  typeof AdminPostOrderEditsUpdateItemQuantityReqSchemaSchema
>

export const AdminPostReturnsDismissItemsActionReqSchemaSchema = Schema.Struct({
  quantity: Schema.optionalKey(Schema.Number.annotate({ description: "The item's quantity." })),
  internal_note: Schema.optionalKey(
    Schema.String.annotate({ description: 'A note viewed only by admin users.' }),
  ),
})
  .annotate({ description: 'The details to update of the damaged item.' })
  .annotate({ identifier: 'AdminPostReturnsDismissItemsActionReqSchema' })

export type AdminPostReturnsDismissItemsActionReqSchema = Schema.Schema.Type<
  typeof AdminPostReturnsDismissItemsActionReqSchemaSchema
>

export const AdminPostReturnsReceiveItemsActionReqSchemaSchema = Schema.Struct({
  quantity: Schema.optionalKey(Schema.Number.annotate({ description: "The item's quantity." })),
  internal_note: Schema.optionalKey(
    Schema.String.annotate({ description: 'A note viewed only by admin users.' }),
  ),
})
  .annotate({ description: 'The details of the received item.' })
  .annotate({ identifier: 'AdminPostReturnsReceiveItemsActionReqSchema' })

export type AdminPostReturnsReceiveItemsActionReqSchema = Schema.Schema.Type<
  typeof AdminPostReturnsReceiveItemsActionReqSchemaSchema
>

export const AdminPostReturnsRequestItemsActionReqSchemaSchema = Schema.Struct({
  quantity: Schema.optionalKey(Schema.Number.annotate({ description: "The item's quantity." })),
  internal_note: Schema.optionalKey(
    Schema.String.annotate({ description: 'A note viewed only by admin users.' }),
  ),
  reason_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the associated return reason.' }),
  ),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The claim's metadata, can hold custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/admin#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
})
  .annotate({ description: 'The details to update in the item.' })
  .annotate({ identifier: 'AdminPostReturnsRequestItemsActionReqSchema' })

export type AdminPostReturnsRequestItemsActionReqSchema = Schema.Schema.Type<
  typeof AdminPostReturnsRequestItemsActionReqSchemaSchema
>

export const AdminPostReturnsRequestItemsReqSchemaSchema = Schema.Struct({
  items: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        id: Schema.String.annotate({ description: "The item's ID." }),
        quantity: Schema.Number.annotate({ description: "The item's quantity." }),
        description: Schema.optionalKey(
          Schema.String.annotate({ description: "The item's description." }),
        ),
        internal_note: Schema.optionalKey(
          Schema.String.annotate({ description: 'A note viewed only by admin users.' }),
        ),
        reason_id: Schema.optionalKey(
          Schema.String.annotate({ description: 'The ID of the associated return reason.' }),
        ),
        metadata: Schema.optionalKey(
          Schema.Struct({}).annotate({
            description: "The item's metadata, can hold custom key-value pairs.",
            jsonSchemaExternalDocs: {
              url: 'https://docs.medusajs.com/api/admin#manage-metadata',
              description: 'Learn how to manage metadata',
            },
          }),
        ),
      }).annotate({ description: "An item's details." }),
    ).annotate({ description: "The items' details." }),
  ),
})
  .annotate({ description: "The items' details." })
  .annotate({ identifier: 'AdminPostReturnsRequestItemsReqSchema' })

export type AdminPostReturnsRequestItemsReqSchema = Schema.Schema.Type<
  typeof AdminPostReturnsRequestItemsReqSchemaSchema
>

export const AdminPostReturnsShippingReqSchemaSchema = Schema.Struct({
  shipping_option_id: Schema.String.annotate({
    description: 'The ID of the associated shipping option.',
  }),
  custom_amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Set the price of the shipping method.' }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: "The shipping method's description." }),
  ),
  internal_note: Schema.optionalKey(
    Schema.String.annotate({ description: 'A note viewed only by admin users.' }),
  ),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The exchange's metadata, can hold custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/admin#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
})
  .annotate({ description: "The shipping method's details." })
  .annotate({ identifier: 'AdminPostReturnsShippingReqSchema' })

export type AdminPostReturnsShippingReqSchema = Schema.Schema.Type<
  typeof AdminPostReturnsShippingReqSchemaSchema
>

export const AdminPriceListPriceSchema = Schema.Struct({
  variant_id: Schema.String.annotate({
    description: 'The ID of the product variant this price list is for.',
  }),
  rules: Schema.Struct({}).annotate({ description: "The price's rules." }),
  id: Schema.String.annotate({ description: "The price's ID." }),
  title: Schema.String.annotate({ description: "The price's title." }),
  currency_code: Schema.String.annotate({
    description: "The price's currency code.",
    jsonSchemaExamples: ['usd'],
  }),
  amount: Schema.Number.annotate({ description: "The price's amount." }),
  raw_amount: Schema.Struct({}).annotate({ description: "The price's raw amount." }),
  min_quantity: Schema.Number.annotate({
    description:
      'The minimum quantity that must be available in the cart for the price to be applied.',
  }),
  max_quantity: Schema.Number.annotate({
    description:
      'The maximum quantity allowed to be available in the cart for the price to be applied.',
  }),
  price_set_id: Schema.String.annotate({
    description: 'The ID of the price set this price belongs to.',
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the price was created.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the price was updated.' }),
  deleted_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the price was deleted.' }),
})
  .annotate({ description: "The details of a price list's price." })
  .annotate({ identifier: 'AdminPriceListPrice' })

export type AdminPriceListPrice = Schema.Schema.Type<typeof AdminPriceListPriceSchema>

export const AdminPriceListSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The price list's ID." }),
  title: Schema.String.annotate({ description: "The price list's title." }),
  description: Schema.String.annotate({ description: "The price list's description." }),
  rules: Schema.Struct({}).annotate({ description: "The price list's rules." }),
  starts_at: Schema.String.annotate({ description: 'The date the price list starts.' }),
  ends_at: Schema.String.annotate({ description: 'The date the price list ends.' }),
  status: Schema.Literals(['draft', 'active']).annotate({
    description: "The price list's status.",
  }),
  type: Schema.Literals(['sale', 'override']).annotate({ description: "The price list's type." }),
  prices: Schema.Array(AdminPriceListPriceSchema).annotate({
    description: "The price list's prices.",
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the price list was created.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the price list was updated.' }),
  deleted_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the price list was deleted.' }),
  metadata: Schema.Struct({}).annotate({ description: 'Key-value pairs of custom data.' }),
})
  .annotate({ description: "The price list's details." })
  .annotate({ identifier: 'AdminPriceList' })

export type AdminPriceList = Schema.Schema.Type<typeof AdminPriceListSchema>

export const AdminPriceListBatchResponseSchema = Schema.Struct({
  created: Schema.Array(AdminPriceSchema).annotate({ description: 'The created prices.' }),
  updated: Schema.Array(AdminPriceSchema).annotate({ description: 'The updated prices.' }),
  deleted: Schema.Struct({
    ids: Schema.Array(Schema.String.annotate({ description: "A price's ID." })).annotate({
      description: 'The IDs of the deleted prices.',
    }),
    object: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('price'))).annotate({
      description: 'The name of the deleted object.',
    }),
    deleted: Schema.Boolean.annotate({ description: 'Whether the prices were deleted.' }),
  }).annotate({ description: 'The details of the deleted prices.' }),
})
  .annotate({
    description: 'The details of the created, updated, and deleted prices in a price list.',
  })
  .annotate({ identifier: 'AdminPriceListBatchResponse' })

export type AdminPriceListBatchResponse = Schema.Schema.Type<
  typeof AdminPriceListBatchResponseSchema
>

export const AdminPriceListDeleteResponseSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The price list's ID." }),
  object: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('price_list'))).annotate({
    description: 'The name of the deleted object.',
  }),
  deleted: Schema.Boolean.annotate({ description: 'Whether the price list was deleted.' }),
})
  .annotate({ description: 'The details of the deleted price list.' })
  .annotate({ identifier: 'AdminPriceListDeleteResponse' })

export type AdminPriceListDeleteResponse = Schema.Schema.Type<
  typeof AdminPriceListDeleteResponseSchema
>

export const AdminPriceListListResponseSchema = Schema.Struct({
  limit: Schema.Number.annotate({ description: 'The maximum number of items returned.' }),
  offset: Schema.Number.annotate({
    description: 'The number of items skipped before retrieving the returned items.',
  }),
  count: Schema.Number.annotate({ description: 'The total number of items.' }),
  price_lists: Schema.Array(AdminPriceListSchema).annotate({
    description: 'The list of price lists.',
  }),
  estimate_count: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
      jsonSchemaDeprecated: true,
    }),
  ),
})
  .annotate({ description: 'The paginated list of price lists.' })
  .annotate({ identifier: 'AdminPriceListListResponse' })

export type AdminPriceListListResponse = Schema.Schema.Type<typeof AdminPriceListListResponseSchema>

export const AdminPriceListPriceListResponseSchema = Schema.Struct({
  limit: Schema.Number.annotate({ description: 'The maximum number of prices to return.' }),
  offset: Schema.Number.annotate({
    description: 'The number of items skipped before retrieving the prices.',
  }),
  count: Schema.Number.annotate({ description: 'The maximum number of prices available.' }),
  estimate_count: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
      jsonSchemaDeprecated: true,
    }),
  ),
  prices: Schema.Array(AdminPriceSchema).annotate({
    description: 'The list of prices associated with the price list.',
  }),
})
  .annotate({ description: 'The list of prices associated with a price list.' })
  .annotate({ identifier: 'AdminPriceListPriceListResponse' })

export type AdminPriceListPriceListResponse = Schema.Schema.Type<
  typeof AdminPriceListPriceListResponseSchema
>

export const AdminPriceListResponseSchema = Schema.Struct({ price_list: AdminPriceListSchema })
  .annotate({ description: "The price list's details." })
  .annotate({ identifier: 'AdminPriceListResponse' })

export type AdminPriceListResponse = Schema.Schema.Type<typeof AdminPriceListResponseSchema>

export const AdminPricePreferenceSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The price preference's ID." }),
  attribute: Schema.String.annotate({
    description: "The price preference's attribute.",
    jsonSchemaExamples: ['region_id'],
  }),
  value: Schema.String.annotate({
    description: "The price preference's value.",
    jsonSchemaExamples: ['reg_123'],
  }),
  is_tax_inclusive: Schema.Boolean.annotate({
    description: 'Whether prices matching this preference include taxes.',
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the price preference was created.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the price preference was updated.' }),
  deleted_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the price preference was deleted.' }),
})
  .annotate({ description: "The price preference's details." })
  .annotate({ identifier: 'AdminPricePreference' })

export type AdminPricePreference = Schema.Schema.Type<typeof AdminPricePreferenceSchema>

export const AdminPricePreferenceDeleteResponseSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The price preference's ID." }),
  object: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('price_preference')),
  ).annotate({ description: 'The name of the deleted object.' }),
  deleted: Schema.Boolean.annotate({ description: 'Whether the price preference was deleted.' }),
})
  .annotate({ description: 'The details of the deleted price preference.' })
  .annotate({ identifier: 'AdminPricePreferenceDeleteResponse' })

export type AdminPricePreferenceDeleteResponse = Schema.Schema.Type<
  typeof AdminPricePreferenceDeleteResponseSchema
>

export const AdminPricePreferenceListResponseSchema = Schema.Struct({
  limit: Schema.Number.annotate({ description: 'The maximum number of items returned.' }),
  offset: Schema.Number.annotate({
    description: 'The number of items skipped before retrieving the returned items.',
  }),
  count: Schema.Number.annotate({ description: 'The total count of items.' }),
  price_preferences: Schema.Array(AdminPricePreferenceSchema).annotate({
    description: 'The list of price preferences.',
  }),
  estimate_count: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
      jsonSchemaDeprecated: true,
    }),
  ),
})
  .annotate({ description: 'The paginated list of price preferences.' })
  .annotate({ identifier: 'AdminPricePreferenceListResponse' })

export type AdminPricePreferenceListResponse = Schema.Schema.Type<
  typeof AdminPricePreferenceListResponseSchema
>

export const AdminPricePreferenceResponseSchema = Schema.Struct({
  price_preference: AdminPricePreferenceSchema,
})
  .annotate({ description: "The price preference's details." })
  .annotate({ identifier: 'AdminPricePreferenceResponse' })

export type AdminPricePreferenceResponse = Schema.Schema.Type<
  typeof AdminPricePreferenceResponseSchema
>

export const AdminProductCategoryDeleteResponseSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The product category's ID." }),
  object: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('product_category')),
  ).annotate({ description: 'The name of the deleted object.' }),
  deleted: Schema.Boolean.annotate({ description: 'Whether the product category was deleted.' }),
})
  .annotate({ description: 'The details of deleting the category.' })
  .annotate({ identifier: 'AdminProductCategoryDeleteResponse' })

export type AdminProductCategoryDeleteResponse = Schema.Schema.Type<
  typeof AdminProductCategoryDeleteResponseSchema
>

export const AdminProductCategoryListResponseSchema = Schema.Struct({
  limit: Schema.Number.annotate({ description: 'The maximum number of items returned.' }),
  offset: Schema.Number.annotate({
    description: 'The number of items skipped before retrieving the returned items.',
  }),
  count: Schema.Number.annotate({ description: 'The total number of items.' }),
  product_categories: Schema.Array(AdminProductCategorySchema).annotate({
    description: 'The list of product categories.',
  }),
  estimate_count: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
      jsonSchemaDeprecated: true,
    }),
  ),
})
  .annotate({ description: 'The paginated list of product categories.' })
  .annotate({ identifier: 'AdminProductCategoryListResponse' })

export type AdminProductCategoryListResponse = Schema.Schema.Type<
  typeof AdminProductCategoryListResponseSchema
>

export const AdminProductCategoryResponseSchema = Schema.Struct({
  product_category: AdminProductCategorySchema,
})
  .annotate({ description: "The product category's details." })
  .annotate({ identifier: 'AdminProductCategoryResponse' })

export type AdminProductCategoryResponse = Schema.Schema.Type<
  typeof AdminProductCategoryResponseSchema
>

export const AdminProductDeleteResponseSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The product's ID." }),
  object: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('product'))).annotate({
    description: 'The name of the deleted object.',
  }),
  deleted: Schema.Boolean.annotate({ description: 'Whether the product was deleted.' }),
})
  .annotate({ description: 'The details of the product deletion.' })
  .annotate({ identifier: 'AdminProductDeleteResponse' })

export type AdminProductDeleteResponse = Schema.Schema.Type<typeof AdminProductDeleteResponseSchema>

export const AdminProductOptionDeleteResponseSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The product option's ID." }),
  object: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('product_option'))).annotate(
    { description: 'The name of the deleted object.' },
  ),
  deleted: Schema.Boolean.annotate({ description: 'Whether the product option was deleted.' }),
  parent: Schema.optionalKey(AdminProductSchema),
})
  .annotate({ description: 'The details of the product option deletion.' })
  .annotate({ identifier: 'AdminProductOptionDeleteResponse' })

export type AdminProductOptionDeleteResponse = Schema.Schema.Type<
  typeof AdminProductOptionDeleteResponseSchema
>

export const AdminProductOptionResponseSchema = Schema.Struct({
  product_option: AdminProductOptionSchema,
})
  .annotate({ description: "The product option's details." })
  .annotate({ identifier: 'AdminProductOptionResponse' })

export type AdminProductOptionResponse = Schema.Schema.Type<typeof AdminProductOptionResponseSchema>

export const AdminProductOptionValueDeleteResponseSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'The ID of the deleted product option value.' }),
  object: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('product_option_value')),
  ).annotate({ description: 'The name of the deleted object.' }),
  deleted: Schema.Boolean.annotate({
    description: 'Whether the Product Option Value was deleted.',
  }),
  parent: Schema.optionalKey(AdminProductOptionSchema),
})
  .annotate({ description: 'The details of the product option value deletion.' })
  .annotate({ identifier: 'AdminProductOptionValueDeleteResponse' })

export type AdminProductOptionValueDeleteResponse = Schema.Schema.Type<
  typeof AdminProductOptionValueDeleteResponseSchema
>

export const AdminProductOptionValueResponseSchema = Schema.Struct({
  product_option_value: AdminProductOptionValueSchema,
})
  .annotate({ description: 'The details of a product option value.' })
  .annotate({ identifier: 'AdminProductOptionValueResponse' })

export type AdminProductOptionValueResponse = Schema.Schema.Type<
  typeof AdminProductOptionValueResponseSchema
>

export const AdminProductResponseSchema = Schema.Struct({ product: AdminProductSchema })
  .annotate({ description: "The product's details." })
  .annotate({ identifier: 'AdminProductResponse' })

export type AdminProductResponse = Schema.Schema.Type<typeof AdminProductResponseSchema>

export const AdminProductTagDeleteResponseSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The product tag's ID." }),
  object: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('product_tag'))).annotate({
    description: 'The name of the deleted object.',
  }),
  deleted: Schema.Boolean.annotate({ description: 'Whether the product tag was deleted.' }),
})
  .annotate({ description: 'The details of the product tag deletion.' })
  .annotate({ identifier: 'AdminProductTagDeleteResponse' })

export type AdminProductTagDeleteResponse = Schema.Schema.Type<
  typeof AdminProductTagDeleteResponseSchema
>

export const AdminProductTagListResponseSchema = Schema.Struct({
  limit: Schema.Number.annotate({ description: 'The maximum number of items returned.' }),
  offset: Schema.Number.annotate({
    description: 'The number of items skipped before retrieving the returned items.',
  }),
  count: Schema.Number.annotate({ description: 'The total number of items.' }),
  product_tags: Schema.Array(AdminProductTagSchema).annotate({
    description: 'The list of product tags.',
  }),
  estimate_count: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
      jsonSchemaDeprecated: true,
    }),
  ),
})
  .annotate({ description: 'The paginated list of product tags.' })
  .annotate({ identifier: 'AdminProductTagListResponse' })

export type AdminProductTagListResponse = Schema.Schema.Type<
  typeof AdminProductTagListResponseSchema
>

export const AdminProductTagResponseSchema = Schema.Struct({ product_tag: AdminProductTagSchema })
  .annotate({ description: "The product tag's details." })
  .annotate({ identifier: 'AdminProductTagResponse' })

export type AdminProductTagResponse = Schema.Schema.Type<typeof AdminProductTagResponseSchema>

export const AdminProductTypeDeleteResponseSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The product type's ID." }),
  object: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('product_type'))).annotate({
    description: 'The name of the deleted object.',
  }),
  deleted: Schema.Boolean.annotate({ description: 'Whether the product type was deleted.' }),
})
  .annotate({ description: 'The details of the product type deletion.' })
  .annotate({ identifier: 'AdminProductTypeDeleteResponse' })

export type AdminProductTypeDeleteResponse = Schema.Schema.Type<
  typeof AdminProductTypeDeleteResponseSchema
>

export const AdminProductTypeListResponseSchema = Schema.Struct({
  limit: Schema.Number.annotate({ description: 'The maximum number of items returned.' }),
  offset: Schema.Number.annotate({
    description: 'The number of items skipped before retrieving the returned items.',
  }),
  count: Schema.Number.annotate({ description: 'The total number of items.' }),
  product_types: Schema.Array(AdminProductTypeSchema).annotate({
    description: 'The list of product types.',
  }),
  estimate_count: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
      jsonSchemaDeprecated: true,
    }),
  ),
})
  .annotate({ description: 'The paginated list of product types.' })
  .annotate({ identifier: 'AdminProductTypeListResponse' })

export type AdminProductTypeListResponse = Schema.Schema.Type<
  typeof AdminProductTypeListResponseSchema
>

export const AdminProductTypeResponseSchema = Schema.Struct({
  product_type: AdminProductTypeSchema,
})
  .annotate({ description: "The product type's details." })
  .annotate({ identifier: 'AdminProductTypeResponse' })

export type AdminProductTypeResponse = Schema.Schema.Type<typeof AdminProductTypeResponseSchema>

export const AdminProductVariantDeleteResponseSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The product variant's ID." }),
  object: Schema.String.annotate({ description: 'The name of the deleted object.' }),
  deleted: Schema.Boolean.annotate({ description: 'Whether the product variant was deleted.' }),
  parent: Schema.optionalKey(AdminProductSchema),
})
  .annotate({ description: "The details of the product variant's deletion." })
  .annotate({ identifier: 'AdminProductVariantDeleteResponse' })

export type AdminProductVariantDeleteResponse = Schema.Schema.Type<
  typeof AdminProductVariantDeleteResponseSchema
>

export const AdminProductVariantInventoryLinkSchema = Schema.Struct({
  Product: Schema.Struct({
    variant_id: Schema.String.annotate({ description: 'The ID of the product variant.' }),
  }).annotate({ description: "The product variant's details." }),
  Inventory: Schema.Struct({
    inventory_item_id: Schema.String.annotate({ description: 'The ID of the inventory item.' }),
  }).annotate({ description: "The inventory item's details." }),
})
  .annotate({
    description: 'A created association between a product variant and an inventory item.',
  })
  .annotate({ identifier: 'AdminProductVariantInventoryLink' })

export type AdminProductVariantInventoryLink = Schema.Schema.Type<
  typeof AdminProductVariantInventoryLinkSchema
>

export const AdminProductVariantInventoryBatchResponseSchema = Schema.Struct({
  created: Schema.Union([
    AdminProductVariantInventoryLinkSchema,
    Schema.Array(AdminProductVariantInventoryLinkSchema).annotate({
      description: 'The created associations between product variants and inventory items.',
    }),
  ]),
  updated: Schema.Union([
    AdminProductVariantInventoryLinkSchema,
    Schema.Array(AdminProductVariantInventoryLinkSchema).annotate({
      description: 'The updated associations between product variants and inventory items.',
    }),
  ]),
  deleted: Schema.Union([
    AdminProductVariantInventoryLinkSchema,
    Schema.Array(AdminProductVariantInventoryLinkSchema).annotate({
      description: 'The deleted associations between product variants and inventory items.',
    }),
  ]),
})
  .annotate({
    description:
      'The created, updated, and deleted associations between variants and inventory items.',
  })
  .annotate({ identifier: 'AdminProductVariantInventoryBatchResponse' })

export type AdminProductVariantInventoryBatchResponse = Schema.Schema.Type<
  typeof AdminProductVariantInventoryBatchResponseSchema
>

export const AdminProductVariantInventoryLinkDeleteResponseSchema = Schema.Struct({
  id: AdminProductVariantInventoryLinkSchema,
  object: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('variant-inventory-item-link')),
  ).annotate({ description: 'The name of the deleted object.' }),
  deleted: Schema.Boolean.annotate({ description: 'Whether the association was deleted.' }),
  parent: AdminProductVariantSchema,
})
  .annotate({
    description:
      'The details of the deleted associated between a product variant and an inventory item.',
  })
  .annotate({ identifier: 'AdminProductVariantInventoryLinkDeleteResponse' })

export type AdminProductVariantInventoryLinkDeleteResponse = Schema.Schema.Type<
  typeof AdminProductVariantInventoryLinkDeleteResponseSchema
>

export const AdminProductVariantResponseSchema = Schema.Struct({
  variant: AdminProductVariantSchema,
})
  .annotate({ description: "The product variant's details." })
  .annotate({ identifier: 'AdminProductVariantResponse' })

export type AdminProductVariantResponse = Schema.Schema.Type<
  typeof AdminProductVariantResponseSchema
>

export const AdminPromotionSchema = Schema.Struct({
  application_method: Schema.optionalKey(AdminApplicationMethodSchema),
  rules: Schema.optionalKey(
    Schema.Array(AdminPromotionRuleSchema).annotate({ description: "The promotion's rules." }),
  ),
  id: Schema.String.annotate({ description: "The promotion's ID." }),
  code: Schema.optionalKey(
    Schema.String.annotate({ description: "The promotion's code.", jsonSchemaExamples: ['OFF50'] }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['standard', 'buyget']).annotate({ description: "The promotion's type." }),
  ),
  is_automatic: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether the promotion is applied on a cart automatically if it matches the promotion's rules.",
    }),
  ),
  campaign_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the campaign this promotion belongs to.' }),
  ),
  campaign: Schema.optionalKey(AdminCampaignSchema),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the promotion was created.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the promotion was updated.' }),
  deleted_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the promotion was deleted.' }),
  status: Schema.optionalKey(
    Schema.Literals(['draft', 'active', 'inactive']).annotate({
      description: "The promotion's status.",
    }),
  ),
  is_tax_inclusive: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the promotion is tax inclusive. If enabled, the promotion is applied after tax is calculated.',
    }),
  ),
  limit: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The limit of times the promotion can be used.' }),
  ),
  used: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The number of times the promotion has been used.' }),
  ),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'Custom key-value pairs for the promotion.' }),
  ),
})
  .annotate({ description: "The promotion's details." })
  .annotate({ identifier: 'AdminPromotion' })

export type AdminPromotion = Schema.Schema.Type<typeof AdminPromotionSchema>

export const AdminPromotionResponseSchema = Schema.Struct({ promotion: AdminPromotionSchema })
  .annotate({ description: "The promotion's details." })
  .annotate({ identifier: 'AdminPromotionResponse' })

export type AdminPromotionResponse = Schema.Schema.Type<typeof AdminPromotionResponseSchema>

export const AdminPropertyLabelDeleteResponseSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'The ID of the deleted property label.' }),
  object: Schema.String.annotate({
    description: 'The type of the deleted object, which is `property_label`.',
  }),
  deleted: Schema.Boolean.annotate({
    description: 'Whether the property label was successfully deleted.',
  }),
})
  .annotate({ description: 'The details of deleting a property label.' })
  .annotate({ identifier: 'AdminPropertyLabelDeleteResponse' })

export type AdminPropertyLabelDeleteResponse = Schema.Schema.Type<
  typeof AdminPropertyLabelDeleteResponseSchema
>

export const AdminPropertyLabelListResponseSchema = Schema.Struct({
  property_labels: Schema.Array(AdminPropertyLabelSchema).annotate({
    description: 'TThe list of property labels.',
  }),
  count: Schema.Number.annotate({ description: 'The total number of property labels.' }),
  offset: Schema.Number.annotate({
    description: 'The number of items skipped before retrieving the returned items.',
  }),
  limit: Schema.Number.annotate({ description: 'The maximum number of items returned.' }),
})
  .annotate({ description: 'The paginated list of property labels.' })
  .annotate({ identifier: 'AdminPropertyLabelListResponse' })

export type AdminPropertyLabelListResponse = Schema.Schema.Type<
  typeof AdminPropertyLabelListResponseSchema
>

export const AdminPropertyLabelResponseSchema = Schema.Struct({
  property_label: AdminPropertyLabelSchema,
})
  .annotate({ description: 'The details of a property label.' })
  .annotate({ identifier: 'AdminPropertyLabelResponse' })

export type AdminPropertyLabelResponse = Schema.Schema.Type<typeof AdminPropertyLabelResponseSchema>

export const AdminRbacRoleAssignmentSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The assignment's ID." }),
  role_id: Schema.String.annotate({ description: 'The ID of the role the assignment is for.' }),
  reference: Schema.String.annotate({
    description: 'The type of entity the role is assigned to (e.g. `user`, `invite`).',
  }),
  reference_id: Schema.String.annotate({
    description: 'The ID of the entity the role is assigned to.',
  }),
  scope: Schema.String.annotate({
    description:
      "The type of the scope's entity that the assignment is constrained to, such as `organization`.",
  }),
  scope_id: Schema.String.annotate({
    description:
      "The ID of the scope's entity that the assignment is constrained to, such as `org_123`.",
  }),
  metadata: Schema.Struct({}).annotate({ description: "The assignment's metadata." }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the assignment was created.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the assignment was updated.' }),
  deleted_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the assignment was deleted.' }),
})
  .annotate({ description: 'The assignment of an RBAC role to an entity, such as a user.' })
  .annotate({ identifier: 'AdminRbacRoleAssignment' })

export type AdminRbacRoleAssignment = Schema.Schema.Type<typeof AdminRbacRoleAssignmentSchema>

export const AdminReceiveItemsSchema = Schema.Struct({
  items: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        id: Schema.String.annotate({ description: 'The ID of the item in the order.' }),
        quantity: Schema.Number.annotate({ description: "The item's quantity." }),
        description: Schema.optionalKey(
          Schema.String.annotate({ description: "The item's description." }),
        ),
        internal_note: Schema.optionalKey(
          Schema.String.annotate({ description: 'A note viewed only by admin users.' }),
        ),
      }).annotate({ description: "An item's details." }),
    ).annotate({ description: 'The items details.' }),
  ),
})
  .annotate({ description: 'The items details.' })
  .annotate({ identifier: 'AdminReceiveItems' })

export type AdminReceiveItems = Schema.Schema.Type<typeof AdminReceiveItemsSchema>

export const AdminRefundPaymentSchema = Schema.Struct({
  amount: Schema.optionalKey(Schema.Number.annotate({ description: 'The amount to refund.' })),
  refund_reason_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of a refund reason.' }),
  ),
  note: Schema.optionalKey(
    Schema.String.annotate({ description: 'A note to attach to the refund.' }),
  ),
  idempotency_key: Schema.optionalKey(
    Schema.String.annotate({ description: "The payment's idempotency key." }),
  ),
})
  .annotate({ description: "The refund's details." })
  .annotate({ identifier: 'AdminRefundPayment' })

export type AdminRefundPayment = Schema.Schema.Type<typeof AdminRefundPaymentSchema>

export const AdminRefundReasonSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The refund reason's ID." }),
  label: Schema.String.annotate({ description: "The refund reason's label." }),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: "The refund reason's description." }),
  ),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The refund reason's metadata, can hold custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/admin#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the refund reason was created.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the refund reason was updated.' }),
  code: Schema.String.annotate({ description: "The refund reason's code." }),
})
  .annotate({ description: "The refund reason's details." })
  .annotate({ identifier: 'AdminRefundReason' })

export type AdminRefundReason = Schema.Schema.Type<typeof AdminRefundReasonSchema>

export const AdminRefundReasonDeleteResponseSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The refund reason's ID." }),
  object: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('refund_reason'))).annotate({
    description: 'The name of the deleted object.',
  }),
  deleted: Schema.Boolean.annotate({ description: 'Whether the refund reason was deleted.' }),
})
  .annotate({ description: "The deletion's details." })
  .annotate({ identifier: 'AdminRefundReasonDeleteResponse' })

export type AdminRefundReasonDeleteResponse = Schema.Schema.Type<
  typeof AdminRefundReasonDeleteResponseSchema
>

export const AdminRegionResponseSchema = Schema.Struct({ region: AdminRegionSchema })
  .annotate({ description: "The region's details." })
  .annotate({ identifier: 'AdminRegionResponse' })

export type AdminRegionResponse = Schema.Schema.Type<typeof AdminRegionResponseSchema>

export const AdminReindexSearchIndexSchema = Schema.Struct({
  since: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({
      description:
        'Rebuild only the documents that changed at or after this date, as an ISO 8601 date-time string. Like `filters`, this always rebuilds the index in place, as a version built from a subset of documents is never swapped in.',
    }),
  ),
  filters: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        'Filters passed to the `seed` function of the index definition to rebuild only a subset of the index\'s documents. The accepted shape is defined by the index, such as `{ ids: ["prod_123"] }` if the index supports it.',
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/resources/infrastructure-modules/search/index-definitions',
        description: 'Learn about search index definitions and their seed function',
      },
    }),
  ),
  strategy: Schema.Literals(['swap', 'in_place'])
    .pipe(Schema.withDecodingDefault(Effect.succeed('swap')))
    .annotate({
      description:
        "How to rebuild the index. `swap` builds a new version of the index and swaps it in once it's ready, whereas `in_place` rewrites the version that's currently serving documents. This property is ignored, and the rebuild always runs in place, when `filters` or `since` is set.",
    }),
})
  .annotate({
    description:
      'The details of the reindexing to trigger on a search index. All properties are optional, so sending an empty request body rebuilds the entire index.',
  })
  .annotate({ identifier: 'AdminReindexSearchIndex' })

export type AdminReindexSearchIndex = Schema.Schema.Type<typeof AdminReindexSearchIndexSchema>

export const AdminRemoveDraftOrderPromotionsSchema = Schema.Struct({
  promo_codes: Schema.Array(
    Schema.String.annotate({ description: 'A promotion code to remove from the draft order.' }),
  ).annotate({ description: 'The promotion codes to remove from the draft order.' }),
})
  .annotate({ description: 'The promotion codes to remove from the draft order.' })
  .annotate({ identifier: 'AdminRemoveDraftOrderPromotions' })

export type AdminRemoveDraftOrderPromotions = Schema.Schema.Type<
  typeof AdminRemoveDraftOrderPromotionsSchema
>

export const AdminRequestOrderEditSchema = Schema.Struct({
  no_notification: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether to send notifications to the customer regarding the order edit's updates.",
    }),
  ),
})
  .annotate({ description: 'The details of the request to edit an order.' })
  .annotate({ identifier: 'AdminRequestOrderEdit' })

export type AdminRequestOrderEdit = Schema.Schema.Type<typeof AdminRequestOrderEditSchema>

export const AdminRequestOrderTransferSchema = Schema.Struct({
  customer_id: Schema.String.annotate({
    description: 'The ID of the customer to transfer the order to.',
  }),
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The description of the order transfer, which can be shown to the customer receiving the order transfer request.',
    }),
  ),
  internal_note: Schema.optionalKey(
    Schema.String.annotate({ description: 'An internal note viewable only by admin users.' }),
  ),
  update_order_email: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      "Whether to update the order's email to the email of the customer the order is being transferred to. By default, the order's email will not be updated.",
  }),
})
  .annotate({ description: 'The details of the request to transfer the order.' })
  .annotate({ identifier: 'AdminRequestOrderTransfer' })

export type AdminRequestOrderTransfer = Schema.Schema.Type<typeof AdminRequestOrderTransferSchema>

export const AdminReservationSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The reservation's ID." }),
  line_item_id: Schema.String.annotate({
    description: 'The ID of the line item this reservation is for.',
  }),
  location_id: Schema.String.annotate({
    description: 'The ID of the location the quantity is reserved from.',
  }),
  quantity: Schema.Number.annotate({ description: "The reservation's quantity." }),
  external_id: Schema.String.annotate({ description: 'An ID in an external system' }),
  description: Schema.String.annotate({ description: "The reservation's description." }),
  inventory_item_id: Schema.String.annotate({
    description: 'The ID of the inventory item this reservation is associated with.',
  }),
  inventory_item: Schema.optionalKey(AdminInventoryItemSchema),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The reservation's metadata, can hold custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/admin#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
  created_by: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the user that created this reservation.' }),
  ),
  deleted_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date this reservation was deleted.' }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date this reservation was created.' }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date this reservation was updated.' }),
  ),
})
  .annotate({ description: "The reservation's details." })
  .annotate({ identifier: 'AdminReservation' })

export type AdminReservation = Schema.Schema.Type<typeof AdminReservationSchema>

export const AdminReservationResponseSchema = Schema.Struct({ reservation: AdminReservationSchema })
  .annotate({ description: "The reservation's details." })
  .annotate({ identifier: 'AdminReservationResponse' })

export type AdminReservationResponse = Schema.Schema.Type<typeof AdminReservationResponseSchema>

export const AdminReturnPreviewResponseSchema = Schema.Struct({
  order_preview: AdminOrderPreviewSchema,
  return: AdminReturnSchema,
})
  .annotate({
    description: 'The details of a return and a preview of the order once the return is applied.',
  })
  .annotate({ identifier: 'AdminReturnPreviewResponse' })

export type AdminReturnPreviewResponse = Schema.Schema.Type<typeof AdminReturnPreviewResponseSchema>

export const AdminReturnReasonSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The return reason's ID." }),
  value: Schema.String.annotate({ description: "The return reason's value." }),
  label: Schema.String.annotate({ description: "The return reason's label." }),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: "The return reason's description." }),
  ),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The return reason's metadata, can hold custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/admin#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the return reason was created.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the return reason was updated.' }),
})
  .annotate({ description: "The return reason's details." })
  .annotate({ identifier: 'AdminReturnReason' })

export type AdminReturnReason = Schema.Schema.Type<typeof AdminReturnReasonSchema>

export const AdminReturnReasonDeleteResponseSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The return reason's ID." }),
  object: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('return_reason'))).annotate({
    description: 'The name of the deleted object.',
  }),
  deleted: Schema.Boolean.annotate({ description: 'Whether the return reason was deleted.' }),
})
  .annotate({ description: 'The details of the return reason deletion.' })
  .annotate({ identifier: 'AdminReturnReasonDeleteResponse' })

export type AdminReturnReasonDeleteResponse = Schema.Schema.Type<
  typeof AdminReturnReasonDeleteResponseSchema
>

export const AdminReturnReasonListResponseSchema = Schema.Struct({
  limit: Schema.Number.annotate({ description: 'The maximum number of items returned.' }),
  offset: Schema.Number.annotate({
    description: 'The number of items skipped before retrieving the returned items.',
  }),
  count: Schema.Number.annotate({ description: 'The total number of items.' }),
  return_reasons: Schema.Array(AdminReturnReasonSchema).annotate({
    description: 'The list of return reasons.',
  }),
  estimate_count: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
      jsonSchemaDeprecated: true,
    }),
  ),
})
  .annotate({ description: 'The paginated list of return reasons.' })
  .annotate({ identifier: 'AdminReturnReasonListResponse' })

export type AdminReturnReasonListResponse = Schema.Schema.Type<
  typeof AdminReturnReasonListResponseSchema
>

export const AdminReturnReasonResponseSchema = Schema.Struct({
  return_reason: AdminReturnReasonSchema,
})
  .annotate({ description: "The return reason's details." })
  .annotate({ identifier: 'AdminReturnReasonResponse' })

export type AdminReturnReasonResponse = Schema.Schema.Type<typeof AdminReturnReasonResponseSchema>

export const AdminReturnResponseSchema = Schema.Struct({ return: AdminReturnSchema })
  .annotate({ description: "The return's details." })
  .annotate({ identifier: 'AdminReturnResponse' })

export type AdminReturnResponse = Schema.Schema.Type<typeof AdminReturnResponseSchema>

export const AdminRevokeApiKeySchema = Schema.Struct({
  revoke_in: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The time in seconds to revoke the API key after. If not set, the API key is revoked immediately.',
    }),
  ),
})
  .annotate({ description: 'The details of revoking the API key.' })
  .annotate({ identifier: 'AdminRevokeApiKey' })

export type AdminRevokeApiKey = Schema.Schema.Type<typeof AdminRevokeApiKeySchema>

export const BaseRuleOperatorOptionsSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The operator's ID.", jsonSchemaExamples: ['in'] }),
  value: Schema.String.annotate({
    description: "The operator's value.",
    jsonSchemaExamples: ['in'],
  }),
  label: Schema.String.annotate({
    description: "The operator's label.",
    jsonSchemaExamples: ['In'],
  }),
})
  .annotate({ description: "The operator's details." })
  .annotate({ identifier: 'BaseRuleOperatorOptions' })

export type BaseRuleOperatorOptions = Schema.Schema.Type<typeof BaseRuleOperatorOptionsSchema>

export const AdminRuleAttributeOptionSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: "The rule attribute's ID, which is a rule's `attribute` it refers to.",
    jsonSchemaExamples: ['customer_group'],
  }),
  value: Schema.String.annotate({
    description: "The rule attribute's value.",
    jsonSchemaExamples: ['customer.groups.id'],
  }),
  label: Schema.String.annotate({
    description: "The rule attribute option's label.",
    jsonSchemaExamples: ['Customer Group'],
  }),
  operators: Schema.Array(BaseRuleOperatorOptionsSchema).annotate({
    description: "The attribute's operators.",
  }),
})
  .annotate({ description: 'The details of a potential rule attribute.' })
  .annotate({ identifier: 'AdminRuleAttributeOption' })

export type AdminRuleAttributeOption = Schema.Schema.Type<typeof AdminRuleAttributeOptionSchema>

export const AdminRuleValueOptionSchema = Schema.Struct({
  value: Schema.String.annotate({
    description: "The rule value's value.",
    jsonSchemaExamples: ['reg_123'],
  }),
  label: Schema.String.annotate({
    description: "The rule value's label.",
    jsonSchemaExamples: ['Europe Region'],
  }),
})
  .annotate({ description: 'The details of a potential rule value.' })
  .annotate({ identifier: 'AdminRuleValueOption' })

export type AdminRuleValueOption = Schema.Schema.Type<typeof AdminRuleValueOptionSchema>

export const AdminSalesChannelDeleteResponseSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The sales channel's ID." }),
  object: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('sales-channel'))).annotate({
    description: 'The name of the deleted object.',
  }),
  deleted: Schema.Boolean.annotate({ description: 'Whether the sales channel was deleted.' }),
})
  .annotate({ description: 'The details of deleting a sales channel.' })
  .annotate({ identifier: 'AdminSalesChannelDeleteResponse' })

export type AdminSalesChannelDeleteResponse = Schema.Schema.Type<
  typeof AdminSalesChannelDeleteResponseSchema
>

export const AdminSalesChannelResponseSchema = Schema.Struct({
  sales_channel: AdminSalesChannelSchema,
})
  .annotate({ description: "The sales channel's details." })
  .annotate({ identifier: 'AdminSalesChannelResponse' })

export type AdminSalesChannelResponse = Schema.Schema.Type<typeof AdminSalesChannelResponseSchema>

export const AdminSearchIndexFieldSchema = Schema.Struct({
  name: Schema.String.annotate({
    description: "The field's dotted path in the index, such as `title` or `variants.sku`.",
  }),
  type: Schema.String.annotate({
    description:
      "The field's type in the index, such as `text`, `keyword`, `integer`, `float`, `date`, `boolean`, `geo`, `object`, or `vector`.",
  }),
  searchable: Schema.Boolean.annotate({
    description: 'Whether the field is matched against a free-text search query.',
  }),
  filterable: Schema.Boolean.annotate({
    description: "Whether the field can be used in a search query's filters.",
  }),
  sortable: Schema.Boolean.annotate({
    description: 'Whether search results can be sorted by this field.',
  }),
  facetable: Schema.Boolean.annotate({
    description: 'Whether the field can be used to build facets of search results.',
  }),
})
  .annotate({
    description: 'A leaf field stored in a search index, with the capabilities declared on it.',
    jsonSchemaExternalDocs: {
      url: 'https://docs.medusajs.com/resources/infrastructure-modules/search/index-definitions/fields',
      description: 'Learn about search index field types and modifiers',
    },
  })
  .annotate({ identifier: 'AdminSearchIndexField' })

export type AdminSearchIndexField = Schema.Schema.Type<typeof AdminSearchIndexFieldSchema>

export const AdminSearchIndexSchema = Schema.Struct({
  name: Schema.String.annotate({
    description:
      "The index's unique name, which is the name you pass to `query.search({ entity })` to search the index.",
  }),
  entity: Schema.String.annotate({
    description:
      "The name of the data model that `query.graph` uses as an entry point to retrieve fields that aren't stored in the index.",
  }),
  provider: Schema.String.annotate({
    description:
      'The identifier of the Search Module Provider backing this index, such as `pg-search`.',
    jsonSchemaExternalDocs: {
      url: 'https://docs.medusajs.com/resources/infrastructure-modules/search/providers',
      description: 'Learn about Search Module Providers',
    },
  }),
  status: Schema.Literals(['error', 'pending', 'building', 'ready']).annotate({
    description:
      "The index's lifecycle status. `pending` means the index was created but isn't filled yet, `building` means a seed or reindexing is in progress, `ready` means the index is serving documents, and `error` means the last seed or reindexing failed.",
  }),
  fields: Schema.Array(AdminSearchIndexFieldSchema).annotate({
    description: 'The leaf fields stored in the index, each with the capabilities declared on it.',
    jsonSchemaExternalDocs: {
      url: 'https://docs.medusajs.com/resources/infrastructure-modules/search/index-definitions/fields',
      description: 'Learn about search index field types and modifiers',
    },
  }),
})
  .annotate({
    description: 'A search index registered in the application, and the fields it stores.',
  })
  .annotate({ identifier: 'AdminSearchIndex' })

export type AdminSearchIndex = Schema.Schema.Type<typeof AdminSearchIndexSchema>

export const AdminSearchIndexDeleteResponseSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'The name of the deleted search index.' }),
  object: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('search_index'))).annotate({
    description: 'The name of the deleted object.',
  }),
  deleted: Schema.Boolean.annotate({
    description: 'Whether the search index was deleted successfully.',
  }),
  deleted_versions: Schema.Number.annotate({
    description:
      "The number of the index's versions that were dropped. It's `0` when the index is registered but was never migrated.",
  }),
})
  .annotate({
    description:
      'The details of deleting a search index. Every physical index built for it is dropped, so the next time search index migrations run, the index is built again from scratch at version 1.',
  })
  .annotate({ identifier: 'AdminSearchIndexDeleteResponse' })

export type AdminSearchIndexDeleteResponse = Schema.Schema.Type<
  typeof AdminSearchIndexDeleteResponseSchema
>

export const AdminSearchIndexListResponseSchema = Schema.Struct({
  search_indexes: Schema.Array(AdminSearchIndexSchema).annotate({
    description: 'The registered search indexes.',
  }),
  enabled: Schema.Boolean.annotate({
    description:
      'Whether the Search Module is installed in the application. When `false`, `search_indexes` is an empty array.',
  }),
})
  .annotate({ description: 'The list of search indexes registered in the application.' })
  .annotate({ identifier: 'AdminSearchIndexListResponse' })

export type AdminSearchIndexListResponse = Schema.Schema.Type<
  typeof AdminSearchIndexListResponseSchema
>

export const AdminSearchIndexReindexResponseSchema = Schema.Struct({
  job_id: Schema.String.annotate({ description: 'The ID of the triggered reindexing job.' }),
  indexes: Schema.Array(
    Schema.String.annotate({ description: "The search index's name." }),
  ).annotate({ description: 'The names of the indexes being reindexed.' }),
})
  .annotate({
    description:
      "The details of the reindexing triggered on a search index. The reindexing runs in the background, so use the List Search Indexes API route to check the index's `status` and know when it's done.",
  })
  .annotate({ identifier: 'AdminSearchIndexReindexResponse' })

export type AdminSearchIndexReindexResponse = Schema.Schema.Type<
  typeof AdminSearchIndexReindexResponseSchema
>

export const AdminServiceZoneDeleteResponseSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The service zone's ID." }),
  object: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('service_zone'))).annotate({
    description: 'The name of the deleted object.',
  }),
  deleted: Schema.Boolean.annotate({ description: 'Whether the service zone was deleted.' }),
  parent: Schema.optionalKey(AdminFulfillmentSetSchema),
})
  .annotate({ description: 'The details of the service zone deletion.' })
  .annotate({ identifier: 'AdminServiceZoneDeleteResponse' })

export type AdminServiceZoneDeleteResponse = Schema.Schema.Type<
  typeof AdminServiceZoneDeleteResponseSchema
>

export const AdminServiceZoneResponseSchema = Schema.Struct({
  service_zone: AdminServiceZoneSchema,
})
  .annotate({ description: "The service zone's details." })
  .annotate({ identifier: 'AdminServiceZoneResponse' })

export type AdminServiceZoneResponse = Schema.Schema.Type<typeof AdminServiceZoneResponseSchema>

export const AdminSetActiveViewConfigurationSchema = Schema.Struct({
  view_configuration_id: Schema.String.annotate({
    description:
      'The ID of the view configuration to set as active. If `null`, the active view configuration will be cleared, and the `code` or system default view configuration will be used as the active view.',
  }),
})
  .annotate({
    description: 'The details of a view configuration to set as active for the given entity.',
  })
  .annotate({ identifier: 'AdminSetActiveViewConfiguration' })

export type AdminSetActiveViewConfiguration = Schema.Schema.Type<
  typeof AdminSetActiveViewConfigurationSchema
>

export const AdminSetLayoutConfigurationSchema = Schema.Struct({
  is_default: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the layout configuration is set as the default for the zone.',
    }),
  ),
  configuration: Schema.Struct({
    widgets: Schema.Record(
      Schema.String,
      Schema.Struct({
        hidden: Schema.optionalKey(
          Schema.Boolean.annotate({ description: 'Whether the widget is hidden in the layout.' }),
        ),
        section: Schema.optionalKey(
          Schema.String.annotate({
            description: 'The section of the layout where the widget is placed.',
          }),
        ),
        order: Schema.optionalKey(Schema.Number.annotate({ description: "The widget's order." })),
      }),
    ).annotate({
      description:
        "The widgets configuration for the layout. Each key represents a widget's ID, and the value is an object containing the widget's configuration details.",
    }),
  }).annotate({ description: "The layout's configuration." }),
})
  .annotate({
    description:
      'The details of setting the layout configuration for a zone in the admin dashboard.',
  })
  .annotate({ identifier: 'AdminSetLayoutConfiguration' })

export type AdminSetLayoutConfiguration = Schema.Schema.Type<
  typeof AdminSetLayoutConfigurationSchema
>

export const AdminShippingOptionDeleteResponseSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The shipping option's ID." }),
  object: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('shipping_option')),
  ).annotate({ description: 'The name of the deleted object.' }),
  deleted: Schema.Boolean.annotate({ description: 'Whether the shipping option was deleted.' }),
})
  .annotate({ description: "The details of the shipping option's deletion." })
  .annotate({ identifier: 'AdminShippingOptionDeleteResponse' })

export type AdminShippingOptionDeleteResponse = Schema.Schema.Type<
  typeof AdminShippingOptionDeleteResponseSchema
>

export const AdminShippingOptionResponseSchema = Schema.Struct({
  shipping_option: AdminShippingOptionSchema,
})
  .annotate({ description: "The shipping option's details." })
  .annotate({ identifier: 'AdminShippingOptionResponse' })

export type AdminShippingOptionResponse = Schema.Schema.Type<
  typeof AdminShippingOptionResponseSchema
>

export const AdminShippingOptionTypeDeleteResponseSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The shipping option type's ID." }),
  object: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('shipping_option_type')),
  ).annotate({ description: 'The name of the deleted object.' }),
  deleted: Schema.Boolean.annotate({
    description: 'Whether the Shipping Option Type was deleted.',
  }),
})
  .annotate({ description: 'The response returned after deleting a shipping option type.' })
  .annotate({ identifier: 'AdminShippingOptionTypeDeleteResponse' })

export type AdminShippingOptionTypeDeleteResponse = Schema.Schema.Type<
  typeof AdminShippingOptionTypeDeleteResponseSchema
>

export const AdminShippingOptionTypeListResponseSchema = Schema.Struct({
  limit: Schema.Number.annotate({ description: 'The maximum number of items returned.' }),
  offset: Schema.Number.annotate({
    description: 'The number of items skipped before returning the results.',
  }),
  count: Schema.Number.annotate({ description: 'The total number of items.' }),
  estimate_count: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
      jsonSchemaDeprecated: true,
    }),
  ),
  shipping_option_types: Schema.Array(AdminShippingOptionTypeSchema).annotate({
    description: 'The list of shipping option types.',
  }),
})
  .annotate({ description: 'The paginated list of shipping option types.' })
  .annotate({ identifier: 'AdminShippingOptionTypeListResponse' })

export type AdminShippingOptionTypeListResponse = Schema.Schema.Type<
  typeof AdminShippingOptionTypeListResponseSchema
>

export const AdminShippingOptionTypeResponseSchema = Schema.Struct({
  shipping_option_type: AdminShippingOptionTypeSchema,
})
  .annotate({ description: "The shipping option type's details." })
  .annotate({ identifier: 'AdminShippingOptionTypeResponse' })

export type AdminShippingOptionTypeResponse = Schema.Schema.Type<
  typeof AdminShippingOptionTypeResponseSchema
>

export const AdminShippingProfileDeleteResponseSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The shipping profile's ID." }),
  object: Schema.String.pipe(
    Schema.withDecodingDefault(Effect.succeed('shipping_profile')),
  ).annotate({ description: 'The name of the deleted object.' }),
  deleted: Schema.Boolean.annotate({ description: 'Whether the shipping profile was deleted.' }),
})
  .annotate({ description: "The details of the shipping profile's deletion." })
  .annotate({ identifier: 'AdminShippingProfileDeleteResponse' })

export type AdminShippingProfileDeleteResponse = Schema.Schema.Type<
  typeof AdminShippingProfileDeleteResponseSchema
>

export const AdminShippingProfileResponseSchema = Schema.Struct({
  shipping_profile: AdminShippingProfileSchema,
})
  .annotate({ description: "The shipping profile's details." })
  .annotate({ identifier: 'AdminShippingProfileResponse' })

export type AdminShippingProfileResponse = Schema.Schema.Type<
  typeof AdminShippingProfileResponseSchema
>

export const AdminStockLocationDeleteResponseSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The stock location's ID." }),
  object: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('stock_location'))).annotate(
    { description: 'The name of the deleted object.' },
  ),
  deleted: Schema.Boolean.annotate({ description: 'Whether the stock location was deleted.' }),
})
  .annotate({ description: "The details of the stock location's deletion." })
  .annotate({ identifier: 'AdminStockLocationDeleteResponse' })

export type AdminStockLocationDeleteResponse = Schema.Schema.Type<
  typeof AdminStockLocationDeleteResponseSchema
>

export const AdminStockLocationListResponseSchema = Schema.Struct({
  limit: Schema.Number.annotate({ description: 'The maximum number of items returned.' }),
  offset: Schema.Number.annotate({
    description: 'The number of items skipped before retrieving the returned items.',
  }),
  count: Schema.Number.annotate({ description: 'The total number of items.' }),
  stock_locations: Schema.Array(AdminStockLocationSchema).annotate({
    description: 'The list of stock locations.',
  }),
  estimate_count: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
      jsonSchemaDeprecated: true,
    }),
  ),
})
  .annotate({ description: 'The paginated list of stock locations.' })
  .annotate({ identifier: 'AdminStockLocationListResponse' })

export type AdminStockLocationListResponse = Schema.Schema.Type<
  typeof AdminStockLocationListResponseSchema
>

export const AdminStockLocationResponseSchema = Schema.Struct({
  stock_location: AdminStockLocationSchema,
})
  .annotate({ description: "The stock location's details." })
  .annotate({ identifier: 'AdminStockLocationResponse' })

export type AdminStockLocationResponse = Schema.Schema.Type<typeof AdminStockLocationResponseSchema>

export const AdminStoreCurrencySchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The currency's ID." }),
  currency_code: Schema.String.annotate({
    description: "The currency's code.",
    jsonSchemaExamples: ['usd'],
  }),
  store_id: Schema.String.annotate({
    description: 'The ID of the store this currency belongs to.',
  }),
  is_default: Schema.Boolean.annotate({
    description: 'Whether this currency is the default in the store.',
  }),
  currency: AdminCurrencySchema,
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the currency was created.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the currency was updated.' }),
  deleted_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the currency was deleted.' }),
})
  .annotate({ description: "The details of a store's currency." })
  .annotate({ identifier: 'AdminStoreCurrency' })

export type AdminStoreCurrency = Schema.Schema.Type<typeof AdminStoreCurrencySchema>

export const AdminStoreLocaleSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The locale's ID." }),
  locale_code: Schema.String.annotate({ description: "The locale's code in BCP 47 format." }),
  store_id: Schema.String.annotate({
    description: 'The ID of the store to which the locale belongs.',
  }),
  locale: AdminLocaleSchema,
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the locale was created.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the locale was updated.' }),
  deleted_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the locale was deleted.' }),
})
  .annotate({ description: "The details of a store's locale." })
  .annotate({ identifier: 'AdminStoreLocale' })

export type AdminStoreLocale = Schema.Schema.Type<typeof AdminStoreLocaleSchema>

export const AdminStoreSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The store's ID." }),
  name: Schema.String.annotate({ description: "The store's name." }),
  supported_currencies: Schema.Array(AdminStoreCurrencySchema).annotate({
    description: "The store's supported currencies.",
  }),
  default_sales_channel_id: Schema.String.annotate({
    description: 'The ID of the sales channel used by default in the store.',
  }),
  default_region_id: Schema.String.annotate({
    description: 'The ID of the region used by default in the store.',
  }),
  default_location_id: Schema.String.annotate({
    description: 'The ID of the stock location used by default in the store.',
  }),
  metadata: Schema.Struct({}).annotate({
    description: "The store's metadata, can hold custom key-value pairs.",
    jsonSchemaExternalDocs: {
      url: 'https://docs.medusajs.com/api/admin#manage-metadata',
      description: 'Learn how to manage metadata',
    },
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the store was created.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the store was updated.' }),
  supported_locales: Schema.Array(AdminStoreLocaleSchema).annotate({
    description: "The store's supported locales.",
  }),
})
  .annotate({ description: "The store's details." })
  .annotate({ identifier: 'AdminStore' })

export type AdminStore = Schema.Schema.Type<typeof AdminStoreSchema>

export const AdminStoreCreditAccountSchema = Schema.Struct({
  customer: AdminCustomerSchema,
  id: Schema.String.annotate({ description: "The store credit account's ID." }),
  customer_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the customer that the store credit account belongs to.',
    }),
  ),
  currency_code: Schema.String.annotate({
    description: "The store credit account's currency code.",
    jsonSchemaExamples: ['usd'],
  }),
  credits: Schema.Number.annotate({ description: "The account's credits." }),
  debits: Schema.Number.annotate({ description: "The account's debits." }),
  balance: Schema.Number.annotate({ description: "The account's balance." }),
  metadata: Schema.Struct({}).annotate({
    description: "The store credit account's metadata, can hold custom key-value pairs.",
    jsonSchemaExternalDocs: {
      url: 'https://docs.medusajs.com/api/admin#manage-metadata',
      description: 'Learn how to manage metadata',
    },
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the store credit account was created at.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the store credit account was updated at.' }),
  code: Schema.optionalKey(
    Schema.String.annotate({ description: "The store credit account's code." }),
  ),
})
  .annotate({ description: "The store credit account's details." })
  .annotate({ identifier: 'AdminStoreCreditAccount' })

export type AdminStoreCreditAccount = Schema.Schema.Type<typeof AdminStoreCreditAccountSchema>

export const AdminStoreCreditAccountResponseSchema = Schema.Struct({
  store_credit_account: AdminStoreCreditAccountSchema,
})
  .annotate({ description: "The store credit account's details." })
  .annotate({ identifier: 'AdminStoreCreditAccountResponse' })

export type AdminStoreCreditAccountResponse = Schema.Schema.Type<
  typeof AdminStoreCreditAccountResponseSchema
>

export const AdminStoreCreditAccountsResponseSchema = Schema.Struct({
  limit: Schema.Number.annotate({
    description: 'The maximum number of store credit accounts to return.',
  }),
  offset: Schema.Number.annotate({
    description: 'The number of store credit accounts to skip before retrieving the results.',
  }),
  count: Schema.Number.annotate({
    description: 'The total number of store credit accounts available.',
  }),
  store_credit_accounts: Schema.Array(AdminStoreCreditAccountSchema).annotate({
    description: 'The list of store credit accounts.',
  }),
  estimate_count: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The store credit account's estimate count.",
      jsonSchemaDeprecated: true,
    }),
  ),
})
  .annotate({ description: 'The paginated list of store credit accounts.' })
  .annotate({ identifier: 'AdminStoreCreditAccountsResponse' })

export type AdminStoreCreditAccountsResponse = Schema.Schema.Type<
  typeof AdminStoreCreditAccountsResponseSchema
>

export const AdminStoreListResponseSchema = Schema.Struct({
  limit: Schema.Number.annotate({ description: 'The maximum number of items returned.' }),
  offset: Schema.Number.annotate({
    description: 'The number of items skipped before retrieving the returned items.',
  }),
  count: Schema.Number.annotate({ description: 'The total number of items.' }),
  stores: Schema.Array(AdminStoreSchema).annotate({ description: 'The list of stores.' }),
  estimate_count: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
      jsonSchemaDeprecated: true,
    }),
  ),
})
  .annotate({ description: 'The paginated list of stores.' })
  .annotate({ identifier: 'AdminStoreListResponse' })

export type AdminStoreListResponse = Schema.Schema.Type<typeof AdminStoreListResponseSchema>

export const AdminStoreResponseSchema = Schema.Struct({ store: AdminStoreSchema })
  .annotate({ description: "The store's details." })
  .annotate({ identifier: 'AdminStoreResponse' })

export type AdminStoreResponse = Schema.Schema.Type<typeof AdminStoreResponseSchema>

export const AdminTaxProviderSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: "The tax provider's ID.",
    jsonSchemaExamples: ['tp_taxjar_taxjar'],
  }),
  is_enabled: Schema.Boolean.annotate({
    description: 'Whether the tax provider is enabled in the Medusa application.',
  }),
})
  .annotate({ description: "The tax provider's details." })
  .annotate({ identifier: 'AdminTaxProvider' })

export type AdminTaxProvider = Schema.Schema.Type<typeof AdminTaxProviderSchema>

export const AdminTaxRegionSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The tax region's ID." }),
  country_code: Schema.String.annotate({
    description: "The tax region's country code.",
    jsonSchemaExamples: ['us'],
  }),
  province_code: Schema.String.annotate({
    description: "The tax region's lower-case ISO 3166-2 province code.",
    jsonSchemaExamples: ['us-ca'],
    jsonSchemaExternalDocs: {
      url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
      description: 'Learn more about ISO 3166-2',
    },
  }),
  metadata: Schema.Struct({}).annotate({
    description: "The tax region's metadata, can hold custom key-value pairs.",
    jsonSchemaExternalDocs: {
      url: 'https://docs.medusajs.com/api/admin#manage-metadata',
      description: 'Learn how to manage metadata',
    },
  }),
  parent_id: Schema.String.annotate({ description: 'The ID of the parent tax region.' }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the tax region was created.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the tax region was updated.' }),
  deleted_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the tax region was deleted.' }),
  created_by: Schema.String.annotate({
    description: 'The ID of the user that created the tax region.',
  }),
  tax_rates: Schema.Array(Schema.Struct({})).annotate({ description: "The tax region's rates." }),
  parent: Schema.Struct({}),
  children: Schema.Array(Schema.Struct({})).annotate({ description: "The tax region's children." }),
})
  .annotate({ description: "The tax region's details." })
  .annotate({ identifier: 'AdminTaxRegion' })

export type AdminTaxRegion = Schema.Schema.Type<typeof AdminTaxRegionSchema>

export const AdminTaxRateRuleSchema = Schema.Struct({
  reference: Schema.String.annotate({
    description: 'The name of the table this rule references.',
    jsonSchemaExamples: ['product_type'],
  }),
  reference_id: Schema.String.annotate({
    description: 'The ID of a record in the table that this rule references.',
    jsonSchemaExamples: ['ptyp_1'],
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the tax rate rule was created.' }),
})
  .annotate({ description: "The tax rate rule's details." })
  .annotate({ identifier: 'AdminTaxRateRule' })

export type AdminTaxRateRule = Schema.Schema.Type<typeof AdminTaxRateRuleSchema>

export const AdminTaxRateSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The tax rate's ID." }),
  rate: Schema.Number.annotate({ description: 'The rate to charge.', jsonSchemaExamples: [10] }),
  code: Schema.String.annotate({ description: 'The code the tax rate is identified by.' }),
  name: Schema.String.annotate({ description: "The tax rate's name." }),
  metadata: Schema.Struct({}).annotate({
    description: "The tax rate's metadata, can hold custom key-value pairs.",
    jsonSchemaExternalDocs: {
      url: 'https://docs.medusajs.com/api/admin#manage-metadata',
      description: 'Learn how to manage metadata',
    },
  }),
  tax_region_id: Schema.String.annotate({
    description: 'The ID of the tax region this rate belongs to.',
  }),
  is_combinable: Schema.Boolean.annotate({
    description: 'Whether the tax rate should be combined with parent rates.',
    jsonSchemaExternalDocs: {
      url: 'https://docs.medusajs.com/resources/commerce-modules/tax/tax-rates-and-rules#combinable-tax-rates',
    },
  }),
  is_default: Schema.Boolean.annotate({
    description: 'Whether this tax rate is the default in the tax region.',
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the tax rate was created.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the tax rate was updated.' }),
  deleted_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the tax rate was deleted.' }),
  created_by: Schema.String.annotate({
    description: 'The ID of the user that created the tax rate.',
  }),
  tax_region: AdminTaxRegionSchema,
  rules: Schema.Array(AdminTaxRateRuleSchema).annotate({ description: "The tax rate's rules." }),
})
  .annotate({ description: "The tax rate's details." })
  .annotate({ identifier: 'AdminTaxRate' })

export type AdminTaxRate = Schema.Schema.Type<typeof AdminTaxRateSchema>

export const AdminTaxRateDeleteResponseSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The tax rate's ID." }),
  object: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('tax_rate'))).annotate({
    description: 'The name of the deleted object.',
  }),
  deleted: Schema.Boolean.annotate({ description: 'Whether the tax rate was deleted.' }),
})
  .annotate({ description: 'The details of the tax rate deletion.' })
  .annotate({ identifier: 'AdminTaxRateDeleteResponse' })

export type AdminTaxRateDeleteResponse = Schema.Schema.Type<typeof AdminTaxRateDeleteResponseSchema>

export const AdminTaxRateResponseSchema = Schema.Struct({ tax_rate: AdminTaxRateSchema })
  .annotate({ description: "The tax rate's details." })
  .annotate({ identifier: 'AdminTaxRateResponse' })

export type AdminTaxRateResponse = Schema.Schema.Type<typeof AdminTaxRateResponseSchema>

export const AdminTaxRegionDeleteResponseSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The tax region's ID." }),
  object: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('tax_region'))).annotate({
    description: 'The name of the deleted object.',
  }),
  deleted: Schema.Boolean.annotate({ description: 'Whether the tax region was deleted.' }),
})
  .annotate({ description: 'The details of the tax region deletion.' })
  .annotate({ identifier: 'AdminTaxRegionDeleteResponse' })

export type AdminTaxRegionDeleteResponse = Schema.Schema.Type<
  typeof AdminTaxRegionDeleteResponseSchema
>

export const AdminTaxRegionResponseSchema = Schema.Struct({ tax_region: AdminTaxRegionSchema })
  .annotate({ description: "The tax region's details." })
  .annotate({ identifier: 'AdminTaxRegionResponse' })

export type AdminTaxRegionResponse = Schema.Schema.Type<typeof AdminTaxRegionResponseSchema>

export const AdminTransactionSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The transaction's ID." }),
  account_id: Schema.String.annotate({
    description: 'The ID of the store credit account that the transaction belongs to.',
  }),
  type: Schema.Literals(['credit', 'debit']).annotate({ description: "The transaction's type." }),
  amount: Schema.Number.annotate({ description: "The transaction's amount." }),
  account: AdminStoreCreditAccountSchema,
  note: Schema.optionalKey(Schema.String.annotate({ description: "The transaction's note." })),
  reference: Schema.optionalKey(
    Schema.String.annotate({ description: "The transaction's reference." }),
  ),
  reference_id: Schema.optionalKey(
    Schema.String.annotate({ description: "The transaction's reference ID." }),
  ),
  metadata: Schema.Struct({}).annotate({
    description: "The transaction's metadata, can hold custom key-value pairs.",
    jsonSchemaExternalDocs: {
      url: 'https://docs.medusajs.com/api/admin#manage-metadata',
      description: 'Learn how to manage metadata',
    },
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the transaction was created at.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the transaction was updated at.' }),
})
  .annotate({ description: "The transaction's details." })
  .annotate({ identifier: 'AdminTransaction' })

export type AdminTransaction = Schema.Schema.Type<typeof AdminTransactionSchema>

export const AdminTransactionsResponseSchema = Schema.Struct({
  limit: Schema.Number.annotate({ description: 'The maximum number of transactions to return.' }),
  offset: Schema.Number.annotate({
    description: 'The number of transactions to skip before retrieving the results.',
  }),
  count: Schema.Number.annotate({ description: 'The total number of transactions available.' }),
  transactions: Schema.Array(AdminTransactionSchema).annotate({
    description: 'The list of transactions.',
  }),
  estimate_count: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The store credit account's estimate count.",
      jsonSchemaDeprecated: true,
    }),
  ),
})
  .annotate({ description: 'The paginated list of transactions.' })
  .annotate({ identifier: 'AdminTransactionsResponse' })

export type AdminTransactionsResponse = Schema.Schema.Type<typeof AdminTransactionsResponseSchema>

export const AdminTransferOrderToGuestSchema = Schema.Struct({
  email: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
  ).annotate({ description: 'The email to which the order will be transferred.' }),
  internal_note: Schema.optionalKey(
    Schema.String.annotate({ description: 'The internal note for the order transfer.' }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: 'Details of the order transfer to a guest.' }),
  ),
})
  .annotate({ description: 'The details of the order transfer to a guest.' })
  .annotate({ identifier: 'AdminTransferOrderToGuest' })

export type AdminTransferOrderToGuest = Schema.Schema.Type<typeof AdminTransferOrderToGuestSchema>

export const AdminTranslationEntitiesResponseSchema = Schema.Struct({
  data: Schema.Array(
    Schema.Struct({
      id: Schema.String.annotate({ description: "The entity's ID." }),
      translations: Schema.Array(AdminTranslationSchema).annotate({
        description: "The entity's translations.",
      }),
    }),
  ).annotate({ description: 'The list of translatable entities.' }),
  count: Schema.Number.annotate({ description: 'The total number of translatable entities.' }),
  offset: Schema.Number.annotate({
    description: 'The number of items skipped before retrieving the returned items.',
  }),
  limit: Schema.Number.annotate({
    description: 'The maximum number of items returned in the response.',
  }),
})
  .annotate({ description: 'The list of translatable entities.' })
  .annotate({ identifier: 'AdminTranslationEntitiesResponse' })

export type AdminTranslationEntitiesResponse = Schema.Schema.Type<
  typeof AdminTranslationEntitiesResponseSchema
>

export const AdminTranslationSettingsResponseSchema = Schema.Struct({
  translation_settings: Schema.Struct({}).annotate({
    description: 'The translation settings details.',
  }),
})
  .annotate({ description: "The translation settings' details." })
  .annotate({ identifier: 'AdminTranslationSettingsResponse' })

export type AdminTranslationSettingsResponse = Schema.Schema.Type<
  typeof AdminTranslationSettingsResponseSchema
>

export const AdminTranslationStatisticsResponseSchema = Schema.Struct({
  statistics: Schema.Record(
    Schema.String,
    Schema.Struct({
      by_locale: Schema.optionalKey(
        Schema.Record(
          Schema.String,
          Schema.Struct({
            expected: Schema.optionalKey(
              Schema.Number.annotate({ description: 'The total number of translatable fields.' }),
            ),
            translated: Schema.optionalKey(
              Schema.Number.annotate({ description: 'The number of translated fields.' }),
            ),
            missing: Schema.optionalKey(
              Schema.Number.annotate({
                description: 'The number of fields that are yet to be translated.',
              }),
            ),
          }),
        ).annotate({
          description:
            'The translation statistics of an entity type broken down by locale. The key is the locale code in BCP 47 format, and the value is an object containing the statistics for that locale.',
          jsonSchemaExamples: [{ 'fr-FR': { expected: 150, translated: 120, missing: 30 } }],
        }),
      ),
      expected: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'The total number of translatable fields across specified locales.',
        }),
      ),
      translated: Schema.optionalKey(
        Schema.Number.annotate({
          description: 'The number of translated fields across specified locales.',
        }),
      ),
      missing: Schema.optionalKey(
        Schema.Number.annotate({
          description:
            'The number of fields that are yet to be translated across specified locales.',
        }),
      ),
    }),
  ).annotate({
    description:
      'The translation statistics for different entity types. The key is the entity type, and the value is an object containing the statistics for that entity type.',
    jsonSchemaExamples: [
      {
        product: {
          expected: 150,
          translated: 120,
          missing: 30,
          by_locale: { 'fr-FR': { expected: 150, translated: 120, missing: 30 } },
        },
      },
    ],
  }),
})
  .annotate({ description: 'The translation statistics details.' })
  .annotate({ identifier: 'AdminTranslationStatisticsResponse' })

export type AdminTranslationStatisticsResponse = Schema.Schema.Type<
  typeof AdminTranslationStatisticsResponseSchema
>

export const AdminTranslationsBatchResponseSchema = Schema.Struct({
  created: Schema.Array(AdminTranslationSchema).annotate({
    description: 'The created translations.',
  }),
  updated: Schema.Array(AdminTranslationSchema).annotate({
    description: 'The updated translations.',
  }),
  deleted: Schema.Struct({
    ids: Schema.Array(Schema.String.annotate({ description: 'A translation ID.' })).annotate({
      description: 'The IDs of the deleted translations.',
    }),
    object: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('translation'))).annotate({
      description: 'The type of object deleted.',
    }),
    deleted: Schema.Boolean.annotate({
      description: 'Whether the translations were successfully deleted.',
    }),
  }).annotate({ description: 'Summary of the deleted translations.' }),
})
  .annotate({ description: 'The batch response for managing translations.' })
  .annotate({ identifier: 'AdminTranslationsBatchResponse' })

export type AdminTranslationsBatchResponse = Schema.Schema.Type<
  typeof AdminTranslationsBatchResponseSchema
>

export const AdminUnassignUserRoleSchema = Schema.Struct({
  scope: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The type of the scope's entity, such as `organization`. Must be passed with `scope_id`.",
    }),
  ),
  scope_id: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ID of the scope's entity, such as `org_123`. Must be passed with `scope`.",
    }),
  ),
})
  .annotate({ description: 'The scope to unassign the role from the user in.' })
  .annotate({ identifier: 'AdminUnassignUserRole' })

export type AdminUnassignUserRole = Schema.Schema.Type<typeof AdminUnassignUserRoleSchema>

export const AdminUnassignUserRolesSchema = Schema.Struct({
  assignments: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        role_id: Schema.String.annotate({
          description: 'The ID of the role to unassign from the user.',
        }),
        scope: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "The type of the scope's entity, such as `organization`. Must be passed with `scope_id`.",
          }),
        ),
        scope_id: Schema.optionalKey(
          Schema.String.annotate({
            description:
              "The ID of the scope's entity, such as `org_123`. Must be passed with `scope`.",
          }),
        ),
      }).annotate({ description: 'A role to unassign from the user.' }),
    ).annotate({ description: 'The roles to unassign from the user.' }),
  ),
})
  .annotate({ description: 'The RBAC roles to unassign from a user.' })
  .annotate({ identifier: 'AdminUnassignUserRoles' })

export type AdminUnassignUserRoles = Schema.Schema.Type<typeof AdminUnassignUserRolesSchema>

export const AdminUpdateApiKeySchema = Schema.Struct({
  title: Schema.String.annotate({ description: "The API key's title." }),
})
  .annotate({ description: 'The details to update in an API key.' })
  .annotate({ identifier: 'AdminUpdateApiKey' })

export type AdminUpdateApiKey = Schema.Schema.Type<typeof AdminUpdateApiKeySchema>

export const AdminUpdateClaimItemSchema = Schema.Struct({
  quantity: Schema.optionalKey(Schema.Number.annotate({ description: "The item's quantity." })),
  reason_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the return reason associated with the item.',
    }),
  ),
  internal_note: Schema.optionalKey(
    Schema.String.annotate({ description: "A note that's only viewed by admin users." }),
  ),
})
  .annotate({ description: 'The details to update in the item.' })
  .annotate({ identifier: 'AdminUpdateClaimItem' })

export type AdminUpdateClaimItem = Schema.Schema.Type<typeof AdminUpdateClaimItemSchema>

export const AdminUpdateClaimOutboundItemSchema = Schema.Struct({
  quantity: Schema.optionalKey(Schema.Number.annotate({ description: "The item's quantity." })),
  reason_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the return reason associated with the item.',
    }),
  ),
  internal_note: Schema.optionalKey(
    Schema.String.annotate({ description: "A note that's only viewed by admin users." }),
  ),
})
  .annotate({ description: 'The details to update in the item.' })
  .annotate({ identifier: 'AdminUpdateClaimOutboundItem' })

export type AdminUpdateClaimOutboundItem = Schema.Schema.Type<
  typeof AdminUpdateClaimOutboundItemSchema
>

export const AdminUpdateCustomerGroupSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: "The customer group's name." })),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The customer group's metadata, can hold custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/admin#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
})
  .annotate({ description: 'The details to update in a customer group.' })
  .annotate({ identifier: 'AdminUpdateCustomerGroup' })

export type AdminUpdateCustomerGroup = Schema.Schema.Type<typeof AdminUpdateCustomerGroupSchema>

export const AdminUpdateDraftOrderSchema = Schema.Struct({
  email: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    ).annotate({ description: 'The customer email associated with the draft order.' }),
  ),
  shipping_address: Schema.optionalKey(OrderAddressSchema),
  billing_address: Schema.optionalKey(OrderAddressSchema),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The draft order's metadata, can hold custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/admin#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
  customer_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the customer associated with the draft order.',
    }),
  ),
  sales_channel_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the sales channel associated with the draft order.',
    }),
  ),
  locale: Schema.optionalKey(Schema.String.annotate({ description: "The draft order's locale." })),
})
  .annotate({ description: 'The data to update in the draft order.' })
  .annotate({ identifier: 'AdminUpdateDraftOrder' })

export type AdminUpdateDraftOrder = Schema.Schema.Type<typeof AdminUpdateDraftOrderSchema>

export const AdminUpdateDraftOrderActionItemSchema = Schema.Struct({
  quantity: Schema.Number.annotate({ description: "The item's quantity." }),
  unit_price: Schema.optionalKey(Schema.Number.annotate({ description: "The item's unit price." })),
  compare_at_unit_price: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The original price of the item before a promotion or sale.',
    }),
  ),
  internal_note: Schema.optionalKey(
    Schema.String.annotate({ description: 'A note viewed only by admin users about the item.' }),
  ),
})
  .annotate({ description: "The updates to make on a draft order's item." })
  .annotate({ identifier: 'AdminUpdateDraftOrderActionItem' })

export type AdminUpdateDraftOrderActionItem = Schema.Schema.Type<
  typeof AdminUpdateDraftOrderActionItemSchema
>

export const AdminUpdateDraftOrderActionShippingMethodSchema = Schema.Struct({
  shipping_option_id: Schema.String.annotate({
    description: 'The ID of the associated shipping option.',
  }),
  custom_amount: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The custom amount of the shipping method. If not provided, the shipping option's amount will be used.",
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: "The shipping method's description." }),
  ),
  internal_note: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A note viewed only by admin users about the shipping method.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The shipping method's metadata, can hold custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/admin#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
})
  .annotate({ description: 'The updates to make on a changed shipping method.' })
  .annotate({ identifier: 'AdminUpdateDraftOrderActionShippingMethod' })

export type AdminUpdateDraftOrderActionShippingMethod = Schema.Schema.Type<
  typeof AdminUpdateDraftOrderActionShippingMethodSchema
>

export const AdminUpdateDraftOrderItemSchema = Schema.Struct({
  quantity: Schema.Number.annotate({ description: "The item's quantity." }),
  unit_price: Schema.optionalKey(Schema.Number.annotate({ description: "The item's unit price." })),
  compare_at_unit_price: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The original price of the item before a promotion or sale.',
    }),
  ),
  internal_note: Schema.optionalKey(
    Schema.String.annotate({ description: 'A note viewed only by admin users about the item.' }),
  ),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'Key-value pairs of custom data.' }),
  ),
})
  .annotate({ description: "The updates to make on a draft order's item." })
  .annotate({ identifier: 'AdminUpdateDraftOrderItem' })

export type AdminUpdateDraftOrderItem = Schema.Schema.Type<typeof AdminUpdateDraftOrderItemSchema>

export const AdminUpdateDraftOrderShippingMethodSchema = Schema.Struct({
  shipping_option_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the associated shipping option.' }),
  ),
  custom_amount: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The custom amount of the shipping method. If not provided, the shipping option's amount will be used.",
    }),
  ),
  internal_note: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A note viewed only by admin users about the shipping method.',
    }),
  ),
})
  .annotate({ description: "The updates to make on a draft order's shipping method." })
  .annotate({ identifier: 'AdminUpdateDraftOrderShippingMethod' })

export type AdminUpdateDraftOrderShippingMethod = Schema.Schema.Type<
  typeof AdminUpdateDraftOrderShippingMethodSchema
>

export const AdminUpdateExchangeOutboundItemSchema = Schema.Struct({
  quantity: Schema.optionalKey(Schema.Number.annotate({ description: "The item's quantity." })),
  internal_note: Schema.optionalKey(
    Schema.String.annotate({ description: 'A note only viewed by admin users.' }),
  ),
})
  .annotate({ description: 'The details to update in an outbound item.' })
  .annotate({ identifier: 'AdminUpdateExchangeOutboundItem' })

export type AdminUpdateExchangeOutboundItem = Schema.Schema.Type<
  typeof AdminUpdateExchangeOutboundItemSchema
>

export const AdminUpdateFulfillmentSetServiceZoneSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: "The service zone's name." })),
  geo_zones: Schema.Array(
    Schema.Union([
      Schema.Struct({
        type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('country'))).annotate({
          description: "The geo zone's type.",
        }),
        metadata: Schema.Struct({}).annotate({
          description: "The geo zone's metadata.",
          jsonSchemaExternalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
        country_code: Schema.String.annotate({ description: "The geo zone's country code." }),
        id: Schema.optionalKey(
          Schema.String.annotate({ description: 'The ID of an existing geo zone.' }),
        ),
      }).annotate({ description: 'A country geo zone.' }),
      Schema.Struct({
        type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('province'))).annotate({
          description: "The geo zone's type.",
        }),
        metadata: Schema.Struct({}).annotate({
          description: "The geo zone's metadata.",
          jsonSchemaExternalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
        country_code: Schema.String.annotate({ description: "The geo zone's country code." }),
        province_code: Schema.String.annotate({
          description: "The geo zone's ISO 3166-2 province code. Must be lower-case.",
          jsonSchemaExamples: ['us-ca'],
          jsonSchemaExternalDocs: {
            url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
            description: 'Learn more about ISO 3166-2',
          },
        }),
        id: Schema.optionalKey(
          Schema.String.annotate({ description: 'The ID of an existing geo zone.' }),
        ),
      }).annotate({ description: 'A province geo zone.' }),
      Schema.Struct({
        type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('city'))).annotate({
          description: "The geo zone's type.",
        }),
        metadata: Schema.Struct({}).annotate({
          description: "The geo zone's metadata.",
          jsonSchemaExternalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
        city: Schema.String.annotate({ description: "The geo zone's city." }),
        country_code: Schema.String.annotate({ description: "The geo zone's country code." }),
        province_code: Schema.String.annotate({
          description: "The geo zone's ISO 3166-2 province code. Must be lower-case.",
          jsonSchemaExamples: ['us-ca'],
          jsonSchemaExternalDocs: {
            url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
            description: 'Learn more about ISO 3166-2',
          },
        }),
        id: Schema.optionalKey(
          Schema.String.annotate({ description: 'The ID of an existing geo zone.' }),
        ),
      }).annotate({ description: 'A city geo zone' }),
      Schema.Struct({
        type: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('zip'))).annotate({
          description: "The geo zone's type.",
        }),
        metadata: Schema.Struct({}).annotate({
          description: "The geo zone's metadata.",
          jsonSchemaExternalDocs: {
            url: 'https://docs.medusajs.com/api/admin#manage-metadata',
            description: 'Learn how to manage metadata',
          },
        }),
        city: Schema.String.annotate({ description: "The geo zone's city." }),
        country_code: Schema.String.annotate({ description: "The geo zone's country code." }),
        province_code: Schema.String.annotate({
          description: "The geo zone's ISO 3166-2 province code. Must be lower-case.",
          jsonSchemaExamples: ['us-ca'],
          jsonSchemaExternalDocs: {
            url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
            description: 'Learn more about ISO 3166-2',
          },
        }),
        postal_expression: Schema.Struct({}).annotate({
          description: "The geo zone's postal expression or ZIP code.",
        }),
        id: Schema.optionalKey(
          Schema.String.annotate({ description: 'The ID of an existing geo zone.' }),
        ),
      }).annotate({ description: 'A ZIP geo zone.' }),
    ]),
  ).annotate({ description: "The service zone's associated geo zones." }),
})
  .annotate({ description: "The service zone's details." })
  .annotate({ identifier: 'AdminUpdateFulfillmentSetServiceZone' })

export type AdminUpdateFulfillmentSetServiceZone = Schema.Schema.Type<
  typeof AdminUpdateFulfillmentSetServiceZoneSchema
>

export const AdminUpdateGiftCardParamsSchema = Schema.Struct({
  status: Schema.optionalKey(
    Schema.Literals(['pending', 'redeemed']).annotate({ description: "The gift card's status." }),
  ),
  value: Schema.optionalKey(Schema.Number.annotate({ description: "The gift card's amount." })),
  customer_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the customer that the gift card belongs to.',
    }),
  ),
  currency_code: Schema.optionalKey(
    Schema.String.annotate({
      description: "The gift card's currency code.",
      jsonSchemaExamples: ['usd'],
    }),
  ),
  note: Schema.optionalKey(Schema.String.annotate({ description: "The gift card's note." })),
  expires_at: Schema.optionalKey(
    Schema.String.annotate({ description: 'The date the gift card expires at.' }),
  ),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The gift card's metadata.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/admin#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
})
  .annotate({ description: 'The details to update in the gift card.' })
  .annotate({ identifier: 'AdminUpdateGiftCardParams' })

export type AdminUpdateGiftCardParams = Schema.Schema.Type<typeof AdminUpdateGiftCardParamsSchema>

export const AdminUpdateInventoryItemSchema = Schema.Struct({
  sku: Schema.optionalKey(Schema.String.annotate({ description: "The inventory item's SKU." })),
  hs_code: Schema.optionalKey(
    Schema.String.annotate({ description: "The inventory item's HS code." }),
  ),
  weight: Schema.optionalKey(
    Schema.Number.annotate({ description: "The inventory item's weight." }),
  ),
  length: Schema.optionalKey(
    Schema.Number.annotate({ description: "The inventory item's length." }),
  ),
  height: Schema.optionalKey(
    Schema.Number.annotate({ description: "The inventory item's height." }),
  ),
  width: Schema.optionalKey(Schema.Number.annotate({ description: "The inventory item's width." })),
  origin_country: Schema.optionalKey(
    Schema.String.annotate({ description: "The inventory item's origin country." }),
  ),
  mid_code: Schema.optionalKey(
    Schema.String.annotate({ description: "The inventory item's MID code." }),
  ),
  material: Schema.optionalKey(
    Schema.String.annotate({ description: "The inventory item's material." }),
  ),
  title: Schema.optionalKey(Schema.String.annotate({ description: "The inventory item's title." })),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: "The inventory item's description." }),
  ),
  requires_shipping: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the inventory item requires shipping.' }),
  ),
  thumbnail: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The URL of an image to be used as the inventory item's thumbnail. You can use the Upload API routes to upload an image and get its URL.",
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The inventory item's metadata. Can be custom data in key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/admin#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
  unit_of_measure: Schema.optionalKey(
    Schema.String.annotate({
      description: "The inventory item's unit of measure.",
      jsonSchemaExamples: ['kg'],
    }),
  ),
})
  .annotate({ description: 'The properties to update in the inventory item.' })
  .annotate({ identifier: 'AdminUpdateInventoryItem' })

export type AdminUpdateInventoryItem = Schema.Schema.Type<typeof AdminUpdateInventoryItemSchema>

export const AdminUpdateInventoryLevelSchema = Schema.Struct({
  stocked_quantity: Schema.optionalKey(
    Schema.Number.annotate({ description: "The inventory level's stocked quantity." }),
  ),
  incoming_quantity: Schema.optionalKey(
    Schema.Number.annotate({ description: "The inventory level's incoming quantity." }),
  ),
})
  .annotate({ description: 'The properties to update in the inventory level.' })
  .annotate({ identifier: 'AdminUpdateInventoryLevel' })

export type AdminUpdateInventoryLevel = Schema.Schema.Type<typeof AdminUpdateInventoryLevelSchema>

export const AdminUpdateOrderSchema = Schema.Struct({
  email: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    ).annotate({ description: "The order's email." }),
  ),
  shipping_address: Schema.optionalKey(OrderAddressSchema),
  billing_address: Schema.optionalKey(OrderAddressSchema),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The order's metadata, can hold custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/admin#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
  locale: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The order's locale in [BCP 47](https://gist.github.com/typpo/b2b828a35e683b9bf8db91b5404f1bd1) format.",
      jsonSchemaExamples: ['en-US'],
    }),
  ),
})
  .annotate({ description: 'The details to update in the order.' })
  .annotate({ identifier: 'AdminUpdateOrder' })

export type AdminUpdateOrder = Schema.Schema.Type<typeof AdminUpdateOrderSchema>

export const AdminUpdateOrderChangeSchema = Schema.Struct({
  carry_over_promotions: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether promotions from the original order should be carried over to the order change (specifically, exchanges).',
    }),
  ),
  internal_note: Schema.optionalKey(
    Schema.String.annotate({ description: "The order change's internal note." }),
  ),
})
  .annotate({ description: 'The data to update in the order change.' })
  .annotate({ identifier: 'AdminUpdateOrderChange' })

export type AdminUpdateOrderChange = Schema.Schema.Type<typeof AdminUpdateOrderChangeSchema>

export const AdminUpdatePriceListSchema = Schema.Struct({
  title: Schema.optionalKey(Schema.String.annotate({ description: "The price list's title." })),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: "The price list's description." }),
  ),
  starts_at: Schema.optionalKey(
    Schema.String.annotate({ description: 'The date the price list starts.' }),
  ),
  ends_at: Schema.optionalKey(
    Schema.String.annotate({ description: 'The date the price list ends.' }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['active', 'draft']).annotate({ description: "The price list's status." }),
  ),
  type: Schema.optionalKey(
    Schema.Literals(['sale', 'override']).annotate({ description: "The price list's type." }),
  ),
  rules: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The price list's rules.",
      jsonSchemaExamples: [{ customer_group_id: ['cusgrp_123'] }],
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'Key-value pairs of custom data.' }),
  ),
})
  .annotate({ description: 'the details to update in a price list.' })
  .annotate({ identifier: 'AdminUpdatePriceList' })

export type AdminUpdatePriceList = Schema.Schema.Type<typeof AdminUpdatePriceListSchema>

export const AdminUpdatePricePreferenceSchema = Schema.Struct({
  attribute: Schema.optionalKey(
    Schema.String.annotate({
      description: "The price preference's attribute.",
      jsonSchemaExamples: ['region_id'],
    }),
  ),
  value: Schema.optionalKey(
    Schema.String.annotate({
      description: "The price preference's value.",
      jsonSchemaExamples: ['reg_123'],
    }),
  ),
  is_tax_inclusive: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether prices are tax inclusive for this price preference.',
    }),
  ),
})
  .annotate({ description: 'The details to update in the price preference.' })
  .annotate({ identifier: 'AdminUpdatePricePreference' })

export type AdminUpdatePricePreference = Schema.Schema.Type<typeof AdminUpdatePricePreferenceSchema>

export const AdminUpdateProductOptionSchema = Schema.Struct({
  title: Schema.optionalKey(Schema.String.annotate({ description: "The option's title." })),
  values: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ description: 'An option value.' })).annotate({
      description: "The option's values.",
    }),
  ),
  id: Schema.optionalKey(Schema.String.annotate({ description: "The option's ID." })),
  ranks: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: "The product option's ranks." }),
  ),
  is_exclusive: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the product option is exclusive to the product. If disabled, the product option can be used by other products.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'Key-value pairs that hold additional information about the product option.',
    }),
  ),
})
  .annotate({ description: 'The details to update in a product option.' })
  .annotate({ identifier: 'AdminUpdateProductOption' })

export type AdminUpdateProductOption = Schema.Schema.Type<typeof AdminUpdateProductOptionSchema>

export const AdminUpdateProductSchema = Schema.Struct({
  title: Schema.optionalKey(Schema.String.annotate({ description: "The product's title." })),
  subtitle: Schema.optionalKey(Schema.String.annotate({ description: "The product's subtitle." })),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: "The product's description." }),
  ),
  is_giftcard: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the product is a gift card.' }),
  ),
  discountable: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether discounts can be applied on the product.' }),
  ),
  images: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({ url: Schema.String.annotate({ description: "The image's URL." }) }).annotate({
        description: "The image's details.",
      }),
    ).annotate({ description: "The product's images." }),
  ),
  thumbnail: Schema.optionalKey(
    Schema.String.annotate({ description: "The product's thumbnail URL." }),
  ),
  handle: Schema.optionalKey(
    Schema.String.annotate({ description: "The product's unique handle." }),
  ),
  status: Schema.optionalKey(
    Schema.Literals(['draft', 'proposed', 'published', 'rejected']).annotate({
      description: "The product's status.",
    }),
  ),
  type_id: Schema.optionalKey(
    Schema.String.annotate({ description: "The ID of the product's type." }),
  ),
  collection_id: Schema.optionalKey(
    Schema.String.annotate({ description: "The ID of the product's collection." }),
  ),
  categories: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({ id: Schema.String.annotate({ description: "The category's ID." }) }).annotate(
        { description: "The product's category." },
      ),
    ).annotate({ description: "The product's categories." }),
  ),
  tags: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({ id: Schema.String.annotate({ description: "The tag's ID." }) }).annotate({
        description: "The product's tag.",
      }),
    ).annotate({ description: "The product's tags." }),
  ),
  options: Schema.optionalKey(
    Schema.Array(AdminUpdateProductOptionSchema).annotate({
      description: "The product's options.",
    }),
  ),
  variants: Schema.optionalKey(
    Schema.Array(
      Schema.Union([AdminCreateProductVariantSchema, AdminUpdateProductVariantSchema]),
    ).annotate({
      description:
        "The product's variants. This replaces the product's full variant list, so existing variants that aren't included are deleted. Pass a variant's `id` to update it, or omit the `id` to create a new variant.",
    }),
  ),
  sales_channels: Schema.optionalKey(
    Schema.Array(
      Schema.Struct({
        id: Schema.String.annotate({ description: "The sales channel's ID." }),
      }).annotate({ description: "The sales channel's details." }),
    ).annotate({ description: 'The sales channels that the product is available in.' }),
  ),
  weight: Schema.optionalKey(Schema.Number.annotate({ description: "The product's weight." })),
  length: Schema.optionalKey(Schema.Number.annotate({ description: "The product's length." })),
  height: Schema.optionalKey(Schema.Number.annotate({ description: "The product's height." })),
  width: Schema.optionalKey(Schema.Number.annotate({ description: "The product's width." })),
  hs_code: Schema.optionalKey(Schema.String.annotate({ description: "The product's HS code." })),
  mid_code: Schema.optionalKey(Schema.String.annotate({ description: "The product's MID code." })),
  origin_country: Schema.optionalKey(
    Schema.String.annotate({ description: "The product's origin country." }),
  ),
  material: Schema.optionalKey(Schema.String.annotate({ description: "The product's material." })),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The product's metadata, can hold custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/admin#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
  external_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the product in an external or third-party system.',
    }),
  ),
})
  .annotate({ description: "The product's details." })
  .annotate({ identifier: 'AdminUpdateProduct' })

export type AdminUpdateProduct = Schema.Schema.Type<typeof AdminUpdateProductSchema>

export const AdminUpdateProductCategorySchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: "The product category's name." })),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: "The product category's description." }),
  ),
  handle: Schema.optionalKey(
    Schema.String.annotate({
      description: "The product category's handle. Must be a unique value.",
    }),
  ),
  is_internal: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether the product category is only used for internal purposes and shouldn't be shown the customer.",
    }),
  ),
  is_active: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the product category is active.' }),
  ),
  parent_category_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of a parent category.' }),
  ),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The product category's metadata. Can hold custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/admin#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
  rank: Schema.optionalKey(
    Schema.Number.annotate({ description: "The product category's rank among other categories." }),
  ),
  external_id: Schema.optionalKey(
    Schema.String.annotate({
      description: "The product category's external ID used to link it with external systems.",
    }),
  ),
})
  .annotate({ description: 'The properties to update in the product category.' })
  .annotate({ identifier: 'AdminUpdateProductCategory' })

export type AdminUpdateProductCategory = Schema.Schema.Type<typeof AdminUpdateProductCategorySchema>

export const AdminUpdateProductOptionValueSchema = Schema.Struct({
  value: Schema.optionalKey(Schema.String.annotate({ description: "The product option's value." })),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        'Key-value pairs that hold additional information about the product option value.',
    }),
  ),
})
  .annotate({ description: 'The details of updating a product option value.' })
  .annotate({ identifier: 'AdminUpdateProductOptionValue' })

export type AdminUpdateProductOptionValue = Schema.Schema.Type<
  typeof AdminUpdateProductOptionValueSchema
>

export const AdminUpdateProductTagSchema = Schema.Struct({
  value: Schema.optionalKey(Schema.String.annotate({ description: "The product tag's value." })),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The product tag's metadata. Can hold custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/admin#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
  external_id: Schema.optionalKey(
    Schema.String.annotate({
      description: "The product tag's external ID used to link it with external systems.",
    }),
  ),
})
  .annotate({ description: 'The properties to update in the product tag.' })
  .annotate({ identifier: 'AdminUpdateProductTag' })

export type AdminUpdateProductTag = Schema.Schema.Type<typeof AdminUpdateProductTagSchema>

export const AdminUpdateProductTypeSchema = Schema.Struct({
  value: Schema.optionalKey(Schema.String.annotate({ description: "The product type's value." })),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The product type's metadata. Can hold custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/admin#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
  external_id: Schema.optionalKey(
    Schema.String.annotate({
      description: "The product type's external ID used to link it with external systems.",
    }),
  ),
})
  .annotate({ description: 'The properties to update in the product type.' })
  .annotate({ identifier: 'AdminUpdateProductType' })

export type AdminUpdateProductType = Schema.Schema.Type<typeof AdminUpdateProductTypeSchema>

export const AdminUpdatePromotionRuleSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The buy rule's ID." }),
  operator: Schema.optionalKey(
    Schema.Literals(['gte', 'lte', 'gt', 'lt', 'eq', 'ne', 'in']).annotate({
      description:
        "The operator used to check whether the buy rule applies on a cart. For example, `eq` means that the cart's value for the specified attribute must match the specified value.",
    }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: "The buy rule's description." }),
  ),
  attribute: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The attribute to compare against when checking whether a promotion can be applied on a cart.',
      jsonSchemaExamples: ['items.product.id'],
    }),
  ),
  values: Schema.Union([
    Schema.String.annotate({
      description: "The attribute's value.",
      jsonSchemaExamples: ['prod_123'],
    }),
    Schema.Array(
      Schema.String.annotate({
        description: 'An attribute value.',
        jsonSchemaExamples: ['prod_123'],
      }),
    ).annotate({ description: 'The allowed attribute values.' }),
  ]),
})
  .annotate({ description: 'The properties to update in a buy rule.' })
  .annotate({ identifier: 'AdminUpdatePromotionRule' })

export type AdminUpdatePromotionRule = Schema.Schema.Type<typeof AdminUpdatePromotionRuleSchema>

export const AdminUpdatePropertyLabelSchema = Schema.Struct({
  label: Schema.optionalKey(Schema.String.annotate({ description: 'The label of the property.' })),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: "The property label's description." }),
  ),
})
  .annotate({ description: 'The details to update in a property label.' })
  .annotate({ identifier: 'AdminUpdatePropertyLabel' })

export type AdminUpdatePropertyLabel = Schema.Schema.Type<typeof AdminUpdatePropertyLabelSchema>

export const AdminUpdateRefundReasonSchema = Schema.Struct({
  label: Schema.optionalKey(Schema.String.annotate({ description: "The refund reason's label." })),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: "The refund reason's description." }),
  ),
  code: Schema.optionalKey(Schema.String.annotate({ description: "The refund reason's code." })),
})
  .annotate({ description: 'The properties to update in the refund reason.' })
  .annotate({ identifier: 'AdminUpdateRefundReason' })

export type AdminUpdateRefundReason = Schema.Schema.Type<typeof AdminUpdateRefundReasonSchema>

export const AdminUpdateRegionSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: "The region's name." })),
  currency_code: Schema.optionalKey(
    Schema.String.annotate({ description: "The region's currency code." }),
  ),
  countries: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ description: 'A country code.' })).annotate({
      description: "The region's countries.",
    }),
  ),
  automatic_taxes: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether taxes are calculated automatically for carts in the region.',
    }),
  ),
  payment_providers: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ description: "A payment provider's ID." })).annotate({
      description: 'The payment providers enabled in the region.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The region's metadata. Can hold custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/admin#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
  is_tax_inclusive: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the prices in the region are tax inclusive.' }),
  ),
})
  .annotate({ description: 'The propeties to update in the region.' })
  .annotate({ identifier: 'AdminUpdateRegion' })

export type AdminUpdateRegion = Schema.Schema.Type<typeof AdminUpdateRegionSchema>

export const AdminUpdateReservationSchema = Schema.Struct({
  location_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the associated location.' }),
  ),
  quantity: Schema.optionalKey(Schema.Number.annotate({ description: 'The reserved quantity.' })),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: "The reservation's description." }),
  ),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The reservation's metadata. Can hold custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/admin#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
})
  .annotate({ description: 'The properties to update in the reservation.' })
  .annotate({ identifier: 'AdminUpdateReservation' })

export type AdminUpdateReservation = Schema.Schema.Type<typeof AdminUpdateReservationSchema>

export const AdminUpdateReturnItemsSchema = Schema.Struct({
  quantity: Schema.optionalKey(Schema.Number.annotate({ description: "The item's quantity." })),
  internal_note: Schema.optionalKey(
    Schema.String.annotate({ description: 'A note viewed only by admin users.' }),
  ),
  reason_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the associated return reason.' }),
  ),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The claim's metadata, can hold custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/admin#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
})
  .annotate({ description: 'The details to update in the item.' })
  .annotate({ identifier: 'AdminUpdateReturnItems' })

export type AdminUpdateReturnItems = Schema.Schema.Type<typeof AdminUpdateReturnItemsSchema>

export const AdminUpdateReturnReasonSchema = Schema.Struct({
  label: Schema.String.annotate({ description: "The return reason's label." }),
  value: Schema.String.annotate({ description: "The return reason's value." }),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: "The return reason's description." }),
  ),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The return reason's metadata, can hold custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/admin#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
})
  .annotate({ description: 'The details to update in a return reason.' })
  .annotate({ identifier: 'AdminUpdateReturnReason' })

export type AdminUpdateReturnReason = Schema.Schema.Type<typeof AdminUpdateReturnReasonSchema>

export const AdminUpdateReturnRequestSchema = Schema.Struct({
  location_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the location to return items to.' }),
  ),
  no_notification: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the customer should receive notifications about updates to the return.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The return's metadata, can hold custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/admin#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
})
  .annotate({ description: "The return's details." })
  .annotate({ identifier: 'AdminUpdateReturnRequest' })

export type AdminUpdateReturnRequest = Schema.Schema.Type<typeof AdminUpdateReturnRequestSchema>

export const AdminUpdateReturnShippingSchema = Schema.Struct({
  custom_amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Set a custom price for the shipping method.' }),
  ),
  internal_note: Schema.optionalKey(
    Schema.String.annotate({ description: 'A note viewed only by admin users.' }),
  ),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The return's metadata, can hold custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/admin#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
})
  .annotate({ description: "The shipping method's details." })
  .annotate({ identifier: 'AdminUpdateReturnShipping' })

export type AdminUpdateReturnShipping = Schema.Schema.Type<typeof AdminUpdateReturnShippingSchema>

export const AdminUpdateSalesChannelSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: "The sales channel's name." })),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: "The sales channel's description." }),
  ),
  is_disabled: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the sales channel is disabled.' }),
  ),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The sales channel's metadata, can hold custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/admin#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
})
  .annotate({ description: 'The properties to update in the sales channel.' })
  .annotate({ identifier: 'AdminUpdateSalesChannel' })

export type AdminUpdateSalesChannel = Schema.Schema.Type<typeof AdminUpdateSalesChannelSchema>

export const PriceRuleSchema = Schema.Struct({
  attribute: Schema.String.annotate({ description: "The rule's attribute." }),
  operator: Schema.Literals(['gt', 'lt', 'eq', 'lte', 'gte']).annotate({
    description: "The rule's operator.",
  }),
  value: Schema.Number.annotate({ description: "The rule's value." }),
})
  .annotate({ description: "The price rule's details." })
  .annotate({ identifier: 'PriceRule' })

export type PriceRule = Schema.Schema.Type<typeof PriceRuleSchema>

export const AdminUpdateShippingOptionPriceWithCurrencySchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The price's ID. If not provided, a new price is created; existing prices whose ID isn't included in the request are deleted.",
    }),
  ),
  currency_code: Schema.optionalKey(
    Schema.String.annotate({
      description: "The price's currency code.",
      jsonSchemaExamples: ['usd'],
    }),
  ),
  amount: Schema.optionalKey(Schema.Number.annotate({ description: "The price's amount." })),
  rules: Schema.optionalKey(
    Schema.Array(PriceRuleSchema).annotate({
      description:
        "The price's rules. These rules replace the price's existing rules, so omit a rule to remove it.",
    }),
  ),
})
  .annotate({ description: 'The properties to update in a shipping option price with a currency.' })
  .annotate({ identifier: 'AdminUpdateShippingOptionPriceWithCurrency' })

export type AdminUpdateShippingOptionPriceWithCurrency = Schema.Schema.Type<
  typeof AdminUpdateShippingOptionPriceWithCurrencySchema
>

export const AdminUpdateShippingOptionPriceWithRegionSchema = Schema.Struct({
  id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The price's ID. If not provided, a new price is created; existing prices whose ID isn't included in the request are deleted.",
    }),
  ),
  region_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the region the price is associated with.' }),
  ),
  amount: Schema.optionalKey(Schema.Number.annotate({ description: "The price's amount." })),
  rules: Schema.optionalKey(
    Schema.Array(PriceRuleSchema).annotate({
      description:
        "The price's rules. These rules replace the price's existing rules, so omit a rule to remove it.",
    }),
  ),
})
  .annotate({ description: 'The properties to update in a shipping option price with a region.' })
  .annotate({ identifier: 'AdminUpdateShippingOptionPriceWithRegion' })

export type AdminUpdateShippingOptionPriceWithRegion = Schema.Schema.Type<
  typeof AdminUpdateShippingOptionPriceWithRegionSchema
>

export const AdminUpdateShippingOptionRuleSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The rule's ID." }),
  operator: Schema.Literals(['gt', 'lt', 'eq', 'ne', 'in', 'lte', 'gte', 'nin']).annotate({
    description: 'The operator used to check whether a rule applies.',
  }),
  attribute: Schema.String.annotate({
    description: 'The name of a property or table that the rule applies to.',
    jsonSchemaExamples: ['customer_group'],
  }),
  value: Schema.Union([
    Schema.String.annotate({
      description: 'A value of the attribute that enables this rule.',
      jsonSchemaExamples: ['cusgroup_123'],
    }),
    Schema.Array(
      Schema.String.annotate({
        description: 'A value of the attribute that enables this rule.',
        jsonSchemaExamples: ['cusgroup_123'],
      }),
    ).annotate({ description: 'Values of the attribute that enable this rule.' }),
  ]),
})
  .annotate({ description: 'The properties to update in the shipping option rule.' })
  .annotate({ identifier: 'AdminUpdateShippingOptionRule' })

export type AdminUpdateShippingOptionRule = Schema.Schema.Type<
  typeof AdminUpdateShippingOptionRuleSchema
>

export const AdminUpdateShippingOptionSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: "The shipping option's name." })),
  data: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: "The shipping option's data." }),
  ),
  price_type: Schema.optionalKey(
    Schema.Literals(['flat', 'calculated']).annotate({
      description: "The shipping option's price type.",
    }),
  ),
  provider_id: Schema.optionalKey(
    Schema.String.annotate({ description: "The shipping option's provider id." }),
  ),
  shipping_profile_id: Schema.optionalKey(
    Schema.String.annotate({ description: "The shipping option's shipping profile id." }),
  ),
  type: Schema.optionalKey(AdminCreateShippingOptionTypeSchema),
  type_id: Schema.optionalKey(
    Schema.String.annotate({ description: "The shipping option's type id." }),
  ),
  prices: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        AdminUpdateShippingOptionPriceWithCurrencySchema,
        AdminUpdateShippingOptionPriceWithRegionSchema,
      ]),
    ).annotate({
      description:
        "The shipping option's prices. This array replaces the shipping option's existing prices - a price with a matching `id` is updated, a price without an `id` is created, and any existing price whose `id` isn't included is deleted. Omit this property to leave the existing prices unchanged.",
    }),
  ),
  rules: Schema.optionalKey(
    Schema.Array(
      Schema.Union([AdminCreateShippingOptionRuleSchema, AdminUpdateShippingOptionRuleSchema]),
    ).annotate({ description: "The shipping option's rules." }),
  ),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: "The shipping option's metadata." }),
  ),
})
  .annotate({ description: 'The properties to update in the shipping option type.' })
  .annotate({ identifier: 'AdminUpdateShippingOption' })

export type AdminUpdateShippingOption = Schema.Schema.Type<typeof AdminUpdateShippingOptionSchema>

export const AdminUpdateShippingOptionTypeSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.String.annotate({ description: "The shipping option type's code." }),
  ),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: "The shipping option type's description." }),
  ),
  label: Schema.optionalKey(
    Schema.String.annotate({ description: "The shipping option type's label." }),
  ),
})
  .annotate({ description: 'The properties to update in the shipping option type.' })
  .annotate({ identifier: 'AdminUpdateShippingOptionType' })

export type AdminUpdateShippingOptionType = Schema.Schema.Type<
  typeof AdminUpdateShippingOptionTypeSchema
>

export const AdminUpdateShippingProfileSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: "The shipping profile's name." })),
  type: Schema.optionalKey(Schema.String.annotate({ description: "The shipping profile's type." })),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The shipping profile's metadata.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/admin#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
})
  .annotate({ description: 'The properties to update in the shipping profile.' })
  .annotate({ identifier: 'AdminUpdateShippingProfile' })

export type AdminUpdateShippingProfile = Schema.Schema.Type<typeof AdminUpdateShippingProfileSchema>

export const AdminUpdateStockLocationSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: "The stock location's name." })),
  address: Schema.optionalKey(AdminUpsertStockLocationAddressSchema),
  address_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of an existing stock location address to associate the stock location with.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The stock location's metadata, can hold custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/admin#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
})
  .annotate({ description: 'The properties to update in a stock location.' })
  .annotate({ identifier: 'AdminUpdateStockLocation' })

export type AdminUpdateStockLocation = Schema.Schema.Type<typeof AdminUpdateStockLocationSchema>

export const AdminUpdateStoreSupportedCurrencySchema = Schema.Struct({
  currency_code: Schema.String.annotate({
    description: "The currency's code.",
    jsonSchemaExamples: ['usd'],
  }),
  is_default: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the currency is the default in the store.' }),
  ),
  is_tax_inclusive: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether prices using this currency are tax inclusive.',
    }),
  ),
})
  .annotate({ description: 'The details to update in a supported currency of the store.' })
  .annotate({ identifier: 'AdminUpdateStoreSupportedCurrency' })

export type AdminUpdateStoreSupportedCurrency = Schema.Schema.Type<
  typeof AdminUpdateStoreSupportedCurrencySchema
>

export const AdminUpdateStoreSupportedLocaleSchema = Schema.Struct({
  locale_code: Schema.String.annotate({
    description:
      "The locale's code in [BCP 47 format](https://gist.github.com/typpo/b2b828a35e683b9bf8db91b5404f1bd1).",
    jsonSchemaExamples: ['fr-FR'],
  }),
})
  .annotate({ description: "The payload to update a store's supported locale." })
  .annotate({ identifier: 'AdminUpdateStoreSupportedLocale' })

export type AdminUpdateStoreSupportedLocale = Schema.Schema.Type<
  typeof AdminUpdateStoreSupportedLocaleSchema
>

export const AdminUpdateStoreSchema = Schema.Struct({
  name: Schema.optionalKey(Schema.String.annotate({ description: "The store's name." })),
  supported_currencies: Schema.optionalKey(
    Schema.Array(AdminUpdateStoreSupportedCurrencySchema).annotate({
      description: "The store's supported currencies.",
    }),
  ),
  default_sales_channel_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the default sales channel in the store.' }),
  ),
  default_region_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the default region in the store.' }),
  ),
  default_location_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the default stock location in the store.' }),
  ),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The store's metadata, can hold custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/admin#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
  supported_locales: Schema.optionalKey(
    Schema.Array(AdminUpdateStoreSupportedLocaleSchema).annotate({
      description: "The store's supported locales.",
    }),
  ),
})
  .annotate({ description: 'The properties to update in a store.' })
  .annotate({ identifier: 'AdminUpdateStore' })

export type AdminUpdateStore = Schema.Schema.Type<typeof AdminUpdateStoreSchema>

export const AdminUpdateTaxRateSchema = Schema.Struct({
  rate: Schema.optionalKey(Schema.Number.annotate({ description: 'The rate to charge.' })),
  code: Schema.optionalKey(
    Schema.String.annotate({ description: 'The code that the tax rate is identified by.' }),
  ),
  rules: Schema.optionalKey(
    Schema.Array(AdminCreateTaxRateRuleSchema).annotate({ description: "The tax rate's rules." }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: "The tax rate's name." })),
  is_default: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the tax rate is the default in the store.' }),
  ),
  is_combinable: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the tax rate should be combined with parent rates.',
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/resources/commerce-modules/tax/tax-rates-and-rules#combinable-tax-rates',
      },
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The tax rate's metadata, can hold custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/admin#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
})
  .annotate({ description: 'The properties to update in the tax rate.' })
  .annotate({ identifier: 'AdminUpdateTaxRate' })

export type AdminUpdateTaxRate = Schema.Schema.Type<typeof AdminUpdateTaxRateSchema>

export const AdminUpdateTaxRegionSchema = Schema.Struct({
  province_code: Schema.optionalKey(
    Schema.String.annotate({
      description: "The tax region's ISO 3166-2 province code. Must be lower-case.",
      jsonSchemaExamples: ['us-ca'],
      jsonSchemaExternalDocs: {
        url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
        description: 'Learn more about ISO 3166-2',
      },
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The tax region's metadata, can hold custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/admin#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
  provider_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the tax provider to use when calculating taxes for this tax region.',
    }),
  ),
})
  .annotate({ description: 'The details to update in a tax region.' })
  .annotate({ identifier: 'AdminUpdateTaxRegion' })

export type AdminUpdateTaxRegion = Schema.Schema.Type<typeof AdminUpdateTaxRegionSchema>

export const AdminUpdateTranslationSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'The ID of the translation to update.' }),
  reference: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The resource that the translation belongs to.',
      jsonSchemaExamples: ['product'],
    }),
  ),
  reference_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the resource that the translation belongs to. For example, the ID of a product.',
      jsonSchemaExamples: ['prod_123'],
    }),
  ),
  locale_code: Schema.optionalKey(
    Schema.String.annotate({
      description: "The translation's locale code in BCP 47 format.",
      jsonSchemaExamples: ['fr-FR'],
    }),
  ),
  translations: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        'The translation key-value pairs. Each key is a field in the resource, and the value is the translated text.',
      jsonSchemaExamples: [
        { title: 'Chaussures Modifiées', description: 'Des chaussures élégantes et modifiées.' },
      ],
    }),
  ),
})
  .annotate({ description: 'The data for updating a translation.' })
  .annotate({ identifier: 'AdminUpdateTranslation' })

export type AdminUpdateTranslation = Schema.Schema.Type<typeof AdminUpdateTranslationSchema>

export const AdminUpdateUserSchema = Schema.Struct({
  first_name: Schema.optionalKey(Schema.String.annotate({ description: "The user's first name." })),
  last_name: Schema.optionalKey(Schema.String.annotate({ description: "The user's last name." })),
  avatar_url: Schema.optionalKey(
    Schema.String.annotate({ description: "The URL of the user's avatar." }),
  ),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The user's metadata, can hold custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/admin#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
})
  .annotate({ description: 'The properties to update in a user.' })
  .annotate({ identifier: 'AdminUpdateUser' })

export type AdminUpdateUser = Schema.Schema.Type<typeof AdminUpdateUserSchema>

export const AdminUpdateVariantInventoryItemSchema = Schema.Struct({
  required_quantity: Schema.Number.annotate({
    description:
      'The number of units a single quantity is equivalent to. For example, if a customer orders one quantity of the variant, Medusa checks the availability of the quantity multiplied by the value set for `required_quantity`. When the customer orders the quantity, Medusa reserves the ordered quantity multiplied by the value set for `required_quantity`.',
  }),
})
  .annotate({
    description: "The properties to update of the variant's inventory item association.",
  })
  .annotate({ identifier: 'AdminUpdateVariantInventoryItem' })

export type AdminUpdateVariantInventoryItem = Schema.Schema.Type<
  typeof AdminUpdateVariantInventoryItemSchema
>

export const AdminUpdateViewConfigurationSchema = Schema.Struct({
  set_active: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the view is set as active.' }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: "The view's name." })),
  is_system_default: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the view is the system default.' }),
  ),
  configuration: Schema.optionalKey(
    Schema.Struct({
      search: Schema.optionalKey(
        Schema.String.annotate({ description: 'The search query used in the view.' }),
      ),
      visible_columns: Schema.optionalKey(
        Schema.Array(
          Schema.String.annotate({ description: "The visible column's name." }),
        ).annotate({ description: "The configuration's visible columns." }),
      ),
      column_order: Schema.optionalKey(
        Schema.Array(Schema.String.annotate({ description: "The column's name." })).annotate({
          description: 'The columns in the order they should be displayed.',
        }),
      ),
      column_widths: Schema.optionalKey(
        Schema.Struct({}).annotate({ description: 'The column widths in the view.' }),
      ),
      filters: Schema.optionalKey(
        Schema.Struct({}).annotate({ description: 'The filters applied to the view.' }),
      ),
      sorting: Schema.optionalKey(
        Schema.Struct({
          id: Schema.String.annotate({ description: 'The ID of the sorting column.' }),
          desc: Schema.Boolean.annotate({ description: 'Whether the sorting is descending.' }),
        }).annotate({ description: 'The sorting applied to the view.' }),
      ),
    }).annotate({ description: "The view's configuration." }),
  ),
})
  .annotate({ description: 'The details to update in a view configuration.' })
  .annotate({ identifier: 'AdminUpdateViewConfiguration' })

export type AdminUpdateViewConfiguration = Schema.Schema.Type<
  typeof AdminUpdateViewConfigurationSchema
>

export const AdminUploadPreSignedUrlSchema = Schema.Struct({
  originalname: Schema.String.annotate({ description: "The file's original name." }),
  size: Schema.Number.annotate({ description: "The file's size in bytes." }),
  mime_type: Schema.String.annotate({
    description: "The file's mime type.",
    jsonSchemaExamples: ['text/csv'],
  }),
  access: Schema.optionalKey(
    Schema.Literals(['public', 'private']).annotate({
      description:
        'The access level of the file. If `private`, the file will not be publicly accessible. The default value depends on the configured File Module Provider.',
    }),
  ),
})
  .annotate({ description: 'The details of the file to upload.' })
  .annotate({ identifier: 'AdminUploadPreSignedUrl' })

export type AdminUploadPreSignedUrl = Schema.Schema.Type<typeof AdminUploadPreSignedUrlSchema>

export const AdminUploadPreSignedUrlResponseSchema = Schema.Struct({
  url: Schema.String.annotate({ description: "The file's pre-signed upload URL." }),
  filename: Schema.String.annotate({ description: "The file's filename." }),
  originalname: Schema.String.annotate({ description: "The file's orignal name." }),
  mime_type: Schema.String.annotate({
    description: "The file's mime type.",
    jsonSchemaExamples: ['text/csv'],
  }),
  extension: Schema.String.annotate({
    description: "The file's extension.",
    jsonSchemaExamples: ['csv'],
  }),
  size: Schema.Number.annotate({ description: "The file's size in bytes." }),
})
  .annotate({ description: 'The result of the pre-signed URL upload request.' })
  .annotate({ identifier: 'AdminUploadPreSignedUrlResponse' })

export type AdminUploadPreSignedUrlResponse = Schema.Schema.Type<
  typeof AdminUploadPreSignedUrlResponseSchema
>

export const AdminUserSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The user's ID." }),
  email: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
  ).annotate({ description: "The user's email." }),
  first_name: Schema.String.annotate({ description: "The user's first name." }),
  last_name: Schema.String.annotate({ description: "The user's last name." }),
  avatar_url: Schema.String.annotate({ description: "The URL of the user's avatar." }),
  metadata: Schema.Struct({}).annotate({
    description: "The user's metadata, can hold custom key-value pairs.",
    jsonSchemaExternalDocs: {
      url: 'https://docs.medusajs.com/api/admin#manage-metadata',
      description: 'Learn how to manage metadata',
    },
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the user was created.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the user was updated.' }),
  deleted_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the user was deleted.' }),
  roles: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ description: "The role's roles." })).annotate({
      description: "The user's roles.",
    }),
  ),
})
  .annotate({ description: "The user's details." })
  .annotate({ identifier: 'AdminUser' })

export type AdminUser = Schema.Schema.Type<typeof AdminUserSchema>

export const AdminUserAuthProvidersResponseSchema = Schema.Struct({
  providers: Schema.Array(
    Schema.String.annotate({
      description: "The provider's identifier.",
      jsonSchemaExamples: ['emailpass'],
    }),
  ).annotate({
    description:
      'The IDs of the auth providers the user can authenticate with, such as\n`emailpass`.',
  }),
})
  .annotate({
    description:
      'The list of auth providers that a user can authenticate with. These represent the auth providers that the user has previously used to log in or register with the system.',
  })
  .annotate({ identifier: 'AdminUserAuthProvidersResponse' })

export type AdminUserAuthProvidersResponse = Schema.Schema.Type<
  typeof AdminUserAuthProvidersResponseSchema
>

export const AdminUserDeleteResponseSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The user's ID." }),
  object: Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('user'))).annotate({
    description: 'The name of the deleted object.',
  }),
  deleted: Schema.Boolean.annotate({ description: 'Whether the user was deleted.' }),
})
  .annotate({ description: 'The details of the deleted user.' })
  .annotate({ identifier: 'AdminUserDeleteResponse' })

export type AdminUserDeleteResponse = Schema.Schema.Type<typeof AdminUserDeleteResponseSchema>

export const AdminUserListResponseSchema = Schema.Struct({
  limit: Schema.Number.annotate({ description: 'The maximum number of items returned.' }),
  offset: Schema.Number.annotate({
    description: 'The number of items skipped before retrieving the returned items.',
  }),
  count: Schema.Number.annotate({ description: 'The total number of items.' }),
  users: Schema.Array(AdminUserSchema).annotate({ description: 'The list of users.' }),
  estimate_count: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
      jsonSchemaDeprecated: true,
    }),
  ),
})
  .annotate({ description: 'The paginated list of users.' })
  .annotate({ identifier: 'AdminUserListResponse' })

export type AdminUserListResponse = Schema.Schema.Type<typeof AdminUserListResponseSchema>

export const AdminUserResetPasswordTokenResponseSchema = Schema.Struct({
  token: Schema.String.annotate({
    description:
      "The generated reset password token. Append it to the admin's\n`/reset-password` page as a `token` query parameter to build a link the\nuser can open to set a new password.\n\nThe token is short-lived, can only be used once, and generating it\ninvalidates any reset password token previously issued for the user.",
  }),
})
  .annotate({
    description:
      "The response for the reset password token generation for a user. This response contains the generated reset password token that can be used to reset the user's password.",
  })
  .annotate({ identifier: 'AdminUserResetPasswordTokenResponse' })

export type AdminUserResetPasswordTokenResponse = Schema.Schema.Type<
  typeof AdminUserResetPasswordTokenResponseSchema
>

export const AdminUserResponseSchema = Schema.Struct({ user: AdminUserSchema })
  .annotate({ description: "The user's details." })
  .annotate({ identifier: 'AdminUserResponse' })

export type AdminUserResponse = Schema.Schema.Type<typeof AdminUserResponseSchema>

export const AdminUserRoleListResponseSchema = Schema.Struct({
  limit: Schema.Number.annotate({ description: 'The maximum number of items retrieved.' }),
  offset: Schema.Number.annotate({
    description: 'The number of items to skip before retrieving the returned items.',
  }),
  count: Schema.Number.annotate({ description: 'The total number of items.' }),
  estimate_count: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
      jsonSchemaDeprecated: true,
    }),
  ),
  roles: Schema.Array(AdminRbacRoleSchema).annotate({ description: 'The list of roles.' }),
})
  .annotate({ description: 'The paginated list of roles assigned to the user.' })
  .annotate({ identifier: 'AdminUserRoleListResponse' })

export type AdminUserRoleListResponse = Schema.Schema.Type<typeof AdminUserRoleListResponseSchema>

export const AdminViewConfigurationSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The view configuration's ID." }),
  entity: Schema.String.annotate({ description: 'The entity the view configuration belongs to.' }),
  name: Schema.String.annotate({ description: "The view configuration's name." }),
  user_id: Schema.String.annotate({
    description:
      'The ID of the user the view configuration belongs to. If `null`, the view configuration is a system default.',
  }),
  is_system_default: Schema.Boolean.annotate({
    description: 'Whether the view configuration is the system default.',
  }),
  configuration: Schema.optionalKey(
    Schema.Struct({
      visible_columns: Schema.Array(
        Schema.String.annotate({ description: "The visible column's name." }),
      ).annotate({ description: "The configuration's visible columns." }),
      column_order: Schema.Array(
        Schema.String.annotate({ description: "The column's name." }),
      ).annotate({ description: 'The columns in the order they should be displayed.' }),
      column_widths: Schema.optionalKey(
        Schema.Struct({}).annotate({ description: 'The column widths in the view.' }),
      ),
      filters: Schema.optionalKey(
        Schema.Struct({}).annotate({ description: 'The filters applied to the view.' }),
      ),
      sorting: Schema.optionalKey(
        Schema.Struct({
          id: Schema.String.annotate({ description: 'The ID of the sorting column.' }),
          desc: Schema.Boolean.annotate({ description: 'Whether the sorting is descending.' }),
        }).annotate({ description: 'The sorting applied to the view.' }),
      ),
      search: Schema.optionalKey(
        Schema.String.annotate({ description: "The configuration's search." }),
      ),
    }).annotate({ description: "The view's configuration." }),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the view configuration was created.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the view configuration was updated.' }),
})
  .annotate({ description: 'The details of a view configuration.' })
  .annotate({ identifier: 'AdminViewConfiguration' })

export type AdminViewConfiguration = Schema.Schema.Type<typeof AdminViewConfigurationSchema>

export const AdminViewConfigurationResponseSchema = Schema.Struct({
  view_configuration: AdminViewConfigurationSchema,
})
  .annotate({ description: 'The details of a view configuration.' })
  .annotate({ identifier: 'AdminViewConfigurationResponse' })

export type AdminViewConfigurationResponse = Schema.Schema.Type<
  typeof AdminViewConfigurationResponseSchema
>

export const AdminViewsEntityColumnsResponseSchema = Schema.Struct({
  columns: Schema.Array(AdminColumnSchema).annotate({ description: "The view's columns." }),
})
  .annotate({ description: "The view's columns." })
  .annotate({ identifier: 'AdminViewsEntityColumnsResponse' })

export type AdminViewsEntityColumnsResponse = Schema.Schema.Type<
  typeof AdminViewsEntityColumnsResponseSchema
>

export const WorkflowExecutionFnSchema = Schema.Struct({
  state: Schema.Literals([
    'failed',
    'not_started',
    'invoking',
    'compensating',
    'done',
    'reverted',
    'dormant',
    'skipped',
    'skipped_failure',
    'timeout',
  ]).annotate({ description: "The invokation step's state." }),
  status: Schema.Literals([
    'idle',
    'ok',
    'waiting_response',
    'temp_failure',
    'permanent_failure',
  ]).annotate({ description: "The invokation step's state." }),
})
  .annotate({ description: "The state of the step's invokation function." })
  .annotate({ identifier: 'WorkflowExecutionFn' })

export type WorkflowExecutionFn = Schema.Schema.Type<typeof WorkflowExecutionFnSchema>

export const WorkflowExecutionDefinitionSchema = Schema.Struct({
  async: Schema.optionalKey(Schema.Boolean.annotate({ description: 'Whether the step is async.' })),
  compensateAsync: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the compensation function of the step is async.',
    }),
  ),
  noCompensation: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: "Whether the step doesn't have a compensation function.",
    }),
  ),
  continueOnPermanentFailure: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether the workflow should continue executing even if its status is changed to failed.',
    }),
  ),
  skipOnPermanentFailure: Schema.optionalKey(
    Schema.Union([
      Schema.String.annotate({
        description: 'The ID of the step to skip to in case of a permanent failure.',
      }),
      Schema.Boolean.annotate({
        description:
          'Whether the workflow should skip subsequent steps in case of a permanent failure.',
      }),
    ]),
  ),
  maxRetries: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The maximum number of times to retry the step.' }),
  ),
  noWait: Schema.Boolean.pipe(Schema.withDecodingDefault(Effect.succeed(false))).annotate({
    description:
      "Whether the workflow shouldn't wait for the step to finish before moving to the next step.",
  }),
  retryInterval: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The interval in seconds between retry attempts when the step fails.',
    }),
  ),
  retryIntervalAwaiting: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The interval in seconds to retry a step even if its status is `waiting_response`.',
    }),
  ),
  saveResponse: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether the step's response is stored." }),
  ),
  timeout: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The maximum time in seconds to wait for this step to complete. If the step exceeds this time, the step's state is changed to `timeout`, but the step continues executing.",
    }),
  ),
  autoRetry: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the step should be automatically retried if it fails.',
    }),
  ),
  maxAwaitingRetries: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The maximum number of times to retry the step while it's in the `waiting_response` state.",
    }),
  ),
})
  .annotate({ description: "The step's definition details." })
  .annotate({ identifier: 'WorkflowExecutionDefinition' })

export type WorkflowExecutionDefinition = Schema.Schema.Type<
  typeof WorkflowExecutionDefinitionSchema
>

export const AdminWorkflowExecutionExecutionSchema = Schema.Struct({
  steps: Schema.Record(
    Schema.String,
    Schema.Struct({
      id: Schema.optionalKey(Schema.String.annotate({ description: "The step's ID." })),
      invoke: Schema.optionalKey(WorkflowExecutionFnSchema),
      definition: Schema.optionalKey(WorkflowExecutionDefinitionSchema),
      compensate: Schema.optionalKey(WorkflowExecutionFnSchema),
      depth: Schema.optionalKey(
        Schema.Number.annotate({ description: "The step's depth in the workflow's execution." }),
      ),
      startedAt: Schema.optionalKey(
        Schema.Number.annotate({ description: 'The timestamp the step started executing.' }),
      ),
    }),
  ).annotate({
    description:
      "The execution's steps. Each object key is a step ID, and the value is the object whose properties are shown below.",
  }),
})
  .annotate({ description: "The workflow execution's steps details." })
  .annotate({ identifier: 'AdminWorkflowExecutionExecution' })

export type AdminWorkflowExecutionExecution = Schema.Schema.Type<
  typeof AdminWorkflowExecutionExecutionSchema
>

export const WorkflowExecutionContextSchema = Schema.Struct({
  data: Schema.optionalKey(
    Schema.Struct({
      invoke: Schema.Record(
        Schema.String,
        Schema.Struct({
          output: Schema.optionalKey(
            Schema.Struct({
              output: Schema.Unknown.annotate({ description: "the step's output" }),
              compensateInput: Schema.Unknown.annotate({
                description: "the compensation function's input.",
              }),
            }).annotate({ description: "The invokation's details." }),
          ),
        }),
      ).annotate({ description: "The step's invokation details." }),
      payload: Schema.optionalKey(
        Schema.Unknown.annotate({ description: 'the payload of the transaction.' }),
      ),
    }).annotate({ description: "The context's data." }),
  ),
  compensate: Schema.Struct({}).annotate({ description: "The context's compensate." }),
  errors: Schema.Array(
    Schema.Struct({
      error: Schema.Struct({}).annotate({ description: "The error's details." }),
      action: Schema.String.annotate({ description: "The error's action." }),
      handlerType: Schema.String.annotate({ description: "The error's handler type." }),
    }).annotate({ description: "The error's details." }),
  ).annotate({ description: "The context's errors." }),
})
  .annotate({ description: "The workflow execution's context." })
  .annotate({ identifier: 'WorkflowExecutionContext' })

export type WorkflowExecutionContext = Schema.Schema.Type<typeof WorkflowExecutionContextSchema>

export const AdminWorkflowExecutionSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The workflow execution's ID." }),
  workflow_id: Schema.String.annotate({ description: 'The ID of the workflow.' }),
  transaction_id: Schema.String.annotate({
    description: "The workflow execution's transaction ID.",
  }),
  execution: AdminWorkflowExecutionExecutionSchema,
  context: WorkflowExecutionContextSchema,
  state: Schema.Literals([
    'not_started',
    'invoking',
    'waiting_to_compensate',
    'compensating',
    'done',
    'reverted',
    'failed',
  ]).annotate({ description: "The workflow execution's state." }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the workflow execution was created.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the workflow execution was updated.' }),
  deleted_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date the workflow execution was deleted.' }),
  ),
})
  .annotate({ description: "The workflows execution's details." })
  .annotate({ identifier: 'AdminWorkflowExecution' })

export type AdminWorkflowExecution = Schema.Schema.Type<typeof AdminWorkflowExecutionSchema>

export const AdminWorkflowExecutionResponseSchema = Schema.Struct({
  workflow_execution: AdminWorkflowExecutionSchema,
})
  .annotate({ description: "The workflow execution's details." })
  .annotate({ identifier: 'AdminWorkflowExecutionResponse' })

export type AdminWorkflowExecutionResponse = Schema.Schema.Type<
  typeof AdminWorkflowExecutionResponseSchema
>

export const ApiKeyResponseSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The API key's ID." }),
  token: Schema.String.annotate({ description: "The API key's token." }),
  redacted: Schema.String.annotate({
    description:
      "The redacted form of the API key's token. This is useful when showing portion of the token. For example `sk_...123`.",
  }),
  title: Schema.String.annotate({ description: "The API key's title." }),
  type: Schema.Literals(['secret', 'publishable']).annotate({
    description:
      "The API key's type. `secret` API keys are used for authenticating admin users, and `publishable` API key are used for storefronts and similar clients to scope requests to sales channels.",
  }),
  last_used_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the API key was last used.' }),
  created_by: Schema.String.annotate({
    description: 'The ID of the user that created the API key.',
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the API key was created.' }),
  revoked_by: Schema.String.annotate({
    description: 'The ID of the user that revoked the API key.',
  }),
  revoked_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the API key was revoked.' }),
})
  .annotate({ description: "The API key's details." })
  .annotate({ identifier: 'ApiKeyResponse' })

export type ApiKeyResponse = Schema.Schema.Type<typeof ApiKeyResponseSchema>

export const AuthAdminSessionResponseSchema = Schema.Struct({
  user: AdminUserSchema.annotate({ description: 'The logged-in user.' }),
})
  .annotate({ description: "The authenticated user's details." })
  .annotate({ identifier: 'AuthAdminSessionResponse' })

export type AuthAdminSessionResponse = Schema.Schema.Type<typeof AuthAdminSessionResponseSchema>

export const AuthCallbackResponseSchema = Schema.Struct({
  location: Schema.String.annotate({
    description:
      'The location to redirect the user to for further authentication with the third-party provider.',
  }),
})
  .annotate({ description: "The authentication's details." })
  .annotate({ identifier: 'AuthCallbackResponse' })

export type AuthCallbackResponse = Schema.Schema.Type<typeof AuthCallbackResponseSchema>

export const AuthProviderSchema = Schema.Struct({
  id: Schema.String.annotate({
    description:
      'The registered instance ID of the provider, used in authentication routes\n(for example, `okta` in `POST /auth/user/okta`).',
  }),
  identifier: Schema.String.annotate({
    description: "The provider's static identifier (for example, `oidc` or `emailpass`).",
  }),
  display_name: Schema.String.annotate({
    description: 'The name to display for the provider in a frontend application.',
  }),
  flow: Schema.Literals(['credentials', 'redirect']).annotate({
    description:
      'The authentication flow the provider uses:\n\n- `credentials`: the client submits credentials (for example, email and\npassword) directly to the authentication route.\n- `redirect`: the client is redirected to the provider (for example, an\nOIDC identity provider) and returns through a callback.\n\nA frontend can use this to decide whether to render a credentials form or a\n"Continue with ..." redirect button.',
  }),
})
  .annotate({
    description:
      'The public information of a registered auth provider instance. This is safe\nto expose to unauthenticated clients and never contains provider options or\nsecrets.',
  })
  .annotate({ identifier: 'AuthProvider' })

export type AuthProvider = Schema.Schema.Type<typeof AuthProviderSchema>

export const AuthProvidersListResponseSchema = Schema.Struct({
  providers: Schema.Array(AuthProviderSchema).annotate({
    description: 'The list of auth providers.',
  }),
})
  .annotate({ description: 'The response of listing the auth providers available.' })
  .annotate({ identifier: 'AuthProvidersListResponse' })

export type AuthProvidersListResponse = Schema.Schema.Type<typeof AuthProvidersListResponseSchema>

export const AuthResponseSchema = Schema.Struct({
  token: Schema.String.annotate({
    description: 'The JWT token used for registration or authentication.',
  }),
})
  .annotate({ description: "The authentication's details." })
  .annotate({ identifier: 'AuthResponse' })

export type AuthResponse = Schema.Schema.Type<typeof AuthResponseSchema>

export const StoreCustomerAddressSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The address's ID." }),
  address_name: Schema.String.annotate({ description: "The address's name." }),
  is_default_shipping: Schema.Boolean.annotate({
    description: 'Whether the address is used for shipping by default.',
  }),
  is_default_billing: Schema.Boolean.annotate({
    description: 'Whether the address is used for billing by default.',
  }),
  customer_id: Schema.String.annotate({
    description: 'The ID of the customer the address belongs to.',
  }),
  company: Schema.String.annotate({ description: "The address's company." }),
  first_name: Schema.String.annotate({ description: "The address's first name." }),
  last_name: Schema.String.annotate({ description: "The address's last name." }),
  address_1: Schema.String.annotate({ description: "The address's first line." }),
  address_2: Schema.String.annotate({ description: "The address's second line." }),
  city: Schema.String.annotate({ description: "The address's city." }),
  country_code: Schema.String.annotate({
    description: "The address's country code.",
    jsonSchemaExamples: ['usd'],
  }),
  province: Schema.String.annotate({
    description: "The address's lower-case ISO 3166-2 province code.",
    jsonSchemaExamples: ['us-ca'],
    jsonSchemaExternalDocs: {
      url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
      description: 'Learn more about ISO 3166-2',
    },
  }),
  postal_code: Schema.String.annotate({ description: "The address's postal code." }),
  phone: Schema.String.annotate({ description: "The address's phone." }),
  metadata: Schema.Struct({}).annotate({
    description: "The address's metadata, can hold custom key-value pairs.",
    jsonSchemaExternalDocs: {
      url: 'https://docs.medusajs.com/api/store#manage-metadata',
      description: 'Learn how to manage metadata',
    },
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the address was created.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the address was updated.' }),
})
  .annotate({ description: "The customer address's details" })
  .annotate({ identifier: 'StoreCustomerAddress' })

export type StoreCustomerAddress = Schema.Schema.Type<typeof StoreCustomerAddressSchema>

export const StoreCustomerSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The customer's ID." }),
  email: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
  ).annotate({ description: "The customer's email." }),
  default_billing_address_id: Schema.String.annotate({
    description: 'The ID of the address used for billing by default.',
  }),
  default_shipping_address_id: Schema.String.annotate({
    description: 'The ID of the address used for shipping by default.',
  }),
  company_name: Schema.String.annotate({ description: "The customer's company name." }),
  first_name: Schema.String.annotate({ description: "The customer's first name." }),
  last_name: Schema.String.annotate({ description: "The customer's last name." }),
  addresses: Schema.Array(StoreCustomerAddressSchema).annotate({
    description: "The customer's addresses.",
  }),
  phone: Schema.optionalKey(Schema.String.annotate({ description: "The customer's phone." })),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The customer's metadata, can hold custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/store#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date the customer was created.' }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date the customer was updated.' }),
  ),
  deleted_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date the customer was deleted.' }),
  ),
})
  .annotate({ description: "The customer's details." })
  .annotate({ identifier: 'StoreCustomer' })

export type StoreCustomer = Schema.Schema.Type<typeof StoreCustomerSchema>

export const AuthStoreSessionResponseSchema = Schema.Struct({
  user: StoreCustomerSchema.annotate({ description: 'The logged-in customer.' }),
})
  .annotate({ description: "The authenticated customer's details." })
  .annotate({ identifier: 'AuthStoreSessionResponse' })

export type AuthStoreSessionResponse = Schema.Schema.Type<typeof AuthStoreSessionResponseSchema>

export const BaseRegionCountrySchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The country's ID." }),
  iso_2: Schema.optionalKey(
    Schema.String.annotate({ description: "The country's iso 2.", jsonSchemaExamples: ['us'] }),
  ),
  iso_3: Schema.optionalKey(
    Schema.String.annotate({ description: "The country's iso 3.", jsonSchemaExamples: ['usa'] }),
  ),
  num_code: Schema.optionalKey(
    Schema.String.annotate({ description: "The country's num code.", jsonSchemaExamples: [840] }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: "The country's name." })),
  display_name: Schema.optionalKey(
    Schema.String.annotate({ description: "The country's display name." }),
  ),
})
  .annotate({ description: "The country's details." })
  .annotate({ identifier: 'BaseRegionCountry' })

export type BaseRegionCountry = Schema.Schema.Type<typeof BaseRegionCountrySchema>

export const BaseRegionSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The region's ID." }),
  name: Schema.String.annotate({ description: "The region's name." }),
  currency_code: Schema.String.annotate({ description: "The region's currency code." }),
  automatic_taxes: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "The region's automatic taxes." }),
  ),
  countries: Schema.optionalKey(
    Schema.Array(BaseRegionCountrySchema).annotate({ description: "The region's countries." }),
  ),
  payment_providers: Schema.optionalKey(
    Schema.Array(AdminPaymentProviderSchema).annotate({
      description: "The region's payment providers.",
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The region's metadata.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/store#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: "The region's created at." }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: "The region's updated at." }),
  ),
})
  .annotate({ description: "The region's details." })
  .annotate({ identifier: 'BaseRegion' })

export type BaseRegion = Schema.Schema.Type<typeof BaseRegionSchema>

export const BaseCartAddressSchema = Schema.Struct({})
  .annotate({ description: "The cart's shipping address." })
  .annotate({ identifier: 'BaseCartAddress' })

export type BaseCartAddress = Schema.Schema.Type<typeof BaseCartAddressSchema>

export const BaseShippingMethodTaxLineSchema = Schema.Struct({
  shipping_method: Schema.Struct({}),
  shipping_method_id: Schema.String.annotate({
    description: 'The ID of the shipping method this tax line belongs to.',
  }),
  total: Schema.Number.annotate({
    description: "The method's total including taxes and promotions.",
  }),
  subtotal: Schema.Number.annotate({
    description: "The method's total excluding taxes, including promotions.",
  }),
  id: Schema.String.annotate({ description: "The tax line's ID." }),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: "The tax line's description." }),
  ),
  tax_rate_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the applied tax rate.' }),
  ),
  code: Schema.String.annotate({ description: 'The code that the tax rate is identified by.' }),
  rate: Schema.Number.annotate({ description: 'The charged rate.' }),
  provider_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the tax provider used to calculate the tax line.',
    }),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the tax line was created.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the tax line was updated.' }),
})
  .annotate({ description: "The tax line's details" })
  .annotate({ identifier: 'BaseShippingMethodTaxLine' })

export type BaseShippingMethodTaxLine = Schema.Schema.Type<typeof BaseShippingMethodTaxLineSchema>

export const BaseShippingMethodAdjustmentSchema = Schema.Struct({
  shipping_method: Schema.Struct({}),
  shipping_method_id: Schema.String.annotate({
    description: 'The ID of the shipping method this adjustment applies on.',
  }),
  id: Schema.String.annotate({ description: "The adjustment's ID." }),
  code: Schema.optionalKey(Schema.String.annotate({ description: "The adjustment's code." })),
  amount: Schema.Number.annotate({ description: "The adjustment's amount." }),
  cart_id: Schema.String.annotate({ description: 'The ID of the associated cart.' }),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: "The adjustment's description." }),
  ),
  promotion_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the applied promotion.' }),
  ),
  provider_id: Schema.optionalKey(
    Schema.String.annotate({ description: "The adjustment's provider ID." }),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the adjustment was created.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the adjustment was updated.' }),
})
  .annotate({ description: "The adjustment's details." })
  .annotate({ identifier: 'BaseShippingMethodAdjustment' })

export type BaseShippingMethodAdjustment = Schema.Schema.Type<
  typeof BaseShippingMethodAdjustmentSchema
>

export const BaseCartShippingMethodSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The shipping method's ID." }),
  cart_id: Schema.String.annotate({
    description: 'The ID of the cart this shipping method belongs to.',
  }),
  name: Schema.String.annotate({ description: "The shipping method's name." }),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: "The shipping method's description." }),
  ),
  amount: Schema.Number.annotate({ description: "The shipping method's amount." }),
  is_tax_inclusive: Schema.Boolean.annotate({
    description: "Whether the shipping method's amount is tax inclusive.",
  }),
  shipping_option_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the shipping option this method was created from.',
    }),
  ),
  data: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        "The shipping method's data, useful for fulfillment handling by third-party services.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/resources/commerce-modules/cart/concepts#data-property',
      },
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The shipping method's metadata, can hold custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/store#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
  tax_lines: Schema.optionalKey(
    Schema.Array(BaseShippingMethodTaxLineSchema).annotate({
      description: "The shipping method's tax lines.",
    }),
  ),
  adjustments: Schema.optionalKey(
    Schema.Array(BaseShippingMethodAdjustmentSchema).annotate({
      description: "The shipping method's adjustments, such as applied promotions.",
    }),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the shipping method was created.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the shipping method was updated.' }),
  original_total: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The shipping method's original total before discounts, including taxes.",
    }),
  ),
  original_subtotal: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The shipping method's original subtotal before discounts, excluding taxes.",
    }),
  ),
  original_tax_total: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The shipping method's original tax total before discounts.",
    }),
  ),
  total: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The shipping method's total after discounts, including taxes.",
    }),
  ),
  subtotal: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The shipping method's subtotal before discounts, excluding taxes.",
    }),
  ),
  tax_total: Schema.optionalKey(
    Schema.Number.annotate({ description: "The shipping method's tax total after discounts." }),
  ),
  discount_total: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The total amount of discounts applied to the shipping method, including the tax portion of discounts.',
    }),
  ),
  discount_tax_total: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The total amount of discounts applied to the shipping method's tax. Represents the tax portion of discounts.",
    }),
  ),
})
  .annotate({ description: "A cart's shipping method." })
  .annotate({ identifier: 'BaseCartShippingMethod' })

export type BaseCartShippingMethod = Schema.Schema.Type<typeof BaseCartShippingMethodSchema>

export const BaseCartSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The cart's ID." }),
  region: Schema.optionalKey(BaseRegionSchema),
  region_id: Schema.optionalKey(Schema.String.annotate({ description: "The cart's region id." })),
  customer_id: Schema.optionalKey(
    Schema.String.annotate({ description: "The cart's customer id." }),
  ),
  sales_channel_id: Schema.optionalKey(
    Schema.String.annotate({ description: "The cart's sales channel id." }),
  ),
  email: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    ).annotate({ description: "The cart's email." }),
  ),
  currency_code: Schema.String.annotate({ description: "The cart's currency code." }),
  shipping_address: Schema.optionalKey(BaseCartAddressSchema),
  billing_address: Schema.optionalKey(BaseCartAddressSchema),
  items: Schema.optionalKey(
    Schema.Array(Schema.Struct({})).annotate({ description: "The cart's items." }),
  ),
  shipping_methods: Schema.optionalKey(
    Schema.Array(BaseCartShippingMethodSchema).annotate({
      description: "The cart's shipping methods.",
    }),
  ),
  payment_collection: Schema.optionalKey(BasePaymentCollectionSchema),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The cart's metadata.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/store#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: "The cart's created at." }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: "The cart's updated at." }),
  ),
  original_item_total: Schema.Number.annotate({
    description: "The sum of all line items' original totals before discounts, including taxes.",
  }),
  original_item_subtotal: Schema.Number.annotate({
    description: "The sum of all line items' original subtotals before discounts, excluding taxes.",
  }),
  original_item_tax_total: Schema.Number.annotate({
    description: "The sum of all line items' original tax totals before discounts.",
  }),
  item_total: Schema.Number.annotate({
    description: "The sum of all line items' totals after discounts, including taxes.",
  }),
  item_subtotal: Schema.Number.annotate({
    description: "The sum of all line items' subtotals before discounts, excluding taxes.",
  }),
  item_tax_total: Schema.Number.annotate({
    description: "The sum of all line items' tax totals after discounts.",
  }),
  original_total: Schema.Number.annotate({
    description:
      "The cart's total before discounts, including taxes. Calculated as the sum of `original_item_total` and `original_shipping_total`.",
  }),
  original_subtotal: Schema.Number.annotate({
    description:
      "The cart's subtotal before discounts, excluding taxes. Calculated as the sum of `original_item_subtotal` and `original_shipping_subtotal`.",
  }),
  original_tax_total: Schema.Number.annotate({
    description:
      "The cart's tax total before discounts. Calculated as the sum of `original_item_tax_total` and `original_shipping_tax_total`.",
  }),
  total: Schema.Number.annotate({
    description: "The cart's final total after discounts and credit lines, including taxes.",
  }),
  subtotal: Schema.Number.annotate({
    description:
      "The cart's subtotal before discounts, excluding taxes. Calculated as the sum of `item_subtotal` and `shipping_subtotal`.",
  }),
  tax_total: Schema.Number.annotate({
    description:
      "The cart's tax total after discounts. Calculated as the sum of `item_tax_total` and `shipping_tax_total`.",
  }),
  discount_total: Schema.Number.annotate({
    description:
      'The total amount of discounts applied to the cart, including the tax portion of discounts.',
  }),
  discount_tax_total: Schema.Number.annotate({
    description:
      "The total amount of discounts applied to the cart's tax. Represents the tax portion of discounts.",
  }),
  gift_card_total: Schema.Number.annotate({ description: "The cart's gift card total." }),
  gift_card_tax_total: Schema.Number.annotate({ description: "The cart's gift card tax total." }),
  shipping_total: Schema.Number.annotate({
    description: "The sum of all shipping methods' totals after discounts, including taxes.",
  }),
  shipping_subtotal: Schema.Number.annotate({
    description: "The sum of all shipping methods' subtotals before discounts, excluding taxes.",
  }),
  shipping_tax_total: Schema.Number.annotate({
    description: "The sum of all shipping methods' tax totals after discounts.",
  }),
  original_shipping_total: Schema.Number.annotate({
    description:
      "The sum of all shipping methods' original totals before discounts, including taxes.",
  }),
  original_shipping_subtotal: Schema.Number.annotate({
    description:
      "The sum of all shipping methods' original subtotals before discounts, excluding taxes.",
  }),
  original_shipping_tax_total: Schema.Number.annotate({
    description: "The sum of all shipping methods' original tax totals before discounts.",
  }),
  completed_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date the cart was completed.' }),
  ),
})
  .annotate({ description: "The item's cart." })
  .annotate({ identifier: 'BaseCart' })

export type BaseCart = Schema.Schema.Type<typeof BaseCartSchema>

export const BaseLineItemAdjustmentSchema = Schema.Struct({
  item: Schema.Struct({}),
  item_id: Schema.String.annotate({
    description: 'The ID of the item this adjustment applies on.',
  }),
  id: Schema.String.annotate({ description: "The adjustment's ID." }),
  code: Schema.optionalKey(Schema.String.annotate({ description: "The adjustment's code." })),
  amount: Schema.Number.annotate({ description: "The adjustment's amount." }),
  cart_id: Schema.String.annotate({
    description: 'The ID of the cart this adjustment belongs to.',
  }),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: "The adjustment's description." }),
  ),
  promotion_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the promotion applied by this adjustment.' }),
  ),
  provider_id: Schema.optionalKey(
    Schema.String.annotate({ description: "The adjustment's provider ID." }),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the adjustment was created.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the adjustment was updated.' }),
})
  .annotate({ description: "The adjustment's details." })
  .annotate({ identifier: 'BaseLineItemAdjustment' })

export type BaseLineItemAdjustment = Schema.Schema.Type<typeof BaseLineItemAdjustmentSchema>

export const BaseCartLineItemSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The item's ID." }),
  title: Schema.String.annotate({ description: "The item's title." }),
  subtitle: Schema.optionalKey(Schema.String.annotate({ description: "The item's subtitle." })),
  thumbnail: Schema.optionalKey(Schema.String.annotate({ description: "The item's thumbnail." })),
  quantity: Schema.Number.annotate({ description: "The item's quantity." }),
  product: Schema.optionalKey(BaseProductSchema),
  product_id: Schema.optionalKey(Schema.String.annotate({ description: "The item's product id." })),
  product_title: Schema.optionalKey(
    Schema.String.annotate({ description: "The item's product title." }),
  ),
  product_description: Schema.optionalKey(
    Schema.String.annotate({ description: "The item's product description." }),
  ),
  product_subtitle: Schema.optionalKey(
    Schema.String.annotate({ description: "The item's product subtitle." }),
  ),
  product_type: Schema.optionalKey(
    Schema.String.annotate({ description: "The item's product type." }),
  ),
  product_collection: Schema.optionalKey(
    Schema.String.annotate({ description: "The item's product collection." }),
  ),
  product_handle: Schema.optionalKey(
    Schema.String.annotate({ description: "The item's product handle." }),
  ),
  variant: Schema.optionalKey(BaseProductVariantSchema),
  variant_id: Schema.optionalKey(Schema.String.annotate({ description: "The item's variant id." })),
  variant_sku: Schema.optionalKey(
    Schema.String.annotate({ description: "The item's variant sku." }),
  ),
  variant_barcode: Schema.optionalKey(
    Schema.String.annotate({ description: "The item's variant barcode." }),
  ),
  variant_title: Schema.optionalKey(
    Schema.String.annotate({ description: "The item's variant title." }),
  ),
  variant_option_values: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: "The item's variant option values." }),
  ),
  requires_shipping: Schema.Boolean.annotate({ description: "The item's requires shipping." }),
  is_discountable: Schema.Boolean.annotate({ description: "The item's is discountable." }),
  is_tax_inclusive: Schema.Boolean.annotate({ description: "The item's is tax inclusive." }),
  compare_at_unit_price: Schema.optionalKey(
    Schema.Number.annotate({ description: "The item's compare at unit price." }),
  ),
  unit_price: Schema.Number.annotate({ description: "The item's unit price." }),
  tax_lines: Schema.optionalKey(
    Schema.Array(Schema.Struct({})).annotate({ description: "The item's tax lines." }),
  ),
  adjustments: Schema.optionalKey(
    Schema.Array(BaseLineItemAdjustmentSchema).annotate({ description: "The item's adjustments." }),
  ),
  cart: BaseCartSchema,
  cart_id: Schema.String.annotate({ description: "The item's cart id." }),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The item's metadata.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/store#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: "The item's created at." }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: "The item's updated at." }),
  ),
  deleted_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: "The item's deleted at." }),
  ),
  original_total: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The line item's original total before discounts, including taxes.",
    }),
  ),
  original_subtotal: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The line item's original subtotal before discounts, excluding taxes.",
    }),
  ),
  original_tax_total: Schema.optionalKey(
    Schema.Number.annotate({ description: "The line item's original tax total before discounts." }),
  ),
  item_total: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The line item's total after discounts, including taxes.",
    }),
  ),
  item_subtotal: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The line item's subtotal before discounts, excluding taxes.",
    }),
  ),
  item_tax_total: Schema.optionalKey(
    Schema.Number.annotate({ description: "The line item's tax total after discounts." }),
  ),
  total: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The line item's total after discounts, including taxes.",
    }),
  ),
  subtotal: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The line item's subtotal before discounts, excluding taxes.",
    }),
  ),
  tax_total: Schema.optionalKey(
    Schema.Number.annotate({ description: "The line item's tax total after discounts." }),
  ),
  discount_total: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The total amount of discounts applied to the line item, including the tax portion of discounts.',
    }),
  ),
  discount_tax_total: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The total amount of discounts applied to the line item's tax. Represents the tax portion of discounts.",
    }),
  ),
})
  .annotate({ description: "The tax line's item." })
  .annotate({ identifier: 'BaseCartLineItem' })

export type BaseCartLineItem = Schema.Schema.Type<typeof BaseCartLineItemSchema>

export const BaseFulfillmentProviderSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The provider's ID." }),
  is_enabled: Schema.Boolean.annotate({ description: 'Whether the provider is enabled.' }),
})
  .annotate({ description: "The fulfillment provider's details." })
  .annotate({ identifier: 'BaseFulfillmentProvider' })

export type BaseFulfillmentProvider = Schema.Schema.Type<typeof BaseFulfillmentProviderSchema>

export const BaseLineItemTaxLineSchema = Schema.Struct({
  item: BaseCartLineItemSchema,
  item_id: Schema.String.annotate({
    description: 'The ID of the line item this tax line belongs to.',
  }),
  total: Schema.Number.annotate({
    description: "The item's total including taxes and promotions.",
  }),
  subtotal: Schema.Number.annotate({
    description: "The item's total excluding taxes, including promotions.",
  }),
  id: Schema.String.annotate({ description: "The tax line's ID." }),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: "The tax line's description." }),
  ),
  tax_rate_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the applied tax rate.' }),
  ),
  code: Schema.String.annotate({ description: 'The code that the tax rate is identified by.' }),
  rate: Schema.Number.annotate({ description: 'The charged rate.' }),
  provider_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the tax provider used to calculate the tax line.',
    }),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the tax line was created.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the tax line was updated.' }),
})
  .annotate({ description: "The tax line's details." })
  .annotate({ identifier: 'BaseLineItemTaxLine' })

export type BaseLineItemTaxLine = Schema.Schema.Type<typeof BaseLineItemTaxLineSchema>

export const CampaignResponseSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The campaign's ID." }),
  name: Schema.String.annotate({ description: "The campaign's name." }),
  description: Schema.String.annotate({ description: "The campaign's description." }),
  currency: Schema.String.annotate({ description: "The campaign's currency." }),
  campaign_identifier: Schema.String.annotate({
    description: "The campaign's campaign identifier.",
  }),
  starts_at: Schema.String.annotate({ description: "The campaign's starts at." }),
  ends_at: Schema.String.annotate({ description: "The campaign's ends at." }),
  budget: Schema.Struct({
    id: Schema.String.annotate({ description: "The budget's ID." }),
    type: Schema.Literals(['spend', 'usage']),
    currency_code: Schema.String.annotate({ description: "The budget's currency code." }),
    limit: Schema.Number.annotate({ description: "The budget's limit." }),
    used: Schema.Number.annotate({ description: "The budget's used." }),
  }).annotate({ description: "The campaign's budget." }),
})
  .annotate({ description: "The campaign's details." })
  .annotate({ identifier: 'CampaignResponse' })

export type CampaignResponse = Schema.Schema.Type<typeof CampaignResponseSchema>

export const CreateAddressSchema = Schema.Struct({
  customer_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the customer this address belongs to.' }),
  ),
  company: Schema.optionalKey(Schema.String.annotate({ description: "The address's company." })),
  first_name: Schema.optionalKey(
    Schema.String.annotate({ description: "The address's first name." }),
  ),
  last_name: Schema.optionalKey(
    Schema.String.annotate({ description: "The address's last name." }),
  ),
  address_1: Schema.optionalKey(
    Schema.String.annotate({ description: "The address's first line." }),
  ),
  address_2: Schema.optionalKey(
    Schema.String.annotate({ description: "The address's second line." }),
  ),
  city: Schema.optionalKey(Schema.String.annotate({ description: "The address's city." })),
  country_code: Schema.optionalKey(
    Schema.String.annotate({
      description: "The address's country code.",
      jsonSchemaExamples: ['us'],
    }),
  ),
  province: Schema.optionalKey(
    Schema.String.annotate({
      description: "The address's ISO 3166-2 province code. Must be lower-case.",
      jsonSchemaExamples: ['us-ca'],
      jsonSchemaExternalDocs: {
        url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
        description: 'Learn more about ISO 3166-2',
      },
    }),
  ),
  postal_code: Schema.optionalKey(
    Schema.String.annotate({ description: "The address's postal code." }),
  ),
  phone: Schema.optionalKey(Schema.String.annotate({ description: "The address's phone." })),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The address's metadata, can hold custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/store#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
})
  .annotate({ description: 'The address to create.' })
  .annotate({ identifier: 'CreateAddress' })

export type CreateAddress = Schema.Schema.Type<typeof CreateAddressSchema>

export const CustomerGroupInCustomerFiltersSchema = Schema.Struct({
  id: Schema.Union([
    Schema.String.annotate({ description: "Filter by a group's ID." }),
    Schema.Array(Schema.String.annotate({ description: "A group's ID." })).annotate({
      description: 'Filter by group IDs.',
    }),
  ]),
  name: Schema.Union([
    Schema.String.annotate({ description: "Filter by a group's name." }),
    Schema.Array(Schema.String.annotate({ description: "A group's name." })).annotate({
      description: 'Filter by group names.',
    }),
  ]),
  created_at: Schema.Struct({
    $and: Schema.optionalKey(
      Schema.Array(Schema.Struct({})).annotate({
        description:
          "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
      }),
    ),
    $or: Schema.optionalKey(
      Schema.Array(Schema.Struct({})).annotate({
        description:
          "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
      }),
    ),
    $eq: Schema.optionalKey(
      Schema.Union([
        Schema.String.annotate({ description: 'Filter by an exact match.' }),
        Schema.Array(Schema.String.annotate({ description: 'Filter by an exact match.' })).annotate(
          { description: 'Filter by exact matches.' },
        ),
      ]),
    ),
    $ne: Schema.optionalKey(
      Schema.String.annotate({ description: 'Filter by values not equal to this parameter.' }),
    ),
    $in: Schema.optionalKey(
      Schema.Array(
        Schema.String.annotate({ description: 'Filter by values in this array.' }),
      ).annotate({ description: 'Filter by values in this array.' }),
    ),
    $nin: Schema.optionalKey(
      Schema.Array(
        Schema.String.annotate({ description: 'Filter by values not in this array.' }),
      ).annotate({ description: 'Filter by values not in this array.' }),
    ),
    $not: Schema.optionalKey(
      Schema.Union([
        Schema.String.annotate({
          description: 'Filter by values not matching the conditions in this parameter.',
        }),
        Schema.Struct({}).annotate({
          description: 'Filter by values not matching the conditions in this parameter.',
        }),
        Schema.Array(
          Schema.String.annotate({
            description: 'Filter by values not matching the conditions in this parameter.',
          }),
        ).annotate({
          description: 'Filter by values not matching the conditions in this parameter.',
        }),
      ]),
    ),
    $gt: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Filter by values greater than this parameter. Useful for numbers and dates only.',
      }),
    ),
    $gte: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
      }),
    ),
    $lt: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Filter by values less than this parameter. Useful for numbers and dates only.',
      }),
    ),
    $lte: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
      }),
    ),
    $like: Schema.optionalKey(
      Schema.String.annotate({ description: 'Apply a `like` filter. Useful for strings only.' }),
    ),
    $re: Schema.optionalKey(
      Schema.String.annotate({ description: 'Apply a regex filter. Useful for strings only.' }),
    ),
    $ilike: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
      }),
    ),
    $fulltext: Schema.optionalKey(
      Schema.String.annotate({ description: 'Filter to apply on full-text properties.' }),
    ),
    $overlap: Schema.optionalKey(
      Schema.Array(
        Schema.String.annotate({
          description: 'Filter arrays that have overlapping values with this parameter.',
        }),
      ).annotate({
        description: 'Filter arrays that have overlapping values with this parameter.',
      }),
    ),
    $contains: Schema.optionalKey(
      Schema.Array(
        Schema.String.annotate({
          description: 'Filter arrays that contain some of the values of this parameter.',
        }),
      ).annotate({
        description: 'Filter arrays that contain some of the values of this parameter.',
      }),
    ),
    $contained: Schema.optionalKey(
      Schema.Array(
        Schema.String.annotate({
          description: 'Filter arrays that contain all values of this parameter.',
        }),
      ).annotate({ description: 'Filter arrays that contain all values of this parameter.' }),
    ),
    $exists: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Filter by whether a value for this parameter exists (not `null`).',
      }),
    ),
  }).annotate({ description: "Filter by the group's creation date." }),
  updated_at: Schema.Struct({
    $and: Schema.optionalKey(
      Schema.Array(Schema.Struct({})).annotate({
        description:
          "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
      }),
    ),
    $or: Schema.optionalKey(
      Schema.Array(Schema.Struct({})).annotate({
        description:
          "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
      }),
    ),
    $eq: Schema.optionalKey(
      Schema.Union([
        Schema.String.annotate({ description: 'Filter by an exact match.' }),
        Schema.Array(Schema.String.annotate({ description: 'Filter by an exact match.' })).annotate(
          { description: 'Filter by exact matches.' },
        ),
      ]),
    ),
    $ne: Schema.optionalKey(
      Schema.String.annotate({ description: 'Filter by values not equal to this parameter.' }),
    ),
    $in: Schema.optionalKey(
      Schema.Array(
        Schema.String.annotate({ description: 'Filter by values in this array.' }),
      ).annotate({ description: 'Filter by values in this array.' }),
    ),
    $nin: Schema.optionalKey(
      Schema.Array(
        Schema.String.annotate({ description: 'Filter by values not in this array.' }),
      ).annotate({ description: 'Filter by values not in this array.' }),
    ),
    $not: Schema.optionalKey(
      Schema.Union([
        Schema.String.annotate({
          description: 'Filter by values not matching the conditions in this parameter.',
        }),
        Schema.Struct({}).annotate({
          description: 'Filter by values not matching the conditions in this parameter.',
        }),
        Schema.Array(
          Schema.String.annotate({
            description: 'Filter by values not matching the conditions in this parameter.',
          }),
        ).annotate({
          description: 'Filter by values not matching the conditions in this parameter.',
        }),
      ]),
    ),
    $gt: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Filter by values greater than this parameter. Useful for numbers and dates only.',
      }),
    ),
    $gte: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
      }),
    ),
    $lt: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Filter by values less than this parameter. Useful for numbers and dates only.',
      }),
    ),
    $lte: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
      }),
    ),
    $like: Schema.optionalKey(
      Schema.String.annotate({ description: 'Apply a `like` filter. Useful for strings only.' }),
    ),
    $re: Schema.optionalKey(
      Schema.String.annotate({ description: 'Apply a regex filter. Useful for strings only.' }),
    ),
    $ilike: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
      }),
    ),
    $fulltext: Schema.optionalKey(
      Schema.String.annotate({ description: 'Filter to apply on full-text properties.' }),
    ),
    $overlap: Schema.optionalKey(
      Schema.Array(
        Schema.String.annotate({
          description: 'Filter arrays that have overlapping values with this parameter.',
        }),
      ).annotate({
        description: 'Filter arrays that have overlapping values with this parameter.',
      }),
    ),
    $contains: Schema.optionalKey(
      Schema.Array(
        Schema.String.annotate({
          description: 'Filter arrays that contain some of the values of this parameter.',
        }),
      ).annotate({
        description: 'Filter arrays that contain some of the values of this parameter.',
      }),
    ),
    $contained: Schema.optionalKey(
      Schema.Array(
        Schema.String.annotate({
          description: 'Filter arrays that contain all values of this parameter.',
        }),
      ).annotate({ description: 'Filter arrays that contain all values of this parameter.' }),
    ),
    $exists: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Filter by whether a value for this parameter exists (not `null`).',
      }),
    ),
  }).annotate({ description: "Filter by the group's update date." }),
  deleted_at: Schema.Struct({
    $and: Schema.optionalKey(
      Schema.Array(Schema.Struct({})).annotate({
        description:
          "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
      }),
    ),
    $or: Schema.optionalKey(
      Schema.Array(Schema.Struct({})).annotate({
        description:
          "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
      }),
    ),
    $eq: Schema.optionalKey(
      Schema.Union([
        Schema.String.annotate({ description: 'Filter by an exact match.' }),
        Schema.Array(Schema.String.annotate({ description: 'Filter by an exact match.' })).annotate(
          { description: 'Filter by exact matches.' },
        ),
      ]),
    ),
    $ne: Schema.optionalKey(
      Schema.String.annotate({ description: 'Filter by values not equal to this parameter.' }),
    ),
    $in: Schema.optionalKey(
      Schema.Array(
        Schema.String.annotate({ description: 'Filter by values in this array.' }),
      ).annotate({ description: 'Filter by values in this array.' }),
    ),
    $nin: Schema.optionalKey(
      Schema.Array(
        Schema.String.annotate({ description: 'Filter by values not in this array.' }),
      ).annotate({ description: 'Filter by values not in this array.' }),
    ),
    $not: Schema.optionalKey(
      Schema.Union([
        Schema.String.annotate({
          description: 'Filter by values not matching the conditions in this parameter.',
        }),
        Schema.Struct({}).annotate({
          description: 'Filter by values not matching the conditions in this parameter.',
        }),
        Schema.Array(
          Schema.String.annotate({
            description: 'Filter by values not matching the conditions in this parameter.',
          }),
        ).annotate({
          description: 'Filter by values not matching the conditions in this parameter.',
        }),
      ]),
    ),
    $gt: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Filter by values greater than this parameter. Useful for numbers and dates only.',
      }),
    ),
    $gte: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
      }),
    ),
    $lt: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Filter by values less than this parameter. Useful for numbers and dates only.',
      }),
    ),
    $lte: Schema.optionalKey(
      Schema.String.annotate({
        description:
          'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
      }),
    ),
    $like: Schema.optionalKey(
      Schema.String.annotate({ description: 'Apply a `like` filter. Useful for strings only.' }),
    ),
    $re: Schema.optionalKey(
      Schema.String.annotate({ description: 'Apply a regex filter. Useful for strings only.' }),
    ),
    $ilike: Schema.optionalKey(
      Schema.String.annotate({
        description: 'Apply a case-insensitive `like` filter. Useful for strings only.',
      }),
    ),
    $fulltext: Schema.optionalKey(
      Schema.String.annotate({ description: 'Filter to apply on full-text properties.' }),
    ),
    $overlap: Schema.optionalKey(
      Schema.Array(
        Schema.String.annotate({
          description: 'Filter arrays that have overlapping values with this parameter.',
        }),
      ).annotate({
        description: 'Filter arrays that have overlapping values with this parameter.',
      }),
    ),
    $contains: Schema.optionalKey(
      Schema.Array(
        Schema.String.annotate({
          description: 'Filter arrays that contain some of the values of this parameter.',
        }),
      ).annotate({
        description: 'Filter arrays that contain some of the values of this parameter.',
      }),
    ),
    $contained: Schema.optionalKey(
      Schema.Array(
        Schema.String.annotate({
          description: 'Filter arrays that contain all values of this parameter.',
        }),
      ).annotate({ description: 'Filter arrays that contain all values of this parameter.' }),
    ),
    $exists: Schema.optionalKey(
      Schema.Boolean.annotate({
        description: 'Filter by whether a value for this parameter exists (not `null`).',
      }),
    ),
  }).annotate({ description: "Filter by the group's deletion date." }),
})
  .annotate({ description: 'Filter by customer groups to get their associated customers.' })
  .annotate({ identifier: 'CustomerGroupInCustomerFilters' })

export type CustomerGroupInCustomerFilters = Schema.Schema.Type<
  typeof CustomerGroupInCustomerFiltersSchema
>

export const ErrorSchema = Schema.Struct({
  code: Schema.optionalKey(
    Schema.Literals([
      'invalid_state_error',
      'invalid_request_error',
      'api_error',
      'unknown_error',
    ]).annotate({ description: 'A slug code to indicate the type of the error.' }),
  ),
  message: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Description of the error that occurred.',
      jsonSchemaExamples: ['first_name must be a string'],
    }),
  ),
  type: Schema.optionalKey(
    Schema.Literals([
      'QueryRunnerAlreadyReleasedError',
      'TransactionAlreadyStartedError',
      'TransactionNotStartedError',
      'conflict',
      'unauthorized',
      'payment_authorization_error',
      'duplicate_error',
      'not_allowed',
      'invalid_data',
      'not_found',
      'database_error',
      'unexpected_state',
      'invalid_argument',
      'unknown_error',
    ]).annotate({ description: 'A slug indicating the type of the error.' }),
  ),
}).annotate({ identifier: 'Error' })

export type Error = Schema.Schema.Type<typeof ErrorSchema>

export const InventoryLevelSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The inventory level's ID." }),
  inventory_item_id: Schema.String.annotate({
    description: 'The ID of the associated inventory item.',
  }),
  location_id: Schema.String.annotate({ description: 'The ID of the associated location.' }),
  stocked_quantity: Schema.Number.annotate({
    description: "The inventory level's stocked quantity.",
  }),
  reserved_quantity: Schema.Number.annotate({
    description: "The inventory level's reserved quantity.",
  }),
  available_quantity: Schema.Number.annotate({
    description: "The inventory level's available quantity.",
  }),
  incoming_quantity: Schema.Number.annotate({
    description: "The inventory level's incoming quantity.",
  }),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The inventory level's metadata, can hold custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/store#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
})
  .annotate({ description: "The inventory level's details" })
  .annotate({ identifier: 'InventoryLevel' })

export type InventoryLevel = Schema.Schema.Type<typeof InventoryLevelSchema>

export const OrderReturnItemSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The return item's ID." }),
  quantity: Schema.Number.annotate({ description: "The return item's quantity." }),
  received_quantity: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The received quantity of the item. This quantity is added to the stocked inventory quantity of the item.',
    }),
  ),
  reason_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the return reason associated with the item.',
    }),
  ),
  item_id: Schema.String.annotate({ description: 'The ID of the associated order item.' }),
  return_id: Schema.String.annotate({
    description: 'The ID of the return this return item belongs to.',
  }),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The return item's metadata, can hold custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/store#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
  order_id: Schema.String.annotate({ description: 'The ID of the order the return belongs to.' }),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date the item was created.' }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date the item was updated.' }),
  ),
  damaged_quantity: Schema.optionalKey(
    Schema.Number.annotate({ description: "The item's damaged quantity." }),
  ),
})
  .annotate({ description: "The item's items." })
  .annotate({ identifier: 'OrderReturnItem' })

export type OrderReturnItem = Schema.Schema.Type<typeof OrderReturnItemSchema>

export const OrderClaimSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The claim's ID." }),
  order_id: Schema.String.annotate({
    description: 'The ID of the order associated with the claim.',
  }),
  claim_items: Schema.Array(BaseClaimItemSchema).annotate({
    description: 'The order items targetted by the claim.',
  }),
  additional_items: Schema.Array(BaseClaimItemSchema).annotate({
    description: 'The outbound or new items of the claim.',
  }),
  return: Schema.optionalKey(Schema.Struct({})),
  return_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the associated return.' }),
  ),
  no_notification: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the customer should be notified about changes in the claim.',
    }),
  ),
  refund_amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The amount to be refunded.' }),
  ),
  display_id: Schema.Number.annotate({ description: "The claim's display ID." }),
  shipping_methods: Schema.optionalKey(
    Schema.Array(OrderShippingMethodSchema).annotate({
      description: "The claim's shipping methods.",
    }),
  ),
  transactions: Schema.optionalKey(
    Schema.Array(OrderTransactionSchema).annotate({
      description: "The claim's transactions.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/resources/commerce-modules/order/transactions',
        description: 'Learn more about transactions of orders and associated models.',
      },
    }),
  ),
  metadata: Schema.Struct({}).annotate({
    description: "The claim's metadata, used to store custom key-value pairs.",
    jsonSchemaExternalDocs: {
      url: 'https://docs.medusajs.com/api/store#manage-metadata',
      description: 'Learn how to manage metadata',
    },
  }),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: "The claim's creation date." }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: "The claim's update date." }),
  ),
  type: Schema.Literals(['replace', 'refund']).annotate({ description: "The claim's type." }),
  order: Schema.optionalKey(OrderSchema),
  order_version: Schema.Number.annotate({ description: "The claim's order version." }),
  raw_refund_amount: Schema.optionalKey(
    Schema.Union([
      Schema.String.annotate({ description: "The claim's raw refund amount." }),
      Schema.Number.annotate({ description: "The claim's raw refund amount." }),
      Schema.String.annotate({ description: "The claim's raw refund amount." }),
      Schema.Number.annotate({ description: "The claim's raw refund amount." }),
    ]),
  ),
  created_by: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the user that created the claim.' }),
  ),
  deleted_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date the claim was deleted.' }),
  ),
  canceled_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date the claim was canceled.' }),
  ),
})
  .annotate({ description: "The order change's claim." })
  .annotate({ identifier: 'OrderClaim' })

export type OrderClaim = Schema.Schema.Type<typeof OrderClaimSchema>

export const ReturnSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The return's ID." }),
  status: Schema.Literals(['canceled', 'requested', 'received', 'partially_received']).annotate({
    description: "The return's status.",
  }),
  refund_amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The amount refunded by this return.' }),
  ),
  order_id: Schema.String.annotate({ description: 'The ID of the associated order.' }),
  items: Schema.Array(OrderReturnItemSchema).annotate({ description: "The return's items." }),
  shipping_methods: Schema.optionalKey(
    Schema.Array(OrderShippingMethodSchema).annotate({
      description: "The return's shipping methods.",
    }),
  ),
  transactions: Schema.optionalKey(
    Schema.Array(OrderTransactionSchema).annotate({ description: "The return's transactions." }),
  ),
  metadata: Schema.Struct({}).annotate({
    description: "The return's metadata, can hold custom key-value pairs.",
    jsonSchemaExternalDocs: {
      url: 'https://docs.medusajs.com/api/store#manage-metadata',
      description: 'Learn how to manage metadata',
    },
  }),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date the return was created.' }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date the return was updated.' }),
  ),
  canceled_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date the return was canceled.' }),
  ),
  raw_refund_amount: Schema.optionalKey(
    Schema.Union([
      Schema.String.annotate({ description: "The return order's raw refund amount." }),
      Schema.Number.annotate({ description: "The return order's raw refund amount." }),
      Schema.String.annotate({ description: "The return order's raw refund amount." }),
      Schema.Number.annotate({ description: "The return order's raw refund amount." }),
    ]),
  ),
  order: Schema.optionalKey(OrderSchema),
  exchange_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the exchange this return belongs to, if any.',
    }),
  ),
  exchange: Schema.optionalKey(Schema.Struct({})),
  claim_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the claim this return belongs to, if any.' }),
  ),
  claim: Schema.optionalKey(OrderClaimSchema),
  display_id: Schema.Number.annotate({ description: "The return order's display ID." }),
  location_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the stock location the items are returned to.',
    }),
  ),
  no_notification: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether to notify the customer about changes in the return.',
    }),
  ),
  created_by: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the user that created the return.' }),
  ),
  deleted_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date the return was deleted.' }),
  ),
  requested_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date the return was requested.' }),
  ),
  received_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date the return was received.' }),
  ),
})
  .annotate({ description: "The return's details." })
  .annotate({ identifier: 'Return' })

export type Return = Schema.Schema.Type<typeof ReturnSchema>

export const OrderExchangeSchema = Schema.Struct({
  order_id: Schema.String.annotate({
    description: 'The ID of the order the exchange is created for.',
  }),
  additional_items: Schema.Array(BaseExchangeItemSchema).annotate({
    description: 'The new items (outbound) sent by the exchange.',
  }),
  no_notification: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether to send the customer notifications when the exchange is updated.',
    }),
  ),
  difference_due: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The amount to be exchanged or refunded. If the amount is negative, it must be refunded. If positive, additional payment is required from the customer.',
    }),
  ),
  return: Schema.optionalKey(ReturnSchema),
  return_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the associated exchange.' }),
  ),
  id: Schema.String.annotate({ description: "The exchange's ID." }),
  display_id: Schema.Number.annotate({ description: "The exchange's display ID." }),
  shipping_methods: Schema.optionalKey(
    Schema.Array(OrderShippingMethodSchema).annotate({
      description: 'The shipping methods used to send the new (outbound) items.',
    }),
  ),
  transactions: Schema.optionalKey(
    Schema.Array(OrderTransactionSchema).annotate({
      description: "The exchange's transactions.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/resources/commerce-modules/order/transactions',
      },
    }),
  ),
  metadata: Schema.Struct({}).annotate({
    description: "The exchange's metadata, can hold custom key-value pairs.",
    jsonSchemaExternalDocs: {
      url: 'https://docs.medusajs.com/api/store#manage-metadata',
      description: 'Learn how to manage metadata',
    },
  }),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date that the exchange was created.' }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date that the exchange was updated.' }),
  ),
  order: Schema.optionalKey(OrderSchema),
  order_version: Schema.Number.annotate({
    description: 'The version of the order when the exchange is applied.',
  }),
  raw_difference_due: Schema.optionalKey(
    Schema.Union([
      Schema.String.annotate({ description: "The exchange's raw difference due." }),
      Schema.Number.annotate({ description: "The exchange's raw difference due." }),
      Schema.String.annotate({ description: "The exchange's raw difference due." }),
      Schema.Number.annotate({ description: "The exchange's raw difference due." }),
    ]),
  ),
  allow_backorder: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether variants that are out of stock can be added to the exchange as outbound items.',
    }),
  ),
  created_by: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the user that created the exchange.' }),
  ),
  deleted_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date the exchange was deleted.' }),
  ),
  canceled_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date the exchange was canceled.' }),
  ),
})
  .annotate({ description: "The order change's exchange." })
  .annotate({ identifier: 'OrderExchange' })

export type OrderExchange = Schema.Schema.Type<typeof OrderExchangeSchema>

export const OrderChangeActionSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The action's ID." }),
  order_change_id: Schema.String.annotate({
    description: 'The ID of the order change that the action belongs to.',
  }),
  order_change: Schema.Struct({}),
  order_id: Schema.String.annotate({
    description: 'The ID of the order the associated change is for.',
  }),
  return_id: Schema.String.annotate({ description: 'The ID of the associated return.' }),
  claim_id: Schema.String.annotate({ description: 'The ID of the associated claim.' }),
  exchange_id: Schema.String.annotate({ description: 'The ID of the associated exchange.' }),
  order: OrderSchema,
  reference: Schema.Literals(['claim', 'exchange', 'return', 'order_shipping_method']).annotate({
    description: 'The name of the table this action applies on.',
  }),
  reference_id: Schema.String.annotate({
    description: 'The ID of the record in the referenced table.',
  }),
  action: Schema.Literals([
    'CANCEL_RETURN_ITEM',
    'FULFILL_ITEM',
    'DELIVER_ITEM',
    'CANCEL_ITEM_FULFILLMENT',
    'ITEM_ADD',
    'ITEM_REMOVE',
    'ITEM_UPDATE',
    'RECEIVE_DAMAGED_RETURN_ITEM',
    'RECEIVE_RETURN_ITEM',
    'RETURN_ITEM',
    'SHIPPING_ADD',
    'SHIPPING_REMOVE',
    'SHIP_ITEM',
    'WRITE_OFF_ITEM',
    'REINSTATE_ITEM',
  ]).annotate({ description: 'The applied action.' }),
  details: Schema.Struct({}).annotate({
    description: "The action's details.",
    jsonSchemaExamples: [{ reference_id: 123, quantity: 1 }],
  }),
  internal_note: Schema.String.annotate({
    description: "A note that's viewed only by admin users.",
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the action was created.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the action was updated.' }),
  ordering: Schema.Number.annotate({
    description: "The action's ordering among other actions in the same order change.",
  }),
})
  .annotate({ description: "The order change action's details." })
  .annotate({ identifier: 'OrderChangeAction' })

export type OrderChangeAction = Schema.Schema.Type<typeof OrderChangeActionSchema>

export const OrderChangeSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The order change's ID." }),
  version: Schema.Number.annotate({
    description:
      "The order change's version. This will be the order's version when the change is applied.",
  }),
  change_type: Schema.optionalKey(
    Schema.Literals(['return', 'exchange', 'claim', 'edit']).annotate({
      description: "The order change's type.",
    }),
  ),
  order_id: Schema.String.annotate({ description: 'The ID of the order this change applies on.' }),
  return_id: Schema.String.annotate({ description: 'The ID of the associated return.' }),
  exchange_id: Schema.String.annotate({ description: 'The ID of the associated exchange.' }),
  claim_id: Schema.String.annotate({ description: 'The ID of the associated claim.' }),
  order: Schema.Struct({}),
  return_order: Schema.Struct({}),
  exchange: OrderExchangeSchema,
  claim: OrderClaimSchema,
  actions: Schema.Array(OrderChangeActionSchema).annotate({
    description: "The order change's actions.",
  }),
  status: Schema.Literals(['canceled', 'requested', 'pending', 'confirmed', 'declined']).annotate({
    description: "The order change's status.",
  }),
  requested_by: Schema.String.annotate({
    description: 'The ID of the user that requested the change.',
  }),
  requested_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the order change was requested.' }),
  confirmed_by: Schema.String.annotate({
    description: 'The ID of the user that confirmed the order change.',
  }),
  confirmed_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the order change was confirmed.' }),
  declined_by: Schema.String.annotate({
    description: 'The ID of the user that declined the order change.',
  }),
  declined_reason: Schema.String.annotate({
    description: 'The reason the order change was declined.',
  }),
  metadata: Schema.Struct({}).annotate({
    description: "The order change's metadata, can hold custom key-value pairs.",
    jsonSchemaExternalDocs: {
      url: 'https://docs.medusajs.com/api/store#manage-metadata',
      description: 'Learn how to manage metadata',
    },
  }),
  declined_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the order change was declined.' }),
  canceled_by: Schema.String.annotate({
    description: 'The ID of the user that canceled the order change.',
  }),
  canceled_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the order change was canceled.' }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the order change was created.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the order change was updated.' }),
  carry_over_promotions: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether promotions from the original order should be carried over to the order change (specifically, exchanges).',
    }),
  ),
  no_notification: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether to send notifications to the customer regarding the order change's updates.",
    }),
  ),
})
  .annotate({ description: "The order change's details." })
  .annotate({ identifier: 'OrderChange' })

export type OrderChange = Schema.Schema.Type<typeof OrderChangeSchema>

export const RefundReasonResponseSchema = Schema.Struct({ refund_reason: AdminRefundReasonSchema })
  .annotate({ description: "The refund reason's details." })
  .annotate({ identifier: 'RefundReasonResponse' })

export type RefundReasonResponse = Schema.Schema.Type<typeof RefundReasonResponseSchema>

export const SearchHighlightOptionsSchema = Schema.Struct({
  fields: Schema.Array(Schema.String.annotate({ description: "A field's dotted path." })).annotate({
    description: 'The dotted paths of the fields to highlight.',
  }),
  pre_tag: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The tag inserted before a matched term. Defaults to `<mark>`.',
    }),
  ),
  post_tag: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The tag inserted after a matched term. Defaults to `</mark>`.',
    }),
  ),
  snippet: Schema.optionalKey(
    Schema.Union([
      Schema.Boolean.annotate({
        description:
          "Whether to crop a fragment around the match rather than returning the whole field, optionally specifying the fragment's length.",
      }),
      Schema.Struct({
        length: Schema.Number.annotate({ description: 'The length of the cropped fragment.' }),
      }).annotate({
        description:
          "Whether to crop a fragment around the match rather than returning the whole field, optionally specifying the fragment's length.",
      }),
    ]),
  ),
})
  .annotate({ description: "How the matched terms are highlighted in a search result's hits." })
  .annotate({ identifier: 'SearchHighlightOptions' })

export type SearchHighlightOptions = Schema.Schema.Type<typeof SearchHighlightOptionsSchema>

export const SearchVectorOptionsSchema = Schema.Struct({
  field: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The dotted path of the `vector` field to search in. It's optional when the index declares exactly one vector field.",
    }),
  ),
  value: Schema.optionalKey(
    Schema.Array(Schema.Number.annotate({ description: 'A component of the embedding.' })).annotate(
      {
        description:
          "A pre-computed embedding to search with. It's mutually exclusive with `query`.",
      },
    ),
  ),
  query: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The text that the search engine embeds at query time. It requires the vector field to enable `embed`, and it's mutually exclusive with `value`.",
    }),
  ),
  semantic_ratio: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "How much the semantic score contributes relative to the keyword score, where `0` is keyword-only and `1` is semantic-only. It defaults to `1` when there's no free-text query, and `0.5` when both run together.",
    }),
  ),
})
  .annotate({ description: 'The options of a vector, or semantic, search.' })
  .annotate({ identifier: 'SearchVectorOptions' })

export type SearchVectorOptions = Schema.Schema.Type<typeof SearchVectorOptionsSchema>

export const SearchOptionsSchema = Schema.Struct({
  attributes_to_search_on: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ description: "A field's dotted path." })).annotate({
      description:
        'The dotted paths of the fields to match the free-text query against. It defaults to every field marked `searchable` on the index.',
    }),
  ),
  match_strategy: Schema.optionalKey(
    Schema.Literals(['any', 'all', 'last']).annotate({
      description:
        'How query terms combine.\n\n- `"all"` (default): every term must appear as a complete token.\n- `"any"`: at least one term must match.\n- `"last"`: typeahead. Completed terms must match in full; the last term\n  is a prefix, so `"my sear"` matches `"My search results"`.',
    }),
  ),
  typo_tolerance: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        "Whether to match terms that are misspelled by a character or two. It's ignored unless the query includes a free-text `q` and the searched fields have typo tolerance enabled in the index's settings.",
    }),
  ),
  facets: Schema.optionalKey(
    Schema.Array(
      Schema.Union([
        Schema.String.annotate({ description: 'A facet to compute alongside the hits.' }),
        Schema.Struct({
          field: Schema.String.annotate({
            description: 'The dotted path of the field to facet on.',
          }),
          type: Schema.optionalKey(
            Schema.Literal('value').annotate({
              description:
                'Count the documents per distinct value of the field. This is the default\nfacet type.',
            }),
          ),
          limit: Schema.optionalKey(
            Schema.Number.annotate({
              description: 'The maximum number of facet values to return.',
            }),
          ),
          sort: Schema.optionalKey(
            Schema.Literals(['count', 'alpha']).annotate({
              description: 'Whether to order the returned values by their count or alphabetically.',
            }),
          ),
          query: Schema.optionalKey(
            Schema.String.annotate({
              description: 'Restrict the returned facet values to those matching this string.',
            }),
          ),
        }).annotate({ description: 'A facet to compute alongside the hits.' }),
        Schema.Struct({
          field: Schema.String.annotate({
            description: 'The dotted path of the field to facet on.',
          }),
          type: Schema.String.annotate({
            description: 'Count the documents falling in each of the requested `ranges`.',
          }),
          ranges: Schema.optionalKey(
            Schema.Array(
              Schema.Struct({
                key: Schema.optionalKey(
                  Schema.String.annotate({
                    description: 'A key identifying the range in the result.',
                  }),
                ),
                from: Schema.optionalKey(
                  Schema.Union([
                    Schema.String.annotate({ description: "The range's inclusive lower bound." }),
                    Schema.Number.annotate({ description: "The range's inclusive lower bound." }),
                  ]),
                ),
                to: Schema.optionalKey(
                  Schema.Union([
                    Schema.String.annotate({ description: "The range's exclusive upper bound." }),
                    Schema.Number.annotate({ description: "The range's exclusive upper bound." }),
                  ]),
                ),
              }).annotate({ description: 'A range to count the documents of.' }),
            ).annotate({ description: 'The ranges to count the documents of.' }),
          ),
        }).annotate({ description: 'A facet to compute alongside the hits.' }),
        Schema.Struct({
          field: Schema.String.annotate({
            description: 'The dotted path of the field to facet on.',
          }),
          type: Schema.String.annotate({
            description:
              "Aggregate the field's values, such as its minimum and maximum, over the\nmatching documents.",
          }),
        }).annotate({ description: 'A facet to compute alongside the hits.' }),
      ]),
    ).annotate({
      description:
        'The facets to compute alongside the hits. A string is shorthand for a `value` facet on that field.',
    }),
  ),
  disjunctive_facets: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether to compute each facet ignoring the filter on that same field, so a storefront keeps showing sibling values of an active filter.',
    }),
  ),
  highlight: Schema.optionalKey(
    Schema.Union([
      Schema.Boolean.annotate({
        description:
          "Whether to highlight the matched terms in every field the query searches on. It's applied only when the query includes a free-text `q`.",
      }),
      SearchHighlightOptionsSchema,
    ]),
  ),
  distinct: Schema.optionalKey(
    Schema.String.annotate({
      description: 'Return at most one hit per distinct value of this field.',
    }),
  ),
  min_score: Schema.optionalKey(
    Schema.Number.annotate({ description: 'Discard the hits scoring below this threshold.' }),
  ),
  include_score: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "Whether to return each hit's relevance score." }),
  ),
  locales: Schema.optionalKey(
    Schema.Array(Schema.String.annotate({ description: 'A locale in BCP 47 format.' })).annotate({
      description:
        'A query-time language hint, such as `["en"]`, for engines that analyze per language. A provider that can\'t honor it rejects the query rather than silently matching differently.',
    }),
  ),
  vector: Schema.optionalKey(SearchVectorOptionsSchema),
  count: Schema.optionalKey(
    Schema.Literals(['estimated', 'exact', 'none']).annotate({
      description:
        'How the total number of matching documents is computed. `"exact"` may be\nrejected or slow depending on the provider.',
    }),
  ),
})
  .annotate({
    description: 'The options changing how a search query is matched, scored, and aggregated.',
  })
  .annotate({ identifier: 'SearchOptions' })

export type SearchOptions = Schema.Schema.Type<typeof SearchOptionsSchema>

export const SearchPaginationSchema = Schema.Struct({
  skip: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The number of documents to skip before the returned hits. It's mutually exclusive with `cursor`.",
    }),
  ),
  take: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The maximum number of hits to return.' }),
  ),
  order: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        "The fields to sort the hits by, keyed by each field's dotted path. The reserved `_score` key sorts by relevance.",
    }),
  ),
  cursor: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "An opaque provider cursor, as returned in a previous result's `metadata.next_cursor`. It's mutually exclusive with `skip`.",
    }),
  ),
})
  .annotate({ description: "How a search query's results are paginated and sorted." })
  .annotate({ identifier: 'SearchPagination' })

export type SearchPagination = Schema.Schema.Type<typeof SearchPaginationSchema>

export const SearchResultMetadataSchema = Schema.Struct({
  skip: Schema.Number.annotate({
    description: 'The number of documents skipped before the returned hits.',
  }),
  take: Schema.Number.annotate({ description: 'The maximum number of hits returned.' }),
  count: Schema.Number.annotate({
    description:
      "The total number of matching documents. Most providers only estimate it, and it's `null` when the query sets its `count` strategy to `none`.",
  }),
  next_cursor: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The cursor to pass in the next query's pagination to retrieve the next page, on providers that paginate with cursors.",
    }),
  ),
  query: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The free-text query that the result was computed for.',
    }),
  ),
  processing_time_ms: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'How long the search engine took to run the query, in milliseconds.',
    }),
  ),
})
  .annotate({ description: 'The pagination and timing details of a search result.' })
  .annotate({ identifier: 'SearchResultMetadata' })

export type SearchResultMetadata = Schema.Schema.Type<typeof SearchResultMetadataSchema>

export const StoreAcceptOrderTransferSchema = Schema.Struct({
  token: Schema.String.annotate({
    description: "The order transfer's token issued when the transfer was requested.",
  }),
})
  .annotate({ description: 'The details of accepting the order transfer.' })
  .annotate({ identifier: 'StoreAcceptOrderTransfer' })

export type StoreAcceptOrderTransfer = Schema.Schema.Type<typeof StoreAcceptOrderTransferSchema>

export const StoreAddCartShippingMethodsBaseSchema = Schema.Struct({
  option_id: Schema.String.annotate({
    description: 'The ID of the shipping option to add to the cart.',
  }),
  data: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        'Any additional data relevant for the third-party fulfillment provider to process the shipment.',
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/resources/storefront-development/checkout/shipping#data-request-body-parameter',
        description: 'Learn more about the data parameter.',
      },
    }),
  ),
})
  .annotate({ description: "The shipping method's details." })
  .annotate({ identifier: 'StoreAddCartShippingMethodsBase' })

export type StoreAddCartShippingMethodsBase = Schema.Schema.Type<
  typeof StoreAddCartShippingMethodsBaseSchema
>

export const StoreAddGiftCardToCartSchema = Schema.Struct({
  code: Schema.String.annotate({ description: "The gift card's code." }),
})
  .annotate({ description: 'The details to add a gift card to the cart.' })
  .annotate({ identifier: 'StoreAddGiftCardToCart' })

export type StoreAddGiftCardToCart = Schema.Schema.Type<typeof StoreAddGiftCardToCartSchema>

export const StoreAddStoreCreditsToCartSchema = Schema.Struct({
  amount: Schema.Number.annotate({
    description: 'The amount of store credits to add to the cart.',
  }),
})
  .annotate({ description: 'The details to add store credits to the cart.' })
  .annotate({ identifier: 'StoreAddStoreCreditsToCart' })

export type StoreAddStoreCreditsToCart = Schema.Schema.Type<typeof StoreAddStoreCreditsToCartSchema>

export const StoreCalculatedPriceSchema = Schema.Struct({
  id: Schema.String.annotate({
    description: 'The ID of the price set from which the price was selected.',
  }),
  is_calculated_price_price_list: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the calculated price belongs to a price list.',
    }),
  ),
  is_calculated_price_tax_inclusive: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the calculated price is tax inclusive.',
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/resources/commerce-modules/pricing/tax-inclusive-pricing',
      },
    }),
  ),
  calculated_amount: Schema.Number.annotate({
    description:
      "The amount of the calculated price, or `null` if there isn't a calculated price. This is the amount shown to the customer.",
  }),
  calculated_amount_with_tax: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The `calculated_amount` with taxes applied.' }),
  ),
  calculated_amount_without_tax: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The `calculated_amount` without taxes applied.' }),
  ),
  is_original_price_price_list: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether the original price belongs to a price list.' }),
  ),
  is_original_price_tax_inclusive: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the original price is tax inclusive.',
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/resources/commerce-modules/pricing/tax-inclusive-pricing',
      },
    }),
  ),
  original_amount: Schema.Number.annotate({
    description:
      "The amount of the original price, or `null` if there isn't an original price. This amount is useful to compare with the `calculated_amount`, such as to check for discounted value.",
  }),
  currency_code: Schema.String.annotate({
    description:
      "The currency code of the calculated price, or `null` if there isn't a calculated price.",
  }),
  calculated_price: Schema.optionalKey(
    Schema.Struct({
      id: Schema.String.annotate({ description: 'The ID of the price.' }),
      price_list_id: Schema.String.annotate({
        description: 'The ID of the associated price list.',
      }),
      price_list_type: Schema.String.annotate({
        description: "The price list's type. For example, `sale` or `override`.",
      }),
      min_quantity: Schema.Number.annotate({
        description: 'The minimum quantity required in the cart for the price to apply.',
      }),
      max_quantity: Schema.Number.annotate({
        description: 'The maximum quantity required in the cart for the price to apply.',
      }),
    }).annotate({ description: "The calculated price's details." }),
  ),
  original_price: Schema.optionalKey(
    Schema.Struct({
      id: Schema.String.annotate({ description: 'The ID of the price.' }),
      price_list_id: Schema.String.annotate({
        description: 'The ID of the associated price list.',
      }),
      price_list_type: Schema.String.annotate({
        description: "The price list's type. For example, `sale` or `override`.",
      }),
      min_quantity: Schema.Number.annotate({
        description: 'The minimum quantity required in the cart for the price to apply.',
      }),
      max_quantity: Schema.Number.annotate({
        description: 'The maximum quantity required in the cart for the price to apply.',
      }),
    }).annotate({ description: "The origin price's details." }),
  ),
  original_amount_with_tax: Schema.Number.annotate({
    description: 'The original amount with taxes applied.',
  }),
  original_amount_without_tax: Schema.Number.annotate({
    description: 'The original amount without taxes.',
  }),
})
  .annotate({ description: "The shipping option's calculated price." })
  .annotate({ identifier: 'StoreCalculatedPrice' })

export type StoreCalculatedPrice = Schema.Schema.Type<typeof StoreCalculatedPriceSchema>

export const StoreRegionSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The region's ID." }),
  name: Schema.String.annotate({ description: "The region's name." }),
  currency_code: Schema.String.annotate({
    description: "The region's currency code.",
    jsonSchemaExamples: ['usd'],
  }),
  automatic_taxes: Schema.optionalKey(
    Schema.Boolean.annotate({
      description:
        'Whether taxes are calculated automatically during checkout for carts that belong to this region.',
    }),
  ),
  countries: Schema.optionalKey(
    Schema.Array(BaseRegionCountrySchema).annotate({ description: "The region's countries." }),
  ),
  payment_providers: Schema.optionalKey(
    Schema.Array(AdminPaymentProviderSchema).annotate({
      description: "The region's payment providers.",
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The region's metadata, can hold custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/store#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date the region was created.' }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date the region was updated.' }),
  ),
})
  .annotate({ description: "The region's details." })
  .annotate({ identifier: 'StoreRegion' })

export type StoreRegion = Schema.Schema.Type<typeof StoreRegionSchema>

export const StoreCartAddressSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The address's ID." }),
  customer_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the customer the address belongs to.' }),
  ),
  first_name: Schema.optionalKey(
    Schema.String.annotate({ description: "The address's first name." }),
  ),
  last_name: Schema.optionalKey(
    Schema.String.annotate({ description: "The address's last name." }),
  ),
  phone: Schema.optionalKey(Schema.String.annotate({ description: "The address's phone." })),
  company: Schema.optionalKey(Schema.String.annotate({ description: "The address's company." })),
  address_1: Schema.optionalKey(
    Schema.String.annotate({ description: "The address's first line." }),
  ),
  address_2: Schema.optionalKey(
    Schema.String.annotate({ description: "The address's second line." }),
  ),
  city: Schema.optionalKey(Schema.String.annotate({ description: "The address's city." })),
  country_code: Schema.optionalKey(
    Schema.String.annotate({
      description: "The address's country code.",
      jsonSchemaExamples: ['us'],
    }),
  ),
  province: Schema.optionalKey(
    Schema.String.annotate({
      description: "The address's lower-case ISO 3166-2 province code.",
      jsonSchemaExamples: ['us-ca'],
      jsonSchemaExternalDocs: {
        url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
        description: 'Learn more about ISO 3166-2',
      },
    }),
  ),
  postal_code: Schema.optionalKey(
    Schema.String.annotate({ description: "The address's postal code." }),
  ),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The address's metadata, can hold custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/store#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the address was created.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the address was updated.' }),
})
  .annotate({ description: "The address's details." })
  .annotate({ identifier: 'StoreCartAddress' })

export type StoreCartAddress = Schema.Schema.Type<typeof StoreCartAddressSchema>

export const StoreProductTypeSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The product type's ID." }),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The product type's metadata, can hold custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/store#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the product type was created.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the product type was updated.' }),
  deleted_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date the product type was deleted.' }),
  ),
  value: Schema.String.annotate({ description: "The type's value." }),
  external_id: Schema.optionalKey(
    Schema.String.annotate({
      description: "The type's external ID used to link it with external systems.",
    }),
  ),
})
  .annotate({ description: "The product type's details." })
  .annotate({ identifier: 'StoreProductType' })

export type StoreProductType = Schema.Schema.Type<typeof StoreProductTypeSchema>

export const StoreProductOptionValueSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The value's ID." }),
  value: Schema.String.annotate({ description: 'The value.' }),
  option: Schema.optionalKey(Schema.Struct({})),
  option_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the option this value belongs to.' }),
  ),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The value's metadata, can hold custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/store#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date the value was created.' }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date the value was updated.' }),
  ),
  deleted_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date the value was deleted.' }),
  ),
  rank: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The rank of the value among other option values.' }),
  ),
})
  .annotate({ description: "The product option value's details." })
  .annotate({ identifier: 'StoreProductOptionValue' })

export type StoreProductOptionValue = Schema.Schema.Type<typeof StoreProductOptionValueSchema>

export const StoreProductOptionSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The option's ID." }),
  title: Schema.String.annotate({ description: "The option's title." }),
  product: Schema.optionalKey(Schema.Struct({})),
  values: Schema.optionalKey(
    Schema.Array(StoreProductOptionValueSchema).annotate({ description: "The option's values." }),
  ),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The option's metadata, can hold custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/store#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date the product option was created.' }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date the product option was updated.' }),
  ),
  deleted_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date the product option was deleted.' }),
  ),
  products: Schema.optionalKey(
    Schema.Array(BaseProductSchema).annotate({ description: 'The products that use the option.' }),
  ),
  is_exclusive: Schema.Boolean.annotate({
    description: 'Whether the option is exclusive to a product.',
  }),
})
  .annotate({ description: "The product option's details." })
  .annotate({ identifier: 'StoreProductOption' })

export type StoreProductOption = Schema.Schema.Type<typeof StoreProductOptionSchema>

export const StoreProductVariantSchema = Schema.Struct({
  options: Schema.Array(StoreProductOptionValueSchema).annotate({
    description: "The variant's options.",
  }),
  product: Schema.optionalKey(Schema.Struct({})),
  length: Schema.Number.annotate({ description: "The variant's length." }),
  title: Schema.String.annotate({ description: "The variant's title." }),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The variant's metadata, can hold custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/store#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
  id: Schema.String.annotate({ description: "The variant's ID." }),
  width: Schema.Number.annotate({ description: "The variant's width." }),
  weight: Schema.Number.annotate({ description: "The variant's weight." }),
  height: Schema.Number.annotate({ description: "The variant's height." }),
  origin_country: Schema.String.annotate({ description: "The variant's origin country." }),
  hs_code: Schema.String.annotate({ description: "The variant's HS code." }),
  mid_code: Schema.String.annotate({ description: "The variant's MID code." }),
  material: Schema.String.annotate({ description: "The variant's material." }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the variant was created.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the variant was updated.' }),
  deleted_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the variant was deleted.' }),
  product_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the product this variant belongs to.' }),
  ),
  sku: Schema.String.annotate({ description: "The variant's SKU." }),
  barcode: Schema.String.annotate({ description: "The variant's barcode." }),
  ean: Schema.String.annotate({ description: "The variant's EAN." }),
  upc: Schema.String.annotate({ description: "The variant's UPC." }),
  allow_backorder: Schema.Boolean.annotate({
    description: "Whether the variant can be ordered even if it's not in stock.",
  }),
  manage_inventory: Schema.Boolean.annotate({
    description:
      "Whether Medusa manages the variant's inventory. If disabled, the variant is always considered in stock.",
    jsonSchemaExternalDocs: {
      url: 'https://docs.medusajs.com/resources/storefront-development/products/inventory',
      description: "Storefront guide: How to retrieve a product variant's inventory details.",
    },
  }),
  inventory_quantity: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The variant's inventory quantity. This property is only available if you pass `+variants.inventory_quantity` in the `fields` query parameter.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/resources/storefront-development/products/inventory',
        description: "Storefront guide: How to retrieve a product variant's inventory details.",
      },
    }),
  ),
  variant_rank: Schema.optionalKey(
    Schema.Number.annotate({ description: "The variant's rank among its siblings." }),
  ),
  calculated_price: Schema.optionalKey(BaseCalculatedPriceSetSchema),
  thumbnail: Schema.String.annotate({ description: "The variant's thumbnail." }),
  images: Schema.optionalKey(
    Schema.Array(BaseProductImageSchema).annotate({ description: "The variant's images." }),
  ),
})
  .annotate({ description: "The variant's details." })
  .annotate({ identifier: 'StoreProductVariant' })

export type StoreProductVariant = Schema.Schema.Type<typeof StoreProductVariantSchema>

export const StoreCollectionSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The collection's ID." }),
  title: Schema.String.annotate({ description: "The collection's title." }),
  handle: Schema.String.annotate({ description: "The collection's handle." }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the collection was created.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the collection was updated.' }),
  deleted_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the collection was deleted.' }),
  products: Schema.optionalKey(
    Schema.Array(Schema.Struct({})).annotate({ description: "The collection's products." }),
  ),
  metadata: Schema.Struct({}).annotate({
    description: "The collection's metadata, can hold custom key-value pairs.",
    jsonSchemaExternalDocs: {
      url: 'https://docs.medusajs.com/api/store#manage-metadata',
      description: 'Learn how to manage metadata',
    },
  }),
  external_id: Schema.optionalKey(
    Schema.String.annotate({
      description: "The collection's external ID used to link it with external systems.",
    }),
  ),
})
  .annotate({ description: "The collection's details." })
  .annotate({ identifier: 'StoreCollection' })

export type StoreCollection = Schema.Schema.Type<typeof StoreCollectionSchema>

export const StoreProductTagSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The tag's ID." }),
  value: Schema.String.annotate({ description: "The tag's value." }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the tag was created.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the tag was updated.' }),
  deleted_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date the tag was deleted.' }),
  ),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The tag's metadata, can hold custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/store#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
  external_id: Schema.optionalKey(
    Schema.String.annotate({
      description: "The tag's external ID used to link it with external systems.",
    }),
  ),
})
  .annotate({ description: "The tag's details." })
  .annotate({ identifier: 'StoreProductTag' })

export type StoreProductTag = Schema.Schema.Type<typeof StoreProductTagSchema>

export const StoreProductImageSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The image's ID." }),
  url: Schema.String.annotate({ description: "The image's URL." }),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date the image was created.' }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date the image was updated.' }),
  ),
  deleted_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date the image was deleted.' }),
  ),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The image's metadata, can hold custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/store#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
  rank: Schema.Number.annotate({ description: "The image's rank among its sibling images" }),
})
  .annotate({ description: "The image's details." })
  .annotate({ identifier: 'StoreProductImage' })

export type StoreProductImage = Schema.Schema.Type<typeof StoreProductImageSchema>

export const StoreProductSchema = Schema.Struct({
  categories: Schema.optionalKey(
    Schema.Array(Schema.Struct({})).annotate({ description: "The product's categories." }),
  ),
  type: Schema.optionalKey(StoreProductTypeSchema),
  length: Schema.Number.annotate({ description: "The product's length." }),
  title: Schema.String.annotate({ description: "The product's title." }),
  status: Schema.Literals(['draft', 'proposed', 'published', 'rejected']).annotate({
    description: "The product's status.",
  }),
  options: Schema.Array(StoreProductOptionSchema).annotate({
    description: "The product's options.",
  }),
  description: Schema.String.annotate({ description: "The product's description." }),
  id: Schema.String.annotate({ description: "The product's ID." }),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The product's metadata, can hold custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/store#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the product was created.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the product was updated.' }),
  variants: Schema.Array(StoreProductVariantSchema).annotate({
    description: "The product's variants.",
  }),
  handle: Schema.String.annotate({ description: "The product's handle." }),
  subtitle: Schema.String.annotate({ description: "The product's subtitle." }),
  is_giftcard: Schema.Boolean.annotate({ description: 'Whether the product is a gift card.' }),
  thumbnail: Schema.String.annotate({ description: "The product's thumbnail URL." }),
  width: Schema.Number.annotate({ description: "The product's width." }),
  weight: Schema.Number.annotate({ description: "The product's weight." }),
  height: Schema.Number.annotate({ description: "The product's height." }),
  origin_country: Schema.String.annotate({ description: "The product's origin country." }),
  hs_code: Schema.String.annotate({ description: "The product's HS code." }),
  mid_code: Schema.String.annotate({ description: "The product's MID code." }),
  material: Schema.String.annotate({ description: "The product's material." }),
  collection: Schema.optionalKey(StoreCollectionSchema),
  collection_id: Schema.String.annotate({
    description: 'The ID of the collection that the product belongs to.',
  }),
  type_id: Schema.String.annotate({ description: "The ID of the product's type." }),
  tags: Schema.optionalKey(
    Schema.Array(StoreProductTagSchema).annotate({ description: "The product's tags." }),
  ),
  images: Schema.Array(StoreProductImageSchema).annotate({ description: "The product's images." }),
  discountable: Schema.Boolean.annotate({ description: 'Whether the product can be discounted.' }),
  external_id: Schema.String.annotate({
    description: 'The ID of the product in an external service or system.',
  }),
  deleted_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the product was deleted.' }),
})
  .annotate({ description: "The product's details." })
  .annotate({ identifier: 'StoreProduct' })

export type StoreProduct = Schema.Schema.Type<typeof StoreProductSchema>

export const StoreCartLineItemSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The item's ID." }),
  title: Schema.String.annotate({ description: "The item's title." }),
  subtitle: Schema.optionalKey(Schema.String.annotate({ description: "The item's subtitle." })),
  thumbnail: Schema.optionalKey(
    Schema.String.annotate({ description: "The item's thumbnail URL." }),
  ),
  quantity: Schema.Number.annotate({ description: "The item's quantity." }),
  product: Schema.optionalKey(StoreProductSchema),
  product_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the associated product.' }),
  ),
  product_title: Schema.optionalKey(
    Schema.String.annotate({ description: "The item's product title." }),
  ),
  product_description: Schema.optionalKey(
    Schema.String.annotate({ description: "The item's product description." }),
  ),
  product_subtitle: Schema.optionalKey(
    Schema.String.annotate({ description: "The item's product subtitle." }),
  ),
  product_type: Schema.optionalKey(
    Schema.String.annotate({ description: "The ID of the associated product's type." }),
  ),
  product_collection: Schema.optionalKey(
    Schema.String.annotate({ description: "The ID of the associated product's collection." }),
  ),
  product_handle: Schema.optionalKey(
    Schema.String.annotate({ description: "The item's product handle." }),
  ),
  variant: Schema.optionalKey(StoreProductVariantSchema),
  variant_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the associated product variant.' }),
  ),
  variant_sku: Schema.optionalKey(
    Schema.String.annotate({ description: "The item's variant SKU." }),
  ),
  variant_barcode: Schema.optionalKey(
    Schema.String.annotate({ description: "The item's variant barcode." }),
  ),
  variant_title: Schema.optionalKey(
    Schema.String.annotate({ description: "The item's variant title." }),
  ),
  variant_option_values: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The associated variant's value for the product's options.",
      jsonSchemaExamples: [{ Color: 'Red' }],
    }),
  ),
  requires_shipping: Schema.Boolean.annotate({
    description: 'Whether the item requires shipping.',
  }),
  is_discountable: Schema.Boolean.annotate({ description: 'Whether the item is discountable.' }),
  is_tax_inclusive: Schema.Boolean.annotate({
    description: "Whether the item's price includes taxes.",
  }),
  compare_at_unit_price: Schema.optionalKey(
    Schema.Number.annotate({
      description: 'The original price of the item before a promotion or sale.',
    }),
  ),
  unit_price: Schema.Number.annotate({
    description: 'The price of a single quantity of the item.',
  }),
  tax_lines: Schema.optionalKey(
    Schema.Array(
      (() => {
        const M0 = BaseLineItemTaxLineSchema
        const M1 = Schema.Struct({
          item: Schema.Struct({}).annotate({
            description: 'The details of the item that the tax line belongs to.',
          }),
        }).annotate({ description: "The tax line's details." })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })().annotate({ description: "The tax line's details" }),
    ).annotate({ description: "The item's tax lines." }),
  ),
  adjustments: Schema.optionalKey(
    Schema.Array(
      (() => {
        const M0 = BaseLineItemAdjustmentSchema
        const M1 = Schema.Struct({
          item: Schema.Struct({}).annotate({
            description: 'The details of the item that the adjustment belongs to.',
          }),
        }).annotate({ description: "The adjustment's details." })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })().annotate({ description: "The adjustment's details." }),
    ).annotate({ description: "The item's adjustments." }),
  ),
  cart: Schema.Struct({}),
  cart_id: Schema.String.annotate({
    description: 'The ID of the cart that the line item belongs to.',
  }),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The item's metadata, can hold custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/store#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date the item was created.' }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date the item was updated.' }),
  ),
  deleted_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date the item was deleted.' }),
  ),
  original_total: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The line item's original total before discounts, including taxes. This field is only available if you expand the `items.*` relation. Learn more in the [Cart Totals](https://docs.medusajs.com/resources/storefront-development/cart/totals#retrieve-and-show-cart-item-totals) guide.",
    }),
  ),
  original_subtotal: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The line item's original subtotal before discounts, excluding taxes. This field is only available if you expand the `items.*` relation. Learn more in the [Cart Totals](https://docs.medusajs.com/resources/storefront-development/cart/totals#retrieve-and-show-cart-item-totals) guide.",
    }),
  ),
  original_tax_total: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The line item's original tax total before discounts. This field is only available if you expand the `items.*` relation. Learn more in the [Cart Totals](https://docs.medusajs.com/resources/storefront-development/cart/totals#retrieve-and-show-cart-item-totals) guide.",
    }),
  ),
  item_total: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The line item's total after discounts, including taxes. This field is only available if you expand the `items.*` relation. Learn more in the [Cart Totals](https://docs.medusajs.com/resources/storefront-development/cart/totals#retrieve-and-show-cart-item-totals) guide.",
    }),
  ),
  item_subtotal: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The line item's subtotal before discounts, excluding taxes. This field is only available if you expand the `items.*` relation. Learn more in the [Cart Totals](https://docs.medusajs.com/resources/storefront-development/cart/totals#retrieve-and-show-cart-item-totals) guide.",
    }),
  ),
  item_tax_total: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The line item's tax total after discounts. This field is only available if you expand the `items.*` relation. Learn more in the [Cart Totals](https://docs.medusajs.com/resources/storefront-development/cart/totals#retrieve-and-show-cart-item-totals) guide.",
    }),
  ),
  total: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The line item's total after discounts, including taxes. This field is only available if you expand the `items.*` relation. Learn more in the [Cart Totals](https://docs.medusajs.com/resources/storefront-development/cart/totals#retrieve-and-show-cart-item-totals) guide.",
    }),
  ),
  subtotal: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The line item's subtotal before discounts, excluding taxes. This field is only available if you expand the `items.*` relation. Learn more in the [Cart Totals](https://docs.medusajs.com/resources/storefront-development/cart/totals#retrieve-and-show-cart-item-totals) guide.",
    }),
  ),
  tax_total: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The line item's tax total after discounts. This field is only available if you expand the `items.*` relation. Learn more in the [Cart Totals](https://docs.medusajs.com/resources/storefront-development/cart/totals#retrieve-and-show-cart-item-totals) guide.",
    }),
  ),
  discount_total: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The total amount of discounts applied to the line item, including the tax portion of discounts. This field is only available if you expand the `items.*` relation. Learn more in the [Cart Totals](https://docs.medusajs.com/resources/storefront-development/cart/totals#retrieve-and-show-cart-item-totals) guide.',
    }),
  ),
  discount_tax_total: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The total amount of discounts applied to the line item's tax. Represents the tax portion of discounts. This field is only available if you expand the `items.*` relation. Learn more in the [Cart Totals](https://docs.medusajs.com/resources/storefront-development/cart/totals#retrieve-and-show-cart-item-totals) guide.",
    }),
  ),
})
  .annotate({ description: "The item's details." })
  .annotate({ identifier: 'StoreCartLineItem' })

export type StoreCartLineItem = Schema.Schema.Type<typeof StoreCartLineItemSchema>

export const StoreCartShippingMethodSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The shipping method's ID." }),
  cart_id: Schema.String.annotate({
    description: 'The ID of the cart this shipping method belongs to.',
  }),
  name: Schema.String.annotate({ description: "The shipping method's name." }),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: "The shipping method's description." }),
  ),
  amount: Schema.Number.annotate({ description: "The shipping method's amount." }),
  is_tax_inclusive: Schema.Boolean.annotate({
    description: "Whether the shipping method's amount is tax inclusive.",
  }),
  shipping_option_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the shipping option this method was created from.',
    }),
  ),
  data: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description:
        "The shipping method's data, useful for fulfillment handling by third-party services.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/resources/commerce-modules/cart/concepts#data-property',
      },
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The shipping method's metadata, can hold custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/store#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
  tax_lines: Schema.optionalKey(
    Schema.Array(
      (() => {
        const M0 = BaseShippingMethodTaxLineSchema
        const M1 = Schema.Struct({
          shipping_method: Schema.Struct({}).annotate({
            description: 'The details of the method that the tax line belongs to.',
          }),
        }).annotate({ description: "The tax line's details." })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })().annotate({ description: "The tax line's details." }),
    ).annotate({ description: "The shipping method's tax lines." }),
  ),
  adjustments: Schema.optionalKey(
    Schema.Array(
      (() => {
        const M0 = BaseShippingMethodAdjustmentSchema
        const M1 = Schema.Struct({
          shipping_method: Schema.Struct({}).annotate({
            description: 'The details of the method that the adjustment belongs to.',
          }),
        }).annotate({ description: "The adjustment's details." })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })().annotate({ description: "The adjustment's details." }),
    ).annotate({ description: "The shipping method's adjustments, such as applied promotions." }),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the shipping method was created.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the shipping method was updated.' }),
  original_total: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The shipping method's original total before discounts, including taxes. This field is only available if you expand the `shipping_methods.*` relation. Learn more in the [Cart Totals](https://docs.medusajs.com/resources/storefront-development/cart/totals#retrieve-and-show-shipping-method-totals) guide.",
    }),
  ),
  original_subtotal: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The shipping method's original subtotal before discounts, excluding taxes. This field is only available if you expand the `shipping_methods.*` relation. Learn more in the [Cart Totals](https://docs.medusajs.com/resources/storefront-development/cart/totals#retrieve-and-show-shipping-method-totals) guide.",
    }),
  ),
  original_tax_total: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The shipping method's original tax total before discounts. This field is only available if you expand the `shipping_methods.*` relation. Learn more in the [Cart Totals](https://docs.medusajs.com/resources/storefront-development/cart/totals#retrieve-and-show-shipping-method-totals) guide.",
    }),
  ),
  total: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The shipping method's total after discounts, including taxes. This field is only available if you expand the `shipping_methods.*` relation. Learn more in the [Cart Totals](https://docs.medusajs.com/resources/storefront-development/cart/totals#retrieve-and-show-shipping-method-totals) guide.",
    }),
  ),
  subtotal: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The shipping method's subtotal before discounts, excluding taxes. This field is only available if you expand the `shipping_methods.*` relation. Learn more in the [Cart Totals](https://docs.medusajs.com/resources/storefront-development/cart/totals#retrieve-and-show-shipping-method-totals) guide.",
    }),
  ),
  tax_total: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The shipping method's tax total after discounts. This field is only available if you expand the `shipping_methods.*` relation. Learn more in the [Cart Totals](https://docs.medusajs.com/resources/storefront-development/cart/totals#retrieve-and-show-shipping-method-totals) guide.",
    }),
  ),
  discount_total: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The total amount of discounts applied to the shipping method, including the tax portion of discounts. This field is only available if you expand the `shipping_methods.*` relation. Learn more in the [Cart Totals](https://docs.medusajs.com/resources/storefront-development/cart/totals#retrieve-and-show-shipping-method-totals) guide.',
    }),
  ),
  discount_tax_total: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        "The total amount of discounts applied to the shipping method's tax. Represents the tax portion of discounts. This field is only available if you expand the `shipping_methods.*` relation. Learn more in the [Cart Totals](https://docs.medusajs.com/resources/storefront-development/cart/totals#retrieve-and-show-shipping-method-totals) guide.",
    }),
  ),
})
  .annotate({ description: "A cart's shipping method." })
  .annotate({ identifier: 'StoreCartShippingMethod' })

export type StoreCartShippingMethod = Schema.Schema.Type<typeof StoreCartShippingMethodSchema>

export const StorePaymentProviderSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The payment provider's ID." }),
})
  .annotate({ description: "The payment provider's details" })
  .annotate({ identifier: 'StorePaymentProvider' })

export type StorePaymentProvider = Schema.Schema.Type<typeof StorePaymentProviderSchema>

export const StorePaymentSessionSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The payment session's ID." }),
  amount: Schema.Number.annotate({ description: "The payment session's amount." }),
  currency_code: Schema.String.annotate({
    description: "The payment session's currency code.",
    jsonSchemaExamples: ['usd'],
  }),
  provider_id: Schema.String.annotate({
    description: 'The ID of the payment provider processing this session.',
  }),
  data: Schema.Struct({}).annotate({
    description:
      "The payment session's data, useful for the payment provider processing the payment.",
    jsonSchemaExternalDocs: {
      url: 'https://docs.medusajs.com/resources/commerce-modules/payment/payment-session#data-property',
    },
  }),
  context: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The context around the payment, such as the customer's details.",
      jsonSchemaExamples: [{ customer: { id: 'cus_123' } }],
    }),
  ),
  status: Schema.Literals([
    'authorized',
    'captured',
    'canceled',
    'pending',
    'requires_more',
    'error',
  ]).annotate({ description: "The payment session's status." }),
  authorized_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date the payment session was authorized.' }),
  ),
  payment_collection: Schema.optionalKey(Schema.Struct({})),
  payment: Schema.optionalKey(BasePaymentSchema),
})
  .annotate({ description: "The payment session's details." })
  .annotate({ identifier: 'StorePaymentSession' })

export type StorePaymentSession = Schema.Schema.Type<typeof StorePaymentSessionSchema>

export const StorePaymentCollectionSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The payment collection's ID." }),
  currency_code: Schema.String.annotate({ description: "The payment collection's currency code." }),
  amount: Schema.Number.annotate({ description: 'The total amount to be paid.' }),
  authorized_amount: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The total authorized amount of the collection's payments.",
    }),
  ),
  captured_amount: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The total captured amount of the collection's payments.",
    }),
  ),
  refunded_amount: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The total refunded amount of the collection's payments.",
    }),
  ),
  completed_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date the payment collection was completed.' }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date the payment collection was created.' }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date the payment collection was updated.' }),
  ),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The payment collection's metadata, can hold custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/store#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
  status: Schema.Literals([
    'canceled',
    'not_paid',
    'awaiting',
    'authorized',
    'partially_authorized',
  ]).annotate({ description: "The payment collection's status." }),
  payment_providers: Schema.Array(StorePaymentProviderSchema).annotate({
    description: "The payment provider used to process the collection's payments and sessions.",
  }),
  payment_sessions: Schema.optionalKey(
    Schema.Array(StorePaymentSessionSchema).annotate({
      description: "The payment collection's payment sessions.",
    }),
  ),
  payments: Schema.optionalKey(
    Schema.Array(BasePaymentSchema).annotate({ description: "The payment collection's payments." }),
  ),
})
  .annotate({ description: "The payment collection's details." })
  .annotate({ identifier: 'StorePaymentCollection' })

export type StorePaymentCollection = Schema.Schema.Type<typeof StorePaymentCollectionSchema>

export const StoreCartPromotionSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The promotion's ID." }),
  code: Schema.optionalKey(Schema.String.annotate({ description: "The promotion's code." })),
  is_automatic: Schema.optionalKey(
    Schema.Boolean.annotate({ description: "The promotion's is automatic." }),
  ),
  application_method: Schema.optionalKey(
    Schema.Struct({
      value: Schema.String.annotate({ description: "The application method's value." }),
      type: Schema.Literals(['fixed', 'percentage']).annotate({
        description: "The application method's type.",
      }),
      currency_code: Schema.String.annotate({
        description: "The application method's currency code.",
      }),
    }).annotate({ description: "The promotion's application method." }),
  ),
})
  .annotate({ description: "The promotion's promotions." })
  .annotate({ identifier: 'StoreCartPromotion' })

export type StoreCartPromotion = Schema.Schema.Type<typeof StoreCartPromotionSchema>

export const StoreCartSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The cart's ID." }),
  region: Schema.optionalKey(StoreRegionSchema),
  region_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the region the cart belongs to.' }),
  ),
  customer_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the customer the cart belongs to.' }),
  ),
  sales_channel_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of the cart's sales channel. The created order is associated with the same sales channel.\n\nA product's availability in a sales channel only filters the products you retrieve. Medusa doesn't reject a variant added to the cart when its product isn't available in the cart's sales channel. Refer to the guide in the external documentation to learn how to enforce that validation.\n",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/resources/commerce-modules/cart/sales-channel-availability',
      },
    }),
  ),
  email: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    ).annotate({ description: 'The email of the customer the cart belongs to.' }),
  ),
  currency_code: Schema.String.annotate({
    description: "The cart's currency code.",
    jsonSchemaExamples: ['usd'],
  }),
  shipping_address: Schema.optionalKey(StoreCartAddressSchema),
  billing_address: Schema.optionalKey(StoreCartAddressSchema),
  items: Schema.optionalKey(
    Schema.Array(StoreCartLineItemSchema).annotate({ description: "The cart's items." }),
  ),
  shipping_methods: Schema.optionalKey(
    Schema.Array(StoreCartShippingMethodSchema).annotate({
      description: "The cart's shipping methods.",
    }),
  ),
  payment_collection: Schema.optionalKey(StorePaymentCollectionSchema),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The cart's metadata, can hold custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/store#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
  created_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date the cart was created.' }),
  ),
  updated_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date the cart was updated.' }),
  ),
  original_item_total: Schema.Number.annotate({
    description: "The sum of all line items' original totals before discounts, including taxes.",
  }),
  original_item_subtotal: Schema.Number.annotate({
    description: "The sum of all line items' original subtotals before discounts, excluding taxes.",
  }),
  original_item_tax_total: Schema.Number.annotate({
    description: "The sum of all line items' original tax totals before discounts.",
  }),
  item_total: Schema.Number.annotate({
    description: "The sum of all line items' totals after discounts, including taxes.",
  }),
  item_subtotal: Schema.Number.annotate({
    description: "The sum of all line items' subtotals before discounts, excluding taxes.",
  }),
  item_tax_total: Schema.Number.annotate({
    description: "The sum of all line items' tax totals after discounts.",
  }),
  original_total: Schema.Number.annotate({
    description:
      "The cart's total before discounts, including taxes. Calculated as the sum of `original_item_total` and `original_shipping_total`.",
  }),
  original_subtotal: Schema.Number.annotate({
    description:
      "The cart's subtotal before discounts, excluding taxes. Calculated as the sum of `original_item_subtotal` and `original_shipping_subtotal`.",
  }),
  original_tax_total: Schema.Number.annotate({
    description:
      "The cart's tax total before discounts. Calculated as the sum of `original_item_tax_total` and `original_shipping_tax_total`.",
  }),
  total: Schema.Number.annotate({
    description: "The cart's final total after discounts and credit lines, including taxes.",
  }),
  subtotal: Schema.Number.annotate({
    description:
      "The cart's subtotal before discounts, excluding taxes. Calculated as the sum of `item_subtotal` and `shipping_subtotal`.",
  }),
  tax_total: Schema.Number.annotate({
    description:
      "The cart's tax total after discounts. Calculated as the sum of `item_tax_total` and `shipping_tax_total`.",
  }),
  discount_total: Schema.Number.annotate({
    description:
      'The total amount of discounts applied to the cart, including the tax portion of discounts.',
  }),
  discount_tax_total: Schema.Number.annotate({
    description:
      "The total amount of discounts applied to the cart's tax. Represents the tax portion of discounts.",
  }),
  gift_card_total: Schema.Number.annotate({
    description: 'The total gift card amount applied on the cart.',
  }),
  gift_card_tax_total: Schema.Number.annotate({
    description: 'The total taxes applied on the gift card amount.',
  }),
  shipping_total: Schema.Number.annotate({
    description: "The sum of all shipping methods' totals after discounts, including taxes.",
  }),
  shipping_subtotal: Schema.Number.annotate({
    description: "The sum of all shipping methods' subtotals before discounts, excluding taxes.",
  }),
  shipping_tax_total: Schema.Number.annotate({
    description: "The sum of all shipping methods' tax totals after discounts.",
  }),
  original_shipping_total: Schema.Number.annotate({
    description:
      "The sum of all shipping methods' original totals before discounts, including taxes.",
  }),
  original_shipping_subtotal: Schema.Number.annotate({
    description:
      "The sum of all shipping methods' original subtotals before discounts, excluding taxes.",
  }),
  original_shipping_tax_total: Schema.Number.annotate({
    description: "The sum of all shipping methods' original tax totals before discounts.",
  }),
  promotions: Schema.Array(StoreCartPromotionSchema).annotate({
    description: "The cart's promotions.",
  }),
  completed_at: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(
        /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
      ),
    ).annotate({ description: 'The date the cart was completed.' }),
  ),
})
  .annotate({ description: "The cart's details." })
  .annotate({ identifier: 'StoreCart' })

export type StoreCart = Schema.Schema.Type<typeof StoreCartSchema>

export const StoreCartAddPromotionSchema = Schema.Struct({
  promo_codes: Schema.Array(Schema.String.annotate({ description: 'A promotion code.' })).annotate({
    description: 'Promotion codes to add to the cart.',
  }),
})
  .annotate({ description: "The promotion's details." })
  .annotate({ identifier: 'StoreCartAddPromotion' })

export type StoreCartAddPromotion = Schema.Schema.Type<typeof StoreCartAddPromotionSchema>

export const StoreCartRemovePromotionSchema = Schema.Struct({
  promo_codes: Schema.Array(
    Schema.String.annotate({ description: 'A promotion code to remove from the cart.' }),
  ).annotate({ description: 'The promotion code to remove from the cart.' }),
})
  .annotate({ description: 'The promotion code to remove from the cart.' })
  .annotate({ identifier: 'StoreCartRemovePromotion' })

export type StoreCartRemovePromotion = Schema.Schema.Type<typeof StoreCartRemovePromotionSchema>

export const StoreCartResponseSchema = Schema.Struct({ cart: StoreCartSchema })
  .annotate({ description: "The cart's details." })
  .annotate({ identifier: 'StoreCartResponse' })

export type StoreCartResponse = Schema.Schema.Type<typeof StoreCartResponseSchema>

export const StorePriceRuleSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The price rule's ID." }),
  attribute: Schema.String.annotate({ description: "The price rule's attribute." }),
  operator: Schema.Literals(['gt', 'lt', 'eq', 'lte', 'gte']).annotate({
    description: "The price rule's operator.",
  }),
  value: Schema.String.annotate({ description: "The price rule's value." }),
})
  .annotate({ description: "The price rule's details." })
  .annotate({ identifier: 'StorePriceRule' })

export type StorePriceRule = Schema.Schema.Type<typeof StorePriceRuleSchema>

export const StorePriceSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The price's ID." }),
  currency_code: Schema.String.annotate({
    description: "The price's ISO 2 currency code.",
    jsonSchemaExamples: ['usd'],
  }),
  amount: Schema.Number.annotate({ description: "The price's amount." }),
  min_quantity: Schema.Number.annotate({
    description: 'The minimum quantity required in the cart for the price to apply.',
  }),
  max_quantity: Schema.Number.annotate({
    description: 'The maximum quantity required in the cart for the price to apply.',
  }),
  price_rules: Schema.optionalKey(
    Schema.Array(StorePriceRuleSchema).annotate({ description: "The price's rules." }),
  ),
})
  .annotate({ description: "The price's details." })
  .annotate({ identifier: 'StorePrice' })

export type StorePrice = Schema.Schema.Type<typeof StorePriceSchema>

export const StoreCartShippingOptionSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The shipping option's ID." }),
  name: Schema.String.annotate({ description: "The shipping option's name." }),
  price_type: Schema.Literals(['flat', 'calculated']).annotate({
    description:
      "The shipping option's price type. If it's `flat`, the price is fixed and is set in the `prices` property. If it's `calculated`, the price is calculated on checkout by the associated fulfillment provider.",
  }),
  service_zone_id: Schema.String.annotate({
    description: 'The ID of the service zone the shipping option belongs to.',
  }),
  provider_id: Schema.String.annotate({
    description: 'The ID of the fulfillment provider handling this option.',
  }),
  provider: Schema.Struct({
    id: Schema.String.annotate({ description: "The provider's ID." }),
    is_enabled: Schema.Boolean.annotate({ description: 'Whether the provider is enabled.' }),
  }).annotate({ description: "The fulfillment provider's details." }),
  type: Schema.Struct({
    id: Schema.String.annotate({ description: "The type's ID." }),
    label: Schema.String.annotate({ description: "The type's label." }),
    description: Schema.String.annotate({ description: "The type's description." }),
    code: Schema.String.annotate({ description: "The type's code." }),
  }).annotate({ description: "The shipping option type's details." }),
  shipping_profile_id: Schema.String.annotate({
    description: 'The ID of the associated shipping profile.',
  }),
  amount: Schema.Number.annotate({
    description:
      "The shipping option's amount for the cart. For a shipping option whose `price_type` is `calculated`, this amount is computed on the fly by the fulfillment provider against the cart.",
  }),
  data: Schema.Struct({}).annotate({
    description: "The shipping option's data, useful for the provider handling fulfillment.",
    jsonSchemaExternalDocs: {
      url: 'https://docs.medusajs.com/resources/commerce-modules/fulfillment/shipping-option#data-property',
    },
  }),
  prices: Schema.Array(StorePriceSchema).annotate({ description: "The shipping option's prices." }),
  calculated_price: StoreCalculatedPriceSchema,
  insufficient_inventory: Schema.Boolean.annotate({
    description:
      "Whether the shipping option's location doesn't have sufficient quantity for any of the cart's items.",
  }),
})
  .annotate({ description: "The shipping option's details." })
  .annotate({ identifier: 'StoreCartShippingOption' })

export type StoreCartShippingOption = Schema.Schema.Type<typeof StoreCartShippingOptionSchema>

export const StoreClaimStoreCreditAccountParamsSchema = Schema.Struct({
  code: Schema.String.annotate({ description: "The store credit account's code." }),
})
  .annotate({ description: 'The parameters required to claim a store credit account.' })
  .annotate({ identifier: 'StoreClaimStoreCreditAccountParams' })

export type StoreClaimStoreCreditAccountParams = Schema.Schema.Type<
  typeof StoreClaimStoreCreditAccountParamsSchema
>

export const StoreStoreCreditAccountSchema = Schema.Struct({
  customer: StoreCustomerSchema,
  id: Schema.String.annotate({ description: "The store credit account's ID." }),
  customer_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the customer that the store credit account belongs to.',
    }),
  ),
  currency_code: Schema.String.annotate({
    description: "The store credit account's currency code.",
    jsonSchemaExamples: ['usd'],
  }),
  credits: Schema.Number.annotate({ description: "The account's credits." }),
  debits: Schema.Number.annotate({ description: "The account's debits." }),
  balance: Schema.Number.annotate({ description: "The store credit account's balance." }),
  metadata: Schema.Struct({}).annotate({
    description: "The store credit account's metadata, can hold custom key-value pairs.",
    jsonSchemaExternalDocs: {
      url: 'https://docs.medusajs.com/api/store#manage-metadata',
      description: 'Learn how to manage metadata',
    },
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the store credit account was created.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the store credit account was updated.' }),
  code: Schema.optionalKey(
    Schema.String.annotate({ description: "The store credit account's code." }),
  ),
})
  .annotate({ description: "The store credit account's details." })
  .annotate({ identifier: 'StoreStoreCreditAccount' })

export type StoreStoreCreditAccount = Schema.Schema.Type<typeof StoreStoreCreditAccountSchema>

export const StoreClaimStoreCreditAccountResponseSchema = Schema.Struct({
  store_credit_account: StoreStoreCreditAccountSchema,
})
  .annotate({ description: 'The details of the claimed store credit account.' })
  .annotate({ identifier: 'StoreClaimStoreCreditAccountResponse' })

export type StoreClaimStoreCreditAccountResponse = Schema.Schema.Type<
  typeof StoreClaimStoreCreditAccountResponseSchema
>

export const StoreCollectionResponseSchema = Schema.Struct({ collection: StoreCollectionSchema })
  .annotate({ description: "The collection's details." })
  .annotate({ identifier: 'StoreCollectionResponse' })

export type StoreCollectionResponse = Schema.Schema.Type<typeof StoreCollectionResponseSchema>

export const StoreCreateCartSchema = Schema.Struct({
  region_id: Schema.optionalKey(
    Schema.String.annotate({
      description: "The ID of the cart's region. This affects the prices and currency of the cart.",
    }),
  ),
  shipping_address: Schema.optionalKey(StoreCartAddressSchema),
  billing_address: Schema.optionalKey(StoreCartAddressSchema),
  email: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    ).annotate({ description: "The email of the cart's customer." }),
  ),
  currency_code: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The cart's currency code. If not provided, the region's currency is used. This affects prices in the cart, as well.",
      jsonSchemaExamples: ['usd'],
    }),
  ),
  items: Schema.optionalKey(
    Schema.Array(StoreCartLineItemSchema).annotate({ description: "The cart's items." }),
  ),
  sales_channel_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of the sales channel that cart is created in. If not provided, the store's default sales channel is associated with the cart instead.\n\nA product's availability in a sales channel only filters the products you retrieve. Medusa doesn't reject a variant added to the cart when its product isn't available in the cart's sales channel. Refer to the guide in the external documentation to learn how to enforce that validation.\n",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/resources/commerce-modules/cart/sales-channel-availability',
      },
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The cart's metadata, can hold custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/store#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
})
  .annotate({ description: 'The details of the cart to be created.' })
  .annotate({ identifier: 'StoreCreateCart' })

export type StoreCreateCart = Schema.Schema.Type<typeof StoreCreateCartSchema>

export const StoreCreateCustomerSchema = Schema.Struct({
  email: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    ).annotate({ description: "The customer's email." }),
  ),
  company_name: Schema.optionalKey(
    Schema.String.annotate({ description: "The customer's company name." }),
  ),
  first_name: Schema.optionalKey(
    Schema.String.annotate({ description: "The customer's first name." }),
  ),
  last_name: Schema.optionalKey(
    Schema.String.annotate({ description: "The customer's last name." }),
  ),
  phone: Schema.optionalKey(Schema.String.annotate({ description: "The customer's phone." })),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The customer's metadata, can hold custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/store#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
})
  .annotate({ description: 'The details of the customer to create.' })
  .annotate({ identifier: 'StoreCreateCustomer' })

export type StoreCreateCustomer = Schema.Schema.Type<typeof StoreCreateCustomerSchema>

export const StoreCreateCustomerAddressSchema = Schema.Struct({
  first_name: Schema.optionalKey(
    Schema.String.annotate({ description: "The customer's first name." }),
  ),
  last_name: Schema.optionalKey(
    Schema.String.annotate({ description: "The customer's last name." }),
  ),
  phone: Schema.optionalKey(Schema.String.annotate({ description: "The customer's phone." })),
  company: Schema.optionalKey(Schema.String.annotate({ description: "The address's company." })),
  address_1: Schema.optionalKey(
    Schema.String.annotate({ description: "The address's first line." }),
  ),
  address_2: Schema.optionalKey(
    Schema.String.annotate({ description: "The address's second line." }),
  ),
  city: Schema.optionalKey(Schema.String.annotate({ description: "The address's city." })),
  country_code: Schema.optionalKey(
    Schema.String.annotate({ description: "The address's country code." }),
  ),
  province: Schema.optionalKey(
    Schema.String.annotate({
      description: "The address's ISO 3166-2 province code. Must be lower-case.",
      jsonSchemaExamples: ['us-ca'],
      jsonSchemaExternalDocs: {
        url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
        description: 'Learn more about ISO 3166-2',
      },
    }),
  ),
  postal_code: Schema.optionalKey(
    Schema.String.annotate({ description: "The address's postal code." }),
  ),
  address_name: Schema.optionalKey(Schema.String.annotate({ description: "The address's name." })),
  is_default_shipping: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the address is used by default for shipping during checkout.',
    }),
  ),
  is_default_billing: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the address is used by default for billing during checkout.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'Holds custom key-value pairs.' }),
  ),
})
  .annotate({ description: "The address's details." })
  .annotate({ identifier: 'StoreCreateCustomerAddress' })

export type StoreCreateCustomerAddress = Schema.Schema.Type<typeof StoreCreateCustomerAddressSchema>

export const StoreCreatePaymentCollectionSchema = Schema.Struct({
  cart_id: Schema.String.annotate({
    description: 'The ID of the cart this payment collection is for.',
  }),
})
  .annotate({ description: 'The details of the payment collection to create.' })
  .annotate({ identifier: 'StoreCreatePaymentCollection' })

export type StoreCreatePaymentCollection = Schema.Schema.Type<
  typeof StoreCreatePaymentCollectionSchema
>

export const StoreCreateReturnItemSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The item's ID." }),
  quantity: Schema.Number.annotate({ description: "The item's quantity." }),
  reason_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the associated return reason.' }),
  ),
  note: Schema.optionalKey(
    Schema.String.annotate({ description: 'A note with more details about the returned item.' }),
  ),
})
  .annotate({ description: 'The details of the line item to create.' })
  .annotate({ identifier: 'StoreCreateReturnItem' })

export type StoreCreateReturnItem = Schema.Schema.Type<typeof StoreCreateReturnItemSchema>

export const StoreCreateReturnShippingSchema = Schema.Struct({
  option_id: Schema.String.annotate({ description: 'The ID of the shipping option to use.' }),
  price: Schema.optionalKey(Schema.Number.annotate({ description: "The shipping's price." })),
})
  .annotate({ description: "The return's shipping details." })
  .annotate({ identifier: 'StoreCreateReturnShipping' })

export type StoreCreateReturnShipping = Schema.Schema.Type<typeof StoreCreateReturnShippingSchema>

export const StoreCreateReturnSchema = Schema.Struct({
  order_id: Schema.String.annotate({
    description: 'The ID of the order this return is created for.',
  }),
  items: Schema.Array(StoreCreateReturnItemSchema).annotate({ description: "The return's items." }),
  return_shipping: StoreCreateReturnShippingSchema,
  note: Schema.optionalKey(
    Schema.String.annotate({ description: 'A note with more details about the return.' }),
  ),
  receive_now: Schema.optionalKey(
    Schema.Boolean.annotate({ description: 'Whether to mark the return as received.' }),
  ),
  location_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the location that items are returned to.' }),
  ),
})
  .annotate({ description: 'The details of the return to create.' })
  .annotate({ identifier: 'StoreCreateReturn' })

export type StoreCreateReturn = Schema.Schema.Type<typeof StoreCreateReturnSchema>

export const StoreCurrencySchema = Schema.Struct({
  code: Schema.String.annotate({
    description: "The currency's code.",
    jsonSchemaExamples: ['usd'],
  }),
  symbol: Schema.String.annotate({ description: "The currency's symbol." }),
  symbol_native: Schema.String.annotate({ description: "The currency's symbol native." }),
  name: Schema.String.annotate({ description: "The currency's name." }),
  decimal_digits: Schema.Number.annotate({ description: "The currency's decimal digits." }),
  rounding: Schema.Number.annotate({ description: "The currency's rounding." }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the currency was created.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the currency was updated.' }),
  deleted_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the currency was deleted.' }),
})
  .annotate({ description: "The currency's details." })
  .annotate({ identifier: 'StoreCurrency' })

export type StoreCurrency = Schema.Schema.Type<typeof StoreCurrencySchema>

export const StoreCurrencyListResponseSchema = Schema.Struct({
  limit: Schema.Number.annotate({ description: 'The maximum number of items returned.' }),
  offset: Schema.Number.annotate({
    description: 'The number of items skipped before retrieving the returned items.',
  }),
  count: Schema.Number.annotate({ description: 'The total count of items.' }),
  currencies: Schema.Array(StoreCurrencySchema).annotate({
    description: 'The list of currencies.',
  }),
  estimate_count: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
      jsonSchemaDeprecated: true,
    }),
  ),
})
  .annotate({ description: 'The paginated list of currencies.' })
  .annotate({ identifier: 'StoreCurrencyListResponse' })

export type StoreCurrencyListResponse = Schema.Schema.Type<typeof StoreCurrencyListResponseSchema>

export const StoreCurrencyResponseSchema = Schema.Struct({ currency: StoreCurrencySchema })
  .annotate({ description: "The currency's details." })
  .annotate({ identifier: 'StoreCurrencyResponse' })

export type StoreCurrencyResponse = Schema.Schema.Type<typeof StoreCurrencyResponseSchema>

export const StoreCustomerAddressListResponseSchema = Schema.Struct({
  limit: Schema.Number.annotate({ description: 'The maximum number of items returned.' }),
  offset: Schema.Number.annotate({
    description: 'The number of items skipped before retrieving the returned items.',
  }),
  count: Schema.Number.annotate({ description: 'The total number of items.' }),
  addresses: Schema.Array(StoreCustomerAddressSchema).annotate({
    description: 'The list of addresses.',
  }),
  estimate_count: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
      jsonSchemaDeprecated: true,
    }),
  ),
})
  .annotate({ description: 'The paginated list of customer addresses.' })
  .annotate({ identifier: 'StoreCustomerAddressListResponse' })

export type StoreCustomerAddressListResponse = Schema.Schema.Type<
  typeof StoreCustomerAddressListResponseSchema
>

export const StoreCustomerAddressResponseSchema = Schema.Struct({
  address: StoreCustomerAddressSchema,
})
  .annotate({ description: "The address's details." })
  .annotate({ identifier: 'StoreCustomerAddressResponse' })

export type StoreCustomerAddressResponse = Schema.Schema.Type<
  typeof StoreCustomerAddressResponseSchema
>

export const StoreCustomerResponseSchema = Schema.Struct({ customer: StoreCustomerSchema })
  .annotate({ description: "The customer's details." })
  .annotate({ identifier: 'StoreCustomerResponse' })

export type StoreCustomerResponse = Schema.Schema.Type<typeof StoreCustomerResponseSchema>

export const StoreDeclineOrderTransferSchema = Schema.Struct({
  token: Schema.String.annotate({
    description: "The order transfer's token issued when the transfer was requested.",
  }),
})
  .annotate({ description: 'The details of declining the order transfer request.' })
  .annotate({ identifier: 'StoreDeclineOrderTransfer' })

export type StoreDeclineOrderTransfer = Schema.Schema.Type<typeof StoreDeclineOrderTransferSchema>

export const StoreFulfillmentAddressSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The address's ID." }),
  company: Schema.String.annotate({ description: "The address's company." }),
  address_1: Schema.String.annotate({ description: 'The first line of the address.' }),
  address_2: Schema.String.annotate({ description: 'The second line of the address.' }),
  city: Schema.String.annotate({ description: "The address's city." }),
  country_code: Schema.String.annotate({
    description: "The address's country code.",
    jsonSchemaExamples: ['us'],
  }),
  province: Schema.String.annotate({ description: "The address's province." }),
  postal_code: Schema.String.annotate({ description: "The address's postal code." }),
  phone: Schema.String.annotate({ description: "The address's phone." }),
  metadata: Schema.Struct({}).annotate({
    description: "The address's metadata. Can hold custom key-value pairs.",
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the address was created.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the address was updated.' }),
  deleted_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the address was deleted.' }),
})
  .annotate({ description: "The location's address details." })
  .annotate({ identifier: 'StoreFulfillmentAddress' })

export type StoreFulfillmentAddress = Schema.Schema.Type<typeof StoreFulfillmentAddressSchema>

export const StoreOrderLineItemSchema = Schema.Struct({
  variant: Schema.optionalKey(StoreProductVariantSchema),
  product: Schema.optionalKey(StoreProductSchema),
  tax_lines: Schema.optionalKey(
    Schema.Array(
      (() => {
        const M0 = BaseOrderLineItemTaxLineSchema
        const M1 = Schema.Struct({ item: Schema.Struct({}) }).annotate({
          description: "The tax line's tax lines.",
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ).annotate({ description: "The item's tax lines." }),
  ),
  adjustments: Schema.optionalKey(
    Schema.Array(
      (() => {
        const M0 = BaseOrderLineItemAdjustmentSchema
        const M1 = Schema.Struct({ item: Schema.Struct({}) }).annotate({
          description: "The adjustment's adjustments.",
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ).annotate({ description: "The item's adjustments." }),
  ),
  detail: (() => {
    const M0 = BaseOrderItemDetailSchema
    const M1 = Schema.Struct({ item: Schema.Struct({}) }).annotate({
      description: "The item's detail.",
    })
    const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
      Schema.is(M0)(input) && Schema.is(M1)(input)
    return Schema.Unknown.pipe(
      Schema.decodeTo(Schema.declare(isAll), {
        decode: SchemaGetter.transformEffect((input) =>
          Effect.all([
            Schema.decodeUnknownEffect(M0)(input),
            Schema.decodeUnknownEffect(M1)(input),
          ]).pipe(
            Effect.mapError((error) => error.issue),
            Effect.flatMap((values) => {
              const merged = values.every(
                (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
              )
                ? Object.assign({}, ...values)
                : values[0]
              return isAll(merged)
                ? Effect.succeed(merged)
                : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
            }),
          ),
        ),
        encode: SchemaGetter.passthrough({ strict: false }),
      }),
    )
  })(),
  title: Schema.String.annotate({ description: "The item's title." }),
  id: Schema.String.annotate({ description: "The item's ID." }),
  metadata: Schema.Struct({}).annotate({
    description: 'Custom key-value pairs of the item.',
    jsonSchemaExternalDocs: {
      url: 'https://docs.medusajs.com/api/store#manage-metadata',
      description: 'Learn how to manage metadata',
    },
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the item was created.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the item was updated.' }),
  original_total: Schema.Number.annotate({
    description: "The item's total including taxes, excluding promotions.",
  }),
  original_subtotal: Schema.Number.annotate({
    description: "The item's total excluding taxes, including promotions.",
  }),
  original_tax_total: Schema.Number.annotate({
    description: 'The total taxes of the item, excluding promotions.',
  }),
  item_total: Schema.Number.annotate({
    description: 'The total taxes of the item, including promotions.',
  }),
  item_subtotal: Schema.Number.annotate({
    description: "The item's total excluding taxes, including promotions.",
  }),
  item_tax_total: Schema.Number.annotate({
    description: 'The total taxes of the item, including promotions.',
  }),
  total: Schema.Number.annotate({
    description: "The item's total, including taxes and promotions.",
  }),
  subtotal: Schema.Number.annotate({
    description: "The item's subtotal excluding taxes, including promotions.",
  }),
  tax_total: Schema.Number.annotate({
    description: 'The tax total of the item including promotions.',
  }),
  discount_total: Schema.Number.annotate({ description: 'The total discount amount of the item.' }),
  discount_tax_total: Schema.Number.annotate({
    description: 'The total taxes applied on the discounted amount.',
  }),
  refundable_total: Schema.Number.annotate({
    description: "The total refundable amount of the item's total.",
  }),
  refundable_total_per_unit: Schema.Number.annotate({
    description: "The total refundable amount of the item's total for a single quantity.",
  }),
  subtitle: Schema.String.annotate({ description: "The item's subtitle." }),
  thumbnail: Schema.String.annotate({ description: "The item's thumbnail." }),
  variant_id: Schema.String.annotate({ description: 'The ID of the associated variant.' }),
  product_id: Schema.String.annotate({ description: 'The ID of the associated product.' }),
  product_title: Schema.String.annotate({ description: 'The title of the associated product.' }),
  product_description: Schema.String.annotate({
    description: 'The description of the associated product.',
  }),
  product_subtitle: Schema.String.annotate({
    description: 'The subtitle of the associated product.',
  }),
  product_type: Schema.String.annotate({ description: 'The type of the associated product.' }),
  product_collection: Schema.String.annotate({
    description: "The ID of the associated product's collection.",
  }),
  product_handle: Schema.String.annotate({ description: 'The handle of the associated product.' }),
  variant_sku: Schema.String.annotate({ description: 'The SKU of the associated variant.' }),
  variant_barcode: Schema.String.annotate({
    description: 'The barcode of the associated variant.',
  }),
  variant_title: Schema.String.annotate({ description: 'The title of the associated variant.' }),
  variant_option_values: Schema.Struct({}).annotate({
    description:
      'The option values of the associated variant, where the key is the option name and the value is the option value.',
  }),
  requires_shipping: Schema.Boolean.annotate({
    description: 'Whether the associated variant requires shipping.',
  }),
  is_discountable: Schema.Boolean.annotate({
    description: 'Whether the associated variant is discountable.',
  }),
  is_tax_inclusive: Schema.Boolean.annotate({
    description: "Whether the associated variant's price includes taxes.",
  }),
  compare_at_unit_price: Schema.optionalKey(
    Schema.Number.annotate({ description: "The item's compare at unit price." }),
  ),
  unit_price: Schema.Number.annotate({
    description: 'The price of a single quantity of the item.',
  }),
  quantity: Schema.Number.annotate({ description: "The item's quantity." }),
  product_type_id: Schema.String.annotate({
    description: "The ID of the associated product's type.",
  }),
})
  .annotate({ description: "The item's details." })
  .annotate({ identifier: 'StoreOrderLineItem' })

export type StoreOrderLineItem = Schema.Schema.Type<typeof StoreOrderLineItemSchema>

export const StoreGiftCardSchema = Schema.Struct({
  customer: StoreCustomerSchema,
  line_item: StoreOrderLineItemSchema,
  id: Schema.String.annotate({ description: "The gift card's ID." }),
  code: Schema.String.annotate({ description: "The gift card's code." }),
  status: Schema.Literals(['pending', 'redeemed']).annotate({
    description: "The gift card's status.",
  }),
  value: Schema.Number.annotate({ description: "The gift card's amount." }),
  currency_code: Schema.String.annotate({
    description: "The gift card's currency code.",
    jsonSchemaExamples: ['usd'],
  }),
  customer_id: Schema.String.annotate({
    description: 'The ID of the customer that the gift card belongs to.',
  }),
  reference_id: Schema.String.annotate({ description: "The gift card's reference ID." }),
  note: Schema.String.annotate({
    description: 'A note with more information about the gift card.',
  }),
  reference: Schema.String.annotate({ description: "The gift card's reference." }),
  expires_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the gift card expires.' }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the gift card was created.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the gift card was updated.' }),
})
  .annotate({ description: "The gift card's details." })
  .annotate({ identifier: 'StoreGiftCard' })

export type StoreGiftCard = Schema.Schema.Type<typeof StoreGiftCardSchema>

export const StoreInitializePaymentSessionSchema = Schema.Struct({
  provider_id: Schema.String.annotate({
    description: 'The ID of the payment provider the customer chose.',
    jsonSchemaExamples: ['pp_stripe_stripe'],
  }),
  data: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: 'Any data necessary for the payment provider to process the payment.',
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/resources/commerce-modules/payment/payment-session#data-property',
        description: "Learn more about the payment session's data property",
      },
    }),
  ),
})
  .annotate({ description: "The payment session's details." })
  .annotate({ identifier: 'StoreInitializePaymentSession' })

export type StoreInitializePaymentSession = Schema.Schema.Type<
  typeof StoreInitializePaymentSessionSchema
>

export const StoreLocaleSchema = Schema.Struct({
  code: Schema.String.annotate({
    description:
      "The locale's code in [BCP 47 format](https://gist.github.com/typpo/b2b828a35e683b9bf8db91b5404f1bd1).",
    jsonSchemaExamples: ['en-US'],
  }),
  name: Schema.String.annotate({
    description: "The locale's display name.",
    jsonSchemaExamples: ['English (United States)'],
  }),
})
  .annotate({ description: "The store locale's details." })
  .annotate({ identifier: 'StoreLocale' })

export type StoreLocale = Schema.Schema.Type<typeof StoreLocaleSchema>

export const StoreLocaleListResponseSchema = Schema.Struct({
  locales: Schema.Array(StoreLocaleSchema).annotate({
    description: 'The list of supported locales in the store.',
  }),
})
  .annotate({ description: 'The list of supported locales in the store.' })
  .annotate({ identifier: 'StoreLocaleListResponse' })

export type StoreLocaleListResponse = Schema.Schema.Type<typeof StoreLocaleListResponseSchema>

export const StoreRegionCountrySchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The country's ID." }),
  iso_2: Schema.optionalKey(
    Schema.String.annotate({ description: "The country's ISO 2.", jsonSchemaExamples: ['us'] }),
  ),
  iso_3: Schema.optionalKey(
    Schema.String.annotate({ description: "The country's ISO 3.", jsonSchemaExamples: ['usa'] }),
  ),
  num_code: Schema.optionalKey(
    Schema.String.annotate({ description: "The country's num code.", jsonSchemaExamples: [840] }),
  ),
  name: Schema.optionalKey(Schema.String.annotate({ description: "The country's name." })),
  display_name: Schema.optionalKey(
    Schema.String.annotate({ description: "The country's display name." }),
  ),
})
  .annotate({ description: "The country's details." })
  .annotate({ identifier: 'StoreRegionCountry' })

export type StoreRegionCountry = Schema.Schema.Type<typeof StoreRegionCountrySchema>

export const StoreOrderAddressSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The address's ID." }),
  customer_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the customer this address belongs to.' }),
  ),
  first_name: Schema.optionalKey(
    Schema.String.annotate({ description: "The address's first name." }),
  ),
  last_name: Schema.optionalKey(
    Schema.String.annotate({ description: "The address's last name." }),
  ),
  phone: Schema.optionalKey(Schema.String.annotate({ description: "The address's phone." })),
  company: Schema.optionalKey(Schema.String.annotate({ description: "The address's company." })),
  address_1: Schema.optionalKey(
    Schema.String.annotate({ description: "The address's first line." }),
  ),
  address_2: Schema.optionalKey(
    Schema.String.annotate({ description: "The address's second line." }),
  ),
  city: Schema.optionalKey(Schema.String.annotate({ description: "The address's city." })),
  country_code: Schema.optionalKey(
    Schema.String.annotate({
      description: "The address's country code.",
      jsonSchemaExamples: ['us'],
    }),
  ),
  country: Schema.optionalKey(StoreRegionCountrySchema),
  province: Schema.optionalKey(
    Schema.String.annotate({
      description: "The address's lower-case ISO 3166-2 province code.",
      jsonSchemaExamples: ['us-ca'],
      jsonSchemaExternalDocs: {
        url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
        description: 'Learn more about ISO 3166-2',
      },
    }),
  ),
  postal_code: Schema.optionalKey(
    Schema.String.annotate({ description: "The address's postal code." }),
  ),
  metadata: Schema.Struct({}).annotate({
    description: "The address's metadata, can hold custom key-value pairs.",
    jsonSchemaExternalDocs: {
      url: 'https://docs.medusajs.com/api/store#manage-metadata',
      description: 'Learn how to manage metadata',
    },
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the address was created.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the address was updated.' }),
})
  .annotate({ description: 'An order address' })
  .annotate({ identifier: 'StoreOrderAddress' })

export type StoreOrderAddress = Schema.Schema.Type<typeof StoreOrderAddressSchema>

export const StoreOrderShippingMethodSchema = Schema.Struct({
  tax_lines: Schema.optionalKey(
    Schema.Array(
      (() => {
        const M0 = BaseOrderShippingMethodTaxLineSchema
        const M1 = Schema.Struct({ shipping_method: Schema.Struct({}) }).annotate({
          description: "The tax line's details.",
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ).annotate({ description: "The shipping method's tax lines." }),
  ),
  adjustments: Schema.optionalKey(
    Schema.Array(
      (() => {
        const M0 = BaseOrderShippingMethodAdjustmentSchema
        const M1 = Schema.Struct({ shipping_method: Schema.Struct({}) }).annotate({
          description: "The adjustment's details.",
        })
        const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
          Schema.is(M0)(input) && Schema.is(M1)(input)
        return Schema.Unknown.pipe(
          Schema.decodeTo(Schema.declare(isAll), {
            decode: SchemaGetter.transformEffect((input) =>
              Effect.all([
                Schema.decodeUnknownEffect(M0)(input),
                Schema.decodeUnknownEffect(M1)(input),
              ]).pipe(
                Effect.mapError((error) => error.issue),
                Effect.flatMap((values) => {
                  const merged = values.every(
                    (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                  )
                    ? Object.assign({}, ...values)
                    : values[0]
                  return isAll(merged)
                    ? Effect.succeed(merged)
                    : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
                }),
              ),
            ),
            encode: SchemaGetter.passthrough({ strict: false }),
          }),
        )
      })(),
    ).annotate({ description: "The shipping method's adjustments." }),
  ),
  detail: Schema.optionalKey(
    (() => {
      const M0 = BaseOrderShippingDetailSchema
      const M1 = Schema.Struct({ shipping_method: Schema.Struct({}) }).annotate({
        description: "The shipping method's detail.",
      })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })(),
  ),
  id: Schema.String.annotate({ description: "The shipping method's ID." }),
  order_id: Schema.String.annotate({
    description: 'The ID of the order the shipping method belongs to.',
  }),
  name: Schema.String.annotate({ description: "The shipping method's name." }),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: "The shipping method's description." }),
  ),
  amount: Schema.Number.annotate({ description: "The shipping method's amount." }),
  is_tax_inclusive: Schema.Boolean.annotate({
    description: "Whether the shipping method's amount includes applied taxes.",
  }),
  shipping_option_id: Schema.String.annotate({
    description: 'The ID of the shipping option this method was created from.',
  }),
  data: Schema.Struct({}).annotate({
    description:
      "The shipping method's data, useful for fulfillment provider handling its fulfillment.",
    jsonSchemaExternalDocs: {
      url: 'https://docs.medusajs.com/resources/commerce-modules/fulfillment/shipping-option#data-property',
    },
  }),
  metadata: Schema.Struct({}).annotate({
    description: "The shipping method's metadata, can hold custom key-value pairs.",
    jsonSchemaExternalDocs: {
      url: 'https://docs.medusajs.com/api/store#manage-metadata',
      description: 'Learn how to manage metadata',
    },
  }),
  original_total: Schema.Number.annotate({
    description: "The shipping method's total including taxes, excluding promotions.",
  }),
  original_subtotal: Schema.Number.annotate({
    description: "The shipping method's total excluding taxes, including promotions.",
  }),
  original_tax_total: Schema.Number.annotate({
    description: "The shipping method's total taxes excluding promotions.",
  }),
  total: Schema.Number.annotate({
    description: "The shipping method's total including taxes and promotions.",
  }),
  subtotal: Schema.Number.annotate({
    description: "The shipping method's total excluding taxes, including promotions.",
  }),
  tax_total: Schema.Number.annotate({
    description: "The shipping method's tax total including promotions.",
  }),
  discount_total: Schema.Number.annotate({
    description: 'The total discounts applied on the shipping method.',
  }),
  discount_tax_total: Schema.Number.annotate({
    description: 'The taxes applied on the discount amount.',
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the shipping method was created.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the shipping method was updated.' }),
})
  .annotate({ description: "The shipping method's details." })
  .annotate({ identifier: 'StoreOrderShippingMethod' })

export type StoreOrderShippingMethod = Schema.Schema.Type<typeof StoreOrderShippingMethodSchema>

export const StoreOrderFulfillmentSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The fulfillment's ID." }),
  location_id: Schema.String.annotate({
    description: 'The ID of the location the items are fulfilled from.',
  }),
  packed_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the items were packed.' }),
  shipped_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the items were shipped.' }),
  delivered_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the items were delivered.' }),
  canceled_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the items were canceled.' }),
  data: Schema.Struct({}).annotate({
    description:
      'Data useful for the fulfillment provider handling it. This is taken from the associated shipping option.',
    jsonSchemaExternalDocs: {
      url: 'https://docs.medusajs.com/resources/commerce-modules/fulfillment/shipping-option#data-property',
    },
  }),
  provider_id: Schema.String.annotate({
    description: 'The ID of the fulfillment provider used to handle the fulfillment.',
  }),
  shipping_option_id: Schema.String.annotate({
    description: 'The ID of the associated shipping option.',
  }),
  metadata: Schema.Struct({}).annotate({
    description: "The fulfillment's metadata, can hold custom key-value pairs.",
    jsonSchemaExternalDocs: {
      url: 'https://docs.medusajs.com/api/store#manage-metadata',
      description: 'Learn how to manage metadata',
    },
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the fulfillment was created.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the fulfillment was updated.' }),
  requires_shipping: Schema.Boolean.annotate({
    description: "The fulfillment's requires shipping.",
  }),
  created_by: Schema.String.annotate({
    description: 'The ID of the user that created the fulfillment.',
  }),
  marked_shipped_by: Schema.String.annotate({
    description: 'The ID of the user that marked the fulfillment as shipped.',
  }),
})
  .annotate({ description: "The fulfillment's details." })
  .annotate({ identifier: 'StoreOrderFulfillment' })

export type StoreOrderFulfillment = Schema.Schema.Type<typeof StoreOrderFulfillmentSchema>

export const StoreOrderSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The order's ID." }),
  region_id: Schema.String.annotate({ description: 'The ID of the associated region.' }),
  customer_id: Schema.String.annotate({
    description: 'The ID of the customer that placed the order.',
  }),
  sales_channel_id: Schema.String.annotate({
    description: 'The ID of the sales channel the order was placed in.',
  }),
  email: Schema.String.check(
    Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
  ).annotate({ description: 'The email of the customer that placed the order.' }),
  currency_code: Schema.String.annotate({
    description: "The order's currency code.",
    jsonSchemaExamples: ['usd'],
  }),
  display_id: Schema.optionalKey(
    Schema.Number.annotate({ description: "The order's display ID." }),
  ),
  shipping_address: Schema.optionalKey(StoreOrderAddressSchema),
  billing_address: Schema.optionalKey(StoreOrderAddressSchema),
  items: Schema.Array(StoreOrderLineItemSchema).annotate({ description: "The order's items." }),
  shipping_methods: Schema.Array(StoreOrderShippingMethodSchema).annotate({
    description: "The order's shipping methods.",
  }),
  payment_collections: Schema.optionalKey(
    Schema.Array(StorePaymentCollectionSchema).annotate({
      description: "The order's payment collections.",
    }),
  ),
  payment_status: Schema.Literals([
    'canceled',
    'not_paid',
    'awaiting',
    'authorized',
    'partially_authorized',
    'captured',
    'partially_captured',
    'partially_refunded',
    'refunded',
    'requires_action',
  ]).annotate({ description: "The order's payment status." }),
  fulfillments: Schema.optionalKey(
    Schema.Array(StoreOrderFulfillmentSchema).annotate({
      description: "The order's fulfillments.",
    }),
  ),
  fulfillment_status: Schema.Literals([
    'canceled',
    'not_fulfilled',
    'partially_fulfilled',
    'fulfilled',
    'partially_shipped',
    'shipped',
    'partially_delivered',
    'delivered',
  ]).annotate({ description: "The order's fulfillment status." }),
  summary: BaseOrderSummarySchema,
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The order's metadata, can hold custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/store#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the order was created.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the order was updated.' }),
  original_item_total: Schema.Number.annotate({
    description: "The sum of all line items' original totals before discounts, including taxes.",
  }),
  original_item_subtotal: Schema.Number.annotate({
    description: "The sum of all line items' original subtotals before discounts, excluding taxes.",
  }),
  original_item_tax_total: Schema.Number.annotate({
    description: "The sum of all line items' original tax totals before discounts.",
  }),
  item_total: Schema.Number.annotate({
    description: "The sum of all line items' totals after discounts, including taxes.",
  }),
  item_subtotal: Schema.Number.annotate({
    description: "The sum of all line items' subtotals before discounts, excluding taxes.",
  }),
  item_tax_total: Schema.Number.annotate({
    description: "The sum of all line items' tax totals after discounts.",
  }),
  original_total: Schema.Number.annotate({
    description:
      "The order's total before discounts, including taxes. Calculated as the sum of `original_item_total` and `original_shipping_total`.",
  }),
  original_subtotal: Schema.Number.annotate({
    description:
      "The order's subtotal before discounts, excluding taxes. Calculated as the sum of `original_item_subtotal` and `original_shipping_subtotal`.",
  }),
  original_tax_total: Schema.Number.annotate({
    description:
      "The order's tax total before discounts. Calculated as the sum of `original_item_tax_total` and `original_shipping_tax_total`.",
  }),
  total: Schema.Number.annotate({
    description: "The order's final total after discounts and credit lines, including taxes.",
  }),
  subtotal: Schema.Number.annotate({
    description:
      "The order's subtotal before discounts, excluding taxes. Calculated as the sum of `item_subtotal` and `shipping_subtotal`.",
  }),
  tax_total: Schema.Number.annotate({
    description:
      "The order's tax total after discounts. Calculated as the sum of `item_tax_total` and `shipping_tax_total`.",
  }),
  discount_total: Schema.Number.annotate({
    description:
      'The total amount of discounts applied to the order, including the tax portion of discounts.',
  }),
  discount_tax_total: Schema.Number.annotate({
    description:
      "The total amount of discounts applied to the order's tax. Represents the tax portion of discounts.",
  }),
  gift_card_total: Schema.Number.annotate({ description: "The order's gift card total." }),
  gift_card_tax_total: Schema.Number.annotate({
    description: "The total taxes applied on the gift card's amount.",
  }),
  shipping_total: Schema.Number.annotate({
    description: "The sum of all shipping methods' totals after discounts, including taxes.",
  }),
  shipping_subtotal: Schema.Number.annotate({
    description: "The sum of all shipping methods' subtotals before discounts, excluding taxes.",
  }),
  shipping_tax_total: Schema.Number.annotate({
    description: "The sum of all shipping methods' tax totals after discounts.",
  }),
  original_shipping_total: Schema.Number.annotate({
    description:
      "The sum of all shipping methods' original totals before discounts, including taxes.",
  }),
  original_shipping_subtotal: Schema.Number.annotate({
    description:
      "The sum of all shipping methods' original subtotals before discounts, excluding taxes.",
  }),
  original_shipping_tax_total: Schema.Number.annotate({
    description: "The sum of all shipping methods' original tax totals before discounts.",
  }),
  customer: Schema.optionalKey(StoreCustomerSchema),
  transactions: Schema.optionalKey(
    Schema.Array(BaseOrderTransactionSchema).annotate({ description: "The order's transactions." }),
  ),
  status: Schema.String.annotate({ description: "The order's status." }),
  credit_line_total: Schema.Number.annotate({
    description:
      'The total amount of credit lines applied to the order, including taxes. Subtracted from the final total.',
  }),
  item_discount_total: Schema.Number.annotate({
    description:
      'The sum of all discounts applied to line items, including the tax portion of discounts.',
  }),
  shipping_discount_total: Schema.Number.annotate({
    description:
      'The sum of all discounts applied to shipping methods, including the tax portion of discounts.',
  }),
  custom_display_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The custom display ID of the order.',
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/resources/commerce-modules/order/custom-display-id',
      },
    }),
  ),
})
  .annotate({ description: "The order's details." })
  .annotate({ identifier: 'StoreOrder' })

export type StoreOrder = Schema.Schema.Type<typeof StoreOrderSchema>

export const StoreOrderResponseSchema = Schema.Struct({ order: StoreOrderSchema })
  .annotate({ description: "The order's details." })
  .annotate({ identifier: 'StoreOrderResponse' })

export type StoreOrderResponse = Schema.Schema.Type<typeof StoreOrderResponseSchema>

export const StorePaymentCollectionResponseSchema = Schema.Struct({
  payment_collection: StorePaymentCollectionSchema,
})
  .annotate({ description: "The payment collection's details." })
  .annotate({ identifier: 'StorePaymentCollectionResponse' })

export type StorePaymentCollectionResponse = Schema.Schema.Type<
  typeof StorePaymentCollectionResponseSchema
>

export const StoreProductCategorySchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The category's ID." }),
  name: Schema.String.annotate({ description: "The category's name." }),
  description: Schema.String.annotate({ description: "The category's description." }),
  handle: Schema.String.annotate({ description: "The category's handle." }),
  rank: Schema.Number.annotate({ description: "The category's rank." }),
  parent_category_id: Schema.String.annotate({ description: "The ID of the category's parent." }),
  parent_category: Schema.Struct({}),
  category_children: Schema.Array(Schema.Struct({})).annotate({
    description: "The category's children.",
  }),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The category's metadata, can hold custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/store#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the category was created.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the category was updated.' }),
  deleted_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the category was deleted.' }),
  products: Schema.optionalKey(
    Schema.Array(StoreProductSchema).annotate({ description: "The category's products." }),
  ),
})
  .annotate({ description: "The category's details." })
  .annotate({ identifier: 'StoreProductCategory' })

export type StoreProductCategory = Schema.Schema.Type<typeof StoreProductCategorySchema>

export const StoreProductCategoryListResponseSchema = Schema.Struct({
  limit: Schema.Number.annotate({ description: 'The maximum number of items returned.' }),
  offset: Schema.Number.annotate({
    description: 'The number of items skipped before retrieving the returned items.',
  }),
  count: Schema.Number.annotate({ description: 'The total number of items.' }),
  product_categories: Schema.Array(StoreProductCategorySchema).annotate({
    description: 'The list of product categories.',
  }),
  estimate_count: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
      jsonSchemaDeprecated: true,
    }),
  ),
})
  .annotate({ description: 'The paginated list of product categories.' })
  .annotate({ identifier: 'StoreProductCategoryListResponse' })

export type StoreProductCategoryListResponse = Schema.Schema.Type<
  typeof StoreProductCategoryListResponseSchema
>

export const StoreProductCategoryResponseSchema = Schema.Struct({
  product_category: StoreProductCategorySchema,
})
  .annotate({ description: "The product category's details." })
  .annotate({ identifier: 'StoreProductCategoryResponse' })

export type StoreProductCategoryResponse = Schema.Schema.Type<
  typeof StoreProductCategoryResponseSchema
>

export const StoreProductListResponseSchema = Schema.Struct({
  ...Schema.Struct({
    limit: Schema.Number.annotate({ description: 'The maximum number of items returned.' }),
    offset: Schema.Number.annotate({
      description: 'The number of items skipped before retrieving the returned items.',
    }),
    count: Schema.Number.annotate({ description: 'The total count of items.' }),
    estimate_count: Schema.optionalKey(
      Schema.Number.annotate({
        description:
          'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
      }),
    ),
  }).annotate({ description: 'Pagination details' }).fields,
  ...Schema.Struct({
    products: Schema.Array(StoreProductSchema).annotate({ description: 'The list of products.' }),
  }).annotate({ description: 'The list of products.' }).fields,
})
  .annotate({ description: 'The paginated list of products.' })
  .annotate({ identifier: 'StoreProductListResponse' })

export type StoreProductListResponse = Schema.Schema.Type<typeof StoreProductListResponseSchema>

export const StoreProductOptionResponseSchema = Schema.Struct({
  product_option: StoreProductOptionSchema,
})
  .annotate({ description: "The product option's details." })
  .annotate({ identifier: 'StoreProductOptionResponse' })

export type StoreProductOptionResponse = Schema.Schema.Type<typeof StoreProductOptionResponseSchema>

export const StoreProductResponseSchema = Schema.Struct({ product: StoreProductSchema })
  .annotate({ description: "The product's details." })
  .annotate({ identifier: 'StoreProductResponse' })

export type StoreProductResponse = Schema.Schema.Type<typeof StoreProductResponseSchema>

export const StoreProductTagListResponseSchema = Schema.Struct({
  limit: Schema.Number.annotate({ description: 'The maximum number of items returned.' }),
  offset: Schema.Number.annotate({
    description: 'The number of items to skip before retrieving the returned items.',
  }),
  count: Schema.Number.annotate({ description: 'The total number of items available.' }),
  product_tags: Schema.Array(StoreProductTagSchema).annotate({
    description: 'The list of product tags.',
  }),
  estimate_count: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
      jsonSchemaDeprecated: true,
    }),
  ),
})
  .annotate({ description: 'The paginated list of product tags.' })
  .annotate({ identifier: 'StoreProductTagListResponse' })

export type StoreProductTagListResponse = Schema.Schema.Type<
  typeof StoreProductTagListResponseSchema
>

export const StoreProductTagResponseSchema = Schema.Struct({ product_tag: StoreProductTagSchema })
  .annotate({ description: "The product tag's details." })
  .annotate({ identifier: 'StoreProductTagResponse' })

export type StoreProductTagResponse = Schema.Schema.Type<typeof StoreProductTagResponseSchema>

export const StoreProductTypeListResponseSchema = Schema.Struct({
  limit: Schema.Number.annotate({ description: 'The maximum number of items returned.' }),
  offset: Schema.Number.annotate({
    description: 'The number of items to skip before retrieving the returned items.',
  }),
  count: Schema.Number.annotate({ description: 'The total number of items available.' }),
  product_types: Schema.Array(StoreProductTypeSchema).annotate({
    description: 'The list of product types.',
  }),
  estimate_count: Schema.optionalKey(
    Schema.Number.annotate({
      description:
        'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
      jsonSchemaDeprecated: true,
    }),
  ),
})
  .annotate({ description: 'The paginated list of product types.' })
  .annotate({ identifier: 'StoreProductTypeListResponse' })

export type StoreProductTypeListResponse = Schema.Schema.Type<
  typeof StoreProductTypeListResponseSchema
>

export const StoreProductTypeResponseSchema = Schema.Struct({
  product_type: StoreProductTypeSchema,
})
  .annotate({ description: "The product type's details." })
  .annotate({ identifier: 'StoreProductTypeResponse' })

export type StoreProductTypeResponse = Schema.Schema.Type<typeof StoreProductTypeResponseSchema>

export const StoreRemoveGiftCardFromCartSchema = Schema.Struct({
  code: Schema.String.annotate({ description: 'The gift card code to remove from the cart.' }),
})
  .annotate({ description: 'The details to remove a gift card from the cart.' })
  .annotate({ identifier: 'StoreRemoveGiftCardFromCart' })

export type StoreRemoveGiftCardFromCart = Schema.Schema.Type<
  typeof StoreRemoveGiftCardFromCartSchema
>

export const StoreRequestOrderTransferSchema = Schema.Struct({
  description: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The transfer's description, which can be shown to the other customer receiving the request.",
    }),
  ),
  update_order_email: Schema.Boolean.pipe(
    Schema.withDecodingDefault(Effect.succeed(false)),
  ).annotate({
    description:
      "Whether to update the order's email to the receiving customer's email. By default, the order's email will not be updated.",
  }),
})
  .annotate({ description: 'The details of requesting the order transfer.' })
  .annotate({ identifier: 'StoreRequestOrderTransfer' })

export type StoreRequestOrderTransfer = Schema.Schema.Type<typeof StoreRequestOrderTransferSchema>

export const StoreReturnItemSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The item's ID." }),
  quantity: Schema.Number.annotate({ description: "The item's quantity." }),
  received_quantity: Schema.Number.annotate({ description: "The item's received quantity." }),
  damaged_quantity: Schema.Number.annotate({ description: "The item's damaged quantity." }),
  reason_id: Schema.optionalKey(
    Schema.String.annotate({ description: "The ID of the item's reason." }),
  ),
  note: Schema.optionalKey(
    Schema.String.annotate({
      description: 'A note with more details on why the item is returned.',
    }),
  ),
  item_id: Schema.String.annotate({ description: 'The ID of the item in the order.' }),
  return_id: Schema.String.annotate({ description: 'The ID of the return this item belongs to.' }),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The item's metadata, can hold custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/store#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
})
  .annotate({ description: "The return item's details." })
  .annotate({ identifier: 'StoreReturnItem' })

export type StoreReturnItem = Schema.Schema.Type<typeof StoreReturnItemSchema>

export const StoreReturnSchema = Schema.Struct({
  items: Schema.Array(StoreReturnItemSchema).annotate({ description: "The return's items." }),
  status: Schema.optionalKey(
    Schema.Literals(['received', 'canceled', 'requested', 'open', 'partially_received']).annotate({
      description: "The return's status.",
    }),
  ),
  id: Schema.String.annotate({ description: "The return's ID." }),
  display_id: Schema.Number.annotate({ description: "The return's display ID." }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the return was created.' }),
  order_id: Schema.String.annotate({ description: 'The ID of the order this return belongs to.' }),
  location_id: Schema.optionalKey(
    Schema.String.annotate({
      description: 'The ID of the location the return items are being returned to.',
    }),
  ),
  canceled_at: Schema.String.annotate({ description: 'The date the return was canceled.' }),
  exchange_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the associated exchange.' }),
  ),
  claim_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the associated claim.' }),
  ),
  refund_amount: Schema.optionalKey(
    Schema.Number.annotate({ description: 'The amount to be refunded.' }),
  ),
  received_at: Schema.String.annotate({ description: 'The date the return items were received.' }),
  created_by: Schema.String.annotate({
    description: 'The ID of the user that created the return.',
  }),
  requested_at: Schema.String.annotate({ description: 'The date the return was requested.' }),
})
  .annotate({ description: "The return's details." })
  .annotate({ identifier: 'StoreReturn' })

export type StoreReturn = Schema.Schema.Type<typeof StoreReturnSchema>

export const StoreReturnReasonSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The return reason's ID." }),
  value: Schema.String.annotate({ description: "The return reason's value." }),
  label: Schema.String.annotate({ description: "The return reason's label." }),
  description: Schema.optionalKey(
    Schema.String.annotate({ description: "The return reason's description." }),
  ),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The return reason's metadata, can hold custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/store#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the return reason was created.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the return reason was updated.' }),
})
  .annotate({ description: "The return reason's details." })
  .annotate({ identifier: 'StoreReturnReason' })

export type StoreReturnReason = Schema.Schema.Type<typeof StoreReturnReasonSchema>

export const StoreReturnReasonResponseSchema = Schema.Struct({
  return_reason: StoreReturnReasonSchema,
})
  .annotate({ description: "The return reason's details." })
  .annotate({ identifier: 'StoreReturnReasonResponse' })

export type StoreReturnReasonResponse = Schema.Schema.Type<typeof StoreReturnReasonResponseSchema>

export const StoreReturnResponseSchema = Schema.Struct({ return: StoreReturnSchema })
  .annotate({ description: "The return's details." })
  .annotate({ identifier: 'StoreReturnResponse' })

export type StoreReturnResponse = Schema.Schema.Type<typeof StoreReturnResponseSchema>

export const StoreShippingOptionTypeSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The type's ID." }),
  label: Schema.String.annotate({ description: "The type's label." }),
  description: Schema.String.annotate({ description: "The type's description." }),
  code: Schema.String.annotate({ description: "The type's code." }),
  shipping_option_id: Schema.String.annotate({
    description: 'The ID of the associated shipping option.',
  }),
  created_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the type was created.' }),
  updated_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the type was updated.' }),
  deleted_at: Schema.String.check(
    Schema.isPattern(
      /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
    ),
  ).annotate({ description: 'The date the type was deleted.' }),
})
  .annotate({ description: "The shipping option type's details." })
  .annotate({ identifier: 'StoreShippingOptionType' })

export type StoreShippingOptionType = Schema.Schema.Type<typeof StoreShippingOptionTypeSchema>

export const StoreShippingOptionSchema = Schema.Struct({
  id: Schema.String.annotate({ description: "The shipping option's ID." }),
  name: Schema.String.annotate({ description: "The shipping option's name." }),
  price_type: Schema.Literals(['flat', 'calculated']).annotate({
    description:
      "The shipping option's price type. If it's `flat`, the price is fixed and is set in the `prices` property. If it's `calculated`, the price is calculated on checkout by the associated fulfillment provider.",
  }),
  service_zone_id: Schema.String.annotate({
    description: 'The ID of the service zone the shipping option belongs to.',
  }),
  provider_id: Schema.String.annotate({
    description: 'The ID of the fulfillment provider handling this option.',
  }),
  provider: BaseFulfillmentProviderSchema,
  shipping_option_type_id: Schema.String.annotate({
    description: "The ID of the shipping option's type.",
  }),
  type: StoreShippingOptionTypeSchema,
  shipping_profile_id: Schema.String.annotate({
    description: 'The ID of the associated shipping profile.',
  }),
  amount: Schema.Number.annotate({
    description:
      "The shipping option's amount. For a shipping option whose `price_type` is `calculated`, this amount isn't reliable until it's computed by the fulfillment provider using the [Calculate Shipping Option Price API route](https://docs.medusajs.com/api/store#shipping-options_postshippingoptionsidcalculate).",
  }),
  is_tax_inclusive: Schema.Boolean.annotate({ description: 'Whether the amount includes taxes.' }),
  data: Schema.Struct({}).annotate({
    description: "The shipping option's data, useful for the provider handling fulfillment.",
    jsonSchemaExternalDocs: {
      url: 'https://docs.medusajs.com/resources/commerce-modules/fulfillment/shipping-option#data-property',
    },
  }),
  metadata: Schema.Struct({}).annotate({
    description: "The shipping option's metadata, can hold custom key-value pairs.",
    jsonSchemaExternalDocs: {
      url: 'https://docs.medusajs.com/api/store#manage-metadata',
      description: 'Learn how to manage metadata',
    },
  }),
})
  .annotate({ description: "The shipping option's details." })
  .annotate({ identifier: 'StoreShippingOption' })

export type StoreShippingOption = Schema.Schema.Type<typeof StoreShippingOptionSchema>

export const StoreShippingOptionListResponseSchema = Schema.Struct({
  shipping_options: Schema.Array(
    (() => {
      const M0 = StoreCartShippingOptionSchema
      const M1 = Schema.Struct({
        service_zone: Schema.Struct({
          id: Schema.String.annotate({ description: "The service zone's ID." }),
          fulfillment_set_id: Schema.String.annotate({
            description: "The ID of the service zone's fulfillment set.",
          }),
          fulfillment_set: Schema.Struct({
            id: Schema.String.annotate({ description: "The fulfillment set's ID." }),
            type: Schema.String.annotate({ description: "The fulfillment set's type." }),
            location: Schema.Struct({
              id: Schema.String.annotate({ description: "The location's ID." }),
              address: StoreFulfillmentAddressSchema,
            }).annotate({ description: "The fulfillment set's location details." }),
          }).annotate({ description: "The service zone's fulfillment set." }),
        }).annotate({ description: "The shipping option's service zone." }),
      }).annotate({ description: "The shipping option's details." })
      const isAll = (input: unknown): input is typeof M0.Type & typeof M1.Type =>
        Schema.is(M0)(input) && Schema.is(M1)(input)
      return Schema.Unknown.pipe(
        Schema.decodeTo(Schema.declare(isAll), {
          decode: SchemaGetter.transformEffect((input) =>
            Effect.all([
              Schema.decodeUnknownEffect(M0)(input),
              Schema.decodeUnknownEffect(M1)(input),
            ]).pipe(
              Effect.mapError((error) => error.issue),
              Effect.flatMap((values) => {
                const merged = values.every(
                  (value) => typeof value === 'object' && value !== null && !Array.isArray(value),
                )
                  ? Object.assign({}, ...values)
                  : values[0]
                return isAll(merged)
                  ? Effect.succeed(merged)
                  : Effect.fail(new SchemaIssue.InvalidValue(undefined, merged))
              }),
            ),
          ),
          encode: SchemaGetter.passthrough({ strict: false }),
        }),
      )
    })().annotate({ description: "The shipping option's details." }),
  ).annotate({ description: 'The list of shipping options.' }),
})
  .annotate({ description: 'The list of shipping options.' })
  .annotate({ identifier: 'StoreShippingOptionListResponse' })

export type StoreShippingOptionListResponse = Schema.Schema.Type<
  typeof StoreShippingOptionListResponseSchema
>

export const StoreShippingOptionResponseSchema = Schema.Struct({
  shipping_option: StoreCartShippingOptionSchema,
})
  .annotate({ description: "The shipping option's details." })
  .annotate({ identifier: 'StoreShippingOptionResponse' })

export type StoreShippingOptionResponse = Schema.Schema.Type<
  typeof StoreShippingOptionResponseSchema
>

export const StoreStoreCreditAccountResponseSchema = Schema.Struct({
  store_credit_account: StoreStoreCreditAccountSchema,
})
  .annotate({ description: "The store credit account's details." })
  .annotate({ identifier: 'StoreStoreCreditAccountResponse' })

export type StoreStoreCreditAccountResponse = Schema.Schema.Type<
  typeof StoreStoreCreditAccountResponseSchema
>

export const StoreStoreCreditAccountsResponseSchema = Schema.Struct({
  limit: Schema.Number.annotate({
    description: 'The maximum number of store credit accounts to return.',
  }),
  offset: Schema.Number.annotate({
    description: 'The number of store credit accounts to skip before retrieving the results.',
  }),
  count: Schema.Number.annotate({
    description: 'The total number of store credit accounts available.',
  }),
  store_credit_accounts: Schema.Array(StoreStoreCreditAccountSchema).annotate({
    description: 'The list of store credit accounts.',
  }),
  estimate_count: Schema.optionalKey(
    Schema.Number.annotate({
      description: "The store credit account's estimate count.",
      jsonSchemaDeprecated: true,
    }),
  ),
})
  .annotate({ description: 'The paginated list of store credit accounts.' })
  .annotate({ identifier: 'StoreStoreCreditAccountsResponse' })

export type StoreStoreCreditAccountsResponse = Schema.Schema.Type<
  typeof StoreStoreCreditAccountsResponseSchema
>

export const StoreUpdateCustomerSchema = Schema.Struct({
  company_name: Schema.optionalKey(
    Schema.String.annotate({ description: "The customer's company name." }),
  ),
  first_name: Schema.optionalKey(
    Schema.String.annotate({ description: "The customer's first name." }),
  ),
  last_name: Schema.optionalKey(
    Schema.String.annotate({ description: "The customer's last name." }),
  ),
  phone: Schema.optionalKey(Schema.String.annotate({ description: "The customer's phone." })),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The customer's metadata, can hold custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/store#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
})
  .annotate({ description: 'The details to update in the customer.' })
  .annotate({ identifier: 'StoreUpdateCustomer' })

export type StoreUpdateCustomer = Schema.Schema.Type<typeof StoreUpdateCustomerSchema>

export const StoreUpdateCustomerAddressSchema = Schema.Struct({
  first_name: Schema.optionalKey(
    Schema.String.annotate({ description: "The customer's first name." }),
  ),
  last_name: Schema.optionalKey(
    Schema.String.annotate({ description: "The customer's last name." }),
  ),
  phone: Schema.optionalKey(Schema.String.annotate({ description: "The customer's phone." })),
  company: Schema.optionalKey(Schema.String.annotate({ description: "The address's company." })),
  address_1: Schema.optionalKey(
    Schema.String.annotate({ description: "The address's first line." }),
  ),
  address_2: Schema.optionalKey(
    Schema.String.annotate({ description: "The address's second line." }),
  ),
  city: Schema.optionalKey(Schema.String.annotate({ description: "The address's city." })),
  country_code: Schema.optionalKey(
    Schema.String.annotate({ description: "The address's country code." }),
  ),
  province: Schema.optionalKey(
    Schema.String.annotate({
      description: "The address's ISO 3166-2 province code. Must be lower-case.",
      jsonSchemaExamples: ['us-ca'],
      jsonSchemaExternalDocs: {
        url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
        description: 'Learn more about ISO 3166-2',
      },
    }),
  ),
  postal_code: Schema.optionalKey(
    Schema.String.annotate({ description: "The address's postal code." }),
  ),
  address_name: Schema.optionalKey(Schema.String.annotate({ description: "The address's name." })),
  is_default_shipping: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the address is used by default for shipping during checkout.',
    }),
  ),
  is_default_billing: Schema.optionalKey(
    Schema.Boolean.annotate({
      description: 'Whether the address is used by default for billing during checkout.',
    }),
  ),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({ description: 'Holds custom key-value pairs.' }),
  ),
})
  .annotate({ description: 'The properties to update in the address.' })
  .annotate({ identifier: 'StoreUpdateCustomerAddress' })

export type StoreUpdateCustomerAddress = Schema.Schema.Type<typeof StoreUpdateCustomerAddressSchema>

export const StoreUpdatePaymentSessionSchema = Schema.Struct({
  client_data: Schema.Struct({}).annotate({
    description:
      "Data to merge into the session's `data.client`, such as payment details\ncollected by the provider's checkout component. Set a property to `null` to remove it.",
  }),
})
  .annotate({ description: 'The client data to merge into the payment session.' })
  .annotate({ identifier: 'StoreUpdatePaymentSession' })

export type StoreUpdatePaymentSession = Schema.Schema.Type<typeof StoreUpdatePaymentSessionSchema>

export const UpdateAddressSchema = Schema.Struct({
  id: Schema.String.annotate({ description: 'The ID of an existing address to update.' }),
  customer_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the customer that this address belongs to.' }),
  ),
  company: Schema.optionalKey(Schema.String.annotate({ description: "The address's company." })),
  first_name: Schema.optionalKey(
    Schema.String.annotate({ description: "The address's first name." }),
  ),
  last_name: Schema.optionalKey(
    Schema.String.annotate({ description: "The address's last name." }),
  ),
  address_1: Schema.optionalKey(
    Schema.String.annotate({ description: "The address's first line." }),
  ),
  address_2: Schema.optionalKey(
    Schema.String.annotate({ description: "The address's second line." }),
  ),
  city: Schema.optionalKey(Schema.String.annotate({ description: "The address's city." })),
  country_code: Schema.optionalKey(
    Schema.String.annotate({
      description: "The address's country code.",
      jsonSchemaExamples: ['usd'],
    }),
  ),
  province: Schema.optionalKey(
    Schema.String.annotate({
      description: "The address's ISO 3166-2 province code. Must be lower-case.",
      jsonSchemaExamples: ['us-ca'],
      jsonSchemaExternalDocs: {
        url: 'https://en.wikipedia.org/wiki/ISO_3166-2',
        description: 'Learn more about ISO 3166-2',
      },
    }),
  ),
  postal_code: Schema.optionalKey(
    Schema.String.annotate({ description: "The address's postal code." }),
  ),
  phone: Schema.optionalKey(Schema.String.annotate({ description: "The address's phone." })),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The address's metadata, can hold custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/store#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
})
  .annotate({ description: 'The details to update in the address.' })
  .annotate({ identifier: 'UpdateAddress' })

export type UpdateAddress = Schema.Schema.Type<typeof UpdateAddressSchema>

export const UpdateCartDataSchema = Schema.Struct({
  region_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        'The ID of the associated region. This can affect the prices and currency code of the cart.',
    }),
  ),
  customer_id: Schema.optionalKey(
    Schema.String.annotate({ description: 'The ID of the customer that the cart belongs to.' }),
  ),
  sales_channel_id: Schema.optionalKey(
    Schema.String.annotate({
      description:
        "The ID of the associated sales channel.\n\nA product's availability in a sales channel only filters the products you retrieve. Medusa doesn't reject a variant added to the cart when its product isn't available in the cart's sales channel. Refer to the guide in the external documentation to learn how to enforce that validation.\n",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/resources/commerce-modules/cart/sales-channel-availability',
      },
    }),
  ),
  email: Schema.optionalKey(
    Schema.String.check(
      Schema.isPattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
    ).annotate({ description: 'The email of the customer that the cart belongs to.' }),
  ),
  currency_code: Schema.optionalKey(
    Schema.String.annotate({
      description: "The cart's currency code.",
      jsonSchemaExamples: ['usd'],
    }),
  ),
  shipping_address_id: Schema.optionalKey(
    Schema.String.annotate({ description: "The ID of the cart's shipping address." }),
  ),
  billing_address_id: Schema.optionalKey(
    Schema.String.annotate({ description: "The ID of the cart's billing address." }),
  ),
  billing_address: Schema.optionalKey(Schema.Union([CreateAddressSchema, UpdateAddressSchema])),
  shipping_address: Schema.optionalKey(Schema.Union([CreateAddressSchema, UpdateAddressSchema])),
  metadata: Schema.optionalKey(
    Schema.Struct({}).annotate({
      description: "The cart's metadata, ca hold custom key-value pairs.",
      jsonSchemaExternalDocs: {
        url: 'https://docs.medusajs.com/api/store#manage-metadata',
        description: 'Learn how to manage metadata',
      },
    }),
  ),
})
  .annotate({ description: 'The details to update in a cart.' })
  .annotate({ identifier: 'UpdateCartData' })

export type UpdateCartData = Schema.Schema.Type<typeof UpdateCartDataSchema>

export const ApiTokenSecurityScheme = {
  type: 'http',
  'x-displayName': 'API Token',
  scheme: 'basic',
}
export const JwtTokenSecurityScheme = {
  type: 'http',
  'x-displayName': 'JWT Token',
  scheme: 'bearer',
}
export const CookieAuthSecurityScheme = {
  type: 'apiKey',
  in: 'cookie',
  name: 'connect.sid',
  'x-displayName': 'Cookie Session ID',
}
export const ResetPasswordSecurityScheme = {
  type: 'http',
  'x-displayName': 'Reset Password Token',
  scheme: 'bearer',
  'x-is-auth': false,
}

export const DefaultErrorResponse = {
  description: 'Default Error',
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
      example: {
        code: 'unknown_error',
        message: 'An unknown error occurred.',
        type: 'unknown_error',
      },
    },
  },
}
export const InvalidStateErrorResponse = {
  description: 'Invalid State Error',
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
      example: {
        code: 'unknown_error',
        message:
          'The request conflicted with another request. You may retry the request with the provided Idempotency-Key.',
        type: 'QueryRunnerAlreadyReleasedError',
      },
    },
  },
}
export const InvalidRequestErrorResponse = {
  description: 'Invalid Request Error',
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
      example: {
        code: 'invalid_request_error',
        message: 'Discount with code TEST already exists.',
        type: 'duplicate_error',
      },
    },
  },
}
export const NotFoundErrorResponse = {
  description: 'Not Found Error',
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
      example: { message: 'Entity with id 1 was not found', type: 'not_found' },
    },
  },
}
export const _400ErrorResponse = {
  description: 'Client Error',
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
      examples: {
        not_allowed: { $ref: '#/components/examples/not_allowed_error' },
        invalid_data: { $ref: '#/components/examples/invalid_data_error' },
      },
    },
  },
}
export const _500ErrorResponse = {
  description: 'Server Error',
  content: {
    'application/json': {
      schema: resolver(Schema.toStandardSchemaV1(ErrorSchema)),
      examples: {
        database: { $ref: '#/components/examples/database_error' },
        unexpected_state: { $ref: '#/components/examples/unexpected_state_error' },
        invalid_argument: { $ref: '#/components/examples/invalid_argument_error' },
        default_error: { $ref: '#/components/examples/default_error' },
      },
    },
  },
}
export const UnauthorizedResponse = {
  description: 'User is not authorized. Must log in first',
  content: {
    'text/plain': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('Unauthorized'))).annotate({
            jsonSchemaExamples: ['Unauthorized'],
          }),
        ),
      ),
    },
  },
}
export const IncorrectCredentialsResponse = {
  description: 'User does not exist or incorrect credentials',
  content: {
    'text/plain': {
      schema: resolver(
        Schema.toStandardSchemaV1(
          Schema.String.pipe(Schema.withDecodingDefault(Effect.succeed('Unauthorized'))).annotate({
            jsonSchemaExamples: ['Unauthorized'],
          }),
        ),
      ),
    },
  },
}

export const NotAllowedErrorExample = {
  summary: 'Not Allowed Error',
  value: { message: 'Discount must be set to dynamic', type: 'not_allowed' },
}
export const InvalidDataErrorExample = {
  summary: 'Invalid Data Error',
  value: { message: 'first_name must be a string', type: 'invalid_data' },
}
export const MultipleErrorsExample = {
  summary: 'Multiple Errors',
  value: {
    message: 'Provided request body contains errors. Please check the data and retry the request',
    errors: [
      { message: 'first_name must be a string', type: 'invalid_data' },
      { message: 'Discount must be set to dynamic', type: 'not_allowed' },
    ],
  },
}
export const DatabaseErrorExample = {
  summary: 'Database Error',
  value: {
    code: 'api_error',
    message: 'An error occured while hashing password',
    type: 'database_error',
  },
}
export const UnexpectedStateErrorExample = {
  summary: 'Unexpected State Error',
  value: { message: 'cart.total must be defined', type: 'unexpected_state' },
}
export const InvalidArgumentErrorExample = {
  summary: 'Invalid Argument Error',
  value: { message: 'cart.total must be defined', type: 'unexpected_state' },
}
export const DefaultErrorExample = {
  summary: 'Default Error',
  value: { code: 'unknown_error', message: 'An unknown error occurred.', type: 'unknown_error' },
}
