import { resolver } from 'hono-openapi'
import { type } from 'arktype'

declare global {
  interface ArkEnv {
    meta(): { ref?: string }
  }
}

export const AdminAddClaimItemsSchema = type({
  'items?': type(
    type({
      id: type('string').describe("The ID of the order's item."),
      quantity: type('number').describe("The quantity of the order's item to add to the claim."),
      'reason?': type("'missing_item' | 'wrong_item' | 'production_failure' | 'other'").describe(
        'The reason the item is claimed.',
      ),
      'description?': type('string').describe("The item's description."),
      'internal_note?': type('string').describe("A note that's only viewed by admin users."),
      'metadata?': type({}).describe('Key-value pairs of custom data.'),
    }).describe("An item's details."),
  )
    .array()
    .describe("The item's details."),
})
  .describe('The details of the order items to add to the claim.')
  .configure({ ref: 'AdminAddClaimItems' })

export type AdminAddClaimItems = typeof AdminAddClaimItemsSchema.infer

export const AdminAddClaimOutboundItemsSchema = type({
  'items?': type(
    type({
      quantity: type('number').describe('The quantity to send to the customer.'),
      'internal_note?': type('string').describe('A note viewed only by admin users.'),
      'metadata?': type({}).describe('Key-value pairs of custom data.'),
      variant_id: type('string').describe('The ID of the product variant to send to the customer.'),
      'unit_price?': type('number').describe("The item's unit price."),
    }).describe("An item's details."),
  )
    .array()
    .describe("The outbound item's details."),
})
  .describe('The details of the outbound items to add to the claim.')
  .configure({ ref: 'AdminAddClaimOutboundItems' })

export type AdminAddClaimOutboundItems = typeof AdminAddClaimOutboundItemsSchema.infer

export const AdminAddDraftOrderItemsSchema = type({
  'items?': type(
    type({
      quantity: type('number').describe("The item's quantity."),
      'variant_id?': type('string').describe('The ID of the variant to add to the draft order.'),
      'title?': type('string').describe("The item's title."),
      'unit_price?': type('number').describe("The item's unit price."),
      'compare_at_unit_price?': type('number').describe(
        'The original price of the item before a promotion or sale.',
      ),
      'internal_note?': type('string').describe(
        'A note viewed only by admin users about the item.',
      ),
      'allow_backorder?': type('boolean').describe(
        "Whether the item can be purchased if it's out of stock.",
      ),
      'metadata?': type({}).describe("The item's metadata, can hold custom key-value pairs."),
    }).describe("The item's details"),
  )
    .array()
    .describe('The items to add to the draft order.'),
})
  .describe('The details of the items to add to a draft order.')
  .configure({ ref: 'AdminAddDraftOrderItems' })

export type AdminAddDraftOrderItems = typeof AdminAddDraftOrderItemsSchema.infer

export const AdminAddDraftOrderPromotionsSchema = type({
  promo_codes: type(type('string').describe("A promotion's code."))
    .array()
    .describe('The list promotion codes to add to the draft order.'),
})
  .describe('The details of the promotions to add to a draft order.')
  .configure({ ref: 'AdminAddDraftOrderPromotions' })

export type AdminAddDraftOrderPromotions = typeof AdminAddDraftOrderPromotionsSchema.infer

export const AdminAddDraftOrderShippingMethodSchema = type({
  shipping_option_id: type('string').describe(
    'The ID of the shipping option that this method is created from.',
  ),
  'custom_amount?': type('number').describe(
    "A custom amount to be charged for this shipping method. If not provided, the shipping option's amount will be used.",
  ),
  'description?': type('string').describe("The shipping method's description."),
  'internal_note?': type('string').describe(
    'A note viewed only by admin users about the shipping method.',
  ),
  'metadata?': type({}).describe(
    "The shipping method's metadata, can hold custom key-value pairs.",
  ),
})
  .describe('The details of the shipping method to add to a draft order.')
  .configure({ ref: 'AdminAddDraftOrderShippingMethod' })

export type AdminAddDraftOrderShippingMethod = typeof AdminAddDraftOrderShippingMethodSchema.infer

export const AdminAddExchangeInboundItemsSchema = type({
  'items?': type(
    type({
      id: type('string').describe("The ID of the order's item."),
      quantity: type('number').describe("The item's quantity."),
      'description?': type('string').describe("The item's description."),
      'internal_note?': type('string').describe('A note viewed only by admin users.'),
      'reason_id?': type('string').describe(
        'The ID of the return reason to associate with the item.',
      ),
      'metadata?': type({}).describe("The item's metadata, can hold custom key-value pairs."),
    }).describe("An item's details."),
  )
    .array()
    .describe('The details of the inbound (return) items.'),
  'location_id?': type('string').describe(
    'The ID of the location to which outbound items are sent from.',
  ),
})
  .describe('The details of the inbound (return) items.')
  .configure({ ref: 'AdminAddExchangeInboundItems' })

export type AdminAddExchangeInboundItems = typeof AdminAddExchangeInboundItemsSchema.infer

export const AdminAddExchangeOutboundItemsSchema = type({
  'items?': type(
    type({
      variant_id: type('string').describe('The ID of the associated product variant.'),
      quantity: type('number').describe("The item's quantity."),
      'unit_price?': type('number').describe("The item's unit price."),
      'internal_note?': type('string').describe('A note viewed only by admin users.'),
      'allow_backorder?': type('boolean').describe(
        "Whether the item can be added even if it's not in stock.",
      ),
      'metadata?': type({}).describe("The item's metadata, can hold custom key-value pairs."),
    }).describe("An item's details."),
  )
    .array()
    .describe('The details of outbound items.'),
})
  .describe('The details of outbound items.')
  .configure({ ref: 'AdminAddExchangeOutboundItems' })

export type AdminAddExchangeOutboundItems = typeof AdminAddExchangeOutboundItemsSchema.infer

export const AdminAddReturnItemSchema = type({
  id: type('string').describe("The item's ID."),
  quantity: type('number').describe("The item's quantity."),
  'description?': type('string').describe("The item's description."),
  'internal_note?': type('string').describe('A note viewed only by admin users.'),
  'metadata?': type({}).describe("The item's metadata, can hold custom key-value pairs."),
})
  .describe("An item's details.")
  .configure({ ref: 'AdminAddReturnItem' })

export type AdminAddReturnItem = typeof AdminAddReturnItemSchema.infer

export const AdminAddReturnItemsSchema = type({
  items: type(AdminAddReturnItemSchema).array().describe("The items' details."),
})
  .describe("The items' details.")
  .configure({ ref: 'AdminAddReturnItems' })

export type AdminAddReturnItems = typeof AdminAddReturnItemsSchema.infer

export const AdminAddReturnShippingSchema = type({
  shipping_option_id: type('string').describe('The ID of the associated shipping option.'),
  'custom_amount?': type('number').describe('Set the price of the shipping method.'),
  'description?': type('string').describe("The shipping method's description."),
  'internal_note?': type('string').describe('A note viewed only by admin users.'),
  'metadata?': type({}).describe("The exchange's metadata, can hold custom key-value pairs."),
})
  .describe("The shipping method's details.")
  .configure({ ref: 'AdminAddReturnShipping' })

export type AdminAddReturnShipping = typeof AdminAddReturnShippingSchema.infer

export const AdminApiKeySchema = type({
  id: type('string').describe("The api key's ID."),
  token: type('string').describe("The api key's token."),
  redacted: type('string').describe(
    "The redacted form of the API key's token. This is useful when showing portion of the token.",
  ),
  title: type('string').describe("The api key's title."),
  type: type("'secret' | 'publishable'").describe(
    "The api key's type. `secret` is used for a user's API key, whereas `publishable` is used for Publishable API keys.",
  ),
  last_used_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time the API key was last used.'),
  created_by: type('string').describe('The ID of the user that created the API key, if available.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time the API key was created.'),
  revoked_by: type('string').describe('The ID of the user that revoked the API key, if available.'),
  revoked_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'The date and time the API key was revoked. The API key is considered revoked when this property is set.',
  ),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the API key was updated.'),
  deleted_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the API key was deleted.'),
})
  .describe("The API key's details.")
  .configure({ ref: 'AdminApiKey' })

export type AdminApiKey = typeof AdminApiKeySchema.infer

export const AdminApiKeyResponseSchema = type({ api_key: AdminApiKeySchema })
  .describe("The API key's details.")
  .configure({ ref: 'AdminApiKeyResponse' })

export type AdminApiKeyResponse = typeof AdminApiKeyResponseSchema.infer

export const BasePromotionRuleValueSchema = type({
  id: type('string').describe("The value's ID."),
  'value?': type('string').describe('The value.'),
})
  .describe("The rule value's details.")
  .configure({ ref: 'BasePromotionRuleValue' })

export type BasePromotionRuleValue = typeof BasePromotionRuleValueSchema.infer

export const AdminPromotionRuleSchema = type({
  id: type('string').describe("The promotion rule's ID."),
  'description?': type('string').describe("The promotion rule's description."),
  'attribute?': type('string').describe("The promotion rule's attribute."),
  'operator?': type("'gt' | 'lt' | 'eq' | 'ne' | 'in' | 'lte' | 'gte'").describe(
    "The rule's operator.",
  ),
  values: type(BasePromotionRuleValueSchema).array().describe("The rule's values."),
})
  .describe("The promotion rule's details.")
  .configure({ ref: 'AdminPromotionRule' })

export type AdminPromotionRule = typeof AdminPromotionRuleSchema.infer

export const AdminApplicationMethodSchema = type({
  'promotion?': type({}),
  'target_rules?': type(AdminPromotionRuleSchema)
    .array()
    .describe("The application method's target rules."),
  'buy_rules?': type(AdminPromotionRuleSchema)
    .array()
    .describe("The application method's buy rules."),
  id: type('string').describe("The application method's ID."),
  'type?': type("'fixed' | 'percentage'").describe(
    "The application method's type. If it's `fixed`, the promotion discounts a fixed amount. If it's `percentage`, the promotion discounts a percentage.",
  ),
  'target_type?': type("'items' | 'shipping_methods' | 'order'").describe(
    "Which item does the promotion apply to. `items` mean the promotion applies to the cart's items; `shipping_methods` means the promotion applies to the cart's shipping methods; `order` means the promotion applies on the entire order.",
  ),
  'allocation?': type("'each' | 'across'").describe(
    'How is the promotion amount discounted. `each` means the discounted amount is applied on each applicable item; `across` means the discounted amount is split accross the applicable items.',
  ),
  'value?': type('number').describe('The amount to be discounted.'),
  'currency_code?': type('string').describe("The application method's currency code."),
  'max_quantity?': type('number').describe(
    'The max quantity allowed in the cart for the associated promotion to be applied.',
  ),
  'buy_rules_min_quantity?': type('number').describe(
    'The minimum quantity required for a `buyget` promotion to be applied. For example, if the promotion is a "Buy 2 shirts get 1 free", the value of this attribute is `2`.',
  ),
  'apply_to_quantity?': type('number').describe(
    'The quantity that results from matching the `buyget` promotion\'s condition. For example, if the promotion is a "Buy 2 shirts get 1 free", the value of this attribute is `1`.',
  ),
  'target_selection_strategy?': type("'most_expensive_first' | 'cheapest_first'").describe(
    "The application method's target selection strategy.",
  ),
})
  .describe("The application method's details.")
  .configure({ ref: 'AdminApplicationMethod' })

export type AdminApplicationMethod = typeof AdminApplicationMethodSchema.infer

export const AdminAssignUserRolesSchema = type({
  'assignments?': type(
    type({
      role_id: type('string').describe('The ID of the role to assign to the user.'),
      'scope?': type('string').describe(
        "The type of the scope's entity, such as `organization`. Must be passed with `scope_id`.",
      ),
      'scope_id?': type('string').describe(
        "The ID of the scope's entity, such as `org_123`. Must be passed with `scope`.",
      ),
    }).describe('A role to assign to the user.'),
  )
    .array()
    .describe('The roles to assign to the user.'),
})
  .describe('The RBAC roles to assign to a user.')
  .configure({ ref: 'AdminAssignUserRoles' })

export type AdminAssignUserRoles = typeof AdminAssignUserRolesSchema.infer

export const AdminAuditLogRequestSchema = type({
  method: type('string').describe('The HTTP method, such as `POST`.'),
  route: type('string').describe('The route pattern, such as `/admin/orders/:id/cancel`.'),
  path: type('string').describe('The request path without the query string.'),
  status_code: type('number').describe('The response status code.'),
  request_id: type('string').describe(
    'The request ID, the same one that appears in the application logs.',
  ),
  ip_address: type('string').describe('The client IP address.'),
  user_agent: type('string').describe('The client user agent.'),
})
  .describe('The HTTP details of an audit log written for an API request.')
  .configure({ ref: 'AdminAuditLogRequest' })

export type AdminAuditLogRequest = typeof AdminAuditLogRequestSchema.infer

export const AdminAuditLogSchema = type({
  id: type('string').describe("The audit log's ID."),
  started_at: type('string').describe('When the action started, such as when the request arrived.'),
  ended_at: type('string').describe('When the action ended, such as when the response was sent.'),
  actor_type: type('string').describe('The type of actor that performed the action.'),
  actor_id: type('string').describe(
    'The ID of the user, API key, or customer that performed the action.',
  ),
  impersonator_id: type('string').describe(
    'The ID of the Medusa staff member that performed the action while acting as the actor, on Cloud.',
  ),
  action: type('string').describe(
    'The name of the action, such as `order.cancel` or `POST /admin/orders/:id/cancel`.',
  ),
  resource_type: type('string').describe('The type of resource acted on, such as `order`.'),
  resource_id: type('string').describe(
    "The ID of the resource acted on. It's `null` when the action acts on several resources.",
  ),
  outcome: type("'succeeded' | 'denied' | 'failed'").describe(
    'How the action ended. `denied` is a `401` or `403` response, and `failed` is any other `4xx` or `5xx` response.',
  ),
  request: AdminAuditLogRequestSchema,
  request_data: type({}).describe('The request fields that the route chose to keep.'),
  response_data: type({}).describe('The response fields that the route chose to keep.'),
  metadata: type({}).describe('Any other data attached to the audit log.'),
})
  .describe('An audit log: one action, who performed it, on which resource, and how it ended.')
  .configure({ ref: 'AdminAuditLog' })

export type AdminAuditLog = typeof AdminAuditLogSchema.infer

export const AdminAuditLogDateRangeSchema = type({
  '$gt?': type('string').describe(
    'Filter by values greater than this parameter. Useful for numbers and dates only.',
  ),
  '$gte?': type('string').describe(
    'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
  ),
  '$lt?': type('string').describe(
    'Filter by values less than this parameter. Useful for numbers and dates only.',
  ),
  '$lte?': type('string').describe(
    'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
  ),
})
  .describe('A date range filter, with dates as ISO 8601 strings.')
  .configure({ ref: 'AdminAuditLogDateRange' })

export type AdminAuditLogDateRange = typeof AdminAuditLogDateRangeSchema.infer

export const AdminAuditLogResponseSchema = type({ audit_log: AdminAuditLogSchema })
  .describe("The audit log's details.")
  .configure({ ref: 'AdminAuditLogResponse' })

export type AdminAuditLogResponse = typeof AdminAuditLogResponseSchema.infer

export const AdminAuthorizeOrderPaymentSessionSchema = type({
  payment_session_id: type('string').describe("The payment session's ID."),
})
  .describe('The details for authorizing a payment session for an order.')
  .configure({ ref: 'AdminAuthorizeOrderPaymentSession' })

export type AdminAuthorizeOrderPaymentSession = typeof AdminAuthorizeOrderPaymentSessionSchema.infer

export const AdminPaymentProviderSchema = type({
  id: type('string').describe("The payment provider's ID."),
  is_enabled: type('boolean').describe('Whether the payment provider is enabled.'),
})
  .describe("The payment provider's details.")
  .configure({ ref: 'AdminPaymentProvider' })

export type AdminPaymentProvider = typeof AdminPaymentProviderSchema.infer

export const BaseCaptureSchema = type({
  id: type('string').describe("The payment capture's ID."),
  amount: type('number').describe('The captured amount.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the capture was created.'),
  'created_by?': type('string').describe('The ID of the user that captured the payment.'),
  payment: type({}),
})
  .describe('The details of a captured payment.')
  .configure({ ref: 'BaseCapture' })

export type BaseCapture = typeof BaseCaptureSchema.infer

export const BaseRefundReasonSchema = type({
  id: type('string').describe("The refund reason's ID."),
  label: type('string').describe("The refund reason's label."),
  'description?': type('string').describe("The refund reason's description."),
  'metadata?': type({}).describe("The refund reason's metadata, can hold custom key-value pairs."),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the refund reason was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the refund reason was updated.'),
  code: type('string').describe("The refund reason's code."),
})
  .describe("The refund reason's details.")
  .configure({ ref: 'BaseRefundReason' })

export type BaseRefundReason = typeof BaseRefundReasonSchema.infer

export const BaseRefundSchema = type({
  id: type('string').describe("The refund's ID."),
  amount: type('number').describe("The refund's amount."),
  'refund_reason_id?': type('string').describe('The ID of the refund reason.'),
  'note?': type('string').describe('More details about the refund.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the refund was created.'),
  'created_by?': type('string').describe('The ID of the user that created the refund.'),
  payment: type({}),
  'refund_reason?': BaseRefundReasonSchema,
  'idempotency_key?': type('string').describe("The refund's idempotency key."),
})
  .describe("The refund's details.")
  .configure({ ref: 'BaseRefund' })

export type BaseRefund = typeof BaseRefundSchema.infer

export const BasePaymentSchema = type({
  id: type('string').describe("The payment's ID."),
  amount: type('number').describe("The payment's amount."),
  'authorized_amount?': type('number').describe('The amount authorized of the payment.'),
  currency_code: type('string').describe("The payment's currency code."),
  provider_id: type('string').describe(
    'The ID of the payment provider used to process this payment.',
  ),
  'data?': type({}).describe("The payment's data, useful for processing by the payment provider."),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the payment was created.'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the payment was updated.'),
  'captured_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the payment was captured.'),
  'canceled_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the payment was canceled.'),
  'captured_amount?': type('number').describe('The captured amount of the payment.'),
  'refunded_amount?': type('number').describe('The refunded amount of the payment.'),
  'captures?': type(BaseCaptureSchema).array().describe('The details of payment captures.'),
  'refunds?': type(BaseRefundSchema).array().describe('The details of payment refunds.'),
  'payment_collection?': type({}),
  'payment_session?': type({}),
})
  .describe("The payment's details.")
  .configure({ ref: 'BasePayment' })

export type BasePayment = typeof BasePaymentSchema.infer

export const AdminPaymentSessionSchema = type({
  id: type('string').describe("The payment session's ID."),
  amount: type('number').describe("The payment session's amount."),
  currency_code: type('string').describe("The payment session's currency code."),
  provider_id: type('string').describe('The ID of the payment provider processing this session.'),
  data: type({}).describe(
    "The payment session's data, useful for the payment provider processing the payment.",
  ),
  'context?': type({}).describe("The context around the payment, such as the customer's details."),
  status: type(
    "'authorized' | 'captured' | 'canceled' | 'pending' | 'requires_more' | 'error'",
  ).describe("The payment session's status."),
  'authorized_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the payment session was authorized.'),
  'payment_collection?': type({}),
  'payment?': BasePaymentSchema,
})
  .describe("The payment session's details.")
  .configure({ ref: 'AdminPaymentSession' })

export type AdminPaymentSession = typeof AdminPaymentSessionSchema.infer

export const AdminRefundSchema = type({
  id: type('string').describe("The refund's ID."),
  amount: type('number').describe("The refund's amount."),
  'refund_reason_id?': type('string').describe('The ID of the refund reason.'),
  'note?': type('string').describe('More details about the refund.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the refund was created.'),
  'created_by?': type('string').describe('The ID of the user that created the refund.'),
  payment: BasePaymentSchema,
  'refund_reason?': BaseRefundReasonSchema,
  'idempotency_key?': type('string').describe("The refund's idempotency key."),
})
  .describe("The refund's details.")
  .configure({ ref: 'AdminRefund' })

export type AdminRefund = typeof AdminRefundSchema.infer

export const AdminPaymentSchema = type({
  id: type('string').describe("The payment's ID."),
  amount: type('number').describe("The payment's amount."),
  'authorized_amount?': type('number').describe('The amount authorized of the payment.'),
  currency_code: type('string').describe("The payment's currency code."),
  provider_id: type('string').describe(
    'The ID of the payment provider used to process this payment.',
  ),
  'data?': type({}).describe("The payment's data, useful for processing by the payment provider."),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the payment was created.'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the payment was updated.'),
  'captured_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the payment was captured.'),
  'canceled_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the payment was canceled.'),
  'captured_amount?': type('number').describe('The captured amount of the payment.'),
  'refunded_amount?': type('number').describe('The refunded amount of the payment.'),
  'captures?': type(BaseCaptureSchema).array().describe('The details of payment captures.'),
  'refunds?': type(AdminRefundSchema).array().describe('The details of payment refunds.'),
  'payment_collection?': type({}),
  'payment_session?': AdminPaymentSessionSchema,
})
  .describe("The payment's details.")
  .configure({ ref: 'AdminPayment' })

export type AdminPayment = typeof AdminPaymentSchema.infer

export const AdminPaymentCollectionSchema = type({
  id: type('string').describe("The payment collection's ID."),
  currency_code: type('string').describe("The payment collection's currency code."),
  amount: type('number').describe('The total amount to be paid.'),
  'authorized_amount?': type('number').describe(
    "The total authorized amount of the collection's payments.",
  ),
  'captured_amount?': type('number').describe(
    "The total captured amount of the collection's payments.",
  ),
  'refunded_amount?': type('number').describe(
    "The total refunded amount of the collection's payments.",
  ),
  'completed_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the payment collection was completed.'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the payment collection was created.'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the payment collection was updated.'),
  'metadata?': type({}).describe(
    "The payment collection's metadata, can hold custom key-value pairs.",
  ),
  status: type(
    "'canceled' | 'not_paid' | 'awaiting' | 'authorized' | 'partially_authorized'",
  ).describe("The payment collection's status."),
  payment_providers: type(AdminPaymentProviderSchema)
    .array()
    .describe("The payment provider used to process the collection's payments and sessions."),
  'payment_sessions?': type(AdminPaymentSessionSchema)
    .array()
    .describe("The payment collection's payment sessions."),
  'payments?': type(AdminPaymentSchema).array().describe("The payment collection's payments."),
})
  .describe("The payment collection's details.")
  .configure({ ref: 'AdminPaymentCollection' })

export type AdminPaymentCollection = typeof AdminPaymentCollectionSchema.infer

export const AdminOrderFulfillmentSchema = type({
  id: type('string').describe("The fulfillment's ID."),
  location_id: type('string').describe('The ID of the location the items are fulfilled from.'),
  packed_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the items were packed.'),
  shipped_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the items were shipped.'),
  delivered_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the items were delivered.'),
  canceled_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the items were canceled.'),
  data: type({}).describe(
    'Data useful for the fulfillment provider handling it. This is taken from the associated shipping option.',
  ),
  provider_id: type('string').describe(
    'The ID of the fulfillment provider used to handle the fulfillment.',
  ),
  shipping_option_id: type('string').describe('The ID of the associated shipping option.'),
  metadata: type({}).describe("The fulfillment's metadata, can hold custom key-value pairs."),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the fulfillment was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the fulfillment was updated.'),
  requires_shipping: type('boolean').describe('Whether the fulfillment requires shipping.'),
  created_by: type('string').describe('The ID of the user that created the fulfillment.'),
  marked_shipped_by: type('string').describe(
    'The ID of the user that marked the fulfillment as shipped.',
  ),
})
  .describe("The fulfillment's details.")
  .configure({ ref: 'AdminOrderFulfillment' })

export type AdminOrderFulfillment = typeof AdminOrderFulfillmentSchema.infer

export const AdminSalesChannelSchema = type({
  id: type('string').describe("The sales channel's ID."),
  name: type('string').describe("The sales channel's name."),
  description: type('string').describe("The sales channel's description."),
  is_disabled: type('boolean').describe('Whether the sales channel is disabled.'),
  metadata: type({}).describe("The sales channel's metadata, can hold custom key-value pairs."),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the sales channel was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the sales channel was updated.'),
  deleted_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the sales channel was deleted.'),
})
  .describe("The sales channel's details.")
  .configure({ ref: 'AdminSalesChannel' })

export type AdminSalesChannel = typeof AdminSalesChannelSchema.infer

export const AdminCustomerGroupSchema = type({
  id: type('string').describe("The customer group's ID."),
  name: type('string').describe("The customer group's name."),
  customers: type(type({})).array().describe("The customer group's customers."),
  metadata: type({}).describe(
    "The customer group's metadata, used to store custom key-value pairs.",
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe("The customer group's creation date."),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe("The customer group's update date."),
})
  .describe("The customer group's details.")
  .configure({ ref: 'AdminCustomerGroup' })

export type AdminCustomerGroup = typeof AdminCustomerGroupSchema.infer

export const AdminCustomerAddressSchema = type({
  id: type('string').describe("The address's ID."),
  address_name: type('string').describe("The address's name."),
  is_default_shipping: type('boolean').describe(
    'Whether the address is the default shipping address.',
  ),
  is_default_billing: type('boolean').describe(
    'Whether the address is the default billing address.',
  ),
  customer_id: type('string').describe('The ID of the customer that this address belongs to.'),
  company: type('string').describe("The customer's company."),
  first_name: type('string').describe("The customer's first name."),
  last_name: type('string').describe("The customer's last name."),
  address_1: type('string').describe("The address's first line."),
  address_2: type('string').describe("The address's second line."),
  city: type('string').describe("The address's city."),
  country_code: type('string').describe("The address's country code."),
  province: type('string').describe("The address's lower-case ISO 3166-2 province code."),
  postal_code: type('string').describe("The address's postal code."),
  phone: type('string').describe("The address's phone."),
  metadata: type({}).describe("The address's metadata, used to store custom key-value pairs."),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe("The address's creation date."),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe("The address's update date."),
})
  .describe("The customer's address.")
  .configure({ ref: 'AdminCustomerAddress' })

export type AdminCustomerAddress = typeof AdminCustomerAddressSchema.infer

export const AdminCustomerSchema = type({
  id: type('string').describe("The customer's ID."),
  has_account: type('boolean').describe('Whether the customer is registered.'),
  'groups?': type(AdminCustomerGroupSchema).array().describe("The customer's groups."),
  email: type('string.email').describe("The customer's email."),
  default_billing_address_id: type('string').describe(
    'The ID of the address used as the default billing address.',
  ),
  default_shipping_address_id: type('string').describe(
    'The ID of the address used as the default shipping address.',
  ),
  company_name: type('string').describe("The customer's company name."),
  first_name: type('string').describe("The customer's first name."),
  last_name: type('string').describe("The customer's last name."),
  addresses: type(AdminCustomerAddressSchema).array().describe("The customer's addresses."),
  'phone?': type('string').describe("The customer's phone."),
  'metadata?': type({}).describe("The customer's metadata, used to store custom key-value pairs."),
  'created_by?': type('string').describe(
    'The ID of the user that created this customer, if available.',
  ),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe("The customer's creation date."),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe("The customer's update date."),
  'deleted_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe("The customer's deletion date."),
})
  .describe("The customer's details.")
  .configure({ ref: 'AdminCustomer' })

export type AdminCustomer = typeof AdminCustomerSchema.infer

export const AdminRegionCountrySchema = type({
  id: type('string').describe("The country's ID."),
  'iso_2?': type('string').describe("The country's iso 2."),
  'iso_3?': type('string').describe("The country's iso 3."),
  'num_code?': type('string').describe("The country's num code."),
  'name?': type('string').describe("The country's name."),
  'display_name?': type('string').describe("The country's display name."),
})
  .describe("The country's details.")
  .configure({ ref: 'AdminRegionCountry' })

export type AdminRegionCountry = typeof AdminRegionCountrySchema.infer

export const AdminOrderAddressSchema = type({
  id: type('string').describe("The address's ID."),
  'customer_id?': type('string').describe('The ID of the customer this address belongs to.'),
  'first_name?': type('string').describe("The address's first name."),
  'last_name?': type('string').describe("The address's last name."),
  'phone?': type('string').describe("The address's phone."),
  'company?': type('string').describe("The address's company."),
  'address_1?': type('string').describe("The address's first line."),
  'address_2?': type('string').describe("The address's second line."),
  'city?': type('string').describe("The address's city."),
  'country_code?': type('string').describe("The address's country code."),
  'country?': AdminRegionCountrySchema,
  'province?': type('string').describe("The address's lower-case ISO 3166-2 province code."),
  'postal_code?': type('string').describe("The address's postal code."),
  metadata: type({}).describe("The address's metadata, can hold custom key-value pairs."),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the address was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the address was updated.'),
})
  .describe('An order address.')
  .configure({ ref: 'AdminOrderAddress' })

export type AdminOrderAddress = typeof AdminOrderAddressSchema.infer

export const AdminPriceSchema = type({
  id: type('string').describe("The price's ID."),
  title: type('string').describe("The price's title."),
  currency_code: type('string').describe("The price's currency code."),
  amount: type('number').describe("The price's amount."),
  raw_amount: type({}).describe("The price's raw amount."),
  min_quantity: type('number').describe(
    'The minimum quantity that must be available in the cart for the price to be applied.',
  ),
  max_quantity: type('number').describe(
    'The maximum quantity allowed to be available in the cart for the price to be applied.',
  ),
  price_set_id: type('string').describe('The ID of the associated price set.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the price was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the price was updated.'),
  deleted_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the price was deleted.'),
})
  .describe("The price's details.")
  .configure({ ref: 'AdminPrice' })

export type AdminPrice = typeof AdminPriceSchema.infer

export const AdminProductOptionSchema = type({
  id: type('string').describe("The product option's ID."),
  title: type('string').describe("The product option's title."),
  'values?': type(type({})).array().describe("The product option's values."),
  'metadata?': type({}).describe("The product option's metadata, can hold custom key-value pairs."),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the product option was created.'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the product option was updated.'),
  'deleted_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the product option was deleted.'),
  'products?': type(type({})).array().describe('The products that use the option.'),
  is_exclusive: type('boolean').describe('Whether the option is exclusive to a product.'),
})
  .describe("The product option's details.")
  .configure({ ref: 'AdminProductOption' })

export type AdminProductOption = typeof AdminProductOptionSchema.infer

export const AdminProductOptionValueSchema = type({
  id: type('string').describe("The value's ID."),
  value: type('string').describe('The value.'),
  'option?': AdminProductOptionSchema,
  'option_id?': type('string').describe('The ID of the option this value belongs to.'),
  'metadata?': type({}).describe("The value's metadata, can hold custom key-value pairs."),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the value was created.'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the value was updated.'),
  'deleted_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the value was deleted.'),
  'rank?': type('number').describe('The rank of the value among other option values.'),
})
  .describe("The product option value's details.")
  .configure({ ref: 'AdminProductOptionValue' })

export type AdminProductOptionValue = typeof AdminProductOptionValueSchema.infer

export const BaseCalculatedPriceSetSchema = type({
  id: type('string').describe("The calculated price's ID."),
  'is_calculated_price_price_list?': type('boolean').describe(
    'Whether the calculated price belongs to a price list.',
  ),
  'is_calculated_price_tax_inclusive?': type('boolean').describe(
    'Whether the calculated price is tax inclusive.',
  ),
  calculated_amount: type('number').describe(
    "The amount of the calculated price, or `null` if there isn't a calculated price. This is the amount shown to the customer.",
  ),
  'calculated_amount_with_tax?': type('number').describe(
    "The calculated price's amount with taxes applied.",
  ),
  'calculated_amount_without_tax?': type('number').describe(
    "The calculated price's amount without taxes applied.",
  ),
  'is_original_price_price_list?': type('boolean').describe(
    'Whether the original price belongs to a price list.',
  ),
  'is_original_price_tax_inclusive?': type('boolean').describe(
    'Whether the original price is tax inclusive.',
  ),
  original_amount: type('number').describe(
    "The amount of the original price, or `null` if there isn't an original price. This amount is useful to compare with the `calculated_amount`, such as to check for discounted value.",
  ),
  currency_code: type('string').describe("The calculated price's currency code."),
  'calculated_price?': type({}).describe("The calculated price's details."),
  'original_price?': type({}).describe("The original price's details."),
  original_amount_with_tax: type('number').describe(
    'The amount of the original price with taxes applied.',
  ),
  original_amount_without_tax: type('number').describe(
    'The amount of the original price without taxes.',
  ),
})
  .describe("The calculated price's details.")
  .configure({ ref: 'BaseCalculatedPriceSet' })

export type BaseCalculatedPriceSet = typeof BaseCalculatedPriceSetSchema.infer

export const AdminInventoryLevelSchema = type({
  id: type('string').describe("The location level's ID."),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe("The location level's created at."),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe("The location level's updated at."),
  deleted_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe("The location level's deleted at."),
  inventory_item_id: type('string').describe("The location level's inventory item id."),
  location_id: type('string').describe("The location level's location id."),
  stocked_quantity: type('number').describe("The location level's stocked quantity."),
  reserved_quantity: type('number').describe("The location level's reserved quantity."),
  incoming_quantity: type('number').describe("The location level's incoming quantity."),
  metadata: type({}).describe("The location level's metadata."),
  'inventory_item?': type({}),
  available_quantity: type('number').describe("The location level's available quantity."),
})
  .describe("The location level's location levels.")
  .configure({ ref: 'AdminInventoryLevel' })

export type AdminInventoryLevel = typeof AdminInventoryLevelSchema.infer

export const AdminInventoryItemSchema = type({
  id: type('string').describe("The inventory item's ID."),
  'sku?': type('string').describe("The inventory item's sku."),
  'origin_country?': type('string').describe("The inventory item's origin country."),
  'hs_code?': type('string').describe("The inventory item's HS code."),
  requires_shipping: type('boolean').describe('Whether the inventory item requires shipping.'),
  'mid_code?': type('string').describe("The inventory item's MID code."),
  'material?': type('string').describe("The inventory item's material."),
  'weight?': type('number').describe("The inventory item's weight."),
  'length?': type('number').describe("The inventory item's length."),
  'height?': type('number').describe("The inventory item's height."),
  'width?': type('number').describe("The inventory item's width."),
  'title?': type('string').describe("The inventory item's title."),
  'description?': type('string').describe("The inventory item's description."),
  'thumbnail?': type('string').describe('The thumbnail URL of the inventory item.'),
  'metadata?': type({}).describe(
    'Custom key-value pairs, used to store additional information about the inventory item.',
  ),
  'location_levels?': type(AdminInventoryLevelSchema)
    .array()
    .describe("The inventory item's location levels."),
  stocked_quantity: type('number').describe("The inventory item's stocked quantity."),
  reserved_quantity: type('number').describe("The inventory item's reserved quantity."),
  'unit_of_measure?': type('string').describe("The inventory's unit of measure."),
})
  .describe("The inventory item's details.")
  .configure({ ref: 'AdminInventoryItem' })

export type AdminInventoryItem = typeof AdminInventoryItemSchema.infer

export const AdminProductVariantInventoryItemLinkSchema = type({
  id: type('string').describe('The ID of the association.'),
  variant_id: type('string').describe("The associated product variant's ID."),
  'variant?': type({}),
  inventory_item_id: type('string').describe("The associated inventory item's ID."),
  'inventory?': AdminInventoryItemSchema,
  'required_quantity?': type('number').describe("The inventory item's required quantity."),
})
  .describe('An association between a product variant and an inventory item.')
  .configure({ ref: 'AdminProductVariantInventoryItemLink' })

export type AdminProductVariantInventoryItemLink =
  typeof AdminProductVariantInventoryItemLinkSchema.infer

export const BaseProductImageSchema = type({
  id: type('string').describe("The image's ID."),
  url: type('string').describe("The image's URL."),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the image was created.'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the image was updated.'),
  'deleted_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the image was deleted.'),
  'metadata?': type({}).describe("The image's metadata, can hold custom key-value pairs."),
  rank: type('number').describe("The image's rank among its sibling images."),
})
  .describe("The image's details.")
  .configure({ ref: 'BaseProductImage' })

export type BaseProductImage = typeof BaseProductImageSchema.infer

export const AdminTranslationSchema = type({
  id: type('string').describe("The translation's ID."),
  reference_id: type('string').describe(
    'The ID of the resource that the translation belongs to. For example, the ID of a product.',
  ),
  reference: type('string').describe('The resource that the translation belongs to.'),
  locale_code: type('string').describe("The translation's locale code in BCP 47 format."),
  translations: type({}).describe(
    'The translation key-value pairs. Each key is a field in the resource, and the value is the translated text.',
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date that the translation was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date that the translation was updated.'),
  deleted_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date that the translation was deleted.'),
})
  .describe("The translation's details.")
  .configure({ ref: 'AdminTranslation' })

export type AdminTranslation = typeof AdminTranslationSchema.infer

export const AdminProductVariantSchema = type({
  prices: type(AdminPriceSchema).array().describe("The variant's prices."),
  id: type('string').describe("The variant's ID."),
  title: type('string').describe("The variant's title."),
  sku: type('string').describe("The variant's SKU."),
  barcode: type('string').describe("The variant's barcode."),
  ean: type('string').describe("The variant's EAN code."),
  upc: type('string').describe("The variant's UPC."),
  allow_backorder: type('boolean').describe(
    "Whether the variant can be ordered even if it's out of stock.",
  ),
  manage_inventory: type('boolean').describe(
    "Whether the Medusa application manages the variant's inventory quantity and availablility. If disabled, the variant is always considered in stock.",
  ),
  'inventory_quantity?': type('number').describe(
    "The variant's inventory quantity. This is only included if you pass in the `fields` query parameter a `+variants.inventory_quantity` parameter.",
  ),
  hs_code: type('string').describe("The variant's HS code."),
  origin_country: type('string').describe("The variant's origin country."),
  mid_code: type('string').describe("The variant's MID code."),
  material: type('string').describe("The variant's material."),
  weight: type('number').describe("The variant's weight."),
  length: type('number').describe("The variant's length."),
  height: type('number').describe("The variant's height."),
  width: type('number').describe("The variant's width."),
  'variant_rank?': type('number').describe("The variant's rank among its sibling variants."),
  options: type(AdminProductOptionValueSchema).array().describe("The variant's option values."),
  'product?': type({}),
  'product_id?': type('string').describe('The ID of the product that the variant belongs to.'),
  'calculated_price?': BaseCalculatedPriceSetSchema,
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the variant was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the variant was updated.'),
  deleted_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the variant was deleted.'),
  'metadata?': type({}).describe("The variant's metadata, can hold custom key-value pairs."),
  'inventory_items?': type(AdminProductVariantInventoryItemLinkSchema)
    .array()
    .describe("The variant's inventory items."),
  'images?': type(BaseProductImageSchema).array().describe("The variant's images."),
  thumbnail: type('string').describe("The variant's thumbnail."),
  'translations?': type(AdminTranslationSchema).array().describe("The variant's translations."),
})
  .describe("The product variant's details.")
  .configure({ ref: 'AdminProductVariant' })

export type AdminProductVariant = typeof AdminProductVariantSchema.infer

export const BaseCollectionSchema = type({
  id: type('string').describe("The collection's ID."),
  title: type('string').describe("The collection's title."),
  handle: type('string').describe("The collection's handle."),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe("The collection's creation date."),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe("The collection's update date."),
  deleted_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe("The collection's deletion date."),
  'products?': type(type({})).array().describe("The collection's products."),
  metadata: type({}).describe("The collection's metadata, used to store custom key-value pairs."),
  'external_id?': type('string').describe(
    "The collection's external ID used to link it with external systems.",
  ),
})
  .describe("The product collection's details.")
  .configure({ ref: 'BaseCollection' })

export type BaseCollection = typeof BaseCollectionSchema.infer

export const AdminProductCategorySchema = type({
  category_children: type(type({})).array().describe("The category's children."),
  parent_category: type({}),
  'products?': type(type({})).array().describe("The category's products."),
  name: type('string').describe("The category's name."),
  description: type('string').describe("The category's description."),
  id: type('string').describe("The category's ID."),
  'metadata?': type({}).describe("The category's metadata, can hold custom key-value pairs."),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the category was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the category was updated.'),
  handle: type('string').describe("The category's unique handle."),
  deleted_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the category was deleted.'),
  is_active: type('boolean').describe(
    "Whether the category is active. If disabled, the category isn't shown in the storefront.",
  ),
  is_internal: type('boolean').describe(
    'Whether the category is internal. If enabled, the category is only seen by admin users.',
  ),
  rank: type('number').describe("The category's rank among sibling categories."),
  parent_category_id: type('string').describe("The ID of the category's parent."),
})
  .describe("The product category's details.")
  .configure({ ref: 'AdminProductCategory' })

export type AdminProductCategory = typeof AdminProductCategorySchema.infer

export const BaseProductCategorySchema = type({
  category_children: type(AdminProductCategorySchema).array().describe("The category's children."),
  parent_category: AdminProductCategorySchema,
  'products?': type(type({})).array().describe("The category's products."),
  name: type('string').describe("The category's name."),
  description: type('string').describe("The category's description."),
  id: type('string').describe("The category's ID."),
  'metadata?': type({}).describe("The category's metadata, can hold custom key-value pairs."),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the category was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the category was updated.'),
  handle: type('string').describe("The category's unique handle."),
  deleted_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the category was deleted.'),
  is_active: type('boolean').describe(
    "Whether the category is active. If disabled, the category isn't shown in the storefront.",
  ),
  is_internal: type('boolean').describe(
    'Whether the category is internal. If enabled, the category is only seen by admin users.',
  ),
  rank: type('number').describe("The category's rank among sibling categories."),
  parent_category_id: type('string').describe("The ID of the category's parent."),
})
  .describe("The product category's details.")
  .configure({ ref: 'BaseProductCategory' })

export type BaseProductCategory = typeof BaseProductCategorySchema.infer

export const BaseProductTypeSchema = type({
  id: type('string').describe("The type's ID."),
  value: type('string').describe("The type's value."),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the type was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the type was updated.'),
  'deleted_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the type was deleted.'),
  'metadata?': type({}).describe("The type's metadata, can hold custom key-value pairs."),
  'external_id?': type('string').describe(
    "The type's external ID used to link it with external systems.",
  ),
})
  .describe("The product type's details.")
  .configure({ ref: 'BaseProductType' })

export type BaseProductType = typeof BaseProductTypeSchema.infer

export const BaseProductTagSchema = type({
  id: type('string').describe("The tag's ID."),
  value: type('string').describe("The tag's value."),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the tag was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the tag was updated.'),
  'deleted_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the tag was deleted.'),
  'metadata?': type({}).describe("The tag's metadata, can hold custom key-value pairs."),
  'external_id?': type('string').describe(
    "The tag's external ID used to link it with external systems.",
  ),
})
  .describe("The product tag's details.")
  .configure({ ref: 'BaseProductTag' })

export type BaseProductTag = typeof BaseProductTagSchema.infer

export const BaseProductOptionValueSchema = type({
  id: type('string').describe("The value's ID."),
  value: type('string').describe('The value.'),
  'option?': type({}),
  'option_id?': type('string').describe('The ID of the option this value belongs to.'),
  'metadata?': type({}).describe("The value's metadata, can hold custom key-value pairs."),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the value was created.'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the value was updated.'),
  'deleted_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the value was deleted.'),
  'rank?': type('number').describe('The rank of the value among other option values.'),
})
  .describe("The product option value's details.")
  .configure({ ref: 'BaseProductOptionValue' })

export type BaseProductOptionValue = typeof BaseProductOptionValueSchema.infer

export const BaseProductOptionSchema = type({
  id: type('string').describe("The product option's ID."),
  title: type('string').describe("The product option's title."),
  'values?': type(BaseProductOptionValueSchema).array().describe("The product option's values."),
  'metadata?': type({}).describe("The product option's metadata, can hold custom key-value pairs."),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the product option was created.'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the product option was updated.'),
  'deleted_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the product option was deleted.'),
  is_exclusive: type('boolean').describe('Whether the option is exclusive to a product.'),
  'products?': type(type({})).array().describe('The products that use the option.'),
})
  .describe("The product option's details.")
  .configure({ ref: 'BaseProductOption' })

export type BaseProductOption = typeof BaseProductOptionSchema.infer

export const BaseProductSchema = type({
  'collection?': BaseCollectionSchema,
  'categories?': type(BaseProductCategorySchema).array().describe("The product's categories."),
  variants: type(type({})).array().describe("The product's variants."),
  'type?': BaseProductTypeSchema,
  'tags?': type(BaseProductTagSchema).array().describe("The product's tags."),
  length: type('number').describe("The product's length."),
  title: type('string').describe("The product's title."),
  status: type("'draft' | 'proposed' | 'published' | 'rejected'").describe("The product's status."),
  options: type(BaseProductOptionSchema).array().describe("The product's options."),
  description: type('string').describe("The product's description."),
  id: type('string').describe("The product's ID."),
  'metadata?': type({}).describe("The product's metadata, can hold custom key-value pairs."),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the product was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the product was updated.'),
  handle: type('string').describe("The product's unique handle."),
  subtitle: type('string').describe("The product's subtitle."),
  is_giftcard: type('boolean').describe('Whether the product is a gift card.'),
  thumbnail: type('string').describe("The product's thumbnail."),
  width: type('number').describe("The product's width."),
  weight: type('number').describe("The product's weight."),
  height: type('number').describe("The product's height."),
  origin_country: type('string').describe("The product's origin country."),
  hs_code: type('string').describe("The product's HS code."),
  mid_code: type('string').describe("The product's MID code."),
  material: type('string').describe("The product's material."),
  collection_id: type('string').describe('The ID of the collection that the product belongs to.'),
  type_id: type('string').describe("The ID of the product's type."),
  images: type(BaseProductImageSchema).array().describe("The product's images."),
  discountable: type('boolean').describe('Whether discounts can be applied on the product.'),
  external_id: type('string').describe(
    'The ID of a product in an external system, such as an ERP or CMS.',
  ),
  deleted_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the product was deleted.'),
})
  .describe("The product's details.")
  .configure({ ref: 'BaseProduct' })

export type BaseProduct = typeof BaseProductSchema.infer

export const AdminCollectionSchema = type({
  id: type('string').describe("The collection's ID."),
  title: type('string').describe("The collection's title."),
  handle: type('string').describe("The collection's handle."),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe("The collection's creation date."),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe("The collection's update date."),
  deleted_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe("The collection's deletion date."),
  'products?': type(BaseProductSchema).array().describe("The collection's products."),
  metadata: type({}).describe("The collection's metadata, used to store custom key-value pairs."),
  'translations?': type(AdminTranslationSchema).array().describe("The collection's translations."),
  'external_id?': type('string').describe(
    "The collection's external ID, which can be used to link the collection to an external system or database.",
  ),
})
  .describe("The product collection's details.")
  .configure({ ref: 'AdminCollection' })

export type AdminCollection = typeof AdminCollectionSchema.infer

export const AdminProductTypeSchema = type({
  id: type('string').describe("The type's ID."),
  value: type('string').describe("The type's value."),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the type was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the type was updated.'),
  'deleted_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the type was deleted.'),
  'metadata?': type({}).describe("The type's metadata, can hold custom key-value pairs."),
  'translations?': type(AdminTranslationSchema).array().describe("The type's translations."),
  'external_id?': type('string').describe(
    "The type's external ID used for integration with third-party systems.",
  ),
})
  .describe("The product type's details.")
  .configure({ ref: 'AdminProductType' })

export type AdminProductType = typeof AdminProductTypeSchema.infer

export const AdminProductTagSchema = type({
  id: type('string').describe("The tag's ID."),
  value: type('string').describe("The tag's value."),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the tag was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the tag was updated.'),
  'deleted_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the tag was deleted.'),
  'metadata?': type({}).describe("The tag's metadata, can hold custom key-value pairs."),
  'translations?': type(AdminTranslationSchema).array().describe("The tag's translations."),
  'external_id?': type('string').describe(
    "The tag's external ID used for integration with third-party systems.",
  ),
})
  .describe("The product tag's details.")
  .configure({ ref: 'AdminProductTag' })

export type AdminProductTag = typeof AdminProductTagSchema.infer

export const AdminProductImageSchema = type({
  id: type('string').describe("The image's ID."),
  url: type('string').describe("The image's URL."),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the image was created.'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the image was updated.'),
  'deleted_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the image was deleted.'),
  'metadata?': type({}).describe("The image's metadata, can hold custom key-value pairs."),
  rank: type('number').describe("The image's rank among sibling images."),
  'product?': type({}),
  'variants?': type(type({})).array().describe('The variants associated with the image.'),
})
  .describe("The image's details.")
  .configure({ ref: 'AdminProductImage' })

export type AdminProductImage = typeof AdminProductImageSchema.infer

export const AdminShippingProfileSchema = type({
  id: type('string').describe("The shipping profile's ID."),
  name: type('string').describe("The shipping profile's name."),
  type: type('string').describe("The shipping profile's type."),
  metadata: type({}).describe("The shipping profile's metadata, holds custom key-value pairs."),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the shipping profile was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the shipping profile was updated.'),
  deleted_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the shipping profile was deleted.'),
})
  .describe("The shipping profile's details..")
  .configure({ ref: 'AdminShippingProfile' })

export type AdminShippingProfile = typeof AdminShippingProfileSchema.infer

export const AdminProductSchema = type({
  'collection?': AdminCollectionSchema,
  'categories?': type(AdminProductCategorySchema).array().describe("The product's categories."),
  'sales_channels?': type(AdminSalesChannelSchema)
    .array()
    .describe('The sales channels that the product is available in.'),
  variants: type(AdminProductVariantSchema).array().describe("The product's variants."),
  type: AdminProductTypeSchema,
  'tags?': type(AdminProductTagSchema).array().describe("The product's tags."),
  length: type('number').describe("The product's length."),
  title: type('string').describe("The product's title."),
  status: type("'draft' | 'proposed' | 'published' | 'rejected'").describe("The product's status."),
  options: type(AdminProductOptionSchema).array().describe("The product's options."),
  description: type('string').describe("The product's description."),
  id: type('string').describe("The product's ID."),
  'metadata?': type({}).describe("The product's metadata, can hold custom key-value pairs."),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the product was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the product was updated.'),
  handle: type('string').describe("The product's unique handle."),
  subtitle: type('string').describe("The product's subtitle."),
  is_giftcard: type('boolean').describe('Whether the product is a gift card.'),
  thumbnail: type('string').describe("The product's thumbnail."),
  width: type('number').describe("The product's width."),
  weight: type('number').describe("The product's weight."),
  height: type('number').describe("The product's height."),
  origin_country: type('string').describe("The product's origin country."),
  hs_code: type('string').describe("The product's HS code."),
  mid_code: type('string').describe("The product's MID code."),
  material: type('string').describe("The product's material."),
  collection_id: type('string').describe('The ID of the collection that the product belongs to.'),
  type_id: type('string').describe("The ID of the product's type."),
  images: type(AdminProductImageSchema).array().describe("The product's images."),
  discountable: type('boolean').describe('Whether discounts can be applied on the product.'),
  external_id: type('string').describe(
    'The ID of a product in an external system, such as an ERP or CMS.',
  ),
  deleted_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the product was deleted.'),
  'shipping_profile?': AdminShippingProfileSchema,
  'translations?': type(AdminTranslationSchema).array().describe("The product's translations."),
})
  .describe("The product's details.")
  .configure({ ref: 'AdminProduct' })

export type AdminProduct = typeof AdminProductSchema.infer

export const BaseOrderLineItemTaxLineSchema = type({
  item: type({}),
  item_id: type('string').describe('The ID of the associated line item.'),
  total: type('number').describe("The tax line's total including promotions."),
  subtotal: type('number').describe("The tax line's subtotal excluding promotions."),
  id: type('string').describe("The tax line's ID."),
  'description?': type('string').describe("The tax line's description."),
  'tax_rate_id?': type('string').describe('The ID of the applied tax rate.'),
  code: type('string').describe('The code that the tax rate is identified by.'),
  rate: type('number').describe('The rate to charge.'),
  'provider_id?': type('string').describe(
    'The ID of the tax provider used to calculate the tax line.',
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the tax line was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the tax line was updated.'),
})
  .describe("The tax line's tax lines.")
  .configure({ ref: 'BaseOrderLineItemTaxLine' })

export type BaseOrderLineItemTaxLine = typeof BaseOrderLineItemTaxLineSchema.infer

export const BaseOrderLineItemAdjustmentSchema = type({
  item: type({}),
  item_id: type('string').describe('The ID of the item this adjustment applies to.'),
  id: type('string').describe("The adjustment's ID."),
  'code?': type('string').describe("The adjustment's code."),
  amount: type('number').describe("The adjustment's amount."),
  order_id: type('string').describe('The ID of the associated order.'),
  'description?': type('string').describe("The adjustment's description."),
  'promotion_id?': type('string').describe(
    "The ID of the promotion that this applies on the order's item.",
  ),
  'provider_id?': type('string').describe("The adjustment's provider ID."),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the adjustment was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the adjustment was updated.'),
})
  .describe("The adjustment's details.")
  .configure({ ref: 'BaseOrderLineItemAdjustment' })

export type BaseOrderLineItemAdjustment = typeof BaseOrderLineItemAdjustmentSchema.infer

export const AdminOrderLineItemSchema = type({
  id: type('string').describe("The item's ID."),
  title: type('string').describe("The item's title."),
  subtitle: type('string').describe("The item's subtitle."),
  thumbnail: type('string').describe("The URL of the item's thumbnail."),
  'variant?': AdminProductVariantSchema,
  variant_id: type('string').describe('The ID of the associated variant.'),
  'product?': AdminProductSchema,
  product_id: type('string').describe('The ID of the associated product.'),
  product_title: type('string').describe("The item's product title."),
  product_description: type('string').describe("The item's product description."),
  product_subtitle: type('string').describe("The item's product subtitle."),
  product_type: type('string').describe("The item's product type."),
  product_collection: type('string').describe(
    "The ID of the collection the item's product belongs to.",
  ),
  product_handle: type('string').describe("The item's product handle."),
  variant_sku: type('string').describe("The item's variant SKU."),
  variant_barcode: type('string').describe("The item's variant barcode."),
  variant_title: type('string').describe("The item's variant title."),
  variant_option_values: type({}).describe("The values of the item variant's options."),
  requires_shipping: type('boolean').describe('Whether the item requires shipping.'),
  is_discountable: type('boolean').describe('Whether the item is discountable.'),
  is_tax_inclusive: type('boolean').describe('Whether the item is tax inclusive.'),
  'compare_at_unit_price?': type('number').describe(
    'The original price of the item before a promotion or sale.',
  ),
  unit_price: type('number').describe("The item's unit price."),
  quantity: type('number').describe("The item's quantity."),
  'tax_lines?': type(BaseOrderLineItemTaxLineSchema).array().describe("The item's tax lines."),
  'adjustments?': type(BaseOrderLineItemAdjustmentSchema)
    .array()
    .describe("The item's adjustments."),
  detail: type({}),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the item was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the item was updated.'),
  metadata: type({}).describe("The item's metadata, can hold custom key-value pairs."),
  original_total: type('number').describe(
    "The item's total including taxes, excluding promotions.",
  ),
  original_subtotal: type('number').describe(
    "The item's total excluding taxes, including promotions.",
  ),
  original_tax_total: type('number').describe('The total taxes of the item, excluding promotions.'),
  item_total: type('number').describe('The total taxes of the item, including promotions.'),
  item_subtotal: type('number').describe("The item's total excluding taxes, including promotions."),
  item_tax_total: type('number').describe('The total taxes of the item, including promotions.'),
  total: type('number').describe("The item's total, including taxes and promotions."),
  subtotal: type('number').describe("The item's subtotal excluding taxes, including promotions."),
  tax_total: type('number').describe('The tax total of the item including promotions.'),
  discount_total: type('number').describe('The total discount amount of the item.'),
  discount_tax_total: type('number').describe('The total taxes applied on the discounted amount.'),
  refundable_total: type('number').describe("The total refundable amount of the item's total."),
  refundable_total_per_unit: type('number').describe(
    "The total refundable amount of the item's total for a single quantity.",
  ),
  product_type_id: type('string').describe("The ID of the associated product's type."),
})
  .describe("The item's details.")
  .configure({ ref: 'AdminOrderLineItem' })

export type AdminOrderLineItem = typeof AdminOrderLineItemSchema.infer

export const BaseOrderShippingMethodTaxLineSchema = type({
  shipping_method: type({}),
  shipping_method_id: type('string').describe(
    'The ID of the shipping method this tax line belongs to.',
  ),
  total: type('number').describe("The shipping method's total including taxes and promotions."),
  subtotal: type('number').describe(
    "The shipping method's total excluding taxes, including promotions.",
  ),
  id: type('string').describe("The tax line's ID."),
  'description?': type('string').describe("The tax line's description."),
  'tax_rate_id?': type('string').describe('The ID of the applied tax rate.'),
  code: type('string').describe('The code that the tax rate is identified by.'),
  rate: type('number').describe('The rate to charge.'),
  'provider_id?': type('string').describe(
    'The ID of the tax provider handling the tax calculation.',
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the tax line was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the tax line was updated.'),
})
  .describe("The tax line's details.")
  .configure({ ref: 'BaseOrderShippingMethodTaxLine' })

export type BaseOrderShippingMethodTaxLine = typeof BaseOrderShippingMethodTaxLineSchema.infer

export const BaseOrderShippingMethodAdjustmentSchema = type({
  shipping_method: type({}),
  shipping_method_id: type('string').describe(
    'The ID of the shipping method this adjustment applies on.',
  ),
  id: type('string').describe("The adjustment's ID."),
  'code?': type('string').describe("The adjustment's code."),
  amount: type('number').describe("The adjustment's amount."),
  order_id: type('string').describe('The ID of the associated order.'),
  'description?': type('string').describe("The adjustment's description."),
  'promotion_id?': type('string').describe('The ID of the promotion applied by this adjustment.'),
  'provider_id?': type('string').describe("The adjustment's provider ID."),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the adjustment was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the adjustment was updated.'),
})
  .describe("The adjustment's adjustments.")
  .configure({ ref: 'BaseOrderShippingMethodAdjustment' })

export type BaseOrderShippingMethodAdjustment = typeof BaseOrderShippingMethodAdjustmentSchema.infer

export const BaseOrderShippingDetailSchema = type({
  id: type('string').describe('The ID of the new changes to the shipping method.'),
  shipping_method_id: type('string').describe('The ID of the shipping method.'),
  shipping_method: type({}),
  'claim_id?': type('string').describe('The ID of the associated claim.'),
  'exchange_id?': type('string').describe('The ID of the associated exchange.'),
  'return_id?': type('string').describe('The ID of the associated return.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the shipping method change was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the shipping method change was updated.'),
})
  .describe('Details of changes to a shipping method.')
  .configure({ ref: 'BaseOrderShippingDetail' })

export type BaseOrderShippingDetail = typeof BaseOrderShippingDetailSchema.infer

export const AdminOrderShippingMethodSchema = type({
  id: type('string').describe("The shipping method's ID."),
  order_id: type('string').describe('The ID of the order the shipping method belongs to.'),
  name: type('string').describe("The shipping method's name."),
  'description?': type('string').describe("The shipping method's description."),
  amount: type('number').describe("The shipping method's amount."),
  is_tax_inclusive: type('boolean').describe(
    "Whether the shipping method's amount includes applied taxes.",
  ),
  shipping_option_id: type('string').describe(
    'The ID of the shipping option this method was created from.',
  ),
  data: type({}).describe(
    "The shipping method's data, useful for fulfillment provider handling its fulfillment.",
  ),
  metadata: type({}).describe("The shipping method's metadata, can hold custom key-value pairs."),
  'tax_lines?': type(BaseOrderShippingMethodTaxLineSchema)
    .array()
    .describe("The shipping method's tax lines."),
  'adjustments?': type(BaseOrderShippingMethodAdjustmentSchema)
    .array()
    .describe("The shipping method's adjustments."),
  original_total: type('number').describe(
    "The shipping method's total including taxes, excluding promotions.",
  ),
  original_subtotal: type('number').describe(
    "The shipping method's total excluding taxes, including promotions.",
  ),
  original_tax_total: type('number').describe(
    "The shipping method's total taxes excluding promotions.",
  ),
  total: type('number').describe("The shipping method's total including taxes and promotions."),
  subtotal: type('number').describe(
    "The shipping method's total excluding taxes, including promotions.",
  ),
  tax_total: type('number').describe("The shipping method's tax total including promotions."),
  discount_total: type('number').describe('The total discounts applied on the shipping method.'),
  discount_tax_total: type('number').describe('The taxes applied on the discount amount.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the shipping method was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the shipping method was updated.'),
  'detail?': BaseOrderShippingDetailSchema,
})
  .describe("The shipping method's details.")
  .configure({ ref: 'AdminOrderShippingMethod' })

export type AdminOrderShippingMethod = typeof AdminOrderShippingMethodSchema.infer

export const BaseOrderTransactionSchema = type({
  id: type('string').describe("The transaction's ID."),
  order_id: type('string').describe('The ID of the order this transaction belongs to.'),
  amount: type('number').describe("The transaction's amount."),
  currency_code: type('string').describe("The transaction's currency code."),
  reference: type("'capture' | 'refund'").describe(
    'The name of a table that this transaction references. If this transaction is for captured payment, its value is `capture`. If this transaction is for refunded payment, its value is `refund`.',
  ),
  reference_id: type('string').describe('The ID of the referenced record in the referenced table.'),
  metadata: type({}).describe("The transaction's metadata, can hold custom key-value pairs."),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date that the transaction was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date that the transaction was updated.'),
})
  .describe("An order transaction's details.")
  .configure({ ref: 'BaseOrderTransaction' })

export type BaseOrderTransaction = typeof BaseOrderTransactionSchema.infer

export const BaseOrderSummarySchema = type({
  paid_total: type('number').describe('The total amount paid.'),
  refunded_total: type('number').describe('The total amount refunded.'),
  pending_difference: type('number').describe(
    'The difference pending to be processed. If negative, the customer needs a refund. Otherwise, additional payment is required from the customer.',
  ),
  current_order_total: type('number').describe(
    "The order's current total, could be the total after a change in the order.",
  ),
  original_order_total: type('number').describe("The order's original total."),
  transaction_total: type('number').describe('The total of the transactions made on the order.'),
  accounting_total: type('number').describe("The order's total without the credit-line total."),
})
  .describe("The order's summary details.")
  .configure({ ref: 'BaseOrderSummary' })

export type BaseOrderSummary = typeof BaseOrderSummarySchema.infer

export const AdminRegionSchema = type({
  id: type('string').describe("The region's ID."),
  name: type('string').describe("The region's name."),
  currency_code: type('string').describe("The region's currency code."),
  'automatic_taxes?': type('boolean').describe(
    'Whether taxes are applied automatically during checkout.',
  ),
  'countries?': type(AdminRegionCountrySchema).array().describe("The region's countries."),
  'payment_providers?': type(AdminPaymentProviderSchema)
    .array()
    .describe("The region's payment providers."),
  'metadata?': type({}).describe("The region's metadata, can hold custom key-value pairs."),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the region was created.'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the region was updated.'),
})
  .describe("The region's details.")
  .configure({ ref: 'AdminRegion' })

export type AdminRegion = typeof AdminRegionSchema.infer

export const OrderCreditLineSchema = type({
  id: type('string').describe("The credit line's ID."),
  order_id: type('string').describe('The ID of the associated order.'),
  order: type({}),
  reference: type('string').describe(
    'The table that this credit line references. For example, `payment_collection`.',
  ),
  reference_id: type('string').describe(
    'The ID of the record in the referenced table. For example, `paycol_123`.',
  ),
  metadata: type({}).describe("The credit line's metadata, can hold custom key-value pairs."),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the credit line was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the credit line was updated.'),
  amount: type('number').describe("The credit line's amount."),
})
  .describe("The credit line's details.")
  .configure({ ref: 'OrderCreditLine' })

export type OrderCreditLine = typeof OrderCreditLineSchema.infer

export const AdminOrderSchema = type({
  payment_collections: type(AdminPaymentCollectionSchema)
    .array()
    .describe("The order's payment collections."),
  'fulfillments?': type(AdminOrderFulfillmentSchema).array().describe("The order's fulfillments."),
  'sales_channel?': AdminSalesChannelSchema,
  'customer?': AdminCustomerSchema,
  'shipping_address?': AdminOrderAddressSchema,
  'billing_address?': AdminOrderAddressSchema,
  id: type('string').describe("The order's ID."),
  version: type('number').describe("The order's version."),
  region_id: type('string').describe('The ID of the region associated with the order.'),
  customer_id: type('string').describe('The ID of the customer that placed the order.'),
  sales_channel_id: type('string').describe('The ID of the sales channel the order is placed in.'),
  email: type('string.email').describe('The email of the customer that placed the order.'),
  currency_code: type('string').describe("The order's currency code."),
  'display_id?': type('number').describe("The order's display ID."),
  items: type(AdminOrderLineItemSchema).array().describe("The order's items."),
  shipping_methods: type(AdminOrderShippingMethodSchema)
    .array()
    .describe("The order's shipping methods."),
  payment_status: type(
    "'canceled' | 'not_paid' | 'awaiting' | 'authorized' | 'partially_authorized' | 'captured' | 'partially_captured' | 'partially_refunded' | 'refunded' | 'requires_action'",
  ).describe("The order's payment status."),
  fulfillment_status: type(
    "'canceled' | 'not_fulfilled' | 'partially_fulfilled' | 'fulfilled' | 'partially_shipped' | 'shipped' | 'partially_delivered' | 'delivered'",
  ).describe("The order's fulfillment status."),
  'transactions?': type(BaseOrderTransactionSchema).array().describe("The order's transactions."),
  summary: BaseOrderSummarySchema,
  'metadata?': type({}).describe("The order's metadata, can hold custom key-value pairs."),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the order was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the order was updated.'),
  original_item_total: type('number').describe(
    "The total of the order's items including taxes, excluding promotions.",
  ),
  original_item_subtotal: type('number').describe(
    "The total of the order's items excluding taxes, including promotions.",
  ),
  original_item_tax_total: type('number').describe(
    "The tax total of the order's items excluding promotions.",
  ),
  item_total: type('number').describe(
    "The total of the order's items including taxes and promotions.",
  ),
  item_subtotal: type('number').describe(
    "The total of the order's items excluding taxes, including promotions.",
  ),
  item_tax_total: type('number').describe(
    "The tax total of the order's items including promotions.",
  ),
  original_total: type('number').describe(
    "The order's total excluding promotions, including taxes.",
  ),
  original_subtotal: type('number').describe(
    "The order's total excluding taxes, including promotions.",
  ),
  original_tax_total: type('number').describe("The order's tax total, excluding promotions."),
  total: type('number').describe("The order's total including taxes and promotions."),
  subtotal: type('number').describe("The order's total excluding taxes, including promotions."),
  tax_total: type('number').describe("The order's tax total including promotions."),
  discount_total: type('number').describe("The order's discount or promotions total."),
  discount_tax_total: type('number').describe("The tax total of order's discount or promotion."),
  gift_card_total: type('number').describe("The order's gift card total."),
  gift_card_tax_total: type('number').describe("The tax total of the order's gift card."),
  shipping_total: type('number').describe(
    "The order's shipping total including taxes and promotions.",
  ),
  shipping_subtotal: type('number').describe(
    "The order's shipping total excluding taxes, including promotions.",
  ),
  shipping_tax_total: type('number').describe("The tax total of the order's shipping."),
  original_shipping_total: type('number').describe(
    "The order's shipping total including taxes, excluding promotions.",
  ),
  original_shipping_subtotal: type('number').describe(
    "The order's shipping total excluding taxes, including promotions.",
  ),
  original_shipping_tax_total: type('number').describe(
    "The tax total of the order's shipping excluding promotions.",
  ),
  status: type('string').describe("The order's status."),
  'region?': AdminRegionSchema,
  'credit_lines?': type(OrderCreditLineSchema).array().describe("The order's credit lines."),
  credit_line_total: type('number').describe("The order's credit line total."),
  item_discount_total: type('number').describe(
    "The total discount amount applied on the order's items.",
  ),
  shipping_discount_total: type('number').describe(
    "The total discount amount applied on the order's shipping.",
  ),
  'custom_display_id?': type('string').describe('The custom display ID of the order.'),
})
  .describe("The order's details.")
  .configure({ ref: 'AdminOrder' })

export type AdminOrder = typeof AdminOrderSchema.infer

export const AdminAuthorizeOrderPaymentSessionResponseSchema = type({
  order: AdminOrderSchema,
  is_authorized: type('boolean').describe(
    'Whether the payment session was successfully authorized.',
  ),
})
  .describe('The details of the response after authorizing a payment session for an order.')
  .configure({ ref: 'AdminAuthorizeOrderPaymentSessionResponse' })

export type AdminAuthorizeOrderPaymentSessionResponse =
  typeof AdminAuthorizeOrderPaymentSessionResponseSchema.infer

export const AdminBatchCreateInventoryItemLocationLevelsSchema = type({
  location_id: type('string').describe('The ID of the associated location.'),
  'stocked_quantity?': type('number').describe("The inventory level's stocked quantity."),
  'incoming_quantity?': type('number').describe("The inventory level's incoming quantity."),
})
  .describe("The inventory level's details.")
  .configure({ ref: 'AdminBatchCreateInventoryItemLocationLevels' })

export type AdminBatchCreateInventoryItemLocationLevels =
  typeof AdminBatchCreateInventoryItemLocationLevelsSchema.infer

export const AdminBatchCreateInventoryItemsLocationLevelsSchema = type({
  location_id: type('string').describe('The ID of the associated stock location.'),
  inventory_item_id: type('string').describe('The ID of the associated inventory item.'),
  'stocked_quantity?': type('number').describe('The stocked quantity.'),
  'incoming_quantity?': type('number').describe('The incoming quantity to be added to stock.'),
})
  .describe('The details of an inventory level to create.')
  .configure({ ref: 'AdminBatchCreateInventoryItemsLocationLevels' })

export type AdminBatchCreateInventoryItemsLocationLevels =
  typeof AdminBatchCreateInventoryItemsLocationLevelsSchema.infer

export const AdminBatchCreateVariantInventoryItemSchema = type({
  required_quantity: type('number').describe(
    'The number of units a single quantity is equivalent to. For example, if a customer orders one quantity of the variant, Medusa checks the availability of the quantity multiplied by the value set for `required_quantity`. When the customer orders the quantity, Medusa reserves the ordered quantity multiplied by the value set for `required_quantity`.',
  ),
  inventory_item_id: type('string').describe(
    'The ID of the inventory item to associate the variant with.',
  ),
  variant_id: type('string').describe('The ID of the variant.'),
})
  .describe('The associations to create between a product variant and an inventory item.')
  .configure({ ref: 'AdminBatchCreateVariantInventoryItem' })

export type AdminBatchCreateVariantInventoryItem =
  typeof AdminBatchCreateVariantInventoryItemSchema.infer

export const AdminBatchDeleteVariantInventoryItemSchema = type({
  inventory_item_id: type('string').describe(
    'The ID of the inventory item associated with the variant.',
  ),
  variant_id: type('string').describe('The ID of the variant.'),
})
  .describe("Delete a product variant's association with an inventory item.")
  .configure({ ref: 'AdminBatchDeleteVariantInventoryItem' })

export type AdminBatchDeleteVariantInventoryItem =
  typeof AdminBatchDeleteVariantInventoryItemSchema.infer

export const AdminBatchImageVariantRequestSchema = type({
  'add?': type(type('string').describe('The ID of the variant to add.'))
    .array()
    .describe('The IDs of product variants to add the image to.'),
  'remove?': type(type('string').describe('The ID of the variant to remove.'))
    .array()
    .describe('The IDs of product variants to remove the image from.'),
})
  .describe('Details of the associations between variants and a product image to manage.')
  .configure({ ref: 'AdminBatchImageVariantRequest' })

export type AdminBatchImageVariantRequest = typeof AdminBatchImageVariantRequestSchema.infer

export const AdminBatchImageVariantResponseSchema = type({
  added: type(type('string').describe('The ID of the variant added.'))
    .array()
    .describe('The IDs of product variants added the image to.'),
  removed: type(type('string').describe('The ID of the variant removed.'))
    .array()
    .describe('The IDs of product variants removed the image from.'),
})
  .describe('Result of managing the associations between variants and a product image.')
  .configure({ ref: 'AdminBatchImageVariantResponse' })

export type AdminBatchImageVariantResponse = typeof AdminBatchImageVariantResponseSchema.infer

export const AdminBatchUpdateInventoryItemLocationLevelsSchema = type({
  'stocked_quantity?': type('number').describe("The inventory level's stocked quantity."),
  'incoming_quantity?': type('number').describe("The inventory level's incoming quantity."),
  location_id: type('string').describe("The associated stock location's ID."),
  'id?': type('string').describe('The ID of the location level.'),
})
  .describe("The inventory level's details.")
  .configure({ ref: 'AdminBatchUpdateInventoryItemLocationLevels' })

export type AdminBatchUpdateInventoryItemLocationLevels =
  typeof AdminBatchUpdateInventoryItemLocationLevelsSchema.infer

export const AdminBatchInventoryItemLocationLevelsSchema = type({
  'create?': type(AdminBatchCreateInventoryItemLocationLevelsSchema)
    .array()
    .describe('The inventory levels to create.'),
  'update?': type(AdminBatchUpdateInventoryItemLocationLevelsSchema)
    .array()
    .describe('The inventory levels to update.'),
  'delete?': type(type('string').describe('The ID of the inventory level to delete.'))
    .array()
    .describe('The inventory levels to delete.'),
  'force?': type('boolean').describe(
    'Whether to delete specified inventory levels even if they have a non-zero stocked quantity.',
  ),
})
  .describe('The inventory levels to create, update, or delete.')
  .configure({ ref: 'AdminBatchInventoryItemLocationLevels' })

export type AdminBatchInventoryItemLocationLevels =
  typeof AdminBatchInventoryItemLocationLevelsSchema.infer

export const AdminBatchUpdateInventoryItemsLocationLevelsSchema = type({
  location_id: type('string').describe('The ID of the associated stock location.'),
  inventory_item_id: type('string').describe('The ID of the associated inventory item.'),
  'stocked_quantity?': type('number').describe('The stocked quantity.'),
  'incoming_quantity?': type('number').describe('The incoming quantity to be added to stock.'),
  'id?': type('string').describe("The update's ID."),
})
  .describe('The details of an inventory level to update.')
  .configure({ ref: 'AdminBatchUpdateInventoryItemsLocationLevels' })

export type AdminBatchUpdateInventoryItemsLocationLevels =
  typeof AdminBatchUpdateInventoryItemsLocationLevelsSchema.infer

export const AdminBatchInventoryItemsLocationLevelsSchema = type({
  'create?': type(AdminBatchCreateInventoryItemsLocationLevelsSchema)
    .array()
    .describe('The inventory levels to create.'),
  'update?': type(AdminBatchUpdateInventoryItemsLocationLevelsSchema)
    .array()
    .describe('The inventory levels to update.'),
  'delete?': type(type('string').describe('The ID of the inventory level to delete.'))
    .array()
    .describe('The IDs of the inventory levels to delete.'),
  'force?': type('boolean').describe(
    'Whether to delete specified inventory levels even if they have a non-zero stocked quantity.',
  ),
})
  .describe('The inventory levels to manage.')
  .configure({ ref: 'AdminBatchInventoryItemsLocationLevels' })

export type AdminBatchInventoryItemsLocationLevels =
  typeof AdminBatchInventoryItemsLocationLevelsSchema.infer

export const AdminBatchInventoryItemsLocationLevelsResponseSchema = type({
  'created?': type(AdminInventoryLevelSchema).array().describe('The created inventory levels.'),
  'updated?': type(AdminInventoryLevelSchema).array().describe('The updated inventory levels.'),
  'deleted?': type(type('string').describe('The ID of a deleted inventory level.'))
    .array()
    .describe('The IDs of deleted inventory levels.'),
})
  .describe('The result of managing inventory levels.')
  .configure({ ref: 'AdminBatchInventoryItemsLocationLevelsResponse' })

export type AdminBatchInventoryItemsLocationLevelsResponse =
  typeof AdminBatchInventoryItemsLocationLevelsResponseSchema.infer

export const AdminBatchLinkSchema = type({
  'add?': type(type('string').describe("The entity's ID."))
    .array()
    .describe('The IDs of an entity to add to the other.'),
  'remove?': type(type('string').describe("The entity's ID."))
    .array()
    .describe('The IDs of an entity to remove from the other.'),
})
  .describe('A batch operation to manage the associations between two entities.')
  .configure({ ref: 'AdminBatchLink' })

export type AdminBatchLink = typeof AdminBatchLinkSchema.infer

export const AdminCreateProductOptionSchema = type({
  title: type('string').describe("The product option's title."),
  values: type(type('string').describe('An option value.'))
    .array()
    .describe("The product option's values."),
  'ranks?': type({}).describe(
    "The ranking of the option's values. The keys are the value names and the values are their respective ranks.",
  ),
  'is_exclusive?': type('boolean').describe('Whether the option is exclusive to the product.'),
})
  .describe("The product option's details.")
  .configure({ ref: 'AdminCreateProductOption' })

export type AdminCreateProductOption = typeof AdminCreateProductOptionSchema.infer

export const AdminCreateProductVariantPriceSchema = type({
  currency_code: type('string').describe("The price's currency code."),
  amount: type('number').describe("The price's amount."),
  'min_quantity?': type('number').describe(
    'The minimum quantity that must be available in the cart for this price to apply.',
  ),
  'max_quantity?': type('number').describe(
    'The maximum quantity that must not be surpassed in the cart for this price to apply.',
  ),
  'rules?': type({}).describe("The price's rules."),
})
  .describe("The details of a variant's price.")
  .configure({ ref: 'AdminCreateProductVariantPrice' })

export type AdminCreateProductVariantPrice = typeof AdminCreateProductVariantPriceSchema.infer

export const AdminCreateProductVariantInventoryKitSchema = type({
  inventory_item_id: type('string').describe("The inventory item's ID."),
  required_quantity: type('number').describe(
    'The number of units a single quantity is equivalent to. For example, if a customer orders one quantity of the variant, Medusa checks the availability of the quantity multiplied by the value set for `required_quantity`. When the customer orders the quantity, Medusa reserves the ordered quantity multiplied by the value set for `required_quantity`.',
  ),
})
  .describe("The details of a variant's inventory item.")
  .configure({ ref: 'AdminCreateProductVariantInventoryKit' })

export type AdminCreateProductVariantInventoryKit =
  typeof AdminCreateProductVariantInventoryKitSchema.infer

export const AdminCreateProductVariantSchema = type({
  title: type('string').describe("The variant's title."),
  'sku?': type('string').describe("The variant's SKU."),
  'ean?': type('string').describe("The variant's EAN."),
  'upc?': type('string').describe("The variant's UPC."),
  'barcode?': type('string').describe("The variant's barcode."),
  'hs_code?': type('string').describe("The variant's HS code."),
  'mid_code?': type('string').describe("The variant's MID code."),
  'allow_backorder?': type('boolean').describe(
    "Whether it's allowed to order this variant when it's out of stock.",
  ),
  'manage_inventory?': type('boolean').describe(
    "Whether Medusa manages the variant's inventory quantity. If disabled, the product variant is always considered in stock.",
  ),
  'variant_rank?': type('number').describe(
    'The sorting order of the variant among other variants in the product.',
  ),
  'weight?': type('number').describe("The variant's weight."),
  'length?': type('number').describe("The variant's length."),
  'height?': type('number').describe("The variant's height."),
  'width?': type('number').describe("The variant's width."),
  'origin_country?': type('string').describe("The variant's origin country."),
  'material?': type('string').describe("The variant's material."),
  'metadata?': type({}).describe("The variant's metadata, used to store custom key-value pairs."),
  prices: type(AdminCreateProductVariantPriceSchema).array().describe("The variant's prices."),
  'options?': type({}).describe(
    "The variant's options, where the key is an option's name, and the value is the option's value.",
  ),
  'inventory_items?': type(AdminCreateProductVariantInventoryKitSchema)
    .array()
    .describe("The variant's inventory items to create."),
})
  .describe("The product variant's details.")
  .configure({ ref: 'AdminCreateProductVariant' })

export type AdminCreateProductVariant = typeof AdminCreateProductVariantSchema.infer

export const AdminCreateProductSchema = type({
  title: type('string').describe("The product's title."),
  'subtitle?': type('string').describe("The product's subtitle."),
  'description?': type('string').describe("The product's description."),
  'is_giftcard?': type('boolean').describe('Whether the product is a gift card.'),
  'discountable?': type('boolean').describe('Whether the product is discountable.'),
  'images?': type(
    type({ url: type('string').describe("The image's URL.") }).describe(
      "A product's image details.",
    ),
  )
    .array()
    .describe("The product's images."),
  'thumbnail?': type('string').describe("The URL of the product's thumbnail."),
  'handle?': type('string').describe("The product's handle."),
  'status?': type("'draft' | 'proposed' | 'published' | 'rejected'").describe(
    "The product's status.",
  ),
  'type_id?': type('string').describe('The ID of the type the product belongs to.'),
  'collection_id?': type('string').describe('The ID of the collection the product belongs to.'),
  'categories?': type(
    type({ id: type('string').describe("The category's ID.") }).describe("A category's details."),
  )
    .array()
    .describe('The categories the product belongs to.'),
  'tags?': type(type({ id: type('string').describe("The tag's ID.") }).describe("A tag's details."))
    .array()
    .describe("The product's tags."),
  'options?': type(
    type(AdminCreateProductOptionSchema)
      .or(
        type({
          id: type('string').describe("The option's ID."),
          'value_ids?': type(type('string').describe("The value's ID."))
            .array()
            .describe(
              'The IDs of the option values to associate with the product. This is useful to associate specific values from a global option.',
            ),
        }).describe('Existing global options to associate with the product.'),
      )
      .describe("The product option's details."),
  )
    .array()
    .describe("The product's options."),
  'variants?': type(AdminCreateProductVariantSchema).array().describe("The product's variants."),
  'sales_channels?': type(
    type({ id: type('string').describe("The sales channel's ID.") }).describe(
      "A sales channel's details.",
    ),
  )
    .array()
    .describe('The sales channels the product is available in.'),
  'weight?': type('number').describe("The product's weight."),
  'length?': type('number').describe("The product's length."),
  'height?': type('number').describe("The product's height."),
  'width?': type('number').describe("The product's width."),
  'hs_code?': type('string').describe("The product's HS code."),
  'mid_code?': type('string').describe("The product's MID code."),
  'origin_country?': type('string').describe("The product's origin country."),
  'material?': type('string').describe("The product's material."),
  'metadata?': type({}).describe("The product's metadata, used to store custom key-value pairs."),
  'external_id?': type('string').describe(
    'The ID of the product in an external or third-party system.',
  ),
  'shipping_profile_id?': type('string').describe("The ID of the product's shipping profile."),
})
  .describe("The product's details.")
  .configure({ ref: 'AdminCreateProduct' })

export type AdminCreateProduct = typeof AdminCreateProductSchema.infer

export const AdminUpdateProductVariantSchema = type({
  'title?': type('string').describe("The product variant's title."),
  'sku?': type('string').describe("The product variant's SKU."),
  'ean?': type('string').describe("The product variant's EAN."),
  'upc?': type('string').describe("The product variant's UPC."),
  'barcode?': type('string').describe("The product variant's barcode."),
  'hs_code?': type('string').describe("The product variant's HS code."),
  'mid_code?': type('string').describe("The product variant's MID code."),
  'allow_backorder?': type('boolean').describe(
    "Whether customers can order the variant even if it's not in stock.",
  ),
  'manage_inventory?': type('boolean').describe(
    "Whether the Medusa application manages the variant's inventory. If disabled, the product variant is always considered in stock.",
  ),
  'variant_rank?': type('number').describe("The product variant's rank among its siblings."),
  'weight?': type('number').describe("The product variant's weight."),
  'length?': type('number').describe("The product variant's length."),
  'height?': type('number').describe("The product variant's height."),
  'width?': type('number').describe("The product variant's width."),
  'origin_country?': type('string').describe("The product variant's origin country."),
  'material?': type('string').describe("The product variant's material."),
  'metadata?': type({}).describe(
    "The product variant's metadata, can hold custom key-value pairs.",
  ),
  'prices?': type(AdminCreateProductVariantPriceSchema)
    .array()
    .describe("The product variant's prices."),
  'options?': type({}).describe("The product variant's options."),
})
  .describe('The properties to update of a product variant.')
  .configure({ ref: 'AdminUpdateProductVariant' })

export type AdminUpdateProductVariant = typeof AdminUpdateProductVariantSchema.infer

export const AdminBatchUpdateProductSchema = type({
  'title?': type('string').describe("The product's title."),
  'subtitle?': type('string').describe("The product's subtitle."),
  'description?': type('string').describe("The product's description."),
  'is_giftcard?': type('boolean').describe('Whether the product is a gift card.'),
  'discountable?': type('boolean').describe('Whether discounts can be applied on the product.'),
  'images?': type(
    type({
      url: type('string').describe("The image's URL."),
      'id?': type('string').describe("The image's ID."),
    }).describe("The image's details."),
  )
    .array()
    .describe("The product's images."),
  'thumbnail?': type('string').describe("The product's thumbnail URL."),
  'handle?': type('string').describe("The product's unique handle."),
  'status?': type("'draft' | 'proposed' | 'published' | 'rejected'").describe(
    "The product's status.",
  ),
  'type_id?': type('string').describe("The ID of the product's type."),
  'collection_id?': type('string').describe("The ID of the product's collection."),
  'categories?': type(
    type({ id: type('string').describe("The category's ID.") }).describe("The product's category."),
  )
    .array()
    .describe("The product's categories."),
  'tags?': type(
    type({ id: type('string').describe("The tag's ID.") }).describe("The product's tag."),
  )
    .array()
    .describe("The product's tags."),
  'variants?': type(type(AdminCreateProductVariantSchema).or(AdminUpdateProductVariantSchema))
    .array()
    .describe(
      "The product's variants. This replaces the product's full variant list, so existing variants that aren't included are deleted. Pass a variant's `id` to update it, or omit the `id` to create a new variant.",
    ),
  'sales_channels?': type(
    type({ id: type('string').describe("The sales channel's ID.") }).describe(
      "The sales channel's details.",
    ),
  )
    .array()
    .describe('The sales channels that the product is available in.'),
  'weight?': type('number').describe("The product's weight."),
  'length?': type('number').describe("The product's length."),
  'height?': type('number').describe("The product's height."),
  'width?': type('number').describe("The product's width."),
  'hs_code?': type('string').describe("The product's HS code."),
  'mid_code?': type('string').describe("The product's MID code."),
  'origin_country?': type('string').describe("The product's origin country."),
  'material?': type('string').describe("The product's material."),
  'metadata?': type({}).describe("The product's metadata, can hold custom key-value pairs."),
  'external_id?': type('string').describe(
    'The ID of the product in an external or third-party system.',
  ),
  id: type('string').describe("The product's ID."),
  'shipping_profile_id?': type('string').describe("The ID of the product's shipping profile."),
  'option_ids?': type(type('string').describe("The product option's ID."))
    .array()
    .describe("The ID of the product's options."),
})
  .describe("The product's details.")
  .configure({ ref: 'AdminBatchUpdateProduct' })

export type AdminBatchUpdateProduct = typeof AdminBatchUpdateProductSchema.infer

export const AdminBatchProductRequestSchema = type({
  'create?': type(AdminCreateProductSchema).array().describe('The products to create.'),
  'update?': type(AdminBatchUpdateProductSchema).array().describe('The products to update.'),
  'delete?': type(type('string').describe("A product's ID."))
    .array()
    .describe('The products to delete.'),
})
  .describe('The products to create, update, or delete.')
  .configure({ ref: 'AdminBatchProductRequest' })

export type AdminBatchProductRequest = typeof AdminBatchProductRequestSchema.infer

export const AdminBatchProductResponseSchema = type({
  created: type(AdminProductSchema).array().describe('The created products'),
  updated: type(AdminProductSchema).array().describe('The updated products.'),
  deleted: type({
    ids: type(type('string').describe('The ID of a deleted product.'))
      .array()
      .describe('The IDs of deleted products.'),
    object: type('string').describe('The name of the deleted objects.'),
    deleted: type('boolean').describe('Whether the products were deleted.'),
  }).describe("The deleted products' details."),
})
  .describe('The details of the products created, updated, or deleted.')
  .configure({ ref: 'AdminBatchProductResponse' })

export type AdminBatchProductResponse = typeof AdminBatchProductResponseSchema.infer

export const AdminUpdateProductVariantPriceSchema = type({
  'currency_code?': type('string').describe("The price's currency code."),
  'amount?': type('number').describe("The price's amount."),
  'min_quantity?': type('number').describe(
    'The minimum quantity that must be available in the cart for this price to apply.',
  ),
  'max_quantity?': type('number').describe(
    'The maximum quantity that must not be surpassed in the cart for this price to apply.',
  ),
  'rules?': type({}).describe("The price's rules."),
  'id?': type('string').describe("The price's ID."),
})
  .describe("The details of a variant's price.")
  .configure({ ref: 'AdminUpdateProductVariantPrice' })

export type AdminUpdateProductVariantPrice = typeof AdminUpdateProductVariantPriceSchema.infer

export const AdminBatchUpdateProductVariantSchema = type({
  'title?': type('string').describe("The product variant's title."),
  'sku?': type('string').describe("The product variant's SKU."),
  'ean?': type('string').describe("The product variant's EAN."),
  'upc?': type('string').describe("The product variant's UPC."),
  'barcode?': type('string').describe("The product variant's barcode."),
  'hs_code?': type('string').describe("The product variant's HS code."),
  'mid_code?': type('string').describe("The product variant's MID code."),
  'allow_backorder?': type('boolean').describe(
    "Whether customers can order the variant even if it's not in stock.",
  ),
  'manage_inventory?': type('boolean').describe(
    "Whether the Medusa application manages the variant's inventory. If disabled, the product variant is always considered in stock.",
  ),
  'variant_rank?': type('number').describe("The product variant's rank among its siblings."),
  'weight?': type('number').describe("The product variant's weight."),
  'length?': type('number').describe("The product variant's length."),
  'height?': type('number').describe("The product variant's height."),
  'width?': type('number').describe("The product variant's width."),
  'origin_country?': type('string').describe("The product variant's origin country."),
  'material?': type('string').describe("The product variant's material."),
  'metadata?': type({}).describe(
    "The product variant's metadata, can hold custom key-value pairs.",
  ),
  'prices?': type(AdminUpdateProductVariantPriceSchema)
    .array()
    .describe("The product variant's prices."),
  'options?': type({}).describe("The product variant's options."),
  id: type('string').describe("The update's ID."),
  'thumbnail?': type('string').describe("The variant's thumbnail."),
})
  .describe('The properties to update of a product variant.')
  .configure({ ref: 'AdminBatchUpdateProductVariant' })

export type AdminBatchUpdateProductVariant = typeof AdminBatchUpdateProductVariantSchema.infer

export const AdminBatchProductVariantRequestSchema = type({
  'create?': type(AdminCreateProductVariantSchema)
    .array()
    .describe('The product variants to create.'),
  'update?': type(AdminBatchUpdateProductVariantSchema)
    .array()
    .describe('The product variants to update.'),
  'delete?': type(type('string').describe("A product variant's ID."))
    .array()
    .describe('The product variants to delete.'),
})
  .describe('The product variants to create, update, or delete.')
  .configure({ ref: 'AdminBatchProductVariantRequest' })

export type AdminBatchProductVariantRequest = typeof AdminBatchProductVariantRequestSchema.infer

export const AdminBatchProductVariantResponseSchema = type({
  created: type(AdminProductVariantSchema).array().describe('The created product variants.'),
  updated: type(AdminProductVariantSchema).array().describe('The updated product variants.'),
  deleted: type({
    ids: type(type('string').describe('The ID of a deleted variant.'))
      .array()
      .describe('The IDs of the deleted product variants.'),
    object: type('string').describe('The name of the deleted objects.'),
    deleted: type('boolean').describe('Whether the product variants were deleted.'),
  }).describe('The details of the deleted product variants.'),
})
  .describe('The details of the product variants created, updated, or deleted.')
  .configure({ ref: 'AdminBatchProductVariantResponse' })

export type AdminBatchProductVariantResponse = typeof AdminBatchProductVariantResponseSchema.infer

export const AdminPropertyLabelSchema = type({
  id: type('string').describe("The property label's ID."),
  entity: type('string').describe('The entity the property label belongs to.'),
  property: type('string').describe('The property the label is associated with.'),
  label: type('string').describe('The label for the property.'),
  'description?': type('string').describe("The property label's description."),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the property label was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the property label was last updated.'),
})
  .describe("The property label's details.")
  .configure({ ref: 'AdminPropertyLabel' })

export type AdminPropertyLabel = typeof AdminPropertyLabelSchema.infer

export const AdminBatchPropertyLabelResponseSchema = type({
  created: type(AdminPropertyLabelSchema).array().describe('The created property labels.'),
  updated: type(AdminPropertyLabelSchema).array().describe('The updated property labels.'),
  deleted: type(
    type({
      id: type('string').describe('The ID of the deleted property label.'),
      object: type('string').describe('The type of the deleted object.'),
      deleted: type('boolean').describe('Indicates if the property label was deleted.'),
    }).describe('Details of a deleted property label.'),
  )
    .array()
    .describe('The deleted property labels.'),
})
  .describe('The response of managing property labels.')
  .configure({ ref: 'AdminBatchPropertyLabelResponse' })

export type AdminBatchPropertyLabelResponse = typeof AdminBatchPropertyLabelResponseSchema.infer

export const AdminBatchPropertyLabelsSchema = type({
  'create?': type(
    type({
      entity: type('string').describe('The name of the entity the property label belongs to.'),
      property: type('string').describe('The property the label is for.'),
      label: type('string').describe('The label to use for the property.'),
      'description?': type('string').describe('The description of the property label.'),
    }).describe('The details of a property label to create.'),
  )
    .array()
    .describe('The property labels to create.'),
  'update?': type(
    type({
      id: type('string').describe('The ID of the property label to update.'),
      'label?': type('string').describe('The updated label of the property label.'),
      'description?': type('string').describe('The updated description of the property label.'),
    }).describe('The details of a property label to update.'),
  )
    .array()
    .describe('The property labels to update.'),
  'delete?': type(type('string').describe('The ID of the property label to delete.'))
    .array()
    .describe('The property labels to delete.'),
})
  .describe('The property labels to manage.')
  .configure({ ref: 'AdminBatchPropertyLabels' })

export type AdminBatchPropertyLabels = typeof AdminBatchPropertyLabelsSchema.infer

export const AdminCreateTranslationSettingsSchema = type({
  entity_type: type('string').describe('The entity type to create the translation settings for.'),
  fields: type(type('string').describe('A field to support translations for.'))
    .array()
    .describe('The fields to support translations for.'),
  'is_active?': type('boolean').describe(
    'Whether translations are active for the given entity type.',
  ),
})
  .describe('The translation settings to create.')
  .configure({ ref: 'AdminCreateTranslationSettings' })

export type AdminCreateTranslationSettings = typeof AdminCreateTranslationSettingsSchema.infer

export const AdminUpdateTranslationSettingsSchema = type({
  id: type('string').describe('The ID of the translation settings to update.'),
  'entity_type?': type('string').describe(
    'The entity type to update the translation settings for.',
  ),
  'fields?': type(type('string').describe('A field to update translations for.'))
    .array()
    .describe('The fields to update translations for.'),
  'is_active?': type('boolean').describe(
    'Whether translations are active for the given entity type.',
  ),
})
  .describe('The translation settings to update.')
  .configure({ ref: 'AdminUpdateTranslationSettings' })

export type AdminUpdateTranslationSettings = typeof AdminUpdateTranslationSettingsSchema.infer

export const AdminBatchTranslationSettingsSchema = type({
  'create?': type(AdminCreateTranslationSettingsSchema)
    .array()
    .describe('The translation settings to create.'),
  'update?': type(AdminUpdateTranslationSettingsSchema)
    .array()
    .describe('The translation settings to update.'),
  'delete?': type(type('string').describe('The IDs of the translation settings to delete.'))
    .array()
    .describe('The translation settings to delete.'),
})
  .describe('The translation settings to create, update, or delete in batch.')
  .configure({ ref: 'AdminBatchTranslationSettings' })

export type AdminBatchTranslationSettings = typeof AdminBatchTranslationSettingsSchema.infer

export const AdminTranslationSettingsSchema = type({
  id: type('string').describe('The ID of the translation settings.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the translation settings was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the translation settings was updated.'),
  deleted_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the translation settings was deleted.'),
  entity_type: type('string').describe('The entity type the translation settings are for.'),
  fields: type(type('string').describe('A field supported for translations.'))
    .array()
    .describe('The fields supported for translations.'),
  is_active: type('boolean').describe('Whether translations are active for the given entity type.'),
})
  .describe('The translation settings details.')
  .configure({ ref: 'AdminTranslationSettings' })

export type AdminTranslationSettings = typeof AdminTranslationSettingsSchema.infer

export const AdminBatchTranslationSettingsResponseSchema = type({
  created: type(AdminTranslationSettingsSchema)
    .array()
    .describe('The created translation settings.'),
  updated: type(AdminTranslationSettingsSchema)
    .array()
    .describe('The updated translation settings.'),
  deleted: type({
    ids: type(type('string').describe('The ID of a deleted translation settings.'))
      .array()
      .describe('The IDs of the deleted translation settings.'),
    object: type('string').describe('The type of object deleted.'),
    deleted: type('boolean').describe('Whether the deletion was successful.'),
  }).describe('The deletion result.'),
})
  .describe('The result of managing the translation settings in batch.')
  .configure({ ref: 'AdminBatchTranslationSettingsResponse' })

export type AdminBatchTranslationSettingsResponse =
  typeof AdminBatchTranslationSettingsResponseSchema.infer

export const AdminBatchUpdateVariantInventoryItemSchema = type({
  required_quantity: type('number').describe(
    'The number of units a single quantity is equivalent to. For example, if a customer orders one quantity of the variant, Medusa checks the availability of the quantity multiplied by the value set for `required_quantity`. When the customer orders the quantity, Medusa reserves the ordered quantity multiplied by the value set for `required_quantity`.',
  ),
  inventory_item_id: type('string').describe(
    'The ID of the inventory item the variant is associated with.',
  ),
  variant_id: type('string').describe('The ID of the variant.'),
})
  .describe("Update a product variant's association with an inventory item.")
  .configure({ ref: 'AdminBatchUpdateVariantInventoryItem' })

export type AdminBatchUpdateVariantInventoryItem =
  typeof AdminBatchUpdateVariantInventoryItemSchema.infer

export const AdminBatchVariantImagesRequestSchema = type({
  'add?': type(type('string').describe('The ID of the image to add.'))
    .array()
    .describe('The IDs of product images to add to the variant.'),
  'remove?': type(type('string').describe('The ID of the image to remove.'))
    .array()
    .describe('The IDs of product images to remove from the variant.'),
})
  .describe('Details of the associations between images and a product variant to manage.')
  .configure({ ref: 'AdminBatchVariantImagesRequest' })

export type AdminBatchVariantImagesRequest = typeof AdminBatchVariantImagesRequestSchema.infer

export const AdminBatchVariantImagesResponseSchema = type({
  added: type(type('string').describe('The ID of the image added.'))
    .array()
    .describe('The IDs of product images added to the variant.'),
  removed: type(type('string').describe('The ID of the image removed.'))
    .array()
    .describe('The IDs of product images removed from the variant.'),
})
  .describe('Result of managing the associations between images and a product variant.')
  .configure({ ref: 'AdminBatchVariantImagesResponse' })

export type AdminBatchVariantImagesResponse = typeof AdminBatchVariantImagesResponseSchema.infer

export const AdminBatchVariantInventoryItemsSchema = type({
  'create?': type(AdminBatchCreateVariantInventoryItemSchema)
    .array()
    .describe('The associations to create between product variants and inventory items.'),
  'update?': type(AdminBatchUpdateVariantInventoryItemSchema)
    .array()
    .describe('The product variants to update their association with inventory items.'),
  'delete?': type(AdminBatchDeleteVariantInventoryItemSchema)
    .array()
    .describe('The product variants to delete their association with inventory items.'),
})
  .describe('The product variant inventories to manage.')
  .configure({ ref: 'AdminBatchVariantInventoryItems' })

export type AdminBatchVariantInventoryItems = typeof AdminBatchVariantInventoryItemsSchema.infer

export const AdminCampaignSchema = type({
  id: type('string').describe("The campaign's ID."),
  name: type('string').describe("The campaign's name."),
  description: type('string').describe("The campaign's description."),
  currency: type('string').describe("The campaign's currency."),
  campaign_identifier: type('string').describe("The campaign's identifier."),
  starts_at: type('string').describe('The date and time that the campaign starts.'),
  ends_at: type('string').describe('The date and time that the campaign ends.'),
  budget: type({
    id: type('string').describe("The budget's ID."),
    type: type("'spend' | 'usage'").describe(
      "The budget's type. `spend` means the limit is set on the total amount discounted by the campaign's promotions; `usage` means the limit is set on the total number of times the campaign's promotions can be used.\n",
    ),
    currency_code: type('string').describe("The budget's currency code."),
    limit: type('number').describe("The budget's limit."),
    used: type('number').describe(
      "How much of the budget has been used. If the limit is `spend`, this property holds the total amount discounted so far. If the limit is `usage`, it holds the number of times the campaign's promotions have been used so far.\n",
    ),
    attribute: type('string').describe('The cart attribute to limit the budget by.'),
  }).describe("The campaign's budget."),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the campaign was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the campaign was updated.'),
  deleted_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the campaign was deleted.'),
})
  .describe("The campaign's details.")
  .configure({ ref: 'AdminCampaign' })

export type AdminCampaign = typeof AdminCampaignSchema.infer

export const AdminCampaignResponseSchema = type({ campaign: AdminCampaignSchema })
  .describe("The campaign's details.")
  .configure({ ref: 'AdminCampaignResponse' })

export type AdminCampaignResponse = typeof AdminCampaignResponseSchema.infer

export const AdminCapturePaymentSchema = type({
  'amount?': type('number').describe('The amount to capture.'),
})
  .describe("The payment's details.")
  .configure({ ref: 'AdminCapturePayment' })

export type AdminCapturePayment = typeof AdminCapturePaymentSchema.infer

export const BaseClaimItemSchema = type({
  id: type('string').describe("The claim item's ID."),
  claim_id: type('string').describe('The ID of the claim this item belongs to.'),
  order_id: type('string').describe('The ID of the order this item belongs to.'),
  item_id: type('string').describe('The ID of the item in the order.'),
  quantity: type('number').describe('The quantity claimed.'),
  reason: type("'missing_item' | 'wrong_item' | 'production_failure' | 'other'").describe(
    "The claim's reason.",
  ),
  raw_quantity: type({
    value: type(type('string').describe("The raw quantity's value.")).or(
      type('number').describe("The raw quantity's value."),
    ),
  }).describe('The quantity claimed.'),
  'metadata?': type({}).describe("The item's metadata, can hold custom key-value pairs."),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the claim was created.'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the claim was updated.'),
  'item?': AdminOrderLineItemSchema,
})
  .describe("The claim item's details.")
  .configure({ ref: 'BaseClaimItem' })

export type BaseClaimItem = typeof BaseClaimItemSchema.infer

export const AdminReturnItemSchema = type({
  id: type('string').describe("The return item's ID."),
  quantity: type('number').describe("The return item's quantity."),
  received_quantity: type('number').describe(
    'The received quantity of the item. This quantity is added to the stocked inventory quantity of the item.',
  ),
  damaged_quantity: type('number').describe(
    "The received damaged quantity of the item, which isn't added to the stocked inventory quantity of the item.",
  ),
  'reason_id?': type('string').describe('The ID of the return reason associated with the item.'),
  'note?': type('string').describe('A note about why the item was returned.'),
  item_id: type('string').describe('The ID of the associated order item.'),
  return_id: type('string').describe('The ID of the return this return item belongs to.'),
  'metadata?': type({}).describe("The return item's metadata, can hold custom key-value pairs."),
})
  .describe("The return item's details.")
  .configure({ ref: 'AdminReturnItem' })

export type AdminReturnItem = typeof AdminReturnItemSchema.infer

export const AdminReturnSchema = type({
  id: type('string').describe("The return's ID."),
  'status?': type("'canceled' | 'requested' | 'received' | 'partially_received'").describe(
    "The return's status.",
  ),
  'refund_amount?': type('number').describe('The amount refunded by this return.'),
  order_id: type('string').describe('The ID of the associated order.'),
  items: type(AdminReturnItemSchema).array().describe("The return's items."),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the return was created.'),
  canceled_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the return was canceled.'),
  'exchange_id?': type('string').describe("The return's exchange id."),
  'location_id?': type('string').describe("The return's location id."),
  'claim_id?': type('string').describe("The return's claim id."),
  order_version: type('number').describe("The return's order version."),
  display_id: type('number').describe("The return's display id."),
  'no_notification?': type('boolean').describe(
    "Whether the customer should receive notifications about the return's updates.",
  ),
  received_at: type('string').describe('The date the return was received.'),
  created_by: type('string').describe('The ID of the user that created the return.'),
  requested_at: type('string').describe('The date the return was requested.'),
})
  .describe("The return's details.")
  .configure({ ref: 'AdminReturn' })

export type AdminReturn = typeof AdminReturnSchema.infer

export const AdminClaimSchema = type({
  id: type('string').describe("The claim's ID."),
  order_id: type('string').describe('The ID of the order associated with the claim.'),
  claim_items: type(BaseClaimItemSchema)
    .array()
    .describe('The order items targetted by the claim.'),
  additional_items: type(BaseClaimItemSchema)
    .array()
    .describe('The outbound or new items of the claim.'),
  return: AdminReturnSchema,
  'return_id?': type('string').describe('The ID of the associated return.'),
  'no_notification?': type('boolean').describe(
    'Whether the customer should be notified about changes in the claim.',
  ),
  'refund_amount?': type('number').describe('The amount to be refunded.'),
  display_id: type('number').describe("The claim's display ID."),
  'shipping_methods?': type(AdminOrderShippingMethodSchema)
    .array()
    .describe("The claim's shipping methods."),
  'transactions?': type(BaseOrderTransactionSchema).array().describe("The claim's transactions."),
  'metadata?': type({}).describe("The claim's metadata, used to store custom key-value pairs."),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe("The claim's creation date."),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe("The claim's update date."),
  order: AdminOrderSchema,
  type: type("'replace' | 'refund'").describe("The claim's type."),
  order_version: type('string').describe('The version of the order when the claim is applied.'),
  'created_by?': type('string').describe('The ID of the user that created the claim.'),
  canceled_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the claim was canceled.'),
  'deleted_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the claim was deleted.'),
})
  .describe("The claim's details.")
  .configure({ ref: 'AdminClaim' })

export type AdminClaim = typeof AdminClaimSchema.infer

export const AdminClaimAddOutboundShippingSchema = type({
  shipping_option_id: type('string').describe('The ID of the associated shipping option.'),
  'custom_amount?': type('number').describe('Set a custom price for the shipping method.'),
  'description?': type('string').describe("The shipping method's description."),
  'internal_note?': type('string').describe('A note only viewed by admin users.'),
  'metadata?': type({}).describe("The claim's metadata, can hold custom key-value pairs."),
})
  .describe('The details of the shipping method used to ship outbound items.')
  .configure({ ref: 'AdminClaimAddOutboundShipping' })

export type AdminClaimAddOutboundShipping = typeof AdminClaimAddOutboundShippingSchema.infer

export const AdminClaimDeleteResponseSchema = type({
  id: type('string').describe("The claim's ID."),
  object: type('string').describe('The name of the deleted object.'),
  deleted: type('boolean').describe('Whether the claim was deleted.'),
})
  .describe('The details of the deleted claim.')
  .configure({ ref: 'AdminClaimDeleteResponse' })

export type AdminClaimDeleteResponse = typeof AdminClaimDeleteResponseSchema.infer

export const AdminClaimListResponseSchema = type({
  limit: type('number').describe('The maximum number of items returned.'),
  offset: type('number').describe(
    'The number of items skipped before retrieving the returned items.',
  ),
  count: type('number').describe('The total number of items.'),
  claims: type(AdminClaimSchema).array().describe('The list of claims.'),
  'estimate_count?': type('number').describe(
    'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
  ),
})
  .describe('The paginated list of claims.')
  .configure({ ref: 'AdminClaimListResponse' })

export type AdminClaimListResponse = typeof AdminClaimListResponseSchema.infer

export const OrderAddressSchema = type({
  id: type('string').describe("The address's ID."),
  'customer_id?': type('string').describe('The ID of the customer the address belongs to.'),
  'first_name?': type('string').describe("The address's first name."),
  'last_name?': type('string').describe("The address's last name."),
  'phone?': type('string').describe("The address's phone."),
  'company?': type('string').describe("The address's company."),
  'address_1?': type('string').describe("The address's first line."),
  'address_2?': type('string').describe("The address's second line."),
  'city?': type('string').describe("The address's city."),
  'country_code?': type('string').describe("The address's country code."),
  'province?': type('string').describe("The address's lower-case ISO 3166-2 province code."),
  'postal_code?': type('string').describe("The address's postal code."),
  'metadata?': type({}).describe("The address's metadata, can hold custom key-value pairs."),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the address was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the address was updated.'),
})
  .describe("The address's details.")
  .configure({ ref: 'OrderAddress' })

export type OrderAddress = typeof OrderAddressSchema.infer

export const OrderLineItemTaxLineSchema = type({
  item: type({}),
  item_id: type('string').describe('The ID of the line item that the tax line belongs to.'),
  total: type('number').describe("The item's total including taxes and promotions."),
  subtotal: type('number').describe("The item's total excluding taxes, including promotions."),
  id: type('string').describe("The tax line's ID."),
  'description?': type('string').describe("The tax line's description."),
  'tax_rate_id?': type('string').describe('The ID of the applied tax rate.'),
  code: type('string').describe('The code that the tax rate is identified by.'),
  rate: type('number').describe('The rate to charge.'),
  'provider_id?': type('string').describe(
    'The ID of the tax provider used to calculate the tax lines.',
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the tax line was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the tax line was updated.'),
  'data?': type({}).describe("The tax line's data."),
  'metadata?': type({}).describe("The tax line's metadata, can hold custom key-value pairs."),
})
  .describe("The line item tax line's details.")
  .configure({ ref: 'OrderLineItemTaxLine' })

export type OrderLineItemTaxLine = typeof OrderLineItemTaxLineSchema.infer

export const OrderLineItemAdjustmentSchema = type({
  item: type({}),
  item_id: type('string').describe('The ID of the item this adjustment is for.'),
  id: type('string').describe("The adjustment's ID."),
  'code?': type('string').describe("The adjustment's code."),
  amount: type('number').describe("The adjustment's amount."),
  order_id: type('string').describe('The ID of the associated order.'),
  'description?': type('string').describe("The adjustment's description."),
  'promotion_id?': type('string').describe('The ID of the promotion applied by this adjustment.'),
  'provider_id?': type('string').describe("The adjustment's provider ID."),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the adjustment was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the adjustment was updated.'),
  version: type('number').describe("The adjustment's version."),
})
  .describe("The line item adjustment's details.")
  .configure({ ref: 'OrderLineItemAdjustment' })

export type OrderLineItemAdjustment = typeof OrderLineItemAdjustmentSchema.infer

export const OrderItemSchema = type({
  id: type('string').describe("The item's ID."),
  item_id: type('string').describe('The ID of the associated line item.'),
  item: type({}),
  quantity: type('number').describe("The item's quantity."),
  fulfilled_quantity: type('number').describe("The item's fulfilled quantity."),
  delivered_quantity: type('number').describe("The item's delivered quantity."),
  shipped_quantity: type('number').describe("The item's shipped quantity."),
  return_requested_quantity: type('number').describe(
    "The item's quantity that's requested to be returned.",
  ),
  return_received_quantity: type('number').describe(
    "The item's quantity that's received through a return.",
  ),
  return_dismissed_quantity: type('number').describe(
    "The item's quantity that's returned but dismissed because it's damaged.",
  ),
  written_off_quantity: type('number').describe(
    "The item's quantity that's removed due to an order change.",
  ),
  metadata: type({}).describe("The item's metadata, can hold custom key-value pairs."),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the item was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the item was updated.'),
})
  .describe("The order item's detail.")
  .configure({ ref: 'OrderItem' })

export type OrderItem = typeof OrderItemSchema.infer

export const OrderLineItemSchema = type({
  id: type('string').describe("The item's ID."),
  title: type('string').describe("The item's title."),
  'subtitle?': type('string').describe("The item's subtitle."),
  'thumbnail?': type('string').describe("The item's thumbnail URL."),
  'variant_id?': type('string').describe('The ID of the associated variant.'),
  'product_id?': type('string').describe('The ID of the associated product.'),
  'product_title?': type('string').describe("The item's product title."),
  'product_description?': type('string').describe("The item's product description."),
  'product_subtitle?': type('string').describe("The item's product subtitle."),
  'product_type?': type('string').describe("The ID of the associated product's type."),
  'product_collection?': type('string').describe("The ID of the associated product's collection."),
  'product_handle?': type('string').describe("The item's product handle."),
  'variant_sku?': type('string').describe("The item's variant SKU."),
  'variant_barcode?': type('string').describe("The item's variant barcode."),
  'variant_title?': type('string').describe("The item's variant title."),
  'variant_option_values?': type({}).describe(
    "The associated variant's values for the associated product's options.",
  ),
  requires_shipping: type('boolean').describe('Whether the item requires shipping.'),
  is_discountable: type('boolean').describe('Whether the item is discountable.'),
  is_tax_inclusive: type('boolean').describe("Whether the item's price includes taxes."),
  'compare_at_unit_price?': type('number').describe(
    'The original price of the item before a promotion or sale.',
  ),
  unit_price: type('number').describe("The item's price for a single quantity."),
  quantity: type('number').describe("The item's quantity."),
  'tax_lines?': type(OrderLineItemTaxLineSchema).array().describe("The item's tax lines."),
  'adjustments?': type(OrderLineItemAdjustmentSchema).array().describe("The item's adjustments."),
  detail: OrderItemSchema,
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the item was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the item was updated.'),
  'metadata?': type({}).describe("The item's metadata, can hold custom key-value pairs."),
  original_total: type('number').describe("The item's total including taxes and promotions."),
  original_subtotal: type('number').describe(
    "The item's total excluding taxes, including promotions.",
  ),
  original_tax_total: type('number').describe('The total taxes of the item excluding promotions.'),
  item_total: type('number').describe(
    "The item's total for a single quantity, including taxes and promotions.",
  ),
  item_subtotal: type('number').describe(
    "The item's total for a single quantity, excluding taxes and including promotions.",
  ),
  item_tax_total: type('number').describe(
    'The total taxes of a single quantity of the item, including promotions.',
  ),
  total: type('number').describe("The item's total including taxes and promotions."),
  subtotal: type('number').describe("The item's total excluding taxes, including promotions."),
  tax_total: type('number').describe('The total taxes of the item, including promotions.'),
  discount_total: type('number').describe("The item's discount total."),
  discount_tax_total: type('number').describe('The total taxes on the discounted amount.'),
  refundable_total: type('number').describe('The total amount of the item that can be refunded.'),
  refundable_total_per_unit: type('number').describe(
    'The total amount that can be refunded of a single quantity of the item.',
  ),
  'product_type_id?': type('string').describe("The ID of the associated product's type."),
  is_giftcard: type('boolean').describe('Whether the item is a gift card.'),
  'line_item_metadata?': type({}).describe("Custom key-value pairs on the order's line items."),
  is_custom_price: type('boolean').describe(
    "Indicates whether the line item's unit price is a custom price.",
  ),
})
  .describe("The order line item's details.")
  .configure({ ref: 'OrderLineItem' })

export type OrderLineItem = typeof OrderLineItemSchema.infer

export const OrderShippingMethodTaxLineSchema = type({
  shipping_method: type({}),
  shipping_method_id: type('string').describe(
    'The ID of the shipping method that this tax line is for.',
  ),
  total: type('number').describe("The shipping method's total including taxes and promotions."),
  subtotal: type('number').describe(
    "The shipping method's total excluding taxes, including promotions.",
  ),
  id: type('string').describe("The tax line's ID."),
  'description?': type('string').describe("The tax line's description."),
  'tax_rate_id?': type('string').describe('The ID of the applied tax rate.'),
  code: type('string').describe('The code that the tax rate is identified by.'),
  rate: type('number').describe('The rate to charge.'),
  'provider_id?': type('string').describe('The ID of the tax provider used to calculate taxes.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the tax line was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the tax line was updated.'),
  'data?': type({}).describe("The tax line's data."),
  'metadata?': type({}).describe("The tax line's metadata. Can hold custom key-value pairs."),
})
  .describe("The shipping method tax line's details.")
  .configure({ ref: 'OrderShippingMethodTaxLine' })

export type OrderShippingMethodTaxLine = typeof OrderShippingMethodTaxLineSchema.infer

export const OrderShippingMethodAdjustmentSchema = type({
  shipping_method: type({}),
  shipping_method_id: type('string').describe(
    'The ID of the shipping method this adjustment is for.',
  ),
  id: type('string').describe("The adjustment's ID."),
  'code?': type('string').describe("The adjustment's code."),
  amount: type('number').describe("The adjustment's amount."),
  order_id: type('string').describe('The ID of the associated order.'),
  'description?': type('string').describe("The adjustment's description."),
  'promotion_id?': type('string').describe('The ID of the promotion this adjustment applies.'),
  'provider_id?': type('string').describe("The adjustment's provider ID."),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the adjustment was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the adjustment was updated.'),
  version: type('number').describe("The adjustment's version."),
})
  .describe("The shipping method adjustment's details.")
  .configure({ ref: 'OrderShippingMethodAdjustment' })

export type OrderShippingMethodAdjustment = typeof OrderShippingMethodAdjustmentSchema.infer

export const OrderShippingMethodSchema = type({
  id: type('string').describe("The shipping method's ID."),
  order_id: type('string').describe('The ID of the order that the shipping method belongs to.'),
  name: type('string').describe("The shipping method's name."),
  'description?': type('string').describe("The shipping method's description."),
  amount: type('number').describe("The shipping method's amount."),
  is_tax_inclusive: type('boolean').describe(
    "Whether the shipping method's amount includes taxes.",
  ),
  'shipping_option_id?': type('string').describe(
    'The ID of the shipping option this method was created from.',
  ),
  'data?': type({}).describe(
    "The shipping method's data, useful for the fulfillment provider handling the fulfillment.",
  ),
  'metadata?': type({}).describe(
    "The shipping method's metadata, can hold custom key-value pairs.",
  ),
  'tax_lines?': type(OrderShippingMethodTaxLineSchema)
    .array()
    .describe("The shipping method's tax lines."),
  'adjustments?': type(OrderShippingMethodAdjustmentSchema)
    .array()
    .describe("The shipping method's adjustments."),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the shipping method was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the shipping method was updated.'),
  original_total: type('number').describe(
    "The shipping method's total including taxes, excluding promotions.",
  ),
  original_subtotal: type('number').describe(
    "The shipping method's subtotal excluding taxes, including promotions.",
  ),
  original_tax_total: type('number').describe(
    'The total taxes of the shipping method excluding promotions.',
  ),
  total: type('number').describe("The shipping method's total including taxes and promotions."),
  subtotal: type('number').describe(
    "The shipping method's total excluding taxes, including promotions.",
  ),
  tax_total: type('number').describe(
    'The total taxes of the shipping method, including promotions.',
  ),
  discount_total: type('number').describe("The shipping method's discount total."),
  discount_tax_total: type('number').describe('The total taxes of the discount amount.'),
  is_custom_amount: type('boolean').describe(
    'Whether the shipping method price is custom amount or not.',
  ),
})
  .describe("The shipping method's details.")
  .configure({ ref: 'OrderShippingMethod' })

export type OrderShippingMethod = typeof OrderShippingMethodSchema.infer

export const OrderTransactionSchema = type({
  id: type('string').describe("The transaction's ID."),
  order_id: type('string').describe('The ID of the order this transaction belongs to.'),
  amount: type('number').describe("The transaction's amount."),
  currency_code: type('string').describe("The transaction's currency code."),
  reference: type("'capture' | 'refund'").describe(
    'The name of a table that this transaction references. If this transaction is for captured payment, its value is `capture`. If this transaction is for refunded payment, its value is `refund`.',
  ),
  reference_id: type('string').describe('The ID of the referenced record in the referenced table.'),
  metadata: type({}).describe("The transaction's metadata, can hold custom key-value pairs."),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date that the transaction was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date that the transaction was updated.'),
  order: type({}),
  version: type('number').describe('The order version that the transaction belongs to.'),
})
  .describe("The transaction's details.")
  .configure({ ref: 'OrderTransaction' })

export type OrderTransaction = typeof OrderTransactionSchema.infer

export const OrderSchema = type({
  id: type('string').describe("The order's ID."),
  version: type('number').describe("The order's version."),
  'order_change?': type({}),
  status: type(
    "'canceled' | 'requires_action' | 'pending' | 'completed' | 'draft' | 'archived'",
  ).describe("The order's status."),
  'region_id?': type('string').describe('The ID of the region the order belongs to.'),
  'customer_id?': type('string').describe('The ID of the customer that placed the order.'),
  'sales_channel_id?': type('string').describe(
    'The ID of the sales channel the order was placed in.',
  ),
  'email?': type('string.email').describe('The email of the customer that placed the order.'),
  currency_code: type('string').describe("The order's currency code."),
  'shipping_address?': OrderAddressSchema,
  'billing_address?': OrderAddressSchema,
  'items?': type(OrderLineItemSchema).array().describe("The order's items."),
  'shipping_methods?': type(OrderShippingMethodSchema)
    .array()
    .describe("The order's shipping methods."),
  'transactions?': type(OrderTransactionSchema).array().describe("The order's transactions."),
  'summary?': type({
    pending_difference: type('number').describe('The remaining amount to be paid or refunded.'),
    current_order_total: type('number').describe("The order's current total."),
    original_order_total: type('number').describe("The order's total before any changes."),
    transaction_total: type('number').describe(
      'The total of the transactions (payments and refunds) made on the order.',
    ),
    paid_total: type('number').describe('The total paid amount.'),
    refunded_total: type('number').describe('The total refunded amount.'),
    credit_line_total: type('number').describe('The total credit line amount.'),
    accounting_total: type('number').describe('The total amount for accounting purposes.'),
    raw_pending_difference: type({}).describe("The summary's raw pending difference."),
    raw_current_order_total: type({}).describe("The summary's raw current order total."),
    raw_original_order_total: type({}).describe("The summary's raw original order total."),
    raw_transaction_total: type({}).describe("The summary's raw transaction total."),
    raw_paid_total: type({}).describe("The summary's raw paid total."),
    raw_refunded_total: type({}).describe("The summary's raw refunded total."),
    raw_credit_line_total: type({}).describe("The summary's raw credit line total."),
    raw_accounting_total: type({}).describe("The summary's raw accounting total."),
  }).describe("The order's summary."),
  'metadata?': type({}).describe("The order's metadata, can hold custom key-value pairs."),
  'canceled_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the order was canceled.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the order was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the order was updated.'),
  original_item_total: type('number').describe(
    "The order items' total including taxes, excluding promotions.",
  ),
  original_item_subtotal: type('number').describe(
    "The order items' total excluding taxes, including promotions.",
  ),
  original_item_tax_total: type('number').describe(
    'The taxes total for order items, excluding promotions.',
  ),
  item_total: type('number').describe("The order items' total including taxes and promotions."),
  item_subtotal: type('number').describe(
    "The order items' total excluding taxes, including promotions.",
  ),
  item_tax_total: type('number').describe('The tax total of the order items including promotions.'),
  original_total: type('number').describe(
    "The order's total including taxes, excluding promotions.",
  ),
  original_subtotal: type('number').describe(
    "The order's total excluding taxes, including promotions.",
  ),
  original_tax_total: type('number').describe('The tax total of the order excluding promotions.'),
  total: type('number').describe("The order's total including taxes and promotions."),
  subtotal: type('number').describe("The order's subtotal excluding taxes, including promotions."),
  tax_total: type('number').describe('The tax total of the order including promotions.'),
  discount_subtotal: type('number').describe('The total discount excluding taxes.'),
  discount_total: type('number').describe('The total discount including taxes.'),
  discount_tax_total: type('number').describe('The tax total applied on the discount.'),
  gift_card_total: type('number').describe("The order's gift card total."),
  gift_card_tax_total: type('number').describe("The order's gift card tax total."),
  shipping_total: type('number').describe(
    "The order's shipping total including taxes and promotions.",
  ),
  shipping_subtotal: type('number').describe(
    "The order's shipping total excluding taxes, including promotions.",
  ),
  shipping_tax_total: type('number').describe(
    "The total taxes of the order's shipping including taxes.",
  ),
  original_shipping_total: type('number').describe(
    "The order's shipping total including taxes, excluding promotions.",
  ),
  original_shipping_subtotal: type('number').describe(
    "The order's shipping total excluding taxes, including promotions.",
  ),
  original_shipping_tax_total: type('number').describe(
    "The total taxes of the order's shipping excluding promotions.",
  ),
  display_id: type('number').describe("The order's display ID."),
  'credit_lines?': type(OrderCreditLineSchema)
    .array()
    .describe("The order's credit lines, useful to add additional payment amounts for an order."),
  'is_draft_order?': type('boolean').describe('Whether the order is a draft order.'),
  'deleted_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the order was deleted.'),
  credit_line_total: type('number').describe("The order's credit line total."),
  item_discount_total: type('number').describe(
    "The total discount amount applied on the order's items.",
  ),
  shipping_discount_total: type('number').describe(
    "The total discount amount applied on the order's shipping.",
  ),
  'custom_display_id?': type('string').describe('The custom display ID of the order.'),
  'locale?': type('string').describe(
    "The order's locale in [BCP 47](https://gist.github.com/typpo/b2b828a35e683b9bf8db91b5404f1bd1) format.",
  ),
})
  .describe("The order change's order.")
  .configure({ ref: 'Order' })

export type Order = typeof OrderSchema.infer

export const AdminClaimOrderResponseSchema = type({ order: OrderSchema, claim: AdminClaimSchema })
  .describe("The created claim's details.")
  .configure({ ref: 'AdminClaimOrderResponse' })

export type AdminClaimOrderResponse = typeof AdminClaimOrderResponseSchema.infer

export const BaseExchangeItemSchema = type({
  id: type('string').describe("The item's ID."),
  exchange_id: type('string').describe('The ID of the exchange this item belongs to.'),
  order_id: type('string').describe('The ID of the order this item belongs to.'),
  item_id: type('string').describe('The ID of the item in the order.'),
  quantity: type('number').describe("The item's quantity."),
  'metadata?': type({}).describe("The item's metadata, can hold custom key-value pairs."),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the item was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the item was updated.'),
  'item?': AdminOrderLineItemSchema,
})
  .describe("The item's details.")
  .configure({ ref: 'BaseExchangeItem' })

export type BaseExchangeItem = typeof BaseExchangeItemSchema.infer

export const BaseOrderShippingMethodSchema = type({
  id: type('string').describe("The shipping method's ID."),
  order_id: type('string').describe('The ID of the order the shipping method belongs to.'),
  name: type('string').describe("The shipping method's name."),
  'description?': type('string').describe("The shipping method's description."),
  amount: type('number').describe("The shipping method's amount."),
  is_tax_inclusive: type('boolean').describe(
    "Whether the shipping method's amount includes applied taxes.",
  ),
  shipping_option_id: type('string').describe(
    'The ID of the shipping option this method was created from.',
  ),
  data: type({}).describe(
    "The shipping method's data, useful for fulfillment provider handling its fulfillment.",
  ),
  metadata: type({}).describe("The shipping method's metadata, can hold custom key-value pairs."),
  'tax_lines?': type(BaseOrderShippingMethodTaxLineSchema)
    .array()
    .describe("The shipping method's tax lines."),
  'adjustments?': type(BaseOrderShippingMethodAdjustmentSchema)
    .array()
    .describe("The shipping method's adjustments."),
  original_total: type('number').describe(
    "The shipping method's total including taxes, excluding promotions.",
  ),
  original_subtotal: type('number').describe(
    "The shipping method's total excluding taxes, including promotions.",
  ),
  original_tax_total: type('number').describe(
    "The shipping method's total taxes excluding promotions.",
  ),
  total: type('number').describe("The shipping method's total including taxes and promotions."),
  subtotal: type('number').describe(
    "The shipping method's total excluding taxes, including promotions.",
  ),
  tax_total: type('number').describe("The shipping method's tax total including promotions."),
  discount_total: type('number').describe('The total discounts applied on the shipping method.'),
  discount_tax_total: type('number').describe('The taxes applied on the discount amount.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the shipping method was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the shipping method was updated.'),
  'detail?': BaseOrderShippingDetailSchema,
})
  .describe("The shipping method's details.")
  .configure({ ref: 'BaseOrderShippingMethod' })

export type BaseOrderShippingMethod = typeof BaseOrderShippingMethodSchema.infer

export const BasePaymentProviderSchema = type({
  id: type('string').describe("The payment provider's ID."),
})
  .describe("The payment provider's details.")
  .configure({ ref: 'BasePaymentProvider' })

export type BasePaymentProvider = typeof BasePaymentProviderSchema.infer

export const BasePaymentSessionSchema = type({
  id: type('string').describe("The payment session's ID."),
  amount: type('number').describe("The payment session's amount."),
  currency_code: type('string').describe("The payment session's currency code."),
  provider_id: type('string').describe('The ID of the payment provider processing this session.'),
  data: type({}).describe(
    "The payment session's data, useful for the payment provider processing the payment.",
  ),
  'context?': type({}).describe("The context around the payment, such as the customer's details."),
  status: type(
    "'error' | 'authorized' | 'canceled' | 'captured' | 'pending' | 'requires_more'",
  ).describe("The payment session's status."),
  'authorized_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the payment session was authorized.'),
  'payment_collection?': type({}),
  'payment?': BasePaymentSchema,
})
  .describe("The payment session's details.")
  .configure({ ref: 'BasePaymentSession' })

export type BasePaymentSession = typeof BasePaymentSessionSchema.infer

export const BasePaymentCollectionSchema = type({
  id: type('string').describe("The payment collection's ID."),
  currency_code: type('string').describe("The payment collection's currency code."),
  amount: type('number').describe('The total amount to be paid.'),
  'authorized_amount?': type('number').describe(
    "The total authorized amount of the collection's payments.",
  ),
  'captured_amount?': type('number').describe(
    "The total captured amount of the collection's payments.",
  ),
  'refunded_amount?': type('number').describe(
    "The total refunded amount of the collection's payments.",
  ),
  'completed_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the payment collection was completed.'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the payment collection was created.'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the payment collection was updated.'),
  'metadata?': type({}).describe(
    "The payment collection's metadata, can hold custom key-value pairs.",
  ),
  status: type(
    "'canceled' | 'not_paid' | 'awaiting' | 'authorized' | 'partially_authorized' | 'completed' | 'failed'",
  ).describe("The payment collection's status."),
  payment_providers: type(BasePaymentProviderSchema)
    .array()
    .describe("The payment provider used to process the collection's payments and sessions."),
  'payment_sessions?': type(BasePaymentSessionSchema)
    .array()
    .describe("The payment collection's payment sessions."),
  'payments?': type(BasePaymentSchema).array().describe("The payment collection's payments."),
})
  .describe("The payment collection's details.")
  .configure({ ref: 'BasePaymentCollection' })

export type BasePaymentCollection = typeof BasePaymentCollectionSchema.infer

export const BaseOrderFulfillmentSchema = type({
  id: type('string').describe("The fulfillment's ID."),
  location_id: type('string').describe('The ID of the location the items are fulfilled from.'),
  packed_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the items were packed.'),
  shipped_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the items were shipped.'),
  delivered_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the items were delivered.'),
  canceled_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the items were canceled.'),
  data: type({}).describe(
    'Data useful for the fulfillment provider handling it. This is taken from the associated shipping option.',
  ),
  provider_id: type('string').describe(
    'The ID of the fulfillment provider used to handle the fulfillment.',
  ),
  shipping_option_id: type('string').describe('The ID of the associated shipping option.'),
  metadata: type({}).describe("The fulfillment's metadata, can hold custom key-value pairs."),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the fulfillment was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the fulfillment was updated.'),
  requires_shipping: type('boolean').describe('Whether the fulfillment requires shipping.'),
  created_by: type('string').describe('The ID of the user that created the fulfillment.'),
  marked_shipped_by: type('string').describe(
    'The ID of the user that marked the fulfillment as shipped.',
  ),
})
  .describe("The fulfillment's details.")
  .configure({ ref: 'BaseOrderFulfillment' })

export type BaseOrderFulfillment = typeof BaseOrderFulfillmentSchema.infer

export const BaseOrderAddressSchema = type({
  id: type('string').describe("The address's ID."),
  'customer_id?': type('string').describe('The ID of the customer this address belongs to.'),
  'first_name?': type('string').describe("The address's first name."),
  'last_name?': type('string').describe("The address's last name."),
  'phone?': type('string').describe("The address's phone."),
  'company?': type('string').describe("The address's company."),
  'address_1?': type('string').describe("The address's first line."),
  'address_2?': type('string').describe("The address's second line."),
  'city?': type('string').describe("The address's city."),
  'country_code?': type('string').describe("The address's country code."),
  'province?': type('string').describe("The address's lower-case ISO 3166-2 province code."),
  'postal_code?': type('string').describe("The address's postal code."),
  metadata: type({}).describe("The address's metadata, can hold custom key-value pairs."),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the address was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the address was updated.'),
})
  .describe('An order address.')
  .configure({ ref: 'BaseOrderAddress' })

export type BaseOrderAddress = typeof BaseOrderAddressSchema.infer

export const BaseProductVariantSchema = type({
  id: type('string').describe("The variant's ID."),
  title: type('string').describe("The variant's title."),
  sku: type('string').describe("The variant's SKU."),
  barcode: type('string').describe("The variant's barcode."),
  ean: type('string').describe("The variant's EAN code."),
  upc: type('string').describe("The variant's UPC."),
  allow_backorder: type('boolean').describe(
    "Whether the variant can be ordered even if it's out of stock.",
  ),
  manage_inventory: type('boolean').describe(
    "Whether the Medusa application manages the variant's inventory quantity and availablility. If disabled, the variant is always considered in stock.",
  ),
  'inventory_quantity?': type('number').describe(
    "The variant's inventory quantity. This is only included if you pass in the `fields` query parameter a `+variants.inventory_quantity` parameter.",
  ),
  hs_code: type('string').describe("The variant's HS code."),
  origin_country: type('string').describe("The variant's origin country."),
  mid_code: type('string').describe("The variant's MID code."),
  material: type('string').describe("The variant's material."),
  weight: type('number').describe("The variant's weight."),
  length: type('number').describe("The variant's length."),
  height: type('number').describe("The variant's height."),
  width: type('number').describe("The variant's width."),
  'variant_rank?': type('number').describe("The variant's rank among its sibling variants."),
  options: type(BaseProductOptionValueSchema).array().describe("The variant's option values."),
  'product?': BaseProductSchema,
  'product_id?': type('string').describe('The ID of the product that the variant belongs to.'),
  'calculated_price?': BaseCalculatedPriceSetSchema,
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the variant was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the variant was updated.'),
  deleted_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the variant was deleted.'),
  'metadata?': type({}).describe("The variant's metadata, can hold custom key-value pairs."),
  thumbnail: type('string').describe("The variant's thumbnail."),
  'images?': type(BaseProductImageSchema).array().describe("The variant's images."),
})
  .describe("The product variant's details.")
  .configure({ ref: 'BaseProductVariant' })

export type BaseProductVariant = typeof BaseProductVariantSchema.infer

export const BaseOrderItemDetailSchema = type({
  id: type('string').describe("the detail's ID."),
  item_id: type('string').describe('the ID of the associated line item.'),
  item: type({}),
  quantity: type('number').describe("The item's quantity."),
  fulfilled_quantity: type('number').describe("The item's fulfilled quantity."),
  delivered_quantity: type('number').describe("The item's delivered quantity."),
  shipped_quantity: type('number').describe("The item's shipped quantity."),
  return_requested_quantity: type('number').describe(
    "The item's quantity that's requested to be returned.",
  ),
  return_received_quantity: type('number').describe(
    "The item's quantity that's returned and added to the underlying variant's stocked quantity.",
  ),
  return_dismissed_quantity: type('number').describe(
    "The item's quantity that's returned but damaged. So, it's not added to the underlying variant's stocked quantity.",
  ),
  written_off_quantity: type('number').describe(
    "The item's quantity that's removed from the order.",
  ),
  metadata: type({}).describe("The item's metadata, can hold custom key-value pairs."),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the detail was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the detail was updated.'),
})
  .describe("The item's detail.")
  .configure({ ref: 'BaseOrderItemDetail' })

export type BaseOrderItemDetail = typeof BaseOrderItemDetailSchema.infer

export const BaseOrderLineItemSchema = type({
  id: type('string').describe("The item's ID."),
  title: type('string').describe("The item's title."),
  subtitle: type('string').describe("The item's subtitle."),
  thumbnail: type('string').describe("The URL of the item's thumbnail."),
  'variant?': BaseProductVariantSchema,
  variant_id: type('string').describe('The ID of the associated variant.'),
  'product?': BaseProductSchema,
  product_id: type('string').describe('The ID of the associated product.'),
  product_title: type('string').describe("The item's product title."),
  product_description: type('string').describe("The item's product description."),
  product_subtitle: type('string').describe("The item's product subtitle."),
  product_type: type('string').describe("The item's product type."),
  product_collection: type('string').describe(
    "The ID of the collection the item's product belongs to.",
  ),
  product_handle: type('string').describe("The item's product handle."),
  variant_sku: type('string').describe("The item's variant SKU."),
  variant_barcode: type('string').describe("The item's variant barcode."),
  variant_title: type('string').describe("The item's variant title."),
  variant_option_values: type({}).describe("The values of the item variant's options."),
  requires_shipping: type('boolean').describe('Whether the item requires shipping.'),
  is_discountable: type('boolean').describe('Whether the item is discountable.'),
  is_tax_inclusive: type('boolean').describe('Whether the item is tax inclusive.'),
  'compare_at_unit_price?': type('number').describe(
    'The original price of the item before a promotion or sale.',
  ),
  unit_price: type('number').describe("The item's unit price."),
  quantity: type('number').describe("The item's quantity."),
  'tax_lines?': type(BaseOrderLineItemTaxLineSchema).array().describe("The item's tax lines."),
  'adjustments?': type(BaseOrderLineItemAdjustmentSchema)
    .array()
    .describe("The item's adjustments."),
  detail: BaseOrderItemDetailSchema,
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the item was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the item was updated.'),
  metadata: type({}).describe("The item's metadata, can hold custom key-value pairs."),
  original_total: type('number').describe(
    "The line item's original total before discounts, including taxes.",
  ),
  original_subtotal: type('number').describe(
    "The line item's original subtotal before discounts, excluding taxes.",
  ),
  original_tax_total: type('number').describe(
    "The line item's original tax total before discounts.",
  ),
  item_total: type('number').describe("The line item's total after discounts, including taxes."),
  item_subtotal: type('number').describe(
    "The line item's subtotal before discounts, excluding taxes.",
  ),
  item_tax_total: type('number').describe("The line item's tax total after discounts."),
  total: type('number').describe("The line item's total after discounts, including taxes."),
  subtotal: type('number').describe("The line item's subtotal before discounts, excluding taxes."),
  tax_total: type('number').describe("The line item's tax total after discounts."),
  discount_total: type('number').describe(
    'The total amount of discounts applied to the line item, including the tax portion of discounts.',
  ),
  discount_tax_total: type('number').describe(
    "The total amount of discounts applied to the line item's tax. Represents the tax portion of discounts.",
  ),
  refundable_total: type('number').describe("The total refundable amount of the item's total."),
  refundable_total_per_unit: type('number').describe(
    "The total refundable amount of the item's total for a single quantity.",
  ),
  product_type_id: type('string').describe("The ID of the associated product's type."),
})
  .describe("The item's items.")
  .configure({ ref: 'BaseOrderLineItem' })

export type BaseOrderLineItem = typeof BaseOrderLineItemSchema.infer

export const BaseOrderSchema = type({
  'payment_collections?': type(BasePaymentCollectionSchema)
    .array()
    .describe("The order's payment collections."),
  'fulfillments?': type(BaseOrderFulfillmentSchema).array().describe("The order's fulfillments."),
  'shipping_address?': BaseOrderAddressSchema,
  'billing_address?': BaseOrderAddressSchema,
  id: type('string').describe("The order's ID."),
  version: type('number').describe("The order's version."),
  region_id: type('string').describe('The ID of the region associated with the order.'),
  customer_id: type('string').describe('The ID of the customer that placed the order.'),
  sales_channel_id: type('string').describe('The ID of the sales channel the order is placed in.'),
  email: type('string.email').describe('The email of the customer that placed the order.'),
  currency_code: type('string').describe("The order's currency code."),
  'display_id?': type('number').describe("The order's display ID."),
  items: type(BaseOrderLineItemSchema).array().describe("The order's items."),
  shipping_methods: type(BaseOrderShippingMethodSchema)
    .array()
    .describe("The order's shipping methods."),
  payment_status: type(
    "'canceled' | 'not_paid' | 'awaiting' | 'authorized' | 'partially_authorized' | 'captured' | 'partially_captured' | 'partially_refunded' | 'refunded' | 'requires_action'",
  ).describe("The order's payment status."),
  fulfillment_status: type(
    "'canceled' | 'not_fulfilled' | 'partially_fulfilled' | 'fulfilled' | 'partially_shipped' | 'shipped' | 'partially_delivered' | 'delivered'",
  ).describe("The order's fulfillment status."),
  'transactions?': type(BaseOrderTransactionSchema).array().describe("The order's transactions."),
  summary: BaseOrderSummarySchema,
  'metadata?': type({}).describe("The order's metadata, can hold custom key-value pairs."),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the order was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the order was updated.'),
  original_item_total: type('number').describe(
    "The sum of all line items' original totals before discounts, including taxes.",
  ),
  original_item_subtotal: type('number').describe(
    "The sum of all line items' original subtotals before discounts, excluding taxes.",
  ),
  original_item_tax_total: type('number').describe(
    "The sum of all line items' original tax totals before discounts.",
  ),
  item_total: type('number').describe(
    "The sum of all line items' totals after discounts, including taxes.",
  ),
  item_subtotal: type('number').describe(
    "The sum of all line items' subtotals before discounts, excluding taxes.",
  ),
  item_tax_total: type('number').describe("The sum of all line items' tax totals after discounts."),
  original_total: type('number').describe(
    "The order's total before discounts, including taxes. Calculated as the sum of `original_item_total` and `original_shipping_total`.",
  ),
  original_subtotal: type('number').describe(
    "The order's subtotal before discounts, excluding taxes. Calculated as the sum of `original_item_subtotal` and `original_shipping_subtotal`.",
  ),
  original_tax_total: type('number').describe(
    "The order's tax total before discounts. Calculated as the sum of `original_item_tax_total` and `original_shipping_tax_total`.",
  ),
  total: type('number').describe(
    "The order's final total after discounts and credit lines, including taxes.",
  ),
  subtotal: type('number').describe(
    "The order's subtotal before discounts, excluding taxes. Calculated as the sum of `item_subtotal` and `shipping_subtotal`.",
  ),
  tax_total: type('number').describe(
    "The order's tax total after discounts. Calculated as the sum of `item_tax_total` and `shipping_tax_total`.",
  ),
  discount_total: type('number').describe(
    'The total amount of discounts applied to the order, including the tax portion of discounts.',
  ),
  discount_tax_total: type('number').describe(
    "The total amount of discounts applied to the order's tax. Represents the tax portion of discounts.",
  ),
  gift_card_total: type('number').describe("The order's gift card total."),
  gift_card_tax_total: type('number').describe("The tax total of the order's gift card."),
  shipping_total: type('number').describe(
    "The sum of all shipping methods' totals after discounts, including taxes.",
  ),
  shipping_subtotal: type('number').describe(
    "The sum of all shipping methods' subtotals before discounts, excluding taxes.",
  ),
  shipping_tax_total: type('number').describe(
    "The sum of all shipping methods' tax totals after discounts.",
  ),
  original_shipping_total: type('number').describe(
    "The sum of all shipping methods' original totals before discounts, including taxes.",
  ),
  original_shipping_subtotal: type('number').describe(
    "The sum of all shipping methods' original subtotals before discounts, excluding taxes.",
  ),
  original_shipping_tax_total: type('number').describe(
    "The sum of all shipping methods' original tax totals before discounts.",
  ),
  status: type('string').describe("The order's status."),
  credit_line_total: type('number').describe(
    'The total amount of credit lines applied to the order, including taxes. Subtracted from the final total.',
  ),
  item_discount_total: type('number').describe(
    'The sum of all discounts applied to line items, including the tax portion of discounts.',
  ),
  shipping_discount_total: type('number').describe(
    'The sum of all discounts applied to shipping methods, including the tax portion of discounts.',
  ),
  'custom_display_id?': type('string').describe('The custom display ID of the order.'),
})
  .describe("The order's details.")
  .configure({ ref: 'BaseOrder' })

export type BaseOrder = typeof BaseOrderSchema.infer

export const AdminExchangeSchema = type({
  order_id: type('string').describe('The ID of the order the exchange is created for.'),
  return_items: type(AdminReturnItemSchema)
    .array()
    .describe('The items returned (inbound) by the exchange.'),
  additional_items: type(BaseExchangeItemSchema)
    .array()
    .describe('The new items (outbound) sent by the exchange.'),
  'no_notification?': type('boolean').describe(
    'Whether to send the customer notifications when the exchange is updated.',
  ),
  'difference_due?': type('number').describe(
    'The amount to be exchanged or refunded. If the amount is negative, it must be refunded. If positive, additional payment is required from the customer.',
  ),
  'return?': AdminReturnSchema,
  'return_id?': type('string').describe('The ID of the associated exchange.'),
  id: type('string').describe("The exchange's ID."),
  'display_id?': type('string').describe("The exchange's display ID."),
  'shipping_methods?': type(BaseOrderShippingMethodSchema)
    .array()
    .describe('The shipping methods used to send the new (outbound) items.'),
  'transactions?': type(BaseOrderTransactionSchema)
    .array()
    .describe("The exchange's transactions."),
  'metadata?': type({}).describe("The exchange's metadata, can hold custom key-value pairs."),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date that the exchange was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date that the exchange was updated.'),
  'order_version?': type('string').describe(
    'The version of the order once the exchange is applied.',
  ),
  'created_by?': type('string').describe('The ID of the user that created the exchange.'),
  canceled_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the exchange was canceled.'),
  deleted_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the exchange was deleted.'),
  'order?': BaseOrderSchema,
  'allow_backorder?': type('boolean').describe(
    'Whether variants that are out-of-stock can still be added as additional or outbound items.',
  ),
})
  .describe("The exchange's details.")
  .configure({ ref: 'AdminExchange' })

export type AdminExchange = typeof AdminExchangeSchema.infer

export const AdminOrderChangeActionSchema = type({
  id: type('string').describe("The action's ID."),
  order_change_id: type('string').describe(
    'The ID of the order change that the action belongs to.',
  ),
  order_change: type({}),
  order_id: type('string').describe('The ID of the order the associated change is for.'),
  return_id: type('string').describe('The ID of the associated return.'),
  claim_id: type('string').describe('The ID of the associated claim.'),
  exchange_id: type('string').describe('The ID of the associated exchange.'),
  order: AdminOrderSchema,
  reference: type("'claim' | 'exchange' | 'return' | 'order_shipping_method'").describe(
    'The name of the table this action applies on.',
  ),
  reference_id: type('string').describe('The ID of the record in the referenced table.'),
  action: type(
    "'CANCEL_RETURN_ITEM' | 'FULFILL_ITEM' | 'DELIVER_ITEM' | 'CANCEL_ITEM_FULFILLMENT' | 'ITEM_ADD' | 'ITEM_REMOVE' | 'ITEM_UPDATE' | 'RECEIVE_DAMAGED_RETURN_ITEM' | 'RECEIVE_RETURN_ITEM' | 'RETURN_ITEM' | 'SHIPPING_ADD' | 'SHIPPING_REMOVE' | 'SHIP_ITEM' | 'WRITE_OFF_ITEM' | 'REINSTATE_ITEM'",
  ).describe('The applied action.'),
  details: type({}).describe("The action's details."),
  internal_note: type('string').describe("A note that's viewed only by admin users."),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the action was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the action was updated.'),
  ordering: type('number').describe("The action's order in the sequence of actions."),
})
  .describe("The order change action's details.")
  .configure({ ref: 'AdminOrderChangeAction' })

export type AdminOrderChangeAction = typeof AdminOrderChangeActionSchema.infer

export const AdminOrderChangeSchema = type({
  id: type('string').describe("The order change's ID."),
  version: type('number').describe(
    "The order change's version. This will be the order's version when the change is applied.",
  ),
  'change_type?': type("'return' | 'exchange' | 'claim' | 'edit'").describe(
    "The order change's type.",
  ),
  order_id: type('string').describe('The ID of the order this change applies on.'),
  return_id: type('string').describe('The ID of the associated return.'),
  exchange_id: type('string').describe('The ID of the associated exchange.'),
  claim_id: type('string').describe('The ID of the associated claim.'),
  order: AdminOrderSchema,
  return_order: AdminReturnSchema,
  exchange: AdminExchangeSchema,
  claim: AdminClaimSchema,
  actions: type(AdminOrderChangeActionSchema).array().describe("The order change's actions."),
  status: type("'canceled' | 'requested' | 'pending' | 'confirmed' | 'declined'").describe(
    "The order change's status.",
  ),
  requested_by: type('string').describe('The ID of the user that requested the change.'),
  requested_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the order change was requested.'),
  confirmed_by: type('string').describe('The ID of the user that confirmed the order change.'),
  confirmed_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the order change was confirmed.'),
  declined_by: type('string').describe('The ID of the user that declined the order change.'),
  declined_reason: type('string').describe('The reason the order change was declined.'),
  metadata: type({}).describe("The order change's metadata, can hold custom key-value pairs."),
  declined_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the order change was declined.'),
  canceled_by: type('string').describe('The ID of the user that canceled the order change.'),
  canceled_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the order change was canceled.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the order change was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the order change was updated.'),
  'carry_over_promotions?': type('boolean').describe(
    'Whether promotions from the original order should be carried over to the order change (specifically, exchanges).',
  ),
  created_by: type('string').describe('The ID of the user that created the order change.'),
  internal_note: type('string').describe("The order change's internal note."),
  'no_notification?': type('boolean').describe(
    "Whether to send notifications to the customer regarding the order change's updates.",
  ),
})
  .describe("The order change's details.")
  .configure({ ref: 'AdminOrderChange' })

export type AdminOrderChange = typeof AdminOrderChangeSchema.infer

export const AdminOrderLinePreviewSchema = type({
  'actions?': type(AdminOrderChangeActionSchema).array().describe("The item's actions."),
  return_requested_total: type('number').describe("The item's return requested total."),
  'variant?': AdminProductVariantSchema,
  'product?': AdminProductSchema,
  title: type('string').describe("The item's title."),
  id: type('string').describe("The item's ID."),
  metadata: type({}).describe("The item's metadata, can hold custom key-value pairs."),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the item was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the item was updated.'),
  item_total: type('number').describe('The total taxes of the item, including promotions.'),
  item_subtotal: type('number').describe("The item's total excluding taxes, including promotions."),
  item_tax_total: type('number').describe('The total taxes of the item, including promotions.'),
  original_total: type('number').describe(
    "The item's total including taxes, excluding promotions.",
  ),
  original_subtotal: type('number').describe(
    "The item's total excluding taxes, including promotions.",
  ),
  original_tax_total: type('number').describe('The total taxes of the item, excluding promotions.'),
  total: type('number').describe("The item's total, including taxes and promotions."),
  subtotal: type('number').describe("The item's subtotal excluding taxes, including promotions."),
  tax_total: type('number').describe('The tax total of the item including promotions.'),
  discount_total: type('number').describe('The total discount amount of the item.'),
  discount_tax_total: type('number').describe('The total taxes applied on the discounted amount.'),
  subtitle: type('string').describe("The item's subtitle."),
  thumbnail: type('string').describe("The URL of the item's thumbnail."),
  variant_id: type('string').describe('The ID of the associated variant.'),
  product_id: type('string').describe('The ID of the associated product.'),
  product_title: type('string').describe("The item's product title."),
  product_description: type('string').describe("The item's product description."),
  product_subtitle: type('string').describe("The item's product subtitle."),
  product_type_id: type('string').describe("The ID of the associated product's type."),
  product_type: type('string').describe("The item's product type."),
  product_collection: type('string').describe(
    "The ID of the collection the item's product belongs to.",
  ),
  product_handle: type('string').describe("The item's product handle."),
  variant_sku: type('string').describe("The item's variant SKU."),
  variant_barcode: type('string').describe("The item's variant barcode."),
  variant_title: type('string').describe("The item's variant title."),
  variant_option_values: type({}).describe("The values of the item variant's options."),
  requires_shipping: type('boolean').describe('Whether the item requires shipping.'),
  is_discountable: type('boolean').describe('Whether the item is discountable.'),
  is_tax_inclusive: type('boolean').describe('Whether the item is tax inclusive.'),
  'compare_at_unit_price?': type('number').describe(
    'The original price of the item before a promotion or sale.',
  ),
  unit_price: type('number').describe("The item's unit price."),
  quantity: type('number').describe("The item's quantity."),
  'tax_lines?': type(BaseOrderLineItemTaxLineSchema).array().describe("The item's tax lines."),
  'adjustments?': type(BaseOrderLineItemAdjustmentSchema)
    .array()
    .describe("The item's adjustments."),
  detail: BaseOrderItemDetailSchema,
  refundable_total: type('number').describe("The total refundable amount of the item's total."),
  refundable_total_per_unit: type('number').describe(
    "The total refundable amount of the item's total for a single quantity.",
  ),
}).configure({ ref: 'AdminOrderLinePreview' })

export type AdminOrderLinePreview = typeof AdminOrderLinePreviewSchema.infer

export const BaseOrderChangeActionSchema = type({})
  .describe("The action's details.")
  .configure({ ref: 'BaseOrderChangeAction' })

export type BaseOrderChangeAction = typeof BaseOrderChangeActionSchema.infer

export const AdminOrderPreviewSchema = type({
  return_requested_total: type('number').describe('The total of the requested return.'),
  order_change: AdminOrderChangeSchema,
  items: type(AdminOrderLinePreviewSchema).array().describe("The order's items."),
  'shipping_methods?': type(
    type(BaseOrderShippingMethodSchema).and(
      type({
        'actions?': type(BaseOrderChangeActionSchema)
          .array()
          .describe('The actions applied on the shipping method.'),
      }).describe("The shipping method's details."),
    ),
  )
    .array()
    .describe("The order's shipping methods."),
  currency_code: type('string').describe("The order's currency code."),
  version: type('number').describe("The order's version when this preview is applied."),
  id: type('string').describe("The order's ID."),
  region_id: type('string').describe("The ID of the order's associated region."),
  customer_id: type('string').describe('The ID of the customer that placed the order.'),
  sales_channel_id: type('string').describe(
    'The ID of the sales channel that the order was placed in.',
  ),
  email: type('string.email').describe('The email of the customer that placed the order.'),
  'display_id?': type('number').describe("The order's display ID."),
  'shipping_address?': AdminOrderAddressSchema,
  'billing_address?': AdminOrderAddressSchema,
  payment_collections: type(AdminPaymentCollectionSchema)
    .array()
    .describe("The order's payment collections."),
  payment_status: type(
    "'canceled' | 'not_paid' | 'awaiting' | 'authorized' | 'partially_authorized' | 'captured' | 'partially_captured' | 'partially_refunded' | 'refunded' | 'requires_action'",
  ).describe("The order's payment status."),
  'fulfillments?': type(AdminOrderFulfillmentSchema).array().describe("The order's fulfillments."),
  fulfillment_status: type(
    "'canceled' | 'not_fulfilled' | 'partially_fulfilled' | 'fulfilled' | 'partially_shipped' | 'shipped' | 'partially_delivered' | 'delivered'",
  ).describe("The order's fulfillment status."),
  'transactions?': type(BaseOrderTransactionSchema).array().describe("The order's transactions."),
  summary: BaseOrderSummarySchema,
  'metadata?': type({}).describe("The order's metadata, can hold custom key-value pairs."),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the order was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the order was updated.'),
  original_item_total: type('number').describe(
    "The total of the order's items including taxes, excluding promotions.",
  ),
  original_item_subtotal: type('number').describe(
    "The total of the order's items excluding taxes, including promotions.",
  ),
  original_item_tax_total: type('number').describe(
    "The tax total of the order's items excluding promotions.",
  ),
  item_total: type('number').describe(
    "The total of the order's items including taxes and promotions.",
  ),
  item_subtotal: type('number').describe(
    "The total of the order's items excluding taxes, including promotions.",
  ),
  item_tax_total: type('number').describe(
    "The tax total of the order's items including promotions.",
  ),
  original_total: type('number').describe(
    "The order's total excluding promotions, including taxes.",
  ),
  original_subtotal: type('number').describe(
    "The order's total excluding taxes, including promotions.",
  ),
  original_tax_total: type('number').describe("The order's tax total, excluding promotions."),
  total: type('number').describe("The order's total including taxes and promotions."),
  subtotal: type('number').describe("The order's total excluding taxes, including promotions."),
  tax_total: type('number').describe("The order's tax total including promotions."),
  discount_total: type('number').describe("The order's discount or promotions total."),
  discount_tax_total: type('number').describe("The tax total of order's discount or promotion."),
  gift_card_total: type('number').describe("The order's gift card total."),
  gift_card_tax_total: type('number').describe("The tax total of the order's gift card."),
  shipping_total: type('number').describe(
    "The order's shipping total including taxes and promotions.",
  ),
  shipping_subtotal: type('number').describe(
    "The order's shipping total excluding taxes, including promotions.",
  ),
  shipping_tax_total: type('number').describe("The tax total of the order's shipping."),
  original_shipping_total: type('number').describe(
    "The order's shipping total including taxes, excluding promotions.",
  ),
  original_shipping_subtotal: type('number').describe(
    "The order's shipping total excluding taxes, including promotions.",
  ),
  original_shipping_tax_total: type('number').describe(
    "The tax total of the order's shipping excluding promotions.",
  ),
  'customer?': AdminCustomerSchema,
  'sales_channel?': AdminSalesChannelSchema,
  status: type('string').describe("The order's status."),
  'region?': AdminRegionSchema,
  'credit_lines?': type(OrderCreditLineSchema)
    .array()
    .describe("The order preview's credit lines."),
  credit_line_total: type('number').describe("The order preview's credit line total."),
  item_discount_total: type('number').describe(
    "The total discount amount applied on the order's items.",
  ),
  shipping_discount_total: type('number').describe(
    "The total discount amount applied on the order's shipping.",
  ),
  'custom_display_id?': type('string').describe('The custom display ID of the order.'),
})
  .describe(
    'A preview of an order if a change, such as exchange, return, edit, or claim is applied on it.',
  )
  .configure({ ref: 'AdminOrderPreview' })

export type AdminOrderPreview = typeof AdminOrderPreviewSchema.infer

export const AdminClaimPreviewResponseSchema = type({
  order_preview: AdminOrderPreviewSchema,
  claim: AdminClaimSchema,
})
  .describe(
    'The details of the claim, as well as a preview of the order when the claim is applied.',
  )
  .configure({ ref: 'AdminClaimPreviewResponse' })

export type AdminClaimPreviewResponse = typeof AdminClaimPreviewResponseSchema.infer

export const AdminClaimRequestResponseSchema = type({
  return: AdminReturnSchema,
  order_preview: AdminOrderPreviewSchema,
  claim: AdminClaimSchema,
})
  .describe(
    'The details of the claim, its return, and a preview of the order when the claim is applied.',
  )
  .configure({ ref: 'AdminClaimRequestResponse' })

export type AdminClaimRequestResponse = typeof AdminClaimRequestResponseSchema.infer

export const AdminClaimResponseSchema = type({ claim: AdminClaimSchema })
  .describe("The claim's details.")
  .configure({ ref: 'AdminClaimResponse' })

export type AdminClaimResponse = typeof AdminClaimResponseSchema.infer

export const AdminClaimReturnPreviewResponseSchema = type({
  order_preview: AdminOrderPreviewSchema,
  return: AdminReturnSchema,
})
  .describe(
    "The details of the claim's return, with a preview of the order when the claim's return is applied.",
  )
  .configure({ ref: 'AdminClaimReturnPreviewResponse' })

export type AdminClaimReturnPreviewResponse = typeof AdminClaimReturnPreviewResponseSchema.infer

export const AdminClaimUpdateInboundShippingSchema = type({
  'custom_amount?': type('number').describe("The shipping method's custom amount."),
  'internal_note?': type('string').describe('A note only viewed by admin users.'),
  'metadata?': type({}).describe("The claim's metadata, can hold custom key-value pairs."),
})
  .describe('The details to update in the shipping method.')
  .configure({ ref: 'AdminClaimUpdateInboundShipping' })

export type AdminClaimUpdateInboundShipping = typeof AdminClaimUpdateInboundShippingSchema.infer

export const AdminClaimUpdateOutboundShippingSchema = type({
  'custom_amount?': type('number').describe("The shipping method's custom amount."),
  'internal_note?': type('string').describe('A note only viewed by admin users.'),
  'metadata?': type({}).describe("The claim's metadata, can hold custom key-value pairs."),
})
  .describe('The details to update in the shipping method.')
  .configure({ ref: 'AdminClaimUpdateOutboundShipping' })

export type AdminClaimUpdateOutboundShipping = typeof AdminClaimUpdateOutboundShippingSchema.infer

export const AdminCollectionDeleteResponseSchema = type({
  id: type('string').describe("The collection's ID."),
  object: type('string').describe('The name of the deleted object.'),
  deleted: type('boolean').describe('Whether the collection was deleted.'),
})
  .describe('The details of the deleted collection.')
  .configure({ ref: 'AdminCollectionDeleteResponse' })

export type AdminCollectionDeleteResponse = typeof AdminCollectionDeleteResponseSchema.infer

export const AdminCollectionListResponseSchema = type({
  limit: type('number').describe('The maximum number of items returned.'),
  offset: type('number').describe(
    'The number of items skipped before retrieving the returned results.',
  ),
  count: type('number').describe('The total number of items.'),
  collections: type(AdminCollectionSchema).array().describe('The list of product collections.'),
  'estimate_count?': type('number').describe(
    'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
  ),
})
  .describe('The paginated list of product collections.')
  .configure({ ref: 'AdminCollectionListResponse' })

export type AdminCollectionListResponse = typeof AdminCollectionListResponseSchema.infer

export const AdminCollectionResponseSchema = type({ collection: AdminCollectionSchema })
  .describe("The collection's details.")
  .configure({ ref: 'AdminCollectionResponse' })

export type AdminCollectionResponse = typeof AdminCollectionResponseSchema.infer

export const RelationshipFilterConfigSchema = type({
  entity: type('string').describe('The entity the relationship filter is for.'),
  value_field: type('string').describe("The relationship filter's value field."),
  display_field: type('string').describe("The relationship filter's display field."),
  multiple: type('boolean').describe('Whether the relationship filter allows multiple selections.'),
  endpoint: type('string').describe("The relationship filter's endpoint."),
  'filter_key?': type('string').describe("The relationship's filter key."),
})
  .describe(
    "The filter's relationship details. Only available if the filter is a relationship filter.",
  )
  .configure({ ref: 'RelationshipFilterConfig' })

export type RelationshipFilterConfig = typeof RelationshipFilterConfigSchema.infer

export const AdminColumnSchema = type({
  id: type('string').describe("The column's ID."),
  name: type('string').describe("The column's name. This is displayed in the view header."),
  'description?': type('string').describe("The column's description."),
  field: type('string').describe("The column's field in the entity."),
  sortable: type('boolean').describe('Whether the column is sortable.'),
  hideable: type('boolean').describe('Whether the column is hideable.'),
  default_visible: type('boolean').describe('Whether the column is visible by default.'),
  data_type: type(
    "'string' | 'number' | 'boolean' | 'object' | 'date' | 'currency' | 'enum'",
  ).describe("The data type of the column's value."),
  'semantic_type?': type('string').describe(
    "The column's semantic type. It can be `computed`, or other primitive types.",
  ),
  'context?': type('string').describe("The column's context. It can be `display` or `generic`."),
  'computed?': type({
    type: type('string').describe("The computed's type for rendering."),
    required_fields: type(type('string').describe('A required field in the computed column.'))
      .array()
      .describe('The required fields in the computed column.'),
    optional_fields: type(type('string').describe('An optional field in the computed column.'))
      .array()
      .describe('The optional fields in the computed column.'),
  }).describe(
    "A computed column's details. Only available if the column's `semantic_type` is `computed`.",
  ),
  'relationship?': type({
    entity: type('string').describe('The related entity.'),
    field: type('string').describe('The field in the related entity.'),
  }).describe('The relationship details. Only available for relationship columns.'),
  'default_order?': type('number').describe(
    "The column's sort order in the default view configuration.",
  ),
  'category?': type(
    "'status' | 'metadata' | 'identifier' | 'timestamp' | 'metric' | 'relationship'",
  ).describe("The column's category."),
  'render_mode?': type('string').describe("The column's render mode."),
  'filter?': type({
    enabled: type('boolean').describe("Whether the column's filter is enabled."),
    'operators?': type(type('string').describe("An operator for the column's filter."))
      .array()
      .describe("The filter's operators."),
    'enumValues?': type(type('string').describe("An enum value for the column's filter."))
      .array()
      .describe("The filter's enum values, if the filter supports enums."),
    'relationship?': RelationshipFilterConfigSchema,
  }).describe("The column's filter."),
  'source?': type({
    module: type('string').describe("The source's module."),
    entity: type('string').describe("The source's entity."),
  }).describe("The column's source details. Only available if the column is from a source."),
  'custom_label?': type('boolean').describe('Whether the column has a custom label.'),
  'label_id?': type('string').describe("The ID of the column's label, if it has a custom label."),
  'metadata?': type({}).describe("The column's metadata."),
})
  .describe('The details of a column in a view configuration.')
  .configure({ ref: 'AdminColumn' })

export type AdminColumn = typeof AdminColumnSchema.infer

export const AdminConfirmReceiveReturnSchema = type({
  'no_notification?': type('boolean').describe(
    'Whether to send the customer a notification about the confirmation.',
  ),
})
  .describe("The confirmation's details.")
  .configure({ ref: 'AdminConfirmReceiveReturn' })

export type AdminConfirmReceiveReturn = typeof AdminConfirmReceiveReturnSchema.infer

export const AdminConfirmReturnRequestSchema = type({
  'no_notification?': type('boolean').describe(
    'Whether to send the customer a notification about the confirmation.',
  ),
})
  .describe("The confirmation's details.")
  .configure({ ref: 'AdminConfirmReturnRequest' })

export type AdminConfirmReturnRequest = typeof AdminConfirmReturnRequestSchema.infer

export const AdminCreateApiKeySchema = type({
  title: type('string').describe("The API key's title."),
  type: type("'publishable' | 'secret'").describe(
    "The API key's type. Use `secret` for a user's API key; Use `publishable` for Publishable API keys.",
  ),
})
  .describe("The API key's details.")
  .configure({ ref: 'AdminCreateApiKey' })

export type AdminCreateApiKey = typeof AdminCreateApiKeySchema.infer

export const AdminCreateShippingOptionTypeSchema = type({
  label: type('string').describe("The type's label."),
  'description?': type('string').describe("The type's description."),
  code: type('string').describe("The type's code."),
})
  .describe("The shipping option type's details.")
  .configure({ ref: 'AdminCreateShippingOptionType' })

export type AdminCreateShippingOptionType = typeof AdminCreateShippingOptionTypeSchema.infer

export const AdminCreateShippingOptionRuleSchema = type({
  operator: type("'gt' | 'lt' | 'eq' | 'ne' | 'in' | 'lte' | 'gte' | 'nin'").describe(
    'The operator used to check whether a rule applies.',
  ),
  attribute: type('string').describe('The name of a property or table that the rule applies to.'),
  value: type(type('string').describe('A value of the attribute that enables this rule.')).or(
    type(type('string').describe('A value of the attribute that enables this rule.'))
      .array()
      .describe('Values of the attribute that enable this rule.'),
  ),
})
  .describe('The details of the shipping option rule.')
  .configure({ ref: 'AdminCreateShippingOptionRule' })

export type AdminCreateShippingOptionRule = typeof AdminCreateShippingOptionRuleSchema.infer

export const AdminCreateCalculatedShippingOptionSchema = type({
  price_type: type("'calculated' | 'flat'").describe(
    "The calculated shipping option's price type.",
  ),
  name: type('string').describe("The calculated shipping option's name."),
  service_zone_id: type('string').describe('The ID of the associated service zone.'),
  shipping_profile_id: type('string').describe('The ID of the associated shipping profile.'),
  'data?': type({}).describe("The calculated shipping option's data."),
  provider_id: type('string').describe(
    'The ID of the fulfillment provider handling this calculated shipping option.',
  ),
  'type?': AdminCreateShippingOptionTypeSchema,
  'type_id?': type('string').describe(
    'The ID of the shipping option type that this shipping option belongs to.',
  ),
  'rules?': type(AdminCreateShippingOptionRuleSchema)
    .array()
    .describe("The calculated shipping option's rules."),
  'metadata?': type({}).describe(
    "The shipping option's metadata, can hold custom key-value pairs.",
  ),
})
  .describe("The calculated shipping option's details.")
  .configure({ ref: 'AdminCreateCalculatedShippingOption' })

export type AdminCreateCalculatedShippingOption =
  typeof AdminCreateCalculatedShippingOptionSchema.infer

export const AdminCreateClaimSchema = type({
  type: type("'refund' | 'replace'").describe("The claim's type."),
  order_id: type('string').describe('The ID of the order the claim is created for.'),
  'description?': type('string').describe("The claim's description."),
  'internal_note?': type('string').describe('A note viewed only by admin users.'),
  'reason_id?': type('string').describe('The ID of the associated return reason.'),
  'metadata?': type({}).describe("The claim's metadata, can hold custom key-value pairs."),
})
  .describe("The claim's details.")
  .configure({ ref: 'AdminCreateClaim' })

export type AdminCreateClaim = typeof AdminCreateClaimSchema.infer

export const AdminCreateCustomerGroupSchema = type({
  name: type('string').describe("The customer group's name."),
  'metadata?': type({}).describe(
    "The customer group's metadata, used to store custom key-value pairs.",
  ),
})
  .describe("The customer group's details.")
  .configure({ ref: 'AdminCreateCustomerGroup' })

export type AdminCreateCustomerGroup = typeof AdminCreateCustomerGroupSchema.infer

export const AdminCreateExchangeSchema = type({
  order_id: type('string').describe('The ID of the order this exchange is created for.'),
  'description?': type('string').describe("The exchange's description."),
  'internal_note?': type('string').describe('A note viewed only by admin users.'),
  'metadata?': type({}).describe("The exchange's metadata, can hold custom key-value pairs."),
})
  .describe("The exchange's details.")
  .configure({ ref: 'AdminCreateExchange' })

export type AdminCreateExchange = typeof AdminCreateExchangeSchema.infer

export const AdminCreateFlatRateShippingOptionSchema = type({
  name: type('string').describe("The flat-rate shipping option's name."),
  service_zone_id: type('string').describe('The ID of the associated service zone.'),
  shipping_profile_id: type('string').describe('The ID of the associated shipping profile.'),
  'data?': type({}).describe(
    "The flat-rate shipping option's data, useful for the fulfillment provider handling its processing.",
  ),
  price_type: type("'flat' | 'calculated'").describe(
    "The shipping option's price type. If `flat`, the shipping option has a fixed price set in `prices`. Otherwise, the shipping option's price is calculated by the fulfillment provider.",
  ),
  provider_id: type('string').describe(
    'The ID of the fulfillment provider handling this shipping option.',
  ),
  'type?': AdminCreateShippingOptionTypeSchema,
  prices: type(
    type(
      type({
        currency_code: type('string').describe("The price's currency code."),
        amount: type('number').describe("The price's amount."),
        'rules?': type(
          type({
            attribute: type('string').describe("The rule's attribute."),
            operator: type("'gt' | 'lt' | 'eq' | 'lte' | 'gte'").describe("The rule's operator."),
            value: type('number').describe("The rule's value."),
          }).describe("The rule's details."),
        )
          .array()
          .describe("The price's rules."),
      }).describe("The price's details."),
    ).or(
      type({
        region_id: type('string').describe('The ID of the region this price is used in.'),
        amount: type('number').describe("The price's amount."),
        'rules?': type(
          type({
            attribute: type('string').describe("The rule's attribute."),
            operator: type("'gt' | 'lt' | 'eq' | 'lte' | 'gte'").describe("The rule's operator."),
            value: type('number').describe("The rule's value."),
          }).describe("The rule's details."),
        )
          .array()
          .describe("The price's rules."),
      }).describe("The price's details."),
    ),
  )
    .array()
    .describe("The shipping option's prices."),
  'type_id?': type('string').describe(
    'The ID of the shipping option type that this shipping option belongs to.',
  ),
  'rules?': type(AdminCreateShippingOptionRuleSchema)
    .array()
    .describe("The shipping option's rules."),
  'metadata?': type({}).describe("The shipping option's metadata."),
})
  .describe("The flat rate shipping option's details.")
  .configure({ ref: 'AdminCreateFlatRateShippingOption' })

export type AdminCreateFlatRateShippingOption = typeof AdminCreateFlatRateShippingOptionSchema.infer

export const AdminFulfillmentDeliveryAddressSchema = type({
  'first_name?': type('string').describe("The customer's first name."),
  'last_name?': type('string').describe("The customer's last name."),
  'phone?': type('string').describe("The customer's phone."),
  'company?': type('string').describe("The delivery address's company."),
  'address_1?': type('string').describe("The delivery address's first line."),
  'address_2?': type('string').describe("The delivery address's second line."),
  'city?': type('string').describe("The delivery address's city."),
  'country_code?': type('string').describe("The delivery address's country code."),
  'province?': type('string').describe(
    "The delivery address's ISO 3166-2 province code. Must be lower-case.",
  ),
  'postal_code?': type('string').describe("The delivery address's postal code."),
  'metadata?': type({}).describe(
    "The delivery address's metadata, used to store custom key-value pairs.",
  ),
})
  .describe('The address to deliver the items to.')
  .configure({ ref: 'AdminFulfillmentDeliveryAddress' })

export type AdminFulfillmentDeliveryAddress = typeof AdminFulfillmentDeliveryAddressSchema.infer

export const AdminCreateFulfillmentItemSchema = type({
  title: type('string').describe("The item's title."),
  sku: type('string').describe("The item's SKU."),
  quantity: type('number').describe('The quantity to fulfill of the item.'),
  barcode: type('string').describe("The item's barcode."),
  'line_item_id?': type('string').describe('The ID of the associated line item.'),
  'inventory_item_id?': type('string').describe(
    'The ID of the inventory item associated with the underlying variant.',
  ),
})
  .describe('An item to fulfill.')
  .configure({ ref: 'AdminCreateFulfillmentItem' })

export type AdminCreateFulfillmentItem = typeof AdminCreateFulfillmentItemSchema.infer

export const AdminCreateFulfillmentLabelSchema = type({
  tracking_number: type('string').describe("The label's tracking number."),
  tracking_url: type('string').describe("The label's tracking URL."),
  label_url: type('string').describe("The label's URL."),
})
  .describe('Details of the fulfillment label to create.')
  .configure({ ref: 'AdminCreateFulfillmentLabel' })

export type AdminCreateFulfillmentLabel = typeof AdminCreateFulfillmentLabelSchema.infer

export const AdminCreateFulfillmentSchema = type({
  location_id: type('string').describe('The ID of the location the items are fulfilled from.'),
  provider_id: type('string').describe('The ID of the provider handling this fulfillment.'),
  delivery_address: AdminFulfillmentDeliveryAddressSchema,
  items: type(AdminCreateFulfillmentItemSchema).array().describe('The items to fulfill.'),
  labels: type(AdminCreateFulfillmentLabelSchema)
    .array()
    .describe("The labels for the fulfillment's shipments."),
  order_id: type('string').describe('The ID of the order this fulfillment is created for.'),
  'shipping_option_id?': type('string').describe(
    'The ID of the shipping option used in the order.',
  ),
  'data?': type({}).describe(
    'Any data useful for the fulfillment provider to handle the fulfillment.',
  ),
  'packed_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time the fulfillment was packed.'),
  'shipped_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time the fulfillment was shipped.'),
  'delivered_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time the fulfillment was delivered.'),
  'canceled_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time the fulfillment was canceled.'),
  'metadata?': type({}).describe(
    "The fulfillment's metadata, used to store custom key-value pairs.",
  ),
})
  .describe("The filfillment's details.")
  .configure({ ref: 'AdminCreateFulfillment' })

export type AdminCreateFulfillment = typeof AdminCreateFulfillmentSchema.infer

export const AdminCreateFulfillmentSetServiceZoneSchema = type({
  name: type('string').describe("The service zone's name."),
  geo_zones: type(
    type(
      type(
        type(
          type({
            metadata: type({}).describe("The geo zone's metadata."),
            country_code: type('string').describe("The geo zone's country code."),
            type: type('string').describe("The geo zone's type."),
          }).describe('A country geo zone.'),
        ).or(
          type({
            metadata: type({}).describe("The geo zone's metadata."),
            country_code: type('string').describe("The geo zone's country code."),
            type: type('string').describe("The geo zone's type."),
            province_code: type('string').describe(
              "The geo zone's ISO 3166-2 province code. Must be lower-case.",
            ),
          }).describe('A province geo zone.'),
        ),
      ).or(
        type({
          metadata: type({}).describe("The geo zone's metadata."),
          country_code: type('string').describe("The geo zone's country code."),
          type: type('string').describe("The geo zone's type."),
          province_code: type('string').describe(
            "The geo zone's ISO 3166-2 province code. Must be lower-case.",
          ),
          city: type('string').describe("The geo zone's city."),
        }).describe('A city geo zone'),
      ),
    ).or(
      type({
        metadata: type({}).describe("The geo zone's metadata."),
        country_code: type('string').describe("The geo zone's country code."),
        type: type('string').describe("The geo zone's type."),
        province_code: type('string').describe(
          "The geo zone's ISO 3166-2 province code. Must be lower-case.",
        ),
        city: type('string').describe("The geo zone's city."),
        postal_expression: type({}).describe("The geo zone's postal expression or ZIP code."),
      }).describe('A ZIP geo zone.'),
    ),
  )
    .array()
    .describe("The service zone's geo zones."),
})
  .describe('Details of the service zone to create for the fulfillment set.')
  .configure({ ref: 'AdminCreateFulfillmentSetServiceZone' })

export type AdminCreateFulfillmentSetServiceZone =
  typeof AdminCreateFulfillmentSetServiceZoneSchema.infer

export const AdminCreateFulfillmentShipmentSchema = type({
  labels: type(AdminCreateFulfillmentLabelSchema).array().describe("The shipment's labels."),
})
  .describe('Details of the shipment to create for a fulfillment.')
  .configure({ ref: 'AdminCreateFulfillmentShipment' })

export type AdminCreateFulfillmentShipment = typeof AdminCreateFulfillmentShipmentSchema.infer

export const AdminCreateGiftCardParamsSchema = type({
  code: type('string').describe("The gift card's code."),
  value: type('number').describe("The gift card's amount."),
  currency_code: type('string').describe("The gift card's currency code."),
  expires_at: type('string').describe('The date the gift card expires at.'),
  reference_id: type('string').describe("The gift card's reference ID."),
  reference: type('string').describe("The gift card's reference."),
  line_item_id: type('string').describe('The ID of the line item associated with the gift card.'),
  customer_id: type('string').describe('The ID of the customer associated with the gift card.'),
  metadata: type({}).describe("The gift card's metadata, can hold custom key-value pairs."),
})
  .describe('The details of the gift card to create.')
  .configure({ ref: 'AdminCreateGiftCardParams' })

export type AdminCreateGiftCardParams = typeof AdminCreateGiftCardParamsSchema.infer

export const AdminCreateInventoryItemSchema = type({
  'sku?': type('string').describe("The inventory item's SKU."),
  'hs_code?': type('string').describe("The inventory item's HS code."),
  'weight?': type('number').describe("The inventory item's weight."),
  'length?': type('number').describe("The inventory item's length."),
  'height?': type('number').describe("The inventory item's height."),
  'width?': type('number').describe("The inventory item's width."),
  'origin_country?': type('string').describe("The inventory item's origin country."),
  'mid_code?': type('string').describe("The inventory item's mid code."),
  'material?': type('string').describe("The inventory item's material."),
  'title?': type('string').describe("The inventory item's title."),
  'description?': type('string').describe(
    'The description of the variant associated with the inventory item.',
  ),
  'requires_shipping?': type('boolean').describe('Whether the item requires shipping.'),
  'thumbnail?': type('string').describe("The inventory item's thumbnail."),
  'metadata?': type({}).describe(
    "The inventory item's metadata, used to store custom key-value pairs.",
  ),
  'location_levels?': type(AdminBatchCreateInventoryItemLocationLevelsSchema)
    .array()
    .describe("The inventory item's location levels."),
  'unit_of_measure?': type('string').describe("The inventory item's unit of measure."),
})
  .describe("The inventory item's details.")
  .configure({ ref: 'AdminCreateInventoryItem' })

export type AdminCreateInventoryItem = typeof AdminCreateInventoryItemSchema.infer

export const AdminCreateOrderCreditLineSchema = type({
  amount: type('number').describe('The amount of the credit line.'),
  reference: type('string').describe('The name of the table that the credit line is referencing.'),
  reference_id: type('string').describe(
    'The ID of a record in the table that the credit line is referencing.',
  ),
  'metadata?': type({}).describe("The credit line's metadata, can hold custom key-value pairs."),
})
  .describe('The details of a credit line to add to an order.')
  .configure({ ref: 'AdminCreateOrderCreditLine' })

export type AdminCreateOrderCreditLine = typeof AdminCreateOrderCreditLineSchema.infer

export const AdminCreatePaymentCollectionSchema = type({
  order_id: type('string').describe('The ID of the associated order.'),
  amount: type('number').describe('The amount to be paid.'),
})
  .describe("The payment collection's details.")
  .configure({ ref: 'AdminCreatePaymentCollection' })

export type AdminCreatePaymentCollection = typeof AdminCreatePaymentCollectionSchema.infer

export const AdminCreatePriceListPriceSchema = type({
  currency_code: type('string').describe("The price's currency code."),
  amount: type('number').describe("The price's amount."),
  variant_id: type('string').describe('The ID of the product variant this price is for.'),
  'min_quantity?': type('number').describe(
    'The minimum quantity required in the cart for this price to be applied.',
  ),
  'max_quantity?': type('number').describe(
    "The maximum quantity in the cart that shouldn't be crossed for this price to be applied.",
  ),
  'rules?': type({}).describe("The price's rules."),
})
  .describe('The details of a price to be created within a price list.')
  .configure({ ref: 'AdminCreatePriceListPrice' })

export type AdminCreatePriceListPrice = typeof AdminCreatePriceListPriceSchema.infer

export const AdminCreatePriceListSchema = type({
  title: type('string').describe("The price list's title."),
  description: type('string').describe("The price list's description."),
  'starts_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time the price list starts at.'),
  'ends_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time the price list ends at.'),
  'status?': type("'active' | 'draft'").describe("The price list's status."),
  'type?': type("'sale' | 'override'").describe("The price list's type."),
  'rules?': type({}).describe("The price list's rules."),
  'prices?': type(AdminCreatePriceListPriceSchema).array().describe("The price list's prices."),
  'metadata?': type({}).describe('Key-value pairs of custom data.'),
})
  .describe("The price list's details.")
  .configure({ ref: 'AdminCreatePriceList' })

export type AdminCreatePriceList = typeof AdminCreatePriceListSchema.infer

export const AdminCreatePricePreferenceSchema = type({
  attribute: type('string').describe('The name of the attribute the price preference applies on.'),
  value: type('string').describe("The attribute's value."),
  'is_tax_inclusive?': type('boolean').describe(
    'Whether the price is tax inclusive if the value of the specified attribute matches the specified value.',
  ),
})
  .describe("The price preference's details.")
  .configure({ ref: 'AdminCreatePricePreference' })

export type AdminCreatePricePreference = typeof AdminCreatePricePreferenceSchema.infer

export const AdminCreateProductCategorySchema = type({
  name: type('string').describe("The product category's name."),
  'description?': type('string').describe("The product category's description."),
  'handle?': type('string').describe("The product category's handle."),
  'is_internal?': type('boolean').describe(
    'Whether the product category is only used and seen by admin users.',
  ),
  'is_active?': type('boolean').describe('Whether the product category is active.'),
  'parent_category_id?': type('string').describe(
    "The ID of a category that's the parent of this one.",
  ),
  'rank?': type('number').describe(
    'The sorting order of the product category among sibling categories.',
  ),
  'metadata?': type({}).describe(
    "The product category's metadata, used to store custom key-value pairs.",
  ),
  'external_id?': type('string').describe(
    'The ID of the product category in an external or third-party system.',
  ),
})
  .describe("The product category's details.")
  .configure({ ref: 'AdminCreateProductCategory' })

export type AdminCreateProductCategory = typeof AdminCreateProductCategorySchema.infer

export const AdminCreateProductTagSchema = type({
  value: type('string').describe("The product tag's value."),
  'metadata?': type({}).describe(
    "The product tag's metadata, used to store custom key-value pairs.",
  ),
  'external_id?': type('string').describe(
    'The ID of the product tag in an external or third-party system.',
  ),
})
  .describe("The product tag's details.")
  .configure({ ref: 'AdminCreateProductTag' })

export type AdminCreateProductTag = typeof AdminCreateProductTagSchema.infer

export const AdminCreateProductTypeSchema = type({
  'metadata?': type({}).describe("The product's metadata, used to store custom key-value pairs."),
  value: type('string').describe("The product type's value."),
  'external_id?': type('string').describe(
    'The ID of the product type in an external or third-party system.',
  ),
})
  .describe('The details of the product type to create.')
  .configure({ ref: 'AdminCreateProductType' })

export type AdminCreateProductType = typeof AdminCreateProductTypeSchema.infer

export const AdminCreatePromotionRuleSchema = type({
  operator: type("'gte' | 'lte' | 'gt' | 'lt' | 'eq' | 'ne' | 'in'").describe(
    "The operator used to check whether the buy rule applies on a cart. For example, `eq` means that the cart's value for the specified attribute must match the specified value.",
  ),
  'description?': type('string').describe("The rule's description."),
  attribute: type('string').describe(
    'The attribute to compare against when checking whether a promotion can be applied on a cart.',
  ),
  values: type(type('string').describe("The attribute's value.")).or(
    type(type('string').describe('An attribute value.'))
      .array()
      .describe('The allowed attribute values.'),
  ),
})
  .describe("The promotion rule's details.")
  .configure({ ref: 'AdminCreatePromotionRule' })

export type AdminCreatePromotionRule = typeof AdminCreatePromotionRuleSchema.infer

export const AdminCreatePropertyLabelSchema = type({
  entity: type('string').describe('The name of the entity the property label belongs to.'),
  property: type('string').describe('The property the label is for.'),
  label: type('string').describe('The label to use for the property.'),
  'description?': type('string').describe('The description of the property label.'),
})
  .describe('The details of a property label to create.')
  .configure({ ref: 'AdminCreatePropertyLabel' })

export type AdminCreatePropertyLabel = typeof AdminCreatePropertyLabelSchema.infer

export const AdminCreateRefundReasonSchema = type({
  label: type('string').describe("The refund reason's label."),
  'description?': type('string').describe("The refund reason's description."),
  code: type('string').describe("The refund reason's code."),
})
  .describe("The refund reason's details.")
  .configure({ ref: 'AdminCreateRefundReason' })

export type AdminCreateRefundReason = typeof AdminCreateRefundReasonSchema.infer

export const AdminCreateRegionSchema = type({
  name: type('string').describe("The region's name."),
  currency_code: type('string').describe("The region's currency code."),
  'countries?': type(type('string').describe('A country code.'))
    .array()
    .describe("The region's countries."),
  'automatic_taxes?': type('boolean').describe(
    'Whether taxes are calculated automatically during checkout in this region.',
  ),
  'is_tax_inclusive?': type('boolean').describe('Whether prices in this region are tax inclusive.'),
  'payment_providers?': type(type('string').describe("A payment provider's ID."))
    .array()
    .describe('The payment providers enabled in this region.'),
  'metadata?': type({}).describe("The region's metadata, used to store custom key-value pairs."),
})
  .describe("The region's details.")
  .configure({ ref: 'AdminCreateRegion' })

export type AdminCreateRegion = typeof AdminCreateRegionSchema.infer

export const AdminCreateReservationSchema = type({
  'line_item_id?': type('string').describe(
    'The ID of the line item this reservation is created for.',
  ),
  location_id: type('string').describe('The ID of the location the quantity is reserved from.'),
  inventory_item_id: type('string').describe(
    "The ID of the inventory item associated with the line item's variant.",
  ),
  quantity: type('number').describe('The reserved quantity.'),
  'description?': type('string').describe("The reservation's description."),
  'metadata?': type({}).describe(
    "The reservation's metadata, used to store custom key-value pairs.",
  ),
})
  .describe("The reservation's details.")
  .configure({ ref: 'AdminCreateReservation' })

export type AdminCreateReservation = typeof AdminCreateReservationSchema.infer

export const AdminCreateReturnReasonSchema = type({
  value: type('string').describe("The return reason's value."),
  label: type('string').describe("The return reason's label."),
  'description?': type('string').describe("The return reason's description."),
  'parent_return_reason_id?': type('string').describe('The ID of the parent return reason.'),
  'metadata?': type({}).describe("The return reason's metadata, can hold custom key-value pairs."),
})
  .describe('The details of the return reason to create.')
  .configure({ ref: 'AdminCreateReturnReason' })

export type AdminCreateReturnReason = typeof AdminCreateReturnReasonSchema.infer

export const AdminCreateSalesChannelSchema = type({
  name: type('string').describe("The sales channel's name."),
  'description?': type('string').describe("The sales channel's description."),
  'is_disabled?': type('boolean').describe('Whether the sales channel is disabled.'),
  'metadata?': type({}).describe(
    "The sales channel's metadata, used to store custom key-value pairs.",
  ),
})
  .describe("The sales channel's details.")
  .configure({ ref: 'AdminCreateSalesChannel' })

export type AdminCreateSalesChannel = typeof AdminCreateSalesChannelSchema.infer

export const AdminCreateShippingProfileSchema = type({
  name: type('string').describe("The shipping profile's name."),
  type: type('string').describe("The shipping profile's type."),
  'metadata?': type({}).describe(
    "The shipping profile's metadata, used to store custom key-value pairs.",
  ),
})
  .describe("The shipping profile's details.")
  .configure({ ref: 'AdminCreateShippingProfile' })

export type AdminCreateShippingProfile = typeof AdminCreateShippingProfileSchema.infer

export const AdminUpsertStockLocationAddressSchema = type({
  address_1: type('string').describe("The address's first line."),
  'address_2?': type('string').describe("The address's second line."),
  'company?': type('string').describe("The address's company."),
  country_code: type('string').describe("The address's country code."),
  'city?': type('string').describe("The address's city."),
  'phone?': type('string').describe("The address's phone."),
  'postal_code?': type('string').describe("The address's postal code."),
  'province?': type('string').describe(
    "The address's ISO 3166-2 province code. Must be lower-case.",
  ),
  'metadata?': type({}).describe("The address's metadata."),
})
  .describe('The details of the stock location address to create.')
  .configure({ ref: 'AdminUpsertStockLocationAddress' })

export type AdminUpsertStockLocationAddress = typeof AdminUpsertStockLocationAddressSchema.infer

export const AdminCreateStockLocationSchema = type({
  name: type('string').describe("The stock location's name."),
  'address_id?': type('string').describe("The ID of the stock location's address."),
  'address?': AdminUpsertStockLocationAddressSchema,
  'metadata?': type({}).describe(
    "The stock location's metadata, used to store custom key-value pairs.",
  ),
})
  .describe("The stock location's details.")
  .configure({ ref: 'AdminCreateStockLocation' })

export type AdminCreateStockLocation = typeof AdminCreateStockLocationSchema.infer

export const AdminCreateStockLocationFulfillmentSetSchema = type({
  name: type('string').describe("The fulfillment set's name."),
  type: type('string').describe("The fulfillment set's type."),
})
  .describe('The fulfillment set to create.')
  .configure({ ref: 'AdminCreateStockLocationFulfillmentSet' })

export type AdminCreateStockLocationFulfillmentSet =
  typeof AdminCreateStockLocationFulfillmentSetSchema.infer

export const AdminCreateStoreCreditAccountSchema = type({
  currency_code: type('string').describe("The store credit account's currency code."),
  'customer_id?': type('string').describe(
    'The ID of the customer that the store credit account belongs to.',
  ),
  'metadata?': type({}).describe(
    "The store credit account's metadata, can hold custom key-value pairs.",
  ),
})
  .describe('The details of the store credit account to create.')
  .configure({ ref: 'AdminCreateStoreCreditAccount' })

export type AdminCreateStoreCreditAccount = typeof AdminCreateStoreCreditAccountSchema.infer

export const AdminCreateTaxRateRuleSchema = type({
  reference: type('string').describe(
    'The name of a table in the database that this rule points to.',
  ),
  reference_id: type('string').describe('The ID of a record in the table specified in reference.'),
})
  .describe("The tax rate rule's details.")
  .configure({ ref: 'AdminCreateTaxRateRule' })

export type AdminCreateTaxRateRule = typeof AdminCreateTaxRateRuleSchema.infer

export const AdminCreateTaxRateSchema = type({
  name: type('string').describe("The tax rate's name."),
  tax_region_id: type('string').describe('The ID of the tax region this rate belongs to.'),
  'rate?': type('number').describe('The rate to charge.'),
  code: type('string').describe('The code the tax rate is identified by.'),
  'rules?': type(AdminCreateTaxRateRuleSchema).array().describe("The tax rate's rules."),
  'is_default?': type('boolean').describe('Whether the tax rate is the default in its tax region.'),
  'is_combinable?': type('boolean').describe(
    'Whether the tax rate should be combined with parent rates.',
  ),
  'metadata?': type({}).describe("The tax rate's metadata, used to store custom key-value pairs."),
})
  .describe("The tax rate's details.")
  .configure({ ref: 'AdminCreateTaxRate' })

export type AdminCreateTaxRate = typeof AdminCreateTaxRateSchema.infer

export const AdminCreateTaxRegionSchema = type({
  country_code: type('string').describe("The tax region's country code."),
  'province_code?': type('string').describe(
    "The tax region's ISO 3166-2 province code. Must be lower-case.",
  ),
  'parent_id?': type('string').describe('The ID of the parent tax region.'),
  'default_tax_rate?': type({
    'rate?': type('number').describe('The rate to charge.'),
    code: type('string').describe('The code the tax rate is identified by'),
    name: type('string').describe("The default tax rate's name."),
    'is_combinable?': type('boolean').describe(
      'Whether the tax rate should be combined with parent rates.',
    ),
    'metadata?': type({}).describe(
      "The default tax rate's metadata, used to store custom key-value pairs.",
    ),
  }).describe("The tax region's default tax rate."),
  'metadata?': type({}).describe(
    "The tax region's metadata, used to store custom key-value pairs.",
  ),
  'provider_id?': type('string').describe(
    'The ID of the tax provider used to calculate the tax rate in this tax region.',
  ),
})
  .describe("The tax region's details.")
  .configure({ ref: 'AdminCreateTaxRegion' })

export type AdminCreateTaxRegion = typeof AdminCreateTaxRegionSchema.infer

export const AdminCreateTranslationSchema = type({
  reference: type('string').describe('The resource that the translation belongs to.'),
  reference_id: type('string').describe(
    'The ID of the resource that the translation belongs to. For example, the ID of a product.',
  ),
  locale_code: type('string').describe("The translation's locale code in BCP 47 format."),
  translations: type({}).describe(
    'The translation key-value pairs. Each key is a field in the resource, and the value is the translated text.',
  ),
})
  .describe("The translation's details.")
  .configure({ ref: 'AdminCreateTranslation' })

export type AdminCreateTranslation = typeof AdminCreateTranslationSchema.infer

export const AdminCreateVariantInventoryItemSchema = type({
  required_quantity: type('number').describe('The quantity of the variant in the inventory item.'),
  inventory_item_id: type('string').describe("The inventory item's ID."),
})
  .describe('The details of the variant-inventory item association.')
  .configure({ ref: 'AdminCreateVariantInventoryItem' })

export type AdminCreateVariantInventoryItem = typeof AdminCreateVariantInventoryItemSchema.infer

export const AdminCreateViewConfigurationSchema = type({
  'is_system_default?': type('boolean').describe(
    "Whether the view is the system default. If so, it will be used as the default view for all users that don't have a custom active view set.",
  ),
  'set_active?': type('boolean').describe('Whether the view is set as active.'),
  'configuration?': type({
    visible_columns: type(type('string').describe("The visible column's name."))
      .array()
      .describe("The configuration's visible columns."),
    column_order: type(type('string').describe("The column's name."))
      .array()
      .describe('The columns in the order they should be displayed.'),
    'search?': type('string').describe('The search query used in the view.'),
    'column_widths?': type({}).describe('The column widths in the view.'),
    'filters?': type({}).describe('The filters applied to the view.'),
    'sorting?': type({
      id: type('string').describe('The ID of the sorting column.'),
      desc: type('boolean').describe('Whether the sorting is descending.'),
    }).describe('The sorting applied to the view.'),
  }).describe("The view's configuration."),
  'name?': type('string').describe("The view's name."),
})
  .describe('The details of a view configuration to create.')
  .configure({ ref: 'AdminCreateViewConfiguration' })

export type AdminCreateViewConfiguration = typeof AdminCreateViewConfigurationSchema.infer

export const AdminCreateWorkflowsAsyncResponseSchema = type({
  transaction_id: type('string').describe("The workflows execution's transaction ID."),
  step_id: type('string').describe('The ID of the step whose status was changed.'),
  'response?': type('unknown').describe("Sets the step's response. It accepts any type."),
  'compensate_input?': type('unknown').describe(
    "Sets the compensation function's input. It accepts any response.",
  ),
  'action?': type("'invoke' | 'compensate'").describe('Whether to invoke or compensate the step.'),
})
  .describe("The details of changing a workflow execution's step status.")
  .configure({ ref: 'AdminCreateWorkflowsAsyncResponse' })

export type AdminCreateWorkflowsAsyncResponse = typeof AdminCreateWorkflowsAsyncResponseSchema.infer

export const AdminCreateWorkflowsRunSchema = type({
  'input?': type('unknown').describe('The input to pass to the workflow. Can be of any type.'),
  'transaction_id?': type('string').describe("The ID of the workflow execution's transaction."),
})
  .describe('The details of the workflow to execute.')
  .configure({ ref: 'AdminCreateWorkflowsRun' })

export type AdminCreateWorkflowsRun = typeof AdminCreateWorkflowsRunSchema.infer

export const AdminCreditStoreCreditAccountParamsSchema = type({
  amount: type('number').describe('The amount to credit the store credit account with.'),
  'note?': type('string').describe('An additional note to add to the store credit transaction.'),
})
  .describe('The details of crediting a store credit account.')
  .configure({ ref: 'AdminCreditStoreCreditAccountParams' })

export type AdminCreditStoreCreditAccountParams =
  typeof AdminCreditStoreCreditAccountParamsSchema.infer

export const AdminCurrencySchema = type({
  code: type('string').describe("The currency's code."),
  symbol: type('string').describe("The currency's symbol."),
  symbol_native: type('string').describe(
    "The currency's native symbol, if different than the symbol.",
  ),
  name: type('string').describe("The currency's name."),
  decimal_digits: type('number').describe(
    'The number of digits after the decimal for prices in this currency.',
  ),
  rounding: type('number').describe('The rounding percision applied on prices in this currency.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe("The currency's creation date."),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe("The currency's update date."),
  deleted_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe("The currency's deletion date."),
})
  .describe("The currency's currencies.")
  .configure({ ref: 'AdminCurrency' })

export type AdminCurrency = typeof AdminCurrencySchema.infer

export const AdminCurrencyListResponseSchema = type({
  limit: type('number').describe('The maximum number of items returned.'),
  offset: type('number').describe(
    'The number of items skipped before retrieving the returned items.',
  ),
  count: type('number').describe('The total number of items.'),
  currencies: type(AdminCurrencySchema).array().describe('The list of currencies.'),
  'estimate_count?': type('number').describe(
    'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
  ),
})
  .describe('The paginated list of currencies.')
  .configure({ ref: 'AdminCurrencyListResponse' })

export type AdminCurrencyListResponse = typeof AdminCurrencyListResponseSchema.infer

export const AdminCurrencyResponseSchema = type({ currency: AdminCurrencySchema })
  .describe("The currency's details.")
  .configure({ ref: 'AdminCurrencyResponse' })

export type AdminCurrencyResponse = typeof AdminCurrencyResponseSchema.infer

export const AdminCustomerAddressResponseSchema = type({ address: AdminCustomerAddressSchema })
  .describe("The address's details.")
  .configure({ ref: 'AdminCustomerAddressResponse' })

export type AdminCustomerAddressResponse = typeof AdminCustomerAddressResponseSchema.infer

export const AdminCustomerGroupResponseSchema = type({ customer_group: AdminCustomerGroupSchema })
  .describe("The customer group's details.")
  .configure({ ref: 'AdminCustomerGroupResponse' })

export type AdminCustomerGroupResponse = typeof AdminCustomerGroupResponseSchema.infer

export const AdminCustomerInGroupFiltersSchema = type({
  'id?': type(type('string').describe("Filter by a customer's ID.")).or(
    type(type('string').describe("A customer's ID.")).array().describe('Filter by customer IDs.'),
  ),
  'email?': type(
    type(type('string.email').describe("Filter by a customer's email.")).or(
      type(type('string.email').describe("A customer's email."))
        .array()
        .describe('Filter by customer emails.'),
    ),
  ).or(
    type({
      '$and?': type(type({}))
        .array()
        .describe(
          "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
        ),
      '$or?': type(type({}))
        .array()
        .describe(
          "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
        ),
      '$eq?': type(type('string').describe('Filter by an exact match.')).or(
        type(type('string').describe('Filter by an exact match.'))
          .array()
          .describe('Filter by exact matches'),
      ),
      '$ne?': type('string').describe('Filter by values not equal to this parameter.'),
      '$in?': type(type('string').describe('Filter by values in this array.'))
        .array()
        .describe('Filter by values in this array.'),
      '$nin?': type(type('string').describe('Filter by values not in this array.'))
        .array()
        .describe('Filter by values not in this array.'),
      '$not?': type(
        type(
          type('string').describe(
            'Filter by values not matching the conditions in this parameter.',
          ),
        ).or(type({}).describe('Filter by values not matching the conditions in this parameter.')),
      ).or(
        type(
          type('string').describe(
            'Filter by values not matching the conditions in this parameter.',
          ),
        )
          .array()
          .describe('Filter by values not matching the conditions in this parameter.'),
      ),
      '$gt?': type('string').describe(
        'Filter by values greater than this parameter. Useful for numbers and dates only.',
      ),
      '$gte?': type('string').describe(
        'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
      ),
      '$lt?': type('string').describe(
        'Filter by values less than this parameter. Useful for numbers and dates only.',
      ),
      '$lte?': type('string').describe(
        'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
      ),
      '$like?': type('string').describe('Apply a `like` filter. Useful for strings only.'),
      '$re?': type('string').describe('Apply a regex filter. Useful for strings only.'),
      '$ilike?': type('string').describe(
        'Apply a case-insensitive `like` filter. Useful for strings only.',
      ),
      '$fulltext?': type('string').describe('Filter to apply on full-text properties.'),
      '$overlap?': type(
        type('string').describe('Filter arrays that have overlapping values with this parameter.'),
      )
        .array()
        .describe('Filter arrays that have overlapping values with this parameter.'),
      '$contains?': type(
        type('string').describe('Filter arrays that contain some of the values of this parameter.'),
      )
        .array()
        .describe('Filter arrays that contain some of the values of this parameter.'),
      '$contained?': type(
        type('string').describe('Filter arrays that contain all values of this parameter.'),
      )
        .array()
        .describe('Filter arrays that contain all values of this parameter.'),
      '$exists?': type('boolean').describe(
        'Filter by whether a value for this parameter exists (not `null`).',
      ),
    }).describe("Apply filters on the customer's email."),
  ),
  'default_billing_address_id?': type(
    type('string').describe("Filter by the ID of a customer's default billing address."),
  ).or(
    type(type('string').describe("The ID of a customer's default billing address."))
      .array()
      .describe("Filter by the IDs of a customers' default billing address."),
  ),
  'default_shipping_address_id?': type(
    type('string').describe("Filter by the ID of a customer's default shipping address."),
  ).or(
    type(type('string').describe("The ID of a customer's default shipping address."))
      .array()
      .describe("Filter by the IDs of a customers' default shipping address."),
  ),
  'company_name?': type(type('string').describe("Filter by a customer's company name.")).or(
    type(type('string').describe('A company name.'))
      .array()
      .describe("Filter by customers' company names."),
  ),
  'first_name?': type(type('string').describe("Filter by a customer's first name.")).or(
    type(type('string').describe('A first name.'))
      .array()
      .describe("Filter by customers' first names."),
  ),
  'last_name?': type(type('string').describe("Filter by a customer's last name.")).or(
    type(type('string').describe('A last name.'))
      .array()
      .describe("Filter by customers' last names."),
  ),
  'created_by?': type(
    type('string').describe(
      'Filter by the ID of a user to retrieve the groups of the customers they created.',
    ),
  ).or(
    type(type('string').describe("A user's ID."))
      .array()
      .describe('Filter by the ID of users to retrieve the groups of the customers they created.'),
  ),
  'created_at?': type({
    '$and?': type(type({}))
      .array()
      .describe(
        "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
      ),
    '$or?': type(type({}))
      .array()
      .describe(
        "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
      ),
    '$eq?': type(type('string').describe('Filter by an exact match.')).or(
      type(type('string').describe('Filter by an exact match.'))
        .array()
        .describe('Filter by exact matches'),
    ),
    '$ne?': type('string').describe('Filter by values not equal to this parameter.'),
    '$in?': type(type('string').describe('Filter by values in this array.'))
      .array()
      .describe('Filter by values in this array.'),
    '$nin?': type(type('string').describe('Filter by values not in this array.'))
      .array()
      .describe('Filter by values not in this array.'),
    '$not?': type(
      type(
        type('string').describe('Filter by values not matching the conditions in this parameter.'),
      ).or(type({}).describe('Filter by values not matching the conditions in this parameter.')),
    ).or(
      type(
        type('string').describe('Filter by values not matching the conditions in this parameter.'),
      )
        .array()
        .describe('Filter by values not matching the conditions in this parameter.'),
    ),
    '$gt?': type('string').describe(
      'Filter by values greater than this parameter. Useful for numbers and dates only.',
    ),
    '$gte?': type('string').describe(
      'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
    ),
    '$lt?': type('string').describe(
      'Filter by values less than this parameter. Useful for numbers and dates only.',
    ),
    '$lte?': type('string').describe(
      'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
    ),
    '$like?': type('string').describe('Apply a `like` filter. Useful for strings only.'),
    '$re?': type('string').describe('Apply a regex filter. Useful for strings only.'),
    '$ilike?': type('string').describe(
      'Apply a case-insensitive `like` filter. Useful for strings only.',
    ),
    '$fulltext?': type('string').describe('Filter to apply on full-text properties.'),
    '$overlap?': type(
      type('string').describe('Filter arrays that have overlapping values with this parameter.'),
    )
      .array()
      .describe('Filter arrays that have overlapping values with this parameter.'),
    '$contains?': type(
      type('string').describe('Filter arrays that contain some of the values of this parameter.'),
    )
      .array()
      .describe('Filter arrays that contain some of the values of this parameter.'),
    '$contained?': type(
      type('string').describe('Filter arrays that contain all values of this parameter.'),
    )
      .array()
      .describe('Filter arrays that contain all values of this parameter.'),
    '$exists?': type('boolean').describe(
      'Filter by whether a value for this parameter exists (not `null`).',
    ),
  }).describe("Filter the customer's creation date."),
  'updated_at?': type({
    '$and?': type(type({}))
      .array()
      .describe(
        "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
      ),
    '$or?': type(type({}))
      .array()
      .describe(
        "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
      ),
    '$eq?': type(type('string').describe('Filter by an exact match.')).or(
      type(type('string').describe('Filter by an exact match.'))
        .array()
        .describe('Filter by an exact match.'),
    ),
    '$ne?': type('string').describe('Filter by values not equal to this parameter.'),
    '$in?': type(type('string').describe('Filter by values in this array.'))
      .array()
      .describe('Filter by values in this array.'),
    '$nin?': type(type('string').describe('Filter by values not in this array.'))
      .array()
      .describe('Filter by values not in this array.'),
    '$not?': type(
      type(
        type('string').describe('Filter by values not matching the conditions in this parameter.'),
      ).or(type({}).describe('Filter by values not matching the conditions in this parameter.')),
    ).or(
      type(
        type('string').describe('Filter by values not matching the conditions in this parameter.'),
      )
        .array()
        .describe('Filter by values not matching the conditions in this parameter.'),
    ),
    '$gt?': type('string').describe(
      'Filter by values greater than this parameter. Useful for numbers and dates only.',
    ),
    '$gte?': type('string').describe(
      'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
    ),
    '$lt?': type('string').describe(
      'Filter by values less than this parameter. Useful for numbers and dates only.',
    ),
    '$lte?': type('string').describe(
      'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
    ),
    '$like?': type('string').describe('Apply a `like` filter. Useful for strings only.'),
    '$re?': type('string').describe('Apply a regex filter. Useful for strings only.'),
    '$ilike?': type('string').describe(
      'Apply a case-insensitive `like` filter. Useful for strings only.',
    ),
    '$fulltext?': type('string').describe('Filter to apply on full-text properties.'),
    '$overlap?': type(
      type('string').describe('Filter arrays that have overlapping values with this parameter.'),
    )
      .array()
      .describe('Filter arrays that have overlapping values with this parameter.'),
    '$contains?': type(
      type('string').describe('Filter arrays that contain some of the values of this parameter.'),
    )
      .array()
      .describe('Filter arrays that contain some of the values of this parameter.'),
    '$contained?': type(
      type('string').describe('Filter arrays that contain all values of this parameter.'),
    )
      .array()
      .describe('Filter arrays that contain all values of this parameter.'),
    '$exists?': type('boolean').describe(
      'Filter by whether a value for this parameter exists (not `null`).',
    ),
  }).describe("Filter the customer's update date."),
  'deleted_at?': type({
    '$and?': type(type({}))
      .array()
      .describe(
        "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
      ),
    '$or?': type(type({}))
      .array()
      .describe(
        "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
      ),
    '$eq?': type(type('string').describe('Filter by an exact match.')).or(
      type(type('string').describe('Filter by an exact match.'))
        .array()
        .describe('Filter by an exact match.'),
    ),
    '$ne?': type('string').describe('Filter by values not equal to this parameter.'),
    '$in?': type(type('string').describe('Filter by values in this array.'))
      .array()
      .describe('Filter by values in this array.'),
    '$nin?': type(type('string').describe('Filter by values not in this array.'))
      .array()
      .describe('Filter by values not in this array.'),
    '$not?': type(
      type(
        type('string').describe('Filter by values not matching the conditions in this parameter.'),
      ).or(type({}).describe('Filter by values not matching the conditions in this parameter.')),
    ).or(
      type(
        type('string').describe('Filter by values not matching the conditions in this parameter.'),
      )
        .array()
        .describe('Filter by values not matching the conditions in this parameter.'),
    ),
    '$gt?': type('string').describe(
      'Filter by values greater than this parameter. Useful for numbers and dates only.',
    ),
    '$gte?': type('string').describe(
      'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
    ),
    '$lt?': type('string').describe(
      'Filter by values less than this parameter. Useful for numbers and dates only.',
    ),
    '$lte?': type('string').describe(
      'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
    ),
    '$like?': type('string').describe('Apply a `like` filter. Useful for strings only.'),
    '$re?': type('string').describe('Apply a regex filter. Useful for strings only.'),
    '$ilike?': type('string').describe(
      'Apply a case-insensitive `like` filter. Useful for strings only.',
    ),
    '$fulltext?': type('string').describe('Filter to apply on full-text properties.'),
    '$overlap?': type(
      type('string').describe('Filter arrays that have overlapping values with this parameter.'),
    )
      .array()
      .describe('Filter arrays that have overlapping values with this parameter.'),
    '$contains?': type(
      type('string').describe('Filter arrays that contain some of the values of this parameter.'),
    )
      .array()
      .describe('Filter arrays that contain some of the values of this parameter.'),
    '$contained?': type(
      type('string').describe('Filter arrays that contain all values of this parameter.'),
    )
      .array()
      .describe('Filter arrays that contain all values of this parameter.'),
    '$exists?': type('boolean').describe(
      'Filter by whether a value for this parameter exists (not `null`).',
    ),
  }).describe("Filter the customer's deletion date."),
})
  .describe('Filters to apply on customers to retrieve their groups.')
  .configure({ ref: 'AdminCustomerInGroupFilters' })

export type AdminCustomerInGroupFilters = typeof AdminCustomerInGroupFiltersSchema.infer

export const AdminCustomerResponseSchema = type({ customer: AdminCustomerSchema })
  .describe("The customer's details.")
  .configure({ ref: 'AdminCustomerResponse' })

export type AdminCustomerResponse = typeof AdminCustomerResponseSchema.infer

export const AdminDebitStoreCreditAccountParamsSchema = type({
  amount: type('number').describe(
    "The amount to debit from the store credit account, in the major currency unit. It's deducted from the customer's store credit balance.",
  ),
  'note?': type('string').describe('An additional note to add to the store credit transaction.'),
})
  .describe('The details of debiting a store credit account.')
  .configure({ ref: 'AdminDebitStoreCreditAccountParams' })

export type AdminDebitStoreCreditAccountParams =
  typeof AdminDebitStoreCreditAccountParamsSchema.infer

export const AdminDeletePaymentCollectionResponseSchema = type({
  id: type('string').describe("The payment collection's ID."),
  object: type('string').describe('The name of the object that was deleted.'),
  deleted: type('boolean').describe('Whether the object was deleted.'),
})
  .describe('The result of deleting the payment collection.')
  .configure({ ref: 'AdminDeletePaymentCollectionResponse' })

export type AdminDeletePaymentCollectionResponse =
  typeof AdminDeletePaymentCollectionResponseSchema.infer

export const AdminDismissItemsSchema = type({
  'items?': type(
    type({
      id: type('string').describe('The ID of the item in the order.'),
      quantity: type('number').describe("The item's quantity."),
      'internal_note?': type('string').describe('A note viewed only by admin users.'),
    }).describe("An item's details."),
  )
    .array()
    .describe('The items details.'),
})
  .describe('The items details.')
  .configure({ ref: 'AdminDismissItems' })

export type AdminDismissItems = typeof AdminDismissItemsSchema.infer

export const AdminDraftOrderSchema = type({
  payment_collections: type(AdminPaymentCollectionSchema)
    .array()
    .describe("The draft order's payment collections."),
  'fulfillments?': type(AdminOrderFulfillmentSchema)
    .array()
    .describe("The draft order's fulfillments."),
  'sales_channel?': AdminSalesChannelSchema,
  'customer?': AdminCustomerSchema,
  'shipping_address?': AdminOrderAddressSchema,
  'billing_address?': AdminOrderAddressSchema,
  items: type(AdminOrderLineItemSchema).array().describe("The draft order's items."),
  shipping_methods: type(AdminOrderShippingMethodSchema)
    .array()
    .describe("The draft order's shipping methods."),
  status: type('string').describe("The draft order's status."),
  currency_code: type('string').describe("The draft order's currency code."),
  id: type('string').describe("The draft order's ID."),
  version: type('number').describe("The draft order's version."),
  region_id: type('string').describe('The ID of the region associated with the draft order.'),
  customer_id: type('string').describe('The ID of the customer that the draft order belongs to.'),
  sales_channel_id: type('string').describe(
    'The ID of the sales channel that the draft order is placed in.',
  ),
  email: type('string.email').describe('The customer email associated with the draft order.'),
  'display_id?': type('number').describe("The draft order's display ID."),
  payment_status: type(
    "'not_paid' | 'awaiting' | 'authorized' | 'partially_authorized' | 'canceled' | 'captured' | 'partially_captured' | 'partially_refunded' | 'refunded' | 'requires_action'",
  ).describe("The draft order's payment status."),
  fulfillment_status: type(
    "'canceled' | 'not_fulfilled' | 'partially_fulfilled' | 'fulfilled' | 'partially_shipped' | 'shipped' | 'partially_delivered' | 'delivered'",
  ).describe("The draft order's fulfillment status."),
  'transactions?': type(BaseOrderTransactionSchema)
    .array()
    .describe("The draft order's transactions."),
  summary: BaseOrderSummarySchema,
  'metadata?': type({}).describe("The draft order's metadata, can hold custom key-value pairs."),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the draft order was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the draft order was updated.'),
  original_item_total: type('number').describe(
    "The total of the draft order's items including taxes, excluding promotions.",
  ),
  original_item_subtotal: type('number').describe(
    "The total of the draft order's items excluding taxes, including promotions.",
  ),
  original_item_tax_total: type('number').describe(
    "The tax total of the draft order's items excluding promotions.",
  ),
  item_total: type('number').describe(
    "The total of the draft order's items including taxes and promotions.",
  ),
  item_subtotal: type('number').describe(
    "The total of the draft order's items excluding taxes, including promotions.",
  ),
  item_tax_total: type('number').describe(
    "The tax total of the draft order's items including promotions.",
  ),
  original_total: type('number').describe(
    "The draft order's total excluding promotions, including taxes.",
  ),
  original_subtotal: type('number').describe(
    "The draft order's total excluding taxes, including promotions.",
  ),
  original_tax_total: type('number').describe("The draft order's tax total, excluding promotions."),
  total: type('number').describe("The draft order's total including taxes and promotions."),
  subtotal: type('number').describe(
    "The draft order's total excluding taxes, including promotions.",
  ),
  tax_total: type('number').describe("The draft order's tax total including promotions."),
  discount_total: type('number').describe("The draft order's discount or promotions total."),
  discount_tax_total: type('number').describe(
    "The tax total of draft order's discount or promotion.",
  ),
  gift_card_total: type('number').describe("The draft order's gift card total."),
  gift_card_tax_total: type('number').describe("The tax total of the draft order's gift card."),
  shipping_total: type('number').describe(
    "The draft order's shipping total including taxes and promotions.",
  ),
  shipping_subtotal: type('number').describe(
    "The draft order's shipping total excluding taxes, including promotions.",
  ),
  shipping_tax_total: type('number').describe("The tax total of the draft order's shipping."),
  original_shipping_total: type('number').describe(
    "The draft order's shipping total including taxes, excluding promotions.",
  ),
  original_shipping_subtotal: type('number').describe(
    "The draft order's shipping total excluding taxes, including promotions.",
  ),
  original_shipping_tax_total: type('number').describe(
    "The tax total of the draft order's shipping excluding promotions.",
  ),
  'region?': AdminRegionSchema,
  'credit_lines?': type(OrderCreditLineSchema).array().describe("The draft order's credit lines."),
  credit_line_total: type('number').describe("The draft order's credit line total."),
  item_discount_total: type('number').describe(
    "The total discount amount applied on the draft order's items.",
  ),
  shipping_discount_total: type('number').describe(
    "The total discount amount applied on the draft order's shipping.",
  ),
  'custom_display_id?': type('string').describe('The custom display ID of the draft order.'),
})
  .describe("The draft order's details.")
  .configure({ ref: 'AdminDraftOrder' })

export type AdminDraftOrder = typeof AdminDraftOrderSchema.infer

export const AdminDraftOrderListResponseSchema = type({
  limit: type('number').describe('The maximum number of items retrieved.'),
  offset: type('number').describe(
    'The number of items skipped before retrieving the returned items.',
  ),
  count: type('number').describe('The total count of items available.'),
  draft_orders: type(AdminDraftOrderSchema).array().describe('The list of draft orders.'),
  'estimate_count?': type('number').describe(
    'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
  ),
})
  .describe('The list of draft orders with pagination fields.')
  .configure({ ref: 'AdminDraftOrderListResponse' })

export type AdminDraftOrderListResponse = typeof AdminDraftOrderListResponseSchema.infer

export const AdminDraftOrderParamsSchema = type({
  'fields?': type('string').describe(
    'Comma-separated fields that should be included in the returned data. if a field is prefixed with `+` it will be added to the default fields, using `-` will remove it from the default fields. without prefix it will replace the entire default fields.',
  ),
})
  .describe('The parameters for retrieving draft orders.')
  .configure({ ref: 'AdminDraftOrderParams' })

export type AdminDraftOrderParams = typeof AdminDraftOrderParamsSchema.infer

export const AdminDraftOrderPreviewSchema = type({
  return_requested_total: type('number').describe('The total of the requested return.'),
  order_change: AdminOrderChangeSchema,
  items: type(AdminOrderLinePreviewSchema).array().describe("The order's items."),
  'shipping_methods?': type(
    type(BaseOrderShippingMethodSchema).and(
      type({
        'actions?': type(BaseOrderChangeActionSchema)
          .array()
          .describe('The actions applied on the shipping method.'),
      }).describe("The shipping method's details."),
    ),
  )
    .array()
    .describe("The order's shipping methods."),
  currency_code: type('string').describe("The order's currency code."),
  version: type('number').describe("The order's version when this preview is applied."),
  id: type('string').describe("The order's ID."),
  region_id: type('string').describe("The ID of the order's associated region."),
  customer_id: type('string').describe('The ID of the customer that placed the order.'),
  sales_channel_id: type('string').describe(
    'The ID of the sales channel that the order was placed in.',
  ),
  email: type('string.email').describe('The email of the customer that placed the order.'),
  'display_id?': type('number').describe("The order's display ID."),
  'shipping_address?': AdminOrderAddressSchema,
  'billing_address?': AdminOrderAddressSchema,
  payment_collections: type(AdminPaymentCollectionSchema)
    .array()
    .describe("The order's payment collections."),
  payment_status: type(
    "'canceled' | 'not_paid' | 'awaiting' | 'authorized' | 'partially_authorized' | 'captured' | 'partially_captured' | 'partially_refunded' | 'refunded' | 'requires_action'",
  ).describe("The order's payment status."),
  'fulfillments?': type(AdminOrderFulfillmentSchema).array().describe("The order's fulfillments."),
  fulfillment_status: type(
    "'canceled' | 'not_fulfilled' | 'partially_fulfilled' | 'fulfilled' | 'partially_shipped' | 'shipped' | 'partially_delivered' | 'delivered'",
  ).describe("The order's fulfillment status."),
  'transactions?': type(BaseOrderTransactionSchema).array().describe("The order's transactions."),
  summary: BaseOrderSummarySchema,
  'metadata?': type({}).describe("The order's metadata, can hold custom key-value pairs."),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the order was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the order was updated.'),
  original_item_total: type('number').describe(
    "The total of the order's items including taxes, excluding promotions.",
  ),
  original_item_subtotal: type('number').describe(
    "The total of the order's items excluding taxes, including promotions.",
  ),
  original_item_tax_total: type('number').describe(
    "The tax total of the order's items excluding promotions.",
  ),
  item_total: type('number').describe(
    "The total of the order's items including taxes and promotions.",
  ),
  item_subtotal: type('number').describe(
    "The total of the order's items excluding taxes, including promotions.",
  ),
  item_tax_total: type('number').describe(
    "The tax total of the order's items including promotions.",
  ),
  original_total: type('number').describe(
    "The order's total excluding promotions, including taxes.",
  ),
  original_subtotal: type('number').describe(
    "The order's total excluding taxes, including promotions.",
  ),
  original_tax_total: type('number').describe("The order's tax total, excluding promotions."),
  total: type('number').describe("The order's total including taxes and promotions."),
  subtotal: type('number').describe("The order's total excluding taxes, including promotions."),
  tax_total: type('number').describe("The order's tax total including promotions."),
  discount_total: type('number').describe("The order's discount or promotions total."),
  discount_tax_total: type('number').describe("The tax total of order's discount or promotion."),
  gift_card_total: type('number').describe("The order's gift card total."),
  gift_card_tax_total: type('number').describe("The tax total of the order's gift card."),
  shipping_total: type('number').describe(
    "The order's shipping total including taxes and promotions.",
  ),
  shipping_subtotal: type('number').describe(
    "The order's shipping total excluding taxes, including promotions.",
  ),
  shipping_tax_total: type('number').describe("The tax total of the order's shipping."),
  original_shipping_total: type('number').describe(
    "The order's shipping total including taxes, excluding promotions.",
  ),
  original_shipping_subtotal: type('number').describe(
    "The order's shipping total excluding taxes, including promotions.",
  ),
  original_shipping_tax_total: type('number').describe(
    "The tax total of the order's shipping excluding promotions.",
  ),
  'customer?': AdminCustomerSchema,
  'sales_channel?': AdminSalesChannelSchema,
  status: type('string').describe("The order's status."),
  'region?': AdminRegionSchema,
  'credit_lines?': type(OrderCreditLineSchema)
    .array()
    .describe("The order preview's credit lines."),
  credit_line_total: type('number').describe("The draft order preview's credit line total."),
  item_discount_total: type('number').describe(
    "The total discount amount applied on the draft order's items.",
  ),
  shipping_discount_total: type('number').describe(
    "The total discount amount applied on the draft order's shipping.",
  ),
  'custom_display_id?': type('string').describe('The custom display ID of the draft order.'),
})
  .describe("The draft order preview's details.")
  .configure({ ref: 'AdminDraftOrderPreview' })

export type AdminDraftOrderPreview = typeof AdminDraftOrderPreviewSchema.infer

export const AdminDraftOrderPreviewResponseSchema = type({
  draft_order_preview: AdminDraftOrderPreviewSchema,
})
  .describe('The details of the preview on the draft order.')
  .configure({ ref: 'AdminDraftOrderPreviewResponse' })

export type AdminDraftOrderPreviewResponse = typeof AdminDraftOrderPreviewResponseSchema.infer

export const AdminDraftOrderResponseSchema = type({ draft_order: AdminDraftOrderSchema })
  .describe("The draft order's details.")
  .configure({ ref: 'AdminDraftOrderResponse' })

export type AdminDraftOrderResponse = typeof AdminDraftOrderResponseSchema.infer

export const AdminEntityInfoSchema = type({
  name: type('string').describe("The entity's name."),
  pluralName: type('string').describe("The entity's plural name."),
  module: type('string').describe('The module the entity belongs to.'),
  propertyCount: type('number').describe('The number of properties the entity has.'),
  hasOverrides: type('boolean').describe('Whether the entity has overrides.'),
})
  .describe('The details of an entity.')
  .configure({ ref: 'AdminEntityInfo' })

export type AdminEntityInfo = typeof AdminEntityInfoSchema.infer

export const AdminEntityListResponseSchema = type({
  entities: type(AdminEntityInfoSchema).array().describe('The list of entities.'),
})
  .describe('The list of entities in the view.')
  .configure({ ref: 'AdminEntityListResponse' })

export type AdminEntityListResponse = typeof AdminEntityListResponseSchema.infer

export const AdminExchangeAddOutboundShippingSchema = type({
  shipping_option_id: type('string').describe('The ID of the associated shipping option.'),
  'custom_amount?': type('number').describe('Set a custom amount for the shipping method.'),
  'description?': type('string').describe("The shipping method's description."),
  'internal_note?': type('string').describe('A note viewed by admin users only.'),
  'metadata?': type({}).describe("The exchange's metadata, can hold custom key-value pairs."),
})
  .describe("The outbound shipping method's details.")
  .configure({ ref: 'AdminExchangeAddOutboundShipping' })

export type AdminExchangeAddOutboundShipping = typeof AdminExchangeAddOutboundShippingSchema.infer

export const AdminExchangeDeleteResponseSchema = type({
  id: type('string').describe("The exchange's ID."),
  object: type('string').describe('The name of the deleted object.'),
  deleted: type('boolean').describe('Whether the exchange was deleted.'),
})
  .describe('The details of deleting an exchange.')
  .configure({ ref: 'AdminExchangeDeleteResponse' })

export type AdminExchangeDeleteResponse = typeof AdminExchangeDeleteResponseSchema.infer

export const AdminExchangeOrderResponseSchema = type({
  order: OrderSchema,
  exchange: AdminExchangeSchema,
})
  .describe("The exchange's details.")
  .configure({ ref: 'AdminExchangeOrderResponse' })

export type AdminExchangeOrderResponse = typeof AdminExchangeOrderResponseSchema.infer

export const AdminExchangePreviewResponseSchema = type({
  order_preview: AdminOrderPreviewSchema,
  exchange: AdminExchangeSchema,
})
  .describe('A preview of the order once the exchange is applied.')
  .configure({ ref: 'AdminExchangePreviewResponse' })

export type AdminExchangePreviewResponse = typeof AdminExchangePreviewResponseSchema.infer

export const AdminExchangeRequestResponseSchema = type({
  return: AdminReturnSchema,
  order_preview: AdminOrderPreviewSchema,
  exchange: AdminExchangeSchema,
})
  .describe('The details of a requested exchange.')
  .configure({ ref: 'AdminExchangeRequestResponse' })

export type AdminExchangeRequestResponse = typeof AdminExchangeRequestResponseSchema.infer

export const AdminExchangeResponseSchema = type({ exchange: AdminExchangeSchema })
  .describe("The exchange's details.")
  .configure({ ref: 'AdminExchangeResponse' })

export type AdminExchangeResponse = typeof AdminExchangeResponseSchema.infer

export const AdminExchangeReturnResponseSchema = type({
  order_preview: AdminOrderPreviewSchema,
  return: AdminReturnSchema,
})
  .describe("The details of an exchange's return.")
  .configure({ ref: 'AdminExchangeReturnResponse' })

export type AdminExchangeReturnResponse = typeof AdminExchangeReturnResponseSchema.infer

export const AdminExchangeUpdateInboundShippingSchema = type({
  'custom_amount?': type('number').describe("The shipping method's custom amount."),
  'internal_note?': type('string').describe('A note viewed by admin users only.'),
  'metadata?': type({}).describe("The exchange's metadata, can hold custom key-value pairs."),
})
  .describe('The details of the shipping method to update.')
  .configure({ ref: 'AdminExchangeUpdateInboundShipping' })

export type AdminExchangeUpdateInboundShipping =
  typeof AdminExchangeUpdateInboundShippingSchema.infer

export const AdminExchangeUpdateOutboundShippingSchema = type({
  'custom_amount?': type('number').describe("The shipping method's custom amount."),
  'internal_note?': type('string').describe('A note viewed by admin users only.'),
  'metadata?': type({}).describe("The exchange's metadata, can hold custom key-value pairs."),
})
  .describe('The details of the shipping method to update.')
  .configure({ ref: 'AdminExchangeUpdateOutboundShipping' })

export type AdminExchangeUpdateOutboundShipping =
  typeof AdminExchangeUpdateOutboundShippingSchema.infer

export const AdminExportCustomerRequestSchema = type({
  'format?': type("'csv' | 'json'").describe(
    'The format of the exported file. Defaults to `json`.',
  ),
  'batch_size?': type(
    type('string').describe(
      'The number of customers to retrieve in each batch while generating the export.',
    ),
  ).or(
    type('number').describe(
      'The number of customers to retrieve in each batch while generating the export.',
    ),
  ),
})
  .describe('The details of the customer export.')
  .configure({ ref: 'AdminExportCustomerRequest' })

export type AdminExportCustomerRequest = typeof AdminExportCustomerRequestSchema.infer

export const AdminExportCustomerResponseSchema = type({
  transaction_id: type('string').describe("The ID of the export customer workflow's transaction."),
})
  .describe("The details of the customer export's workflow execution.")
  .configure({ ref: 'AdminExportCustomerResponse' })

export type AdminExportCustomerResponse = typeof AdminExportCustomerResponseSchema.infer

export const AdminExportInventoryItemResponseSchema = type({
  transaction_id: type('string').describe(
    "The ID of the workflow execution's transaction. Use it to check the status of the export by sending a GET request to `/admin/workflows-executions/export-inventory-items/:transaction-id`",
  ),
})
  .describe('The response for initiating an export inventory items workflow.')
  .configure({ ref: 'AdminExportInventoryItemResponse' })

export type AdminExportInventoryItemResponse = typeof AdminExportInventoryItemResponseSchema.infer

export const AdminExportOrderResponseSchema = type({
  transaction_id: type('string').describe(
    "The ID of the workflow execution's transaction. Use it to check the status of the export by sending a GET request to `/admin/workflows-executions/export-orders/:transaction-id`",
  ),
})
  .describe('The details of the order export.')
  .configure({ ref: 'AdminExportOrderResponse' })

export type AdminExportOrderResponse = typeof AdminExportOrderResponseSchema.infer

export const AdminExportProductResponseSchema = type({
  transaction_id: type('string').describe(
    "The ID of the workflow execution's transaction. Use it to check the status of the export by sending a GET request to `/admin/workflows-executions/export-products/:transaction-id`",
  ),
})
  .describe('The details of the product export.')
  .configure({ ref: 'AdminExportProductResponse' })

export type AdminExportProductResponse = typeof AdminExportProductResponseSchema.infer

export const AdminFileSchema = type({
  id: type('string').describe("The file's ID."),
  url: type('string').describe("The file's URL."),
})
  .describe("A file's details.")
  .configure({ ref: 'AdminFile' })

export type AdminFile = typeof AdminFileSchema.infer

export const AdminFileListResponseSchema = type({
  files: type(AdminFileSchema).array().describe('The list of uploaded files.'),
})
  .describe('The list of uploaded files.')
  .configure({ ref: 'AdminFileListResponse' })

export type AdminFileListResponse = typeof AdminFileListResponseSchema.infer

export const AdminFileResponseSchema = type({ file: AdminFileSchema })
  .describe("A file's details.")
  .configure({ ref: 'AdminFileResponse' })

export type AdminFileResponse = typeof AdminFileResponseSchema.infer

export const AdminFulfillmentProviderSchema = type({
  id: type('string').describe("The provider's ID."),
  is_enabled: type('boolean').describe("The provider's is enabled."),
})
  .describe("The fulfillment provider's details.")
  .configure({ ref: 'AdminFulfillmentProvider' })

export type AdminFulfillmentProvider = typeof AdminFulfillmentProviderSchema.infer

export const AdminFulfillmentAddressSchema = type({
  id: type('string').describe("The address's ID."),
  fulfillment_id: type('string').describe('The ID of the fulfillment that the address belongs to.'),
  company: type('string').describe("The address's company."),
  first_name: type('string').describe("The address's first name."),
  last_name: type('string').describe("The address's last name."),
  address_1: type('string').describe("The address's first line."),
  address_2: type('string').describe("The address's second line."),
  city: type('string').describe("The address's city."),
  country_code: type('string').describe("The address's country code."),
  province: type('string').describe("The address's lower-case ISO 3166-2 province code."),
  postal_code: type('string').describe("The address's postal code."),
  phone: type('string').describe("The address's phone."),
  metadata: type({}).describe("The address's metadata, can hold custom key-value pairs."),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the address was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the address was updated.'),
  deleted_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the address was deleted.'),
})
  .describe("An address's details.")
  .configure({ ref: 'AdminFulfillmentAddress' })

export type AdminFulfillmentAddress = typeof AdminFulfillmentAddressSchema.infer

export const AdminFulfillmentItemSchema = type({
  id: type('string').describe("The item's ID."),
  title: type('string').describe("The item's title."),
  quantity: type('number').describe("The item's quantity to be fulfilled."),
  sku: type('string').describe("The item's SKU."),
  barcode: type('string').describe("The item's barcode."),
  line_item_id: type('string').describe("The ID of the order's line item to be fulfilled."),
  inventory_item_id: type('string').describe(
    'The ID of the inventory item of the underlying product variant.',
  ),
  fulfillment_id: type('string').describe('The ID of the fulfillment the item belongs to.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the item was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the item was updated.'),
  deleted_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the item was deleted.'),
})
  .describe("The details of a fulfillment's item.")
  .configure({ ref: 'AdminFulfillmentItem' })

export type AdminFulfillmentItem = typeof AdminFulfillmentItemSchema.infer

export const AdminFulfillmentLabelSchema = type({
  id: type('string').describe("The label's ID."),
  tracking_number: type('string').describe("The label's tracking number."),
  tracking_url: type('string').describe("The label's tracking URL."),
  label_url: type('string').describe("The label's URL."),
  fulfillment_id: type('string').describe(
    'The ID of the fulfillment the label is associated with.',
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the label was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the label was updated.'),
  deleted_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the label was deleted.'),
})
  .describe("The details of a fulfillmet's shipment label.")
  .configure({ ref: 'AdminFulfillmentLabel' })

export type AdminFulfillmentLabel = typeof AdminFulfillmentLabelSchema.infer

export const AdminFulfillmentSchema = type({
  id: type('string').describe("The fulfillment's ID."),
  location_id: type('string').describe(
    "The ID of the location the fulfillment's items are shipped from.",
  ),
  provider_id: type('string').describe(
    'The ID of the fulfillment provider handling this fulfillment.',
  ),
  shipping_option_id: type('string').describe(
    'The ID of the shipping option this fulfillment is created for.',
  ),
  provider: AdminFulfillmentProviderSchema,
  delivery_address: AdminFulfillmentAddressSchema,
  items: type(AdminFulfillmentItemSchema).array().describe("The fulfillment's items."),
  labels: type(AdminFulfillmentLabelSchema).array().describe("The fulfillment's shipment labels."),
  packed_at: type('string').describe('The date the fulfillment was packed at.'),
  shipped_at: type('string').describe('The date the fulfillment was shipped at.'),
  delivered_at: type('string').describe('The date the fulfillment was delivered at.'),
  canceled_at: type('string').describe('The date the fulfillment was canceled at.'),
  data: type({}).describe(
    "The fulfillment's data, useful for the third-party provider handling the fulfillment.",
  ),
  metadata: type({}).describe("The fulfillment's metadata, can hold custom key-value pairs."),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the fulfillment was created at.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the fulfillment was updated at.'),
  deleted_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the fulfillment was deleted at.'),
})
  .describe("The fulfillment's details.")
  .configure({ ref: 'AdminFulfillment' })

export type AdminFulfillment = typeof AdminFulfillmentSchema.infer

export const AdminFulfillmentProviderListResponseSchema = type({
  limit: type('number').describe('The maximum number of items returned.'),
  offset: type('number').describe(
    'The number of items skipped before retrieving the returned items.',
  ),
  count: type('number').describe('The total count of items.'),
  fulfillment_providers: type(AdminFulfillmentProviderSchema)
    .array()
    .describe('The list of fulfillment providers.'),
  'estimate_count?': type('number').describe(
    'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
  ),
})
  .describe('The paginated list of fulfillment providers.')
  .configure({ ref: 'AdminFulfillmentProviderListResponse' })

export type AdminFulfillmentProviderListResponse =
  typeof AdminFulfillmentProviderListResponseSchema.infer

export const AdminFulfillmentProviderOptionSchema = type({
  id: type('string').describe("The fulfillment option's ID."),
  is_return: type('boolean').describe('Whether the fulfillment option is used for returns.'),
})
  .describe("The fulfillment option's details.")
  .configure({ ref: 'AdminFulfillmentProviderOption' })

export type AdminFulfillmentProviderOption = typeof AdminFulfillmentProviderOptionSchema.infer

export const AdminFulfillmentProviderOptionsListResponseSchema = type({
  limit: type('number').describe('The maximum number of items returned.'),
  offset: type('number').describe(
    'The number of items skipped before retrieving the returned items.',
  ),
  count: type('number').describe('The total number of items.'),
  fulfillment_options: type(AdminFulfillmentProviderOptionSchema)
    .array()
    .describe('The list of fulfillment options.'),
  'estimate_count?': type('number').describe(
    'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
  ),
})
  .describe('The paginated list of fulfillment options.')
  .configure({ ref: 'AdminFulfillmentProviderOptionsListResponse' })

export type AdminFulfillmentProviderOptionsListResponse =
  typeof AdminFulfillmentProviderOptionsListResponseSchema.infer

export const AdminFulfillmentResponseSchema = type({ fulfillment: AdminFulfillmentSchema })
  .describe("A fulfillment's details.")
  .configure({ ref: 'AdminFulfillmentResponse' })

export type AdminFulfillmentResponse = typeof AdminFulfillmentResponseSchema.infer

export const AdminStockLocationAddressSchema = type({
  id: type('string').describe("The address's ID."),
  address_1: type('string').describe("The address's first line."),
  address_2: type('string').describe("The address's second line."),
  company: type('string').describe("The address's company."),
  country_code: type('string').describe("The address's country code."),
  city: type('string').describe("The address's city."),
  phone: type('string').describe("The address's phone."),
  postal_code: type('string').describe("The address's postal code."),
  province: type('string').describe("The address's lower-case ISO 3166-2 province code."),
  metadata: type({}).describe("The address's metadata."),
})
  .describe('The details of the stock location address.')
  .configure({ ref: 'AdminStockLocationAddress' })

export type AdminStockLocationAddress = typeof AdminStockLocationAddressSchema.infer

export const AdminStockLocationSchema = type({
  id: type('string').describe("The location's ID."),
  name: type('string').describe("The location's name."),
  address_id: type('string').describe('The ID of the associated address.'),
  'address?': AdminStockLocationAddressSchema,
  'sales_channels?': type(AdminSalesChannelSchema)
    .array()
    .describe('The sales channels associated with the location.'),
  'fulfillment_providers?': type(AdminFulfillmentProviderSchema)
    .array()
    .describe('The fulfillment providers associated with the location.'),
  'fulfillment_sets?': type(type({}))
    .array()
    .describe('The fulfillment sets associated with the location.'),
  metadata: type({}).describe('Key-value pairs of custom data.'),
})
  .describe("The stock location's details.")
  .configure({ ref: 'AdminStockLocation' })

export type AdminStockLocation = typeof AdminStockLocationSchema.infer

export const AdminGeoZoneSchema = type({
  id: type('string').describe("The geo zone's ID."),
  type: type("'country' | 'province' | 'city' | 'zip'").describe("The geo zone's type."),
  country_code: type('string').describe("The geo zone's country code."),
  province_code: type('string').describe("The geo zone's lower-case ISO 3166-2 province code."),
  city: type('string').describe("The geo zone's city."),
  postal_expression: type({}).describe("The geo zone's postal expression."),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe("The geo zone's created at."),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe("The geo zone's updated at."),
  deleted_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe("The geo zone's deleted at."),
})
  .describe("The geo zone's geo zones.")
  .configure({ ref: 'AdminGeoZone' })

export type AdminGeoZone = typeof AdminGeoZoneSchema.infer

export const AdminShippingOptionTypeSchema = type({
  id: type('string').describe("The shipping option's ID."),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the shipping option was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the shipping option was updated.'),
  deleted_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the shipping option was deleted.'),
  label: type('string').describe("The type's label."),
  description: type('string').describe("The type's description."),
  code: type('string').describe("The type's code."),
  shipping_option_id: type('string').describe("The type's shipping option id."),
})
  .describe("The shipping option's details.")
  .configure({ ref: 'AdminShippingOptionType' })

export type AdminShippingOptionType = typeof AdminShippingOptionTypeSchema.infer

export const AdminShippingOptionRuleSchema = type({
  id: type('string').describe("The shipping option rule's ID."),
  attribute: type('string').describe("The shipping option rule's attribute."),
  operator: type("'gt' | 'lt' | 'eq' | 'ne' | 'in' | 'lte' | 'gte' | 'nin'").describe(
    "The rule's operator.",
  ),
  value: type(type('string').describe("The shipping option rule's value.")).or(
    type(type('string').describe('A value of the shipping option rule.'))
      .array()
      .describe("The shipping option rule's values."),
  ),
  shipping_option_id: type('string').describe('The ID of the shipping option this rule is for.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the shipping option rule was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the shipping option rule was updated.'),
  deleted_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the shipping option rule was deleted.'),
})
  .describe("The shipping option rule's details.")
  .configure({ ref: 'AdminShippingOptionRule' })

export type AdminShippingOptionRule = typeof AdminShippingOptionRuleSchema.infer

export const AdminShippingOptionPriceRuleSchema = type({
  id: type('string').describe("The price rule's ID."),
  value: type(type('string').describe("The price rule's value."))
    .or(type('number').describe("The price rule's value."))
    .describe("The price rule's value."),
  operator: type("'gt' | 'lt' | 'eq' | 'ne' | 'in' | 'lte' | 'gte' | 'nin'").describe(
    "The price rule's operator.",
  ),
  attribute: type('string').describe("The price rule's attribute."),
  price_id: type('string').describe('The ID of the price this rule applies to.'),
  priority: type('number').describe("The price rule's priority."),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the price rule was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the price rule was updated.'),
  deleted_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the price rule was deleted.'),
})
  .describe("The details of a shipping option price's rule.")
  .configure({ ref: 'AdminShippingOptionPriceRule' })

export type AdminShippingOptionPriceRule = typeof AdminShippingOptionPriceRuleSchema.infer

export const AdminShippingOptionPriceSchema = type({
  price_rules: type(AdminShippingOptionPriceRuleSchema).array().describe("The price's rules."),
  rules_count: type('number').describe('The number of rules the price has.'),
  id: type('string').describe("The price's ID."),
  title: type('string').describe("The price's title."),
  currency_code: type('string').describe("The price's currency code."),
  amount: type('number').describe("The price's amount."),
  raw_amount: type({}).describe("The price's raw amount."),
  min_quantity: type('number').describe(
    'The minimum quantity required in the cart for this price to apply.',
  ),
  max_quantity: type('number').describe(
    "The maximum quantity that the cart's items must not surpass for this price to apply.",
  ),
  price_set_id: type('string').describe('The ID of the price set this price belongs to.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the price was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the price was updated.'),
  deleted_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the price was deleted.'),
})
  .describe("The details of the shipping option's price.")
  .configure({ ref: 'AdminShippingOptionPrice' })

export type AdminShippingOptionPrice = typeof AdminShippingOptionPriceSchema.infer

export const AdminShippingOptionSchema = type({
  id: type('string').describe("The shipping option's ID."),
  name: type('string').describe("The shipping option's name."),
  price_type: type("'calculated' | 'flat'").describe(
    "The shipping option's price type. If it's `flat`, the price is fixed and is set in the `prices` property. If it's `calculated`, the price is calculated on checkout by the associated fulfillment provider.",
  ),
  service_zone_id: type('string').describe('The ID of the service zone this option belongs to.'),
  service_zone: type({}),
  provider_id: type('string').describe(
    'The ID of the provider handling fulfillments created from this shipping option.',
  ),
  provider: AdminFulfillmentProviderSchema,
  shipping_option_type_id: type('string').describe(
    'The ID of the associated shipping option type.',
  ),
  type: AdminShippingOptionTypeSchema,
  shipping_profile_id: type('string').describe('The ID of the associated shipping profile.'),
  shipping_profile: AdminShippingProfileSchema,
  rules: type(AdminShippingOptionRuleSchema).array().describe("The shipping option's rules."),
  prices: type(AdminShippingOptionPriceSchema)
    .array()
    .describe(
      "The shipping option's prices. If the `price_type` is `calculated`, this array will be empty since the price is calculated by the fulfillment provider during checkout.",
    ),
  data: type({}).describe(
    "The shipping option's data, useful for the fulfillment provider handling fulfillments created from this option.",
  ),
  metadata: type({}).describe("The shipping option's metadata, can hold custom key-value pairs."),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the shipping option was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the shipping option was updated.'),
  deleted_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the shipping option was deleted.'),
})
  .describe("The shipping option's details.")
  .configure({ ref: 'AdminShippingOption' })

export type AdminShippingOption = typeof AdminShippingOptionSchema.infer

export const AdminServiceZoneSchema = type({
  id: type('string').describe("The service zone's ID."),
  name: type('string').describe("The service zone's name."),
  fulfillment_set_id: type('string').describe("The service zone's fulfillment set id."),
  fulfillment_set: type({}),
  geo_zones: type(AdminGeoZoneSchema).array().describe("The service zone's geo zones."),
  shipping_options: type(AdminShippingOptionSchema)
    .array()
    .describe("The service zone's shipping options."),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe("The service zone's created at."),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe("The service zone's updated at."),
  deleted_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe("The service zone's deleted at."),
})
  .describe("The shipping option's service zone.")
  .configure({ ref: 'AdminServiceZone' })

export type AdminServiceZone = typeof AdminServiceZoneSchema.infer

export const AdminFulfillmentSetSchema = type({
  id: type('string').describe("The fulfillment set's ID."),
  name: type('string').describe("The fulfillment set's name."),
  type: type('string').describe("The fulfillment set's type."),
  location: AdminStockLocationSchema,
  service_zones: type(AdminServiceZoneSchema)
    .array()
    .describe("The fulfillment set's service zones."),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe("The fulfillment set's created at."),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe("The fulfillment set's updated at."),
  deleted_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe("The fulfillment set's deleted at."),
})
  .describe("The service zone's fulfillment set.")
  .configure({ ref: 'AdminFulfillmentSet' })

export type AdminFulfillmentSet = typeof AdminFulfillmentSetSchema.infer

export const AdminFulfillmentSetDeleteResponseSchema = type({
  id: type('string').describe("The fulfillment set's ID."),
  object: type('string').describe('The name of the deleted object.'),
  deleted: type('boolean').describe('Whether the fulfillment set was deleted.'),
})
  .describe('The deletion details.')
  .configure({ ref: 'AdminFulfillmentSetDeleteResponse' })

export type AdminFulfillmentSetDeleteResponse = typeof AdminFulfillmentSetDeleteResponseSchema.infer

export const AdminFulfillmentSetResponseSchema = type({
  fulfillment_set: AdminFulfillmentSetSchema,
})
  .describe("The fulfillment set's details.")
  .configure({ ref: 'AdminFulfillmentSetResponse' })

export type AdminFulfillmentSetResponse = typeof AdminFulfillmentSetResponseSchema.infer

export const AdminGetInviteAcceptParamsSchema = type({
  'email?': type('string.email').describe("The invite's email."),
  'first_name?': type('string').describe("The invited user's first name."),
  'last_name?': type('string').describe("The invited user's last name."),
})
  .describe('The details of the user to be created.')
  .configure({ ref: 'AdminGetInviteAcceptParams' })

export type AdminGetInviteAcceptParams = typeof AdminGetInviteAcceptParamsSchema.infer

export const AdminGiftCardSchema = type({
  line_item: AdminOrderLineItemSchema,
  customer: AdminCustomerSchema,
  id: type('string').describe("The gift card's ID."),
  code: type('string').describe("The gift card's code."),
  status: type("'pending' | 'redeemed'").describe("The gift card's status."),
  value: type('number').describe("The gift card's amount."),
  currency_code: type('string').describe("The gift card's currency code."),
  customer_id: type('string').describe('The ID of the customer associated with the gift card.'),
  reference_id: type('string').describe("The gift card's reference ID."),
  note: type('string').describe("The gift card's note."),
  reference: type('string').describe("The gift card's reference."),
  expires_at: type('string').describe('The date the gift card expires at.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the gift card was created at.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the gift card was updated at.'),
})
  .describe("The gift card's details.")
  .configure({ ref: 'AdminGiftCard' })

export type AdminGiftCard = typeof AdminGiftCardSchema.infer

export const AdminGiftCardResponseSchema = type({ gift_card: AdminGiftCardSchema })
  .describe("The gift card's details.")
  .configure({ ref: 'AdminGiftCardResponse' })

export type AdminGiftCardResponse = typeof AdminGiftCardResponseSchema.infer

export const AdminGiftCardsResponseSchema = type({
  limit: type('number').describe('The maximum number of gift cards to return.'),
  offset: type('number').describe(
    'The number of gift cards to skip before retrieving the results.',
  ),
  count: type('number').describe('The total number of gift cards available.'),
  gift_cards: type(AdminGiftCardSchema).array().describe('The list of gift cards.'),
  'estimate_count?': type('number').describe("The gift card's estimate count."),
})
  .describe('The paginated list of gift cards.')
  .configure({ ref: 'AdminGiftCardsResponse' })

export type AdminGiftCardsResponse = typeof AdminGiftCardsResponseSchema.infer

export const AdminImportProductRequestSchema = type({
  file: type({}).describe('A File to upload.'),
})
  .describe("The import's details.")
  .configure({ ref: 'AdminImportProductRequest' })

export type AdminImportProductRequest = typeof AdminImportProductRequestSchema.infer

export const AdminImportProductResponseSchema = type({
  transaction_id: type('string').describe(
    "The ID of the workflow execution's transaction. This is useful to confirm the import using the `/admin/products/:transaction-id/import` API route.",
  ),
  summary: type({
    toCreate: type('number').describe(
      'The number of products that will be created by this import.',
    ),
    toUpdate: type('number').describe(
      'The number of products that will be updated by this import.',
    ),
  }).describe("The import's summary."),
})
  .describe("The import process's details.")
  .configure({ ref: 'AdminImportProductResponse' })

export type AdminImportProductResponse = typeof AdminImportProductResponseSchema.infer

export const AdminImportProductsSchema = type({
  file_key: type('string').describe(
    'The name of the file as stored in the configured File Module Provider.',
  ),
  originalname: type('string').describe("The file's original name."),
  extension: type('string').describe("The file's extension."),
  size: type('number').describe("The file's size in bytes."),
  mime_type: type('string').describe("The file's mime type."),
})
  .describe("The details of the product's import file.")
  .configure({ ref: 'AdminImportProducts' })

export type AdminImportProducts = typeof AdminImportProductsSchema.infer

export const IndexInfoSchema = type({
  id: type('string').describe("The index's ID."),
  entity: type('string').describe("The index's entity."),
  status: type("'pending' | 'error' | 'done' | 'processing'").describe(
    "The index's syncing or ingesting status.",
  ),
  fields: type(type('string').describe("The index's fields."))
    .array()
    .describe("The index's fields."),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the index was last updated.'),
  last_synced_key: type('string').describe('The key of the last index sync.'),
})
  .describe("The index's metadata information.")
  .configure({ ref: 'IndexInfo' })

export type IndexInfo = typeof IndexInfoSchema.infer

export const AdminIndexDetailsResponseSchema = type({
  metadata: type(IndexInfoSchema).array().describe("The index's metadata."),
})
  .describe("The index's metadata details.")
  .configure({ ref: 'AdminIndexDetailsResponse' })

export type AdminIndexDetailsResponse = typeof AdminIndexDetailsResponseSchema.infer

export const AdminIndexSyncPayloadSchema = type({
  strategy: type("'full' | 'reset'").describe(
    'The syncing strategy. `full` indicates a full reindex, while `reset` truncates tables and performs a fresh sync.',
  ),
})
  .describe('The details of the index sync.')
  .configure({ ref: 'AdminIndexSyncPayload' })

export type AdminIndexSyncPayload = typeof AdminIndexSyncPayloadSchema.infer

export const AdminInitializePaymentSessionSchema = type({
  provider_id: type('string').describe(
    'The ID of the payment provider to initialize the session with.',
  ),
  'data?': type({}).describe('Any data necessary for the payment provider to process the payment.'),
})
  .describe('The details of the payment session to initialize in the payment collection.')
  .configure({ ref: 'AdminInitializePaymentSession' })

export type AdminInitializePaymentSession = typeof AdminInitializePaymentSessionSchema.infer

export const AdminInitiateReceiveReturnSchema = type({
  'internal_note?': type('string').describe('A note viewed only by admin users.'),
  'description?': type('string').describe("The return's description."),
  'metadata?': type({}).describe("The return's metadata, can hold custom key-value pairs."),
})
  .describe('The return receival details.')
  .configure({ ref: 'AdminInitiateReceiveReturn' })

export type AdminInitiateReceiveReturn = typeof AdminInitiateReceiveReturnSchema.infer

export const AdminInitiateReturnRequestSchema = type({
  order_id: type('string').describe('The ID of the order the return belongs to.'),
  'location_id?': type('string').describe('The ID of the location the items are returned to.'),
  'description?': type('string').describe("The return's description."),
  'internal_note?': type('string').describe('A note viewed only by admin users.'),
  'no_notification?': type('boolean').describe(
    'Whether to send the customer a notification about the created return.',
  ),
  'metadata?': type({}).describe("The return's metadata, can hold custom key-value pairs."),
})
  .describe("The return's details.")
  .configure({ ref: 'AdminInitiateReturnRequest' })

export type AdminInitiateReturnRequest = typeof AdminInitiateReturnRequestSchema.infer

export const AdminInventoryItemResponseSchema = type({ inventory_item: AdminInventoryItemSchema })
  .describe("The inventory item's details.")
  .configure({ ref: 'AdminInventoryItemResponse' })

export type AdminInventoryItemResponse = typeof AdminInventoryItemResponseSchema.infer

export const AdminRbacPolicySchema = type({
  id: type('string').describe("The policy's ID."),
  key: type('string').describe("The policy's key."),
  resource: type('string').describe('The resource that the policy applies to.'),
  operation: type('string').describe('The operation that the policy allows or denies.'),
  name: type('string').describe("The policy's name. Used for display purposes."),
  description: type('string').describe("The policy's description."),
  metadata: type({}).describe('Key-value pairs that hold additional information about the policy.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the policy was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the policy was last updated.'),
  deleted_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the policy was deleted.'),
})
  .describe('The details of an RBAC policy.')
  .configure({ ref: 'AdminRbacPolicy' })

export type AdminRbacPolicy = typeof AdminRbacPolicySchema.infer

export const AdminRbacRoleSchema = type({
  id: type('string').describe('The ID of the RBAC role.'),
  name: type('string').describe('The name of the RBAC role.'),
  description: type('string').describe('The description of the RBAC role.'),
  metadata: type({}).describe(
    'Key-value pairs that hold additional information about the RBAC role.',
  ),
  'policies?': type(AdminRbacPolicySchema).array().describe("The RBAC role's policies."),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the RBAC role was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the RBAC role was last updated.'),
  deleted_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the RBAC role was deleted.'),
  'scope?': type({
    type: type('string').describe("The type of the scope's entity, such as `organization`."),
    id: type('string').describe("The ID of the scope's entity, such as `org_123`."),
  }).describe('The scope the role is constrained to, if any.'),
})
  .describe('The details of an RBAC role.')
  .configure({ ref: 'AdminRbacRole' })

export type AdminRbacRole = typeof AdminRbacRoleSchema.infer

export const AdminInviteSchema = type({
  id: type('string').describe("The invite's ID."),
  email: type('string.email').describe("The invite's email."),
  accepted: type('boolean').describe('Whether the invite has been accepted.'),
  'token?': type('string').describe("The invite's token."),
  expires_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe("The invite's expiry date."),
  'metadata?': type({}).describe("The invite's metadata, can hold custom key-value pairs."),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the invite was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the invite was updated.'),
  'rbac_roles?': type(AdminRbacRoleSchema).array().describe('The roles of the invited user.'),
})
  .describe("The invite's details.")
  .configure({ ref: 'AdminInvite' })

export type AdminInvite = typeof AdminInviteSchema.infer

export const AdminInviteResponseSchema = type({ invite: AdminInviteSchema })
  .describe("The invite's details.")
  .configure({ ref: 'AdminInviteResponse' })

export type AdminInviteResponse = typeof AdminInviteResponseSchema.infer

export const AdminLayoutConfigurationSchema = type({
  id: type('string').describe("The layout configuration's ID."),
  zone: type('string').describe("The layout configuration's zone."),
  user_id: type('string').describe('The ID of the user who created the layout configuration.'),
  is_system_default: type('boolean').describe(
    'Whether the layout configuration is a system default.',
  ),
  configuration: type({
    widgets: type({
      '[string]': type({
        'hidden?': type('boolean').describe('Whether the widget is hidden.'),
        'section?': type('string').describe(
          'The section of the layout where the widget is placed.',
        ),
        'order?': type('number').describe("The widget's order."),
      }),
    }).describe(
      "The configurations of the widgets in the layout. The object's keys are the widget IDs, and the values are objects containing the widget's configuration details.",
    ),
  }).describe("The configuration's details."),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the layout configuration was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the layout configuration was last updated.'),
})
  .describe("The layout configuration's details.")
  .configure({ ref: 'AdminLayoutConfiguration' })

export type AdminLayoutConfiguration = typeof AdminLayoutConfigurationSchema.infer

export const AdminLayoutConfigurationResponseSchema = type({
  personal_configuration: AdminLayoutConfigurationSchema,
  default_configuration: AdminLayoutConfigurationSchema,
  active_scope: type("'default' | 'personal'").describe(
    'The active scope of the layout configuration.',
  ),
})
  .describe('The details for a layout configuration response.')
  .configure({ ref: 'AdminLayoutConfigurationResponse' })

export type AdminLayoutConfigurationResponse = typeof AdminLayoutConfigurationResponseSchema.infer

export const AdminLinkPriceListProductsSchema = type({
  'remove?': type(type('string').describe('The ID of a product.'))
    .array()
    .describe('The products to remove from the price list.'),
})
  .describe('The products removal details.')
  .configure({ ref: 'AdminLinkPriceListProducts' })

export type AdminLinkPriceListProducts = typeof AdminLinkPriceListProductsSchema.infer

export const AdminLinkProductOptionWithValuesSchema = type({
  id: type('string').describe("The option's ID."),
  value_ids: type(type('string').describe("The value's ID."))
    .array()
    .describe('The values to add to the product.'),
})
  .describe('The details for linking a product option with its values.')
  .configure({ ref: 'AdminLinkProductOptionWithValues' })

export type AdminLinkProductOptionWithValues = typeof AdminLinkProductOptionWithValuesSchema.infer

export const AdminUpdateProductOptionValuesSchema = type({
  product_option_id: type('string').describe('The ID of the product option to update.'),
  'add?': type(
    type(type('string').describe('The value to add to the product option.')).or(
      type({ value: type('string').describe('The value to add to the product option.') }).describe(
        'The details of the value to add to the product option.',
      ),
    ),
  )
    .array()
    .describe('The values to add to the product option.'),
  'remove?': type(type('string').describe('The ID of the value to remove from the product option.'))
    .array()
    .describe('The values to remove from the product option.'),
})
  .describe("The details to update a product option's values.")
  .configure({ ref: 'AdminUpdateProductOptionValues' })

export type AdminUpdateProductOptionValues = typeof AdminUpdateProductOptionValuesSchema.infer

export const AdminLinkProductOptionsSchema = type({
  'add?': type(
    type(
      type(type('string').describe('The details of the product option to add.')).or(
        AdminCreateProductOptionSchema,
      ),
    ).or(AdminLinkProductOptionWithValuesSchema),
  )
    .array()
    .describe('The options to add to the product.'),
  'remove?': type(type('string').describe('The ID of the product option to remove.'))
    .array()
    .describe('The IDs of the product options to remove from the product.'),
  'update?': type(AdminUpdateProductOptionValuesSchema).array().describe("The product's update."),
})
  .describe('The details of linking product options to a product.')
  .configure({ ref: 'AdminLinkProductOptions' })

export type AdminLinkProductOptions = typeof AdminLinkProductOptionsSchema.infer

export const AdminLocaleSchema = type({
  code: type('string').describe("The locale's code in BCP 47 format."),
  name: type('string').describe("The locale's display name."),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time at which the locale was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time at which the locale was last updated.'),
  deleted_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date and time at which the locale was deleted.'),
})
  .describe("The locale's details.")
  .configure({ ref: 'AdminLocale' })

export type AdminLocale = typeof AdminLocaleSchema.infer

export const AdminLocaleListResponseSchema = type({
  limit: type('number').describe('The maximum number of locales returned.'),
  offset: type('number').describe(
    'The number of locales skipped before retrieving the returned locales.',
  ),
  count: type('number').describe('The total number of locales matching the query.'),
  'estimate_count?': type('number').describe(
    'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
  ),
  locales: type(AdminLocaleSchema).array().describe('The list of locales.'),
})
  .describe('The list of locales with pagination details.')
  .configure({ ref: 'AdminLocaleListResponse' })

export type AdminLocaleListResponse = typeof AdminLocaleListResponseSchema.infer

export const AdminLocaleResponseSchema = type({ locale: AdminLocaleSchema })
  .describe("The locale's details.")
  .configure({ ref: 'AdminLocaleResponse' })

export type AdminLocaleResponse = typeof AdminLocaleResponseSchema.infer

export const AdminMarkOrderFulfillmentAsDeliveredSchema = type({
  'no_notification?': type('boolean').describe(
    'Whether to send a notification to the customer about the fulfillment being marked as delivered.',
  ),
})
  .describe('The details of marking an order fulfillment as delivered.')
  .configure({ ref: 'AdminMarkOrderFulfillmentAsDelivered' })

export type AdminMarkOrderFulfillmentAsDelivered =
  typeof AdminMarkOrderFulfillmentAsDeliveredSchema.infer

export const AdminMarkPaymentCollectionAsPaidSchema = type({
  order_id: type('string').describe('The ID of the order associated with the payment collection.'),
  'provider_id?': type('string').describe(
    'The ID of the payment provider to use for marking the payment collection as paid. If not provided, the `system` provider will be used.',
  ),
})
  .describe('The payment details.')
  .configure({ ref: 'AdminMarkPaymentCollectionAsPaid' })

export type AdminMarkPaymentCollectionAsPaid = typeof AdminMarkPaymentCollectionAsPaidSchema.infer

export const AdminModuleSchema = type({
  key: type('string').describe("The module's key, such as `rbac` or a custom module's name."),
})
  .describe('A module installed in the Medusa application.')
  .configure({ ref: 'AdminModule' })

export type AdminModule = typeof AdminModuleSchema.infer

export const AdminModulesListResponseSchema = type({
  modules: type(AdminModuleSchema)
    .array()
    .describe('The modules installed in the Medusa application.'),
})
  .describe('The list of installed modules.')
  .configure({ ref: 'AdminModulesListResponse' })

export type AdminModulesListResponse = typeof AdminModulesListResponseSchema.infer

export const AdminNotificationSchema = type({
  id: type('string').describe("The notification's ID."),
  to: type('string').describe(
    'Where to send the notification to. For example, if `channel` is `email`, this can be an email number.',
  ),
  channel: type('string').describe('Through which channel is the notification sent through.'),
  template: type('string').describe(
    "The ID of the template in a third-party service used as the notification's shape.",
  ),
  'data?': type({}).describe('Data payload to send with the notification.'),
  'trigger_type?': type('string').describe('What triggered this notification.'),
  'resource_id?': type('string').describe(
    'The ID of the associated resource. For example, if the notification was triggered because an order was created, this would be the ID of the order.',
  ),
  'resource_type?': type('string').describe(
    'The type of the resource that triggered the notification.',
  ),
  'receiver_id?': type('string').describe(
    "The ID of the user or customer that's receiving this notification.",
  ),
  'original_notification_id?': type('string').describe(
    'The ID of the original notification, if this notification is resent.',
  ),
  'external_id?': type('string').describe(
    'The ID of the notification in an external or third-party system.',
  ),
  provider_id: type('string').describe('The ID of the provider used to send the notification.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the notification was created.'),
})
  .describe("The notification's details.")
  .configure({ ref: 'AdminNotification' })

export type AdminNotification = typeof AdminNotificationSchema.infer

export const AdminNotificationListResponseSchema = type({
  limit: type('number').describe('The maximum number of items returned.'),
  offset: type('number').describe(
    'The number of items skipped before retrieving the returned items.',
  ),
  count: type('number').describe('The total count of items.'),
  notifications: type(AdminNotificationSchema).array().describe('The list of notifications.'),
  'estimate_count?': type('number').describe(
    'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
  ),
})
  .describe('The paginated list of notifications.')
  .configure({ ref: 'AdminNotificationListResponse' })

export type AdminNotificationListResponse = typeof AdminNotificationListResponseSchema.infer

export const AdminNotificationResponseSchema = type({ notification: AdminNotificationSchema })
  .describe("The notification's details.")
  .configure({ ref: 'AdminNotificationResponse' })

export type AdminNotificationResponse = typeof AdminNotificationResponseSchema.infer

export const AdminOrderChangeResponseSchema = type({ order_change: AdminOrderChangeSchema })
  .describe('The details of the order change.')
  .configure({ ref: 'AdminOrderChangeResponse' })

export type AdminOrderChangeResponse = typeof AdminOrderChangeResponseSchema.infer

export const AdminOrderChangesResponseSchema = type({
  order_changes: type(AdminOrderChangeSchema).array().describe("An order's changes."),
})
  .describe("The details of an order's changes.")
  .configure({ ref: 'AdminOrderChangesResponse' })

export type AdminOrderChangesResponse = typeof AdminOrderChangesResponseSchema.infer

export const AdminOrderEditPreviewResponseSchema = type({ order_preview: AdminOrderPreviewSchema })
  .describe('The preview of an order edit.')
  .configure({ ref: 'AdminOrderEditPreviewResponse' })

export type AdminOrderEditPreviewResponse = typeof AdminOrderEditPreviewResponseSchema.infer

export const AdminOrderEditResponseSchema = type({ order_change: AdminOrderChangeSchema })
  .describe("An order edit's details.")
  .configure({ ref: 'AdminOrderEditResponse' })

export type AdminOrderEditResponse = typeof AdminOrderEditResponseSchema.infer

export const AdminOrderItemSchema = type({
  order_id: type('string').describe('The ID of the order this item belongs to.'),
  item_id: type('string').describe('The ID of the associated line item.'),
  version: type('number').describe("The order item's version."),
  history: type({
    version: type({
      from: type('number').describe('The original version.'),
      to: type('number').describe('The new version.'),
    }).describe('The version changes of the item.'),
  }).describe("The order item's history."),
  item: AdminOrderLineItemSchema,
})
  .describe("The order item's details.")
  .configure({ ref: 'AdminOrderItem' })

export type AdminOrderItem = typeof AdminOrderItemSchema.infer

export const AdminOrderPreviewResponseSchema = type({ order: AdminOrderPreviewSchema })
  .describe('The preview of an order.')
  .configure({ ref: 'AdminOrderPreviewResponse' })

export type AdminOrderPreviewResponse = typeof AdminOrderPreviewResponseSchema.infer

export const AdminOrderResponseSchema = type({ order: AdminOrderSchema })
  .describe("An order's details.")
  .configure({ ref: 'AdminOrderResponse' })

export type AdminOrderResponse = typeof AdminOrderResponseSchema.infer

export const AdminOrderReturnResponseSchema = type({
  order: OrderSchema,
  return: AdminReturnSchema,
})
  .describe('The order return details.')
  .configure({ ref: 'AdminOrderReturnResponse' })

export type AdminOrderReturnResponse = typeof AdminOrderReturnResponseSchema.infer

export const AdminPaymentCollectionResponseSchema = type({
  payment_collection: AdminPaymentCollectionSchema,
})
  .describe("The payment collection's details.")
  .configure({ ref: 'AdminPaymentCollectionResponse' })

export type AdminPaymentCollectionResponse = typeof AdminPaymentCollectionResponseSchema.infer

export const AdminPaymentResponseSchema = type({ payment: AdminPaymentSchema })
  .describe("The payment's details.")
  .configure({ ref: 'AdminPaymentResponse' })

export type AdminPaymentResponse = typeof AdminPaymentResponseSchema.infer

export const AdminPluginSchema = type({ name: type('string').describe("The plugin's name.") })
  .describe("The plugin's details.")
  .configure({ ref: 'AdminPlugin' })

export type AdminPlugin = typeof AdminPluginSchema.infer

export const AdminPluginsListResponseSchema = type({
  plugins: type(AdminPluginSchema).array().describe('The list of plugins.'),
})
  .describe('The list of plugins.')
  .configure({ ref: 'AdminPluginsListResponse' })

export type AdminPluginsListResponse = typeof AdminPluginsListResponseSchema.infer

export const AdminPostCancelClaimReqSchemaSchema = type({
  'no_notification?': type('boolean').describe(
    "Whether to send the customer a notification about the claim's cancelation.",
  ),
})
  .describe('The details of canceling a claim.')
  .configure({ ref: 'AdminPostCancelClaimReqSchema' })

export type AdminPostCancelClaimReqSchema = typeof AdminPostCancelClaimReqSchemaSchema.infer

export const AdminPostCancelExchangeReqSchemaSchema = type({
  'no_notification?': type('boolean').describe(
    "Whether to send a notification to the customer about the exchange's cancelation.",
  ),
})
  .describe('The details of canceling an exchange.')
  .configure({ ref: 'AdminPostCancelExchangeReqSchema' })

export type AdminPostCancelExchangeReqSchema = typeof AdminPostCancelExchangeReqSchemaSchema.infer

export const AdminPostCancelReturnReqSchemaSchema = type({
  'no_notification?': type('boolean').describe(
    "Whether to send the customer a notification about the return's cancelation.",
  ),
})
  .describe('The details of canceling a return.')
  .configure({ ref: 'AdminPostCancelReturnReqSchema' })

export type AdminPostCancelReturnReqSchema = typeof AdminPostCancelReturnReqSchemaSchema.infer

export const AdminPostExchangesRequestItemsReturnActionReqSchemaSchema = type({
  'quantity?': type('number').describe("The item's quantity."),
  'internal_note?': type('string').describe('A note viewed only by admin users.'),
  'reason_id?': type('string').describe('The ID of the associated return reason.'),
  'metadata?': type({}).describe("The exchange's metadata, can hold custom key-value pairs."),
})
  .describe('The details to update in an inbound (returned) item.')
  .configure({ ref: 'AdminPostExchangesRequestItemsReturnActionReqSchema' })

export type AdminPostExchangesRequestItemsReturnActionReqSchema =
  typeof AdminPostExchangesRequestItemsReturnActionReqSchemaSchema.infer

export const AdminPostOrderEditsAddItemsReqSchemaSchema = type({
  'items?': type(
    type({
      variant_id: type('string').describe('The ID of the associated product variant.'),
      quantity: type('number').describe("The item's quantity."),
      'unit_price?': type('number').describe("The item's unit price."),
      'internal_note?': type('string').describe('A note viewed only by admin users.'),
      'allow_backorder?': type('boolean').describe(
        "Whether the item can be added even if there's no available invenotory quantity of the variant.",
      ),
      'metadata?': type({}).describe("The item's metadata, can hold custom key-value pairs."),
      'compare_at_unit_price?': type('number').describe(
        'The original price of the item before a promotion or sale.',
      ),
    }).describe("An item's details."),
  )
    .array()
    .describe('The details of items to be edited.'),
})
  .describe('The details of items to be edited.')
  .configure({ ref: 'AdminPostOrderEditsAddItemsReqSchema' })

export type AdminPostOrderEditsAddItemsReqSchema =
  typeof AdminPostOrderEditsAddItemsReqSchemaSchema.infer

export const AdminPostOrderEditsItemsActionReqSchemaSchema = type({
  'quantity?': type('number').describe("The item's quantity."),
  'internal_note?': type('string').describe('A note viewed only by admin users.'),
  'unit_price?': type('number').describe("The item's unit price."),
  'compare_at_unit_price?': type('number').describe(
    'The original price of the item before a promotion or sale.',
  ),
})
  .describe('The details to update in the item.')
  .configure({ ref: 'AdminPostOrderEditsItemsActionReqSchema' })

export type AdminPostOrderEditsItemsActionReqSchema =
  typeof AdminPostOrderEditsItemsActionReqSchemaSchema.infer

export const AdminPostOrderEditsReqSchemaSchema = type({
  order_id: type('string').describe('The ID of the order this edit is for.'),
  'description?': type('string').describe("The order edit's description."),
  'internal_note?': type('string').describe('A note viewed only by admin users.'),
  'metadata?': type({}).describe("The order edit's metadata, can hold custom key-value pairs."),
})
  .describe("The order edit's details.")
  .configure({ ref: 'AdminPostOrderEditsReqSchema' })

export type AdminPostOrderEditsReqSchema = typeof AdminPostOrderEditsReqSchemaSchema.infer

export const AdminPostOrderEditsShippingActionReqSchemaSchema = type({
  'custom_amount?': type('number').describe('Set a custom price for the shipping method.'),
  'internal_note?': type('string').describe('A note viewed only by admin users.'),
  'metadata?': type({}).describe("The order edit's metadata, can hold custom key-value pairs."),
})
  .describe("The shipping method's details.")
  .configure({ ref: 'AdminPostOrderEditsShippingActionReqSchema' })

export type AdminPostOrderEditsShippingActionReqSchema =
  typeof AdminPostOrderEditsShippingActionReqSchemaSchema.infer

export const AdminPostOrderEditsShippingReqSchemaSchema = type({
  shipping_option_id: type('string').describe('The ID of the associated shipping option.'),
  'custom_amount?': type('number').describe('Set a custom price for the shipping method.'),
  'description?': type('string').describe("The shipping method's description."),
  'internal_note?': type('string').describe('A note viewed only by admin users.'),
  'metadata?': type({}).describe(
    "The shipping method's metadata, can hold custom key-value pairs.",
  ),
})
  .describe("The shipping method's details.")
  .configure({ ref: 'AdminPostOrderEditsShippingReqSchema' })

export type AdminPostOrderEditsShippingReqSchema =
  typeof AdminPostOrderEditsShippingReqSchemaSchema.infer

export const AdminPostOrderEditsUpdateItemQuantityReqSchemaSchema = type({
  quantity: type('number').describe("The item's quantity."),
  'internal_note?': type('string').describe('A note viewed only by admin users.'),
  'unit_price?': type('number').describe("The item's unit price."),
  'compare_at_unit_price?': type('number').describe(
    'The original price of the item before a promotion or sale.',
  ),
  'metadata?': type({}).describe('Key-value pairs of custom data.'),
})
  .describe("The order item's details to update.")
  .configure({ ref: 'AdminPostOrderEditsUpdateItemQuantityReqSchema' })

export type AdminPostOrderEditsUpdateItemQuantityReqSchema =
  typeof AdminPostOrderEditsUpdateItemQuantityReqSchemaSchema.infer

export const AdminPostReturnsDismissItemsActionReqSchemaSchema = type({
  'quantity?': type('number').describe("The item's quantity."),
  'internal_note?': type('string').describe('A note viewed only by admin users.'),
})
  .describe('The details to update of the damaged item.')
  .configure({ ref: 'AdminPostReturnsDismissItemsActionReqSchema' })

export type AdminPostReturnsDismissItemsActionReqSchema =
  typeof AdminPostReturnsDismissItemsActionReqSchemaSchema.infer

export const AdminPostReturnsReceiveItemsActionReqSchemaSchema = type({
  'quantity?': type('number').describe("The item's quantity."),
  'internal_note?': type('string').describe('A note viewed only by admin users.'),
})
  .describe('The details of the received item.')
  .configure({ ref: 'AdminPostReturnsReceiveItemsActionReqSchema' })

export type AdminPostReturnsReceiveItemsActionReqSchema =
  typeof AdminPostReturnsReceiveItemsActionReqSchemaSchema.infer

export const AdminPostReturnsRequestItemsActionReqSchemaSchema = type({
  'quantity?': type('number').describe("The item's quantity."),
  'internal_note?': type('string').describe('A note viewed only by admin users.'),
  'reason_id?': type('string').describe('The ID of the associated return reason.'),
  'metadata?': type({}).describe("The claim's metadata, can hold custom key-value pairs."),
})
  .describe('The details to update in the item.')
  .configure({ ref: 'AdminPostReturnsRequestItemsActionReqSchema' })

export type AdminPostReturnsRequestItemsActionReqSchema =
  typeof AdminPostReturnsRequestItemsActionReqSchemaSchema.infer

export const AdminPostReturnsRequestItemsReqSchemaSchema = type({
  'items?': type(
    type({
      id: type('string').describe("The item's ID."),
      quantity: type('number').describe("The item's quantity."),
      'description?': type('string').describe("The item's description."),
      'internal_note?': type('string').describe('A note viewed only by admin users.'),
      'reason_id?': type('string').describe('The ID of the associated return reason.'),
      'metadata?': type({}).describe("The item's metadata, can hold custom key-value pairs."),
    }).describe("An item's details."),
  )
    .array()
    .describe("The items' details."),
})
  .describe("The items' details.")
  .configure({ ref: 'AdminPostReturnsRequestItemsReqSchema' })

export type AdminPostReturnsRequestItemsReqSchema =
  typeof AdminPostReturnsRequestItemsReqSchemaSchema.infer

export const AdminPostReturnsShippingReqSchemaSchema = type({
  shipping_option_id: type('string').describe('The ID of the associated shipping option.'),
  'custom_amount?': type('number').describe('Set the price of the shipping method.'),
  'description?': type('string').describe("The shipping method's description."),
  'internal_note?': type('string').describe('A note viewed only by admin users.'),
  'metadata?': type({}).describe("The exchange's metadata, can hold custom key-value pairs."),
})
  .describe("The shipping method's details.")
  .configure({ ref: 'AdminPostReturnsShippingReqSchema' })

export type AdminPostReturnsShippingReqSchema = typeof AdminPostReturnsShippingReqSchemaSchema.infer

export const AdminPriceListPriceSchema = type({
  variant_id: type('string').describe('The ID of the product variant this price list is for.'),
  rules: type({}).describe("The price's rules."),
  id: type('string').describe("The price's ID."),
  title: type('string').describe("The price's title."),
  currency_code: type('string').describe("The price's currency code."),
  amount: type('number').describe("The price's amount."),
  raw_amount: type({}).describe("The price's raw amount."),
  min_quantity: type('number').describe(
    'The minimum quantity that must be available in the cart for the price to be applied.',
  ),
  max_quantity: type('number').describe(
    'The maximum quantity allowed to be available in the cart for the price to be applied.',
  ),
  price_set_id: type('string').describe('The ID of the price set this price belongs to.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the price was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the price was updated.'),
  deleted_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the price was deleted.'),
})
  .describe("The details of a price list's price.")
  .configure({ ref: 'AdminPriceListPrice' })

export type AdminPriceListPrice = typeof AdminPriceListPriceSchema.infer

export const AdminPriceListSchema = type({
  id: type('string').describe("The price list's ID."),
  title: type('string').describe("The price list's title."),
  description: type('string').describe("The price list's description."),
  rules: type({}).describe("The price list's rules."),
  starts_at: type('string').describe('The date the price list starts.'),
  ends_at: type('string').describe('The date the price list ends.'),
  status: type("'draft' | 'active'").describe("The price list's status."),
  type: type("'sale' | 'override'").describe("The price list's type."),
  prices: type(AdminPriceListPriceSchema).array().describe("The price list's prices."),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the price list was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the price list was updated.'),
  deleted_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the price list was deleted.'),
  metadata: type({}).describe('Key-value pairs of custom data.'),
})
  .describe("The price list's details.")
  .configure({ ref: 'AdminPriceList' })

export type AdminPriceList = typeof AdminPriceListSchema.infer

export const AdminPriceListBatchResponseSchema = type({
  created: type(AdminPriceSchema).array().describe('The created prices.'),
  updated: type(AdminPriceSchema).array().describe('The updated prices.'),
  deleted: type({
    ids: type(type('string').describe("A price's ID."))
      .array()
      .describe('The IDs of the deleted prices.'),
    object: type('string').describe('The name of the deleted object.'),
    deleted: type('boolean').describe('Whether the prices were deleted.'),
  }).describe('The details of the deleted prices.'),
})
  .describe('The details of the created, updated, and deleted prices in a price list.')
  .configure({ ref: 'AdminPriceListBatchResponse' })

export type AdminPriceListBatchResponse = typeof AdminPriceListBatchResponseSchema.infer

export const AdminPriceListDeleteResponseSchema = type({
  id: type('string').describe("The price list's ID."),
  object: type('string').describe('The name of the deleted object.'),
  deleted: type('boolean').describe('Whether the price list was deleted.'),
})
  .describe('The details of the deleted price list.')
  .configure({ ref: 'AdminPriceListDeleteResponse' })

export type AdminPriceListDeleteResponse = typeof AdminPriceListDeleteResponseSchema.infer

export const AdminPriceListListResponseSchema = type({
  limit: type('number').describe('The maximum number of items returned.'),
  offset: type('number').describe(
    'The number of items skipped before retrieving the returned items.',
  ),
  count: type('number').describe('The total number of items.'),
  price_lists: type(AdminPriceListSchema).array().describe('The list of price lists.'),
  'estimate_count?': type('number').describe(
    'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
  ),
})
  .describe('The paginated list of price lists.')
  .configure({ ref: 'AdminPriceListListResponse' })

export type AdminPriceListListResponse = typeof AdminPriceListListResponseSchema.infer

export const AdminPriceListPriceListResponseSchema = type({
  limit: type('number').describe('The maximum number of prices to return.'),
  offset: type('number').describe('The number of items skipped before retrieving the prices.'),
  count: type('number').describe('The maximum number of prices available.'),
  'estimate_count?': type('number').describe(
    'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
  ),
  prices: type(AdminPriceSchema)
    .array()
    .describe('The list of prices associated with the price list.'),
})
  .describe('The list of prices associated with a price list.')
  .configure({ ref: 'AdminPriceListPriceListResponse' })

export type AdminPriceListPriceListResponse = typeof AdminPriceListPriceListResponseSchema.infer

export const AdminPriceListResponseSchema = type({ price_list: AdminPriceListSchema })
  .describe("The price list's details.")
  .configure({ ref: 'AdminPriceListResponse' })

export type AdminPriceListResponse = typeof AdminPriceListResponseSchema.infer

export const AdminPricePreferenceSchema = type({
  id: type('string').describe("The price preference's ID."),
  attribute: type('string').describe("The price preference's attribute."),
  value: type('string').describe("The price preference's value."),
  is_tax_inclusive: type('boolean').describe(
    'Whether prices matching this preference include taxes.',
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the price preference was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the price preference was updated.'),
  deleted_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the price preference was deleted.'),
})
  .describe("The price preference's details.")
  .configure({ ref: 'AdminPricePreference' })

export type AdminPricePreference = typeof AdminPricePreferenceSchema.infer

export const AdminPricePreferenceDeleteResponseSchema = type({
  id: type('string').describe("The price preference's ID."),
  object: type('string').describe('The name of the deleted object.'),
  deleted: type('boolean').describe('Whether the price preference was deleted.'),
})
  .describe('The details of the deleted price preference.')
  .configure({ ref: 'AdminPricePreferenceDeleteResponse' })

export type AdminPricePreferenceDeleteResponse =
  typeof AdminPricePreferenceDeleteResponseSchema.infer

export const AdminPricePreferenceListResponseSchema = type({
  limit: type('number').describe('The maximum number of items returned.'),
  offset: type('number').describe(
    'The number of items skipped before retrieving the returned items.',
  ),
  count: type('number').describe('The total count of items.'),
  price_preferences: type(AdminPricePreferenceSchema)
    .array()
    .describe('The list of price preferences.'),
  'estimate_count?': type('number').describe(
    'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
  ),
})
  .describe('The paginated list of price preferences.')
  .configure({ ref: 'AdminPricePreferenceListResponse' })

export type AdminPricePreferenceListResponse = typeof AdminPricePreferenceListResponseSchema.infer

export const AdminPricePreferenceResponseSchema = type({
  price_preference: AdminPricePreferenceSchema,
})
  .describe("The price preference's details.")
  .configure({ ref: 'AdminPricePreferenceResponse' })

export type AdminPricePreferenceResponse = typeof AdminPricePreferenceResponseSchema.infer

export const AdminProductCategoryDeleteResponseSchema = type({
  id: type('string').describe("The product category's ID."),
  object: type('string').describe('The name of the deleted object.'),
  deleted: type('boolean').describe('Whether the product category was deleted.'),
})
  .describe('The details of deleting the category.')
  .configure({ ref: 'AdminProductCategoryDeleteResponse' })

export type AdminProductCategoryDeleteResponse =
  typeof AdminProductCategoryDeleteResponseSchema.infer

export const AdminProductCategoryListResponseSchema = type({
  limit: type('number').describe('The maximum number of items returned.'),
  offset: type('number').describe(
    'The number of items skipped before retrieving the returned items.',
  ),
  count: type('number').describe('The total number of items.'),
  product_categories: type(AdminProductCategorySchema)
    .array()
    .describe('The list of product categories.'),
  'estimate_count?': type('number').describe(
    'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
  ),
})
  .describe('The paginated list of product categories.')
  .configure({ ref: 'AdminProductCategoryListResponse' })

export type AdminProductCategoryListResponse = typeof AdminProductCategoryListResponseSchema.infer

export const AdminProductCategoryResponseSchema = type({
  product_category: AdminProductCategorySchema,
})
  .describe("The product category's details.")
  .configure({ ref: 'AdminProductCategoryResponse' })

export type AdminProductCategoryResponse = typeof AdminProductCategoryResponseSchema.infer

export const AdminProductDeleteResponseSchema = type({
  id: type('string').describe("The product's ID."),
  object: type('string').describe('The name of the deleted object.'),
  deleted: type('boolean').describe('Whether the product was deleted.'),
})
  .describe('The details of the product deletion.')
  .configure({ ref: 'AdminProductDeleteResponse' })

export type AdminProductDeleteResponse = typeof AdminProductDeleteResponseSchema.infer

export const AdminProductOptionDeleteResponseSchema = type({
  id: type('string').describe("The product option's ID."),
  object: type('string').describe('The name of the deleted object.'),
  deleted: type('boolean').describe('Whether the product option was deleted.'),
  'parent?': AdminProductSchema,
})
  .describe('The details of the product option deletion.')
  .configure({ ref: 'AdminProductOptionDeleteResponse' })

export type AdminProductOptionDeleteResponse = typeof AdminProductOptionDeleteResponseSchema.infer

export const AdminProductOptionResponseSchema = type({ product_option: AdminProductOptionSchema })
  .describe("The product option's details.")
  .configure({ ref: 'AdminProductOptionResponse' })

export type AdminProductOptionResponse = typeof AdminProductOptionResponseSchema.infer

export const AdminProductOptionValueDeleteResponseSchema = type({
  id: type('string').describe('The ID of the deleted product option value.'),
  object: type('string').describe('The name of the deleted object.'),
  deleted: type('boolean').describe('Whether the Product Option Value was deleted.'),
  'parent?': AdminProductOptionSchema,
})
  .describe('The details of the product option value deletion.')
  .configure({ ref: 'AdminProductOptionValueDeleteResponse' })

export type AdminProductOptionValueDeleteResponse =
  typeof AdminProductOptionValueDeleteResponseSchema.infer

export const AdminProductOptionValueResponseSchema = type({
  product_option_value: AdminProductOptionValueSchema,
})
  .describe('The details of a product option value.')
  .configure({ ref: 'AdminProductOptionValueResponse' })

export type AdminProductOptionValueResponse = typeof AdminProductOptionValueResponseSchema.infer

export const AdminProductResponseSchema = type({ product: AdminProductSchema })
  .describe("The product's details.")
  .configure({ ref: 'AdminProductResponse' })

export type AdminProductResponse = typeof AdminProductResponseSchema.infer

export const AdminProductTagDeleteResponseSchema = type({
  id: type('string').describe("The product tag's ID."),
  object: type('string').describe('The name of the deleted object.'),
  deleted: type('boolean').describe('Whether the product tag was deleted.'),
})
  .describe('The details of the product tag deletion.')
  .configure({ ref: 'AdminProductTagDeleteResponse' })

export type AdminProductTagDeleteResponse = typeof AdminProductTagDeleteResponseSchema.infer

export const AdminProductTagListResponseSchema = type({
  limit: type('number').describe('The maximum number of items returned.'),
  offset: type('number').describe(
    'The number of items skipped before retrieving the returned items.',
  ),
  count: type('number').describe('The total number of items.'),
  product_tags: type(AdminProductTagSchema).array().describe('The list of product tags.'),
  'estimate_count?': type('number').describe(
    'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
  ),
})
  .describe('The paginated list of product tags.')
  .configure({ ref: 'AdminProductTagListResponse' })

export type AdminProductTagListResponse = typeof AdminProductTagListResponseSchema.infer

export const AdminProductTagResponseSchema = type({ product_tag: AdminProductTagSchema })
  .describe("The product tag's details.")
  .configure({ ref: 'AdminProductTagResponse' })

export type AdminProductTagResponse = typeof AdminProductTagResponseSchema.infer

export const AdminProductTypeDeleteResponseSchema = type({
  id: type('string').describe("The product type's ID."),
  object: type('string').describe('The name of the deleted object.'),
  deleted: type('boolean').describe('Whether the product type was deleted.'),
})
  .describe('The details of the product type deletion.')
  .configure({ ref: 'AdminProductTypeDeleteResponse' })

export type AdminProductTypeDeleteResponse = typeof AdminProductTypeDeleteResponseSchema.infer

export const AdminProductTypeListResponseSchema = type({
  limit: type('number').describe('The maximum number of items returned.'),
  offset: type('number').describe(
    'The number of items skipped before retrieving the returned items.',
  ),
  count: type('number').describe('The total number of items.'),
  product_types: type(AdminProductTypeSchema).array().describe('The list of product types.'),
  'estimate_count?': type('number').describe(
    'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
  ),
})
  .describe('The paginated list of product types.')
  .configure({ ref: 'AdminProductTypeListResponse' })

export type AdminProductTypeListResponse = typeof AdminProductTypeListResponseSchema.infer

export const AdminProductTypeResponseSchema = type({ product_type: AdminProductTypeSchema })
  .describe("The product type's details.")
  .configure({ ref: 'AdminProductTypeResponse' })

export type AdminProductTypeResponse = typeof AdminProductTypeResponseSchema.infer

export const AdminProductVariantDeleteResponseSchema = type({
  id: type('string').describe("The product variant's ID."),
  object: type('string').describe('The name of the deleted object.'),
  deleted: type('boolean').describe('Whether the product variant was deleted.'),
  'parent?': AdminProductSchema,
})
  .describe("The details of the product variant's deletion.")
  .configure({ ref: 'AdminProductVariantDeleteResponse' })

export type AdminProductVariantDeleteResponse = typeof AdminProductVariantDeleteResponseSchema.infer

export const AdminProductVariantInventoryLinkSchema = type({
  Product: type({ variant_id: type('string').describe('The ID of the product variant.') }).describe(
    "The product variant's details.",
  ),
  Inventory: type({
    inventory_item_id: type('string').describe('The ID of the inventory item.'),
  }).describe("The inventory item's details."),
})
  .describe('A created association between a product variant and an inventory item.')
  .configure({ ref: 'AdminProductVariantInventoryLink' })

export type AdminProductVariantInventoryLink = typeof AdminProductVariantInventoryLinkSchema.infer

export const AdminProductVariantInventoryBatchResponseSchema = type({
  created: type(AdminProductVariantInventoryLinkSchema).or(
    type(AdminProductVariantInventoryLinkSchema)
      .array()
      .describe('The created associations between product variants and inventory items.'),
  ),
  updated: type(AdminProductVariantInventoryLinkSchema).or(
    type(AdminProductVariantInventoryLinkSchema)
      .array()
      .describe('The updated associations between product variants and inventory items.'),
  ),
  deleted: type(AdminProductVariantInventoryLinkSchema).or(
    type(AdminProductVariantInventoryLinkSchema)
      .array()
      .describe('The deleted associations between product variants and inventory items.'),
  ),
})
  .describe('The created, updated, and deleted associations between variants and inventory items.')
  .configure({ ref: 'AdminProductVariantInventoryBatchResponse' })

export type AdminProductVariantInventoryBatchResponse =
  typeof AdminProductVariantInventoryBatchResponseSchema.infer

export const AdminProductVariantInventoryLinkDeleteResponseSchema = type({
  id: AdminProductVariantInventoryLinkSchema,
  object: type('string').describe('The name of the deleted object.'),
  deleted: type('boolean').describe('Whether the association was deleted.'),
  parent: AdminProductVariantSchema,
})
  .describe(
    'The details of the deleted associated between a product variant and an inventory item.',
  )
  .configure({ ref: 'AdminProductVariantInventoryLinkDeleteResponse' })

export type AdminProductVariantInventoryLinkDeleteResponse =
  typeof AdminProductVariantInventoryLinkDeleteResponseSchema.infer

export const AdminProductVariantResponseSchema = type({ variant: AdminProductVariantSchema })
  .describe("The product variant's details.")
  .configure({ ref: 'AdminProductVariantResponse' })

export type AdminProductVariantResponse = typeof AdminProductVariantResponseSchema.infer

export const AdminPromotionSchema = type({
  'application_method?': AdminApplicationMethodSchema,
  'rules?': type(AdminPromotionRuleSchema).array().describe("The promotion's rules."),
  id: type('string').describe("The promotion's ID."),
  'code?': type('string').describe("The promotion's code."),
  'type?': type("'standard' | 'buyget'").describe("The promotion's type."),
  'is_automatic?': type('boolean').describe(
    "Whether the promotion is applied on a cart automatically if it matches the promotion's rules.",
  ),
  'campaign_id?': type('string').describe('The ID of the campaign this promotion belongs to.'),
  'campaign?': AdminCampaignSchema,
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the promotion was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the promotion was updated.'),
  deleted_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the promotion was deleted.'),
  'status?': type("'draft' | 'active' | 'inactive'").describe("The promotion's status."),
  'is_tax_inclusive?': type('boolean').describe(
    'Whether the promotion is tax inclusive. If enabled, the promotion is applied after tax is calculated.',
  ),
  'limit?': type('number').describe('The limit of times the promotion can be used.'),
  'used?': type('number').describe('The number of times the promotion has been used.'),
  'metadata?': type({}).describe('Custom key-value pairs for the promotion.'),
})
  .describe("The promotion's details.")
  .configure({ ref: 'AdminPromotion' })

export type AdminPromotion = typeof AdminPromotionSchema.infer

export const AdminPromotionResponseSchema = type({ promotion: AdminPromotionSchema })
  .describe("The promotion's details.")
  .configure({ ref: 'AdminPromotionResponse' })

export type AdminPromotionResponse = typeof AdminPromotionResponseSchema.infer

export const AdminPropertyLabelDeleteResponseSchema = type({
  id: type('string').describe('The ID of the deleted property label.'),
  object: type('string').describe('The type of the deleted object, which is `property_label`.'),
  deleted: type('boolean').describe('Whether the property label was successfully deleted.'),
})
  .describe('The details of deleting a property label.')
  .configure({ ref: 'AdminPropertyLabelDeleteResponse' })

export type AdminPropertyLabelDeleteResponse = typeof AdminPropertyLabelDeleteResponseSchema.infer

export const AdminPropertyLabelListResponseSchema = type({
  property_labels: type(AdminPropertyLabelSchema).array().describe('TThe list of property labels.'),
  count: type('number').describe('The total number of property labels.'),
  offset: type('number').describe(
    'The number of items skipped before retrieving the returned items.',
  ),
  limit: type('number').describe('The maximum number of items returned.'),
})
  .describe('The paginated list of property labels.')
  .configure({ ref: 'AdminPropertyLabelListResponse' })

export type AdminPropertyLabelListResponse = typeof AdminPropertyLabelListResponseSchema.infer

export const AdminPropertyLabelResponseSchema = type({ property_label: AdminPropertyLabelSchema })
  .describe('The details of a property label.')
  .configure({ ref: 'AdminPropertyLabelResponse' })

export type AdminPropertyLabelResponse = typeof AdminPropertyLabelResponseSchema.infer

export const AdminRbacRoleAssignmentSchema = type({
  id: type('string').describe("The assignment's ID."),
  role_id: type('string').describe('The ID of the role the assignment is for.'),
  reference: type('string').describe(
    'The type of entity the role is assigned to (e.g. `user`, `invite`).',
  ),
  reference_id: type('string').describe('The ID of the entity the role is assigned to.'),
  scope: type('string').describe(
    "The type of the scope's entity that the assignment is constrained to, such as `organization`.",
  ),
  scope_id: type('string').describe(
    "The ID of the scope's entity that the assignment is constrained to, such as `org_123`.",
  ),
  metadata: type({}).describe("The assignment's metadata."),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the assignment was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the assignment was updated.'),
  deleted_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the assignment was deleted.'),
})
  .describe('The assignment of an RBAC role to an entity, such as a user.')
  .configure({ ref: 'AdminRbacRoleAssignment' })

export type AdminRbacRoleAssignment = typeof AdminRbacRoleAssignmentSchema.infer

export const AdminReceiveItemsSchema = type({
  'items?': type(
    type({
      id: type('string').describe('The ID of the item in the order.'),
      quantity: type('number').describe("The item's quantity."),
      'description?': type('string').describe("The item's description."),
      'internal_note?': type('string').describe('A note viewed only by admin users.'),
    }).describe("An item's details."),
  )
    .array()
    .describe('The items details.'),
})
  .describe('The items details.')
  .configure({ ref: 'AdminReceiveItems' })

export type AdminReceiveItems = typeof AdminReceiveItemsSchema.infer

export const AdminRefundPaymentSchema = type({
  'amount?': type('number').describe('The amount to refund.'),
  'refund_reason_id?': type('string').describe('The ID of a refund reason.'),
  'note?': type('string').describe('A note to attach to the refund.'),
  'idempotency_key?': type('string').describe("The payment's idempotency key."),
})
  .describe("The refund's details.")
  .configure({ ref: 'AdminRefundPayment' })

export type AdminRefundPayment = typeof AdminRefundPaymentSchema.infer

export const AdminRefundReasonSchema = type({
  id: type('string').describe("The refund reason's ID."),
  label: type('string').describe("The refund reason's label."),
  'description?': type('string').describe("The refund reason's description."),
  'metadata?': type({}).describe("The refund reason's metadata, can hold custom key-value pairs."),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the refund reason was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the refund reason was updated.'),
  code: type('string').describe("The refund reason's code."),
})
  .describe("The refund reason's details.")
  .configure({ ref: 'AdminRefundReason' })

export type AdminRefundReason = typeof AdminRefundReasonSchema.infer

export const AdminRefundReasonDeleteResponseSchema = type({
  id: type('string').describe("The refund reason's ID."),
  object: type('string').describe('The name of the deleted object.'),
  deleted: type('boolean').describe('Whether the refund reason was deleted.'),
})
  .describe("The deletion's details.")
  .configure({ ref: 'AdminRefundReasonDeleteResponse' })

export type AdminRefundReasonDeleteResponse = typeof AdminRefundReasonDeleteResponseSchema.infer

export const AdminRegionResponseSchema = type({ region: AdminRegionSchema })
  .describe("The region's details.")
  .configure({ ref: 'AdminRegionResponse' })

export type AdminRegionResponse = typeof AdminRegionResponseSchema.infer

export const AdminReindexSearchIndexSchema = type({
  'since?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe(
    'Rebuild only the documents that changed at or after this date, as an ISO 8601 date-time string. Like `filters`, this always rebuilds the index in place, as a version built from a subset of documents is never swapped in.',
  ),
  'filters?': type({}).describe(
    'Filters passed to the `seed` function of the index definition to rebuild only a subset of the index\'s documents. The accepted shape is defined by the index, such as `{ ids: ["prod_123"] }` if the index supports it.',
  ),
  'strategy?': type("'swap' | 'in_place'").describe(
    "How to rebuild the index. `swap` builds a new version of the index and swaps it in once it's ready, whereas `in_place` rewrites the version that's currently serving documents. This property is ignored, and the rebuild always runs in place, when `filters` or `since` is set.",
  ),
})
  .describe(
    'The details of the reindexing to trigger on a search index. All properties are optional, so sending an empty request body rebuilds the entire index.',
  )
  .configure({ ref: 'AdminReindexSearchIndex' })

export type AdminReindexSearchIndex = typeof AdminReindexSearchIndexSchema.infer

export const AdminRemoveDraftOrderPromotionsSchema = type({
  promo_codes: type(type('string').describe('A promotion code to remove from the draft order.'))
    .array()
    .describe('The promotion codes to remove from the draft order.'),
})
  .describe('The promotion codes to remove from the draft order.')
  .configure({ ref: 'AdminRemoveDraftOrderPromotions' })

export type AdminRemoveDraftOrderPromotions = typeof AdminRemoveDraftOrderPromotionsSchema.infer

export const AdminRequestOrderEditSchema = type({
  'no_notification?': type('boolean').describe(
    "Whether to send notifications to the customer regarding the order edit's updates.",
  ),
})
  .describe('The details of the request to edit an order.')
  .configure({ ref: 'AdminRequestOrderEdit' })

export type AdminRequestOrderEdit = typeof AdminRequestOrderEditSchema.infer

export const AdminRequestOrderTransferSchema = type({
  customer_id: type('string').describe('The ID of the customer to transfer the order to.'),
  'description?': type('string').describe(
    'The description of the order transfer, which can be shown to the customer receiving the order transfer request.',
  ),
  'internal_note?': type('string').describe('An internal note viewable only by admin users.'),
  'update_order_email?': type('boolean').describe(
    "Whether to update the order's email to the email of the customer the order is being transferred to. By default, the order's email will not be updated.",
  ),
})
  .describe('The details of the request to transfer the order.')
  .configure({ ref: 'AdminRequestOrderTransfer' })

export type AdminRequestOrderTransfer = typeof AdminRequestOrderTransferSchema.infer

export const AdminReservationSchema = type({
  id: type('string').describe("The reservation's ID."),
  line_item_id: type('string').describe('The ID of the line item this reservation is for.'),
  location_id: type('string').describe('The ID of the location the quantity is reserved from.'),
  quantity: type('number').describe("The reservation's quantity."),
  external_id: type('string').describe('An ID in an external system'),
  description: type('string').describe("The reservation's description."),
  inventory_item_id: type('string').describe(
    'The ID of the inventory item this reservation is associated with.',
  ),
  'inventory_item?': AdminInventoryItemSchema,
  'metadata?': type({}).describe("The reservation's metadata, can hold custom key-value pairs."),
  'created_by?': type('string').describe('The ID of the user that created this reservation.'),
  'deleted_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date this reservation was deleted.'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date this reservation was created.'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date this reservation was updated.'),
})
  .describe("The reservation's details.")
  .configure({ ref: 'AdminReservation' })

export type AdminReservation = typeof AdminReservationSchema.infer

export const AdminReservationResponseSchema = type({ reservation: AdminReservationSchema })
  .describe("The reservation's details.")
  .configure({ ref: 'AdminReservationResponse' })

export type AdminReservationResponse = typeof AdminReservationResponseSchema.infer

export const AdminReturnPreviewResponseSchema = type({
  order_preview: AdminOrderPreviewSchema,
  return: AdminReturnSchema,
})
  .describe('The details of a return and a preview of the order once the return is applied.')
  .configure({ ref: 'AdminReturnPreviewResponse' })

export type AdminReturnPreviewResponse = typeof AdminReturnPreviewResponseSchema.infer

export const AdminReturnReasonSchema = type({
  id: type('string').describe("The return reason's ID."),
  value: type('string').describe("The return reason's value."),
  label: type('string').describe("The return reason's label."),
  'description?': type('string').describe("The return reason's description."),
  'metadata?': type({}).describe("The return reason's metadata, can hold custom key-value pairs."),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the return reason was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the return reason was updated.'),
})
  .describe("The return reason's details.")
  .configure({ ref: 'AdminReturnReason' })

export type AdminReturnReason = typeof AdminReturnReasonSchema.infer

export const AdminReturnReasonDeleteResponseSchema = type({
  id: type('string').describe("The return reason's ID."),
  object: type('string').describe('The name of the deleted object.'),
  deleted: type('boolean').describe('Whether the return reason was deleted.'),
})
  .describe('The details of the return reason deletion.')
  .configure({ ref: 'AdminReturnReasonDeleteResponse' })

export type AdminReturnReasonDeleteResponse = typeof AdminReturnReasonDeleteResponseSchema.infer

export const AdminReturnReasonListResponseSchema = type({
  limit: type('number').describe('The maximum number of items returned.'),
  offset: type('number').describe(
    'The number of items skipped before retrieving the returned items.',
  ),
  count: type('number').describe('The total number of items.'),
  return_reasons: type(AdminReturnReasonSchema).array().describe('The list of return reasons.'),
  'estimate_count?': type('number').describe(
    'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
  ),
})
  .describe('The paginated list of return reasons.')
  .configure({ ref: 'AdminReturnReasonListResponse' })

export type AdminReturnReasonListResponse = typeof AdminReturnReasonListResponseSchema.infer

export const AdminReturnReasonResponseSchema = type({ return_reason: AdminReturnReasonSchema })
  .describe("The return reason's details.")
  .configure({ ref: 'AdminReturnReasonResponse' })

export type AdminReturnReasonResponse = typeof AdminReturnReasonResponseSchema.infer

export const AdminReturnResponseSchema = type({ return: AdminReturnSchema })
  .describe("The return's details.")
  .configure({ ref: 'AdminReturnResponse' })

export type AdminReturnResponse = typeof AdminReturnResponseSchema.infer

export const AdminRevokeApiKeySchema = type({
  'revoke_in?': type('number').describe(
    'The time in seconds to revoke the API key after. If not set, the API key is revoked immediately.',
  ),
})
  .describe('The details of revoking the API key.')
  .configure({ ref: 'AdminRevokeApiKey' })

export type AdminRevokeApiKey = typeof AdminRevokeApiKeySchema.infer

export const BaseRuleOperatorOptionsSchema = type({
  id: type('string').describe("The operator's ID."),
  value: type('string').describe("The operator's value."),
  label: type('string').describe("The operator's label."),
})
  .describe("The operator's details.")
  .configure({ ref: 'BaseRuleOperatorOptions' })

export type BaseRuleOperatorOptions = typeof BaseRuleOperatorOptionsSchema.infer

export const AdminRuleAttributeOptionSchema = type({
  id: type('string').describe(
    "The rule attribute's ID, which is a rule's `attribute` it refers to.",
  ),
  value: type('string').describe("The rule attribute's value."),
  label: type('string').describe("The rule attribute option's label."),
  operators: type(BaseRuleOperatorOptionsSchema).array().describe("The attribute's operators."),
})
  .describe('The details of a potential rule attribute.')
  .configure({ ref: 'AdminRuleAttributeOption' })

export type AdminRuleAttributeOption = typeof AdminRuleAttributeOptionSchema.infer

export const AdminRuleValueOptionSchema = type({
  value: type('string').describe("The rule value's value."),
  label: type('string').describe("The rule value's label."),
})
  .describe('The details of a potential rule value.')
  .configure({ ref: 'AdminRuleValueOption' })

export type AdminRuleValueOption = typeof AdminRuleValueOptionSchema.infer

export const AdminSalesChannelDeleteResponseSchema = type({
  id: type('string').describe("The sales channel's ID."),
  object: type('string').describe('The name of the deleted object.'),
  deleted: type('boolean').describe('Whether the sales channel was deleted.'),
})
  .describe('The details of deleting a sales channel.')
  .configure({ ref: 'AdminSalesChannelDeleteResponse' })

export type AdminSalesChannelDeleteResponse = typeof AdminSalesChannelDeleteResponseSchema.infer

export const AdminSalesChannelResponseSchema = type({ sales_channel: AdminSalesChannelSchema })
  .describe("The sales channel's details.")
  .configure({ ref: 'AdminSalesChannelResponse' })

export type AdminSalesChannelResponse = typeof AdminSalesChannelResponseSchema.infer

export const AdminSearchIndexFieldSchema = type({
  name: type('string').describe(
    "The field's dotted path in the index, such as `title` or `variants.sku`.",
  ),
  type: type('string').describe(
    "The field's type in the index, such as `text`, `keyword`, `integer`, `float`, `date`, `boolean`, `geo`, `object`, or `vector`.",
  ),
  searchable: type('boolean').describe(
    'Whether the field is matched against a free-text search query.',
  ),
  filterable: type('boolean').describe(
    "Whether the field can be used in a search query's filters.",
  ),
  sortable: type('boolean').describe('Whether search results can be sorted by this field.'),
  facetable: type('boolean').describe(
    'Whether the field can be used to build facets of search results.',
  ),
})
  .describe('A leaf field stored in a search index, with the capabilities declared on it.')
  .configure({ ref: 'AdminSearchIndexField' })

export type AdminSearchIndexField = typeof AdminSearchIndexFieldSchema.infer

export const AdminSearchIndexSchema = type({
  name: type('string').describe(
    "The index's unique name, which is the name you pass to `query.search({ entity })` to search the index.",
  ),
  entity: type('string').describe(
    "The name of the data model that `query.graph` uses as an entry point to retrieve fields that aren't stored in the index.",
  ),
  provider: type('string').describe(
    'The identifier of the Search Module Provider backing this index, such as `pg-search`.',
  ),
  status: type("'error' | 'pending' | 'building' | 'ready'").describe(
    "The index's lifecycle status. `pending` means the index was created but isn't filled yet, `building` means a seed or reindexing is in progress, `ready` means the index is serving documents, and `error` means the last seed or reindexing failed.",
  ),
  fields: type(AdminSearchIndexFieldSchema)
    .array()
    .describe('The leaf fields stored in the index, each with the capabilities declared on it.'),
})
  .describe('A search index registered in the application, and the fields it stores.')
  .configure({ ref: 'AdminSearchIndex' })

export type AdminSearchIndex = typeof AdminSearchIndexSchema.infer

export const AdminSearchIndexDeleteResponseSchema = type({
  id: type('string').describe('The name of the deleted search index.'),
  object: type('string').describe('The name of the deleted object.'),
  deleted: type('boolean').describe('Whether the search index was deleted successfully.'),
  deleted_versions: type('number').describe(
    "The number of the index's versions that were dropped. It's `0` when the index is registered but was never migrated.",
  ),
})
  .describe(
    'The details of deleting a search index. Every physical index built for it is dropped, so the next time search index migrations run, the index is built again from scratch at version 1.',
  )
  .configure({ ref: 'AdminSearchIndexDeleteResponse' })

export type AdminSearchIndexDeleteResponse = typeof AdminSearchIndexDeleteResponseSchema.infer

export const AdminSearchIndexListResponseSchema = type({
  search_indexes: type(AdminSearchIndexSchema).array().describe('The registered search indexes.'),
  enabled: type('boolean').describe(
    'Whether the Search Module is installed in the application. When `false`, `search_indexes` is an empty array.',
  ),
})
  .describe('The list of search indexes registered in the application.')
  .configure({ ref: 'AdminSearchIndexListResponse' })

export type AdminSearchIndexListResponse = typeof AdminSearchIndexListResponseSchema.infer

export const AdminSearchIndexReindexResponseSchema = type({
  job_id: type('string').describe('The ID of the triggered reindexing job.'),
  indexes: type(type('string').describe("The search index's name."))
    .array()
    .describe('The names of the indexes being reindexed.'),
})
  .describe(
    "The details of the reindexing triggered on a search index. The reindexing runs in the background, so use the List Search Indexes API route to check the index's `status` and know when it's done.",
  )
  .configure({ ref: 'AdminSearchIndexReindexResponse' })

export type AdminSearchIndexReindexResponse = typeof AdminSearchIndexReindexResponseSchema.infer

export const AdminServiceZoneDeleteResponseSchema = type({
  id: type('string').describe("The service zone's ID."),
  object: type('string').describe('The name of the deleted object.'),
  deleted: type('boolean').describe('Whether the service zone was deleted.'),
  'parent?': AdminFulfillmentSetSchema,
})
  .describe('The details of the service zone deletion.')
  .configure({ ref: 'AdminServiceZoneDeleteResponse' })

export type AdminServiceZoneDeleteResponse = typeof AdminServiceZoneDeleteResponseSchema.infer

export const AdminServiceZoneResponseSchema = type({ service_zone: AdminServiceZoneSchema })
  .describe("The service zone's details.")
  .configure({ ref: 'AdminServiceZoneResponse' })

export type AdminServiceZoneResponse = typeof AdminServiceZoneResponseSchema.infer

export const AdminSetActiveViewConfigurationSchema = type({
  view_configuration_id: type('string').describe(
    'The ID of the view configuration to set as active. If `null`, the active view configuration will be cleared, and the `code` or system default view configuration will be used as the active view.',
  ),
})
  .describe('The details of a view configuration to set as active for the given entity.')
  .configure({ ref: 'AdminSetActiveViewConfiguration' })

export type AdminSetActiveViewConfiguration = typeof AdminSetActiveViewConfigurationSchema.infer

export const AdminSetLayoutConfigurationSchema = type({
  'is_default?': type('boolean').describe(
    'Whether the layout configuration is set as the default for the zone.',
  ),
  configuration: type({
    widgets: type({
      '[string]': type({
        'hidden?': type('boolean').describe('Whether the widget is hidden in the layout.'),
        'section?': type('string').describe(
          'The section of the layout where the widget is placed.',
        ),
        'order?': type('number').describe("The widget's order."),
      }),
    }).describe(
      "The widgets configuration for the layout. Each key represents a widget's ID, and the value is an object containing the widget's configuration details.",
    ),
  }).describe("The layout's configuration."),
})
  .describe('The details of setting the layout configuration for a zone in the admin dashboard.')
  .configure({ ref: 'AdminSetLayoutConfiguration' })

export type AdminSetLayoutConfiguration = typeof AdminSetLayoutConfigurationSchema.infer

export const AdminShippingOptionDeleteResponseSchema = type({
  id: type('string').describe("The shipping option's ID."),
  object: type('string').describe('The name of the deleted object.'),
  deleted: type('boolean').describe('Whether the shipping option was deleted.'),
})
  .describe("The details of the shipping option's deletion.")
  .configure({ ref: 'AdminShippingOptionDeleteResponse' })

export type AdminShippingOptionDeleteResponse = typeof AdminShippingOptionDeleteResponseSchema.infer

export const AdminShippingOptionResponseSchema = type({
  shipping_option: AdminShippingOptionSchema,
})
  .describe("The shipping option's details.")
  .configure({ ref: 'AdminShippingOptionResponse' })

export type AdminShippingOptionResponse = typeof AdminShippingOptionResponseSchema.infer

export const AdminShippingOptionTypeDeleteResponseSchema = type({
  id: type('string').describe("The shipping option type's ID."),
  object: type('string').describe('The name of the deleted object.'),
  deleted: type('boolean').describe('Whether the Shipping Option Type was deleted.'),
})
  .describe('The response returned after deleting a shipping option type.')
  .configure({ ref: 'AdminShippingOptionTypeDeleteResponse' })

export type AdminShippingOptionTypeDeleteResponse =
  typeof AdminShippingOptionTypeDeleteResponseSchema.infer

export const AdminShippingOptionTypeListResponseSchema = type({
  limit: type('number').describe('The maximum number of items returned.'),
  offset: type('number').describe('The number of items skipped before returning the results.'),
  count: type('number').describe('The total number of items.'),
  'estimate_count?': type('number').describe(
    'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
  ),
  shipping_option_types: type(AdminShippingOptionTypeSchema)
    .array()
    .describe('The list of shipping option types.'),
})
  .describe('The paginated list of shipping option types.')
  .configure({ ref: 'AdminShippingOptionTypeListResponse' })

export type AdminShippingOptionTypeListResponse =
  typeof AdminShippingOptionTypeListResponseSchema.infer

export const AdminShippingOptionTypeResponseSchema = type({
  shipping_option_type: AdminShippingOptionTypeSchema,
})
  .describe("The shipping option type's details.")
  .configure({ ref: 'AdminShippingOptionTypeResponse' })

export type AdminShippingOptionTypeResponse = typeof AdminShippingOptionTypeResponseSchema.infer

export const AdminShippingProfileDeleteResponseSchema = type({
  id: type('string').describe("The shipping profile's ID."),
  object: type('string').describe('The name of the deleted object.'),
  deleted: type('boolean').describe('Whether the shipping profile was deleted.'),
})
  .describe("The details of the shipping profile's deletion.")
  .configure({ ref: 'AdminShippingProfileDeleteResponse' })

export type AdminShippingProfileDeleteResponse =
  typeof AdminShippingProfileDeleteResponseSchema.infer

export const AdminShippingProfileResponseSchema = type({
  shipping_profile: AdminShippingProfileSchema,
})
  .describe("The shipping profile's details.")
  .configure({ ref: 'AdminShippingProfileResponse' })

export type AdminShippingProfileResponse = typeof AdminShippingProfileResponseSchema.infer

export const AdminStockLocationDeleteResponseSchema = type({
  id: type('string').describe("The stock location's ID."),
  object: type('string').describe('The name of the deleted object.'),
  deleted: type('boolean').describe('Whether the stock location was deleted.'),
})
  .describe("The details of the stock location's deletion.")
  .configure({ ref: 'AdminStockLocationDeleteResponse' })

export type AdminStockLocationDeleteResponse = typeof AdminStockLocationDeleteResponseSchema.infer

export const AdminStockLocationListResponseSchema = type({
  limit: type('number').describe('The maximum number of items returned.'),
  offset: type('number').describe(
    'The number of items skipped before retrieving the returned items.',
  ),
  count: type('number').describe('The total number of items.'),
  stock_locations: type(AdminStockLocationSchema).array().describe('The list of stock locations.'),
  'estimate_count?': type('number').describe(
    'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
  ),
})
  .describe('The paginated list of stock locations.')
  .configure({ ref: 'AdminStockLocationListResponse' })

export type AdminStockLocationListResponse = typeof AdminStockLocationListResponseSchema.infer

export const AdminStockLocationResponseSchema = type({ stock_location: AdminStockLocationSchema })
  .describe("The stock location's details.")
  .configure({ ref: 'AdminStockLocationResponse' })

export type AdminStockLocationResponse = typeof AdminStockLocationResponseSchema.infer

export const AdminStoreCurrencySchema = type({
  id: type('string').describe("The currency's ID."),
  currency_code: type('string').describe("The currency's code."),
  store_id: type('string').describe('The ID of the store this currency belongs to.'),
  is_default: type('boolean').describe('Whether this currency is the default in the store.'),
  currency: AdminCurrencySchema,
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the currency was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the currency was updated.'),
  deleted_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the currency was deleted.'),
})
  .describe("The details of a store's currency.")
  .configure({ ref: 'AdminStoreCurrency' })

export type AdminStoreCurrency = typeof AdminStoreCurrencySchema.infer

export const AdminStoreLocaleSchema = type({
  id: type('string').describe("The locale's ID."),
  locale_code: type('string').describe("The locale's code in BCP 47 format."),
  store_id: type('string').describe('The ID of the store to which the locale belongs.'),
  locale: AdminLocaleSchema,
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the locale was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the locale was updated.'),
  deleted_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the locale was deleted.'),
})
  .describe("The details of a store's locale.")
  .configure({ ref: 'AdminStoreLocale' })

export type AdminStoreLocale = typeof AdminStoreLocaleSchema.infer

export const AdminStoreSchema = type({
  id: type('string').describe("The store's ID."),
  name: type('string').describe("The store's name."),
  supported_currencies: type(AdminStoreCurrencySchema)
    .array()
    .describe("The store's supported currencies."),
  default_sales_channel_id: type('string').describe(
    'The ID of the sales channel used by default in the store.',
  ),
  default_region_id: type('string').describe('The ID of the region used by default in the store.'),
  default_location_id: type('string').describe(
    'The ID of the stock location used by default in the store.',
  ),
  metadata: type({}).describe("The store's metadata, can hold custom key-value pairs."),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the store was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the store was updated.'),
  supported_locales: type(AdminStoreLocaleSchema)
    .array()
    .describe("The store's supported locales."),
})
  .describe("The store's details.")
  .configure({ ref: 'AdminStore' })

export type AdminStore = typeof AdminStoreSchema.infer

export const AdminStoreCreditAccountSchema = type({
  customer: AdminCustomerSchema,
  id: type('string').describe("The store credit account's ID."),
  'customer_id?': type('string').describe(
    'The ID of the customer that the store credit account belongs to.',
  ),
  currency_code: type('string').describe("The store credit account's currency code."),
  credits: type('number').describe("The account's credits."),
  debits: type('number').describe("The account's debits."),
  balance: type('number').describe("The account's balance."),
  metadata: type({}).describe(
    "The store credit account's metadata, can hold custom key-value pairs.",
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the store credit account was created at.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the store credit account was updated at.'),
  'code?': type('string').describe("The store credit account's code."),
})
  .describe("The store credit account's details.")
  .configure({ ref: 'AdminStoreCreditAccount' })

export type AdminStoreCreditAccount = typeof AdminStoreCreditAccountSchema.infer

export const AdminStoreCreditAccountResponseSchema = type({
  store_credit_account: AdminStoreCreditAccountSchema,
})
  .describe("The store credit account's details.")
  .configure({ ref: 'AdminStoreCreditAccountResponse' })

export type AdminStoreCreditAccountResponse = typeof AdminStoreCreditAccountResponseSchema.infer

export const AdminStoreCreditAccountsResponseSchema = type({
  limit: type('number').describe('The maximum number of store credit accounts to return.'),
  offset: type('number').describe(
    'The number of store credit accounts to skip before retrieving the results.',
  ),
  count: type('number').describe('The total number of store credit accounts available.'),
  store_credit_accounts: type(AdminStoreCreditAccountSchema)
    .array()
    .describe('The list of store credit accounts.'),
  'estimate_count?': type('number').describe("The store credit account's estimate count."),
})
  .describe('The paginated list of store credit accounts.')
  .configure({ ref: 'AdminStoreCreditAccountsResponse' })

export type AdminStoreCreditAccountsResponse = typeof AdminStoreCreditAccountsResponseSchema.infer

export const AdminStoreListResponseSchema = type({
  limit: type('number').describe('The maximum number of items returned.'),
  offset: type('number').describe(
    'The number of items skipped before retrieving the returned items.',
  ),
  count: type('number').describe('The total number of items.'),
  stores: type(AdminStoreSchema).array().describe('The list of stores.'),
  'estimate_count?': type('number').describe(
    'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
  ),
})
  .describe('The paginated list of stores.')
  .configure({ ref: 'AdminStoreListResponse' })

export type AdminStoreListResponse = typeof AdminStoreListResponseSchema.infer

export const AdminStoreResponseSchema = type({ store: AdminStoreSchema })
  .describe("The store's details.")
  .configure({ ref: 'AdminStoreResponse' })

export type AdminStoreResponse = typeof AdminStoreResponseSchema.infer

export const AdminTaxProviderSchema = type({
  id: type('string').describe("The tax provider's ID."),
  is_enabled: type('boolean').describe(
    'Whether the tax provider is enabled in the Medusa application.',
  ),
})
  .describe("The tax provider's details.")
  .configure({ ref: 'AdminTaxProvider' })

export type AdminTaxProvider = typeof AdminTaxProviderSchema.infer

export const AdminTaxRegionSchema = type({
  id: type('string').describe("The tax region's ID."),
  country_code: type('string').describe("The tax region's country code."),
  province_code: type('string').describe("The tax region's lower-case ISO 3166-2 province code."),
  metadata: type({}).describe("The tax region's metadata, can hold custom key-value pairs."),
  parent_id: type('string').describe('The ID of the parent tax region.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the tax region was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the tax region was updated.'),
  deleted_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the tax region was deleted.'),
  created_by: type('string').describe('The ID of the user that created the tax region.'),
  tax_rates: type(type({})).array().describe("The tax region's rates."),
  parent: type({}),
  children: type(type({})).array().describe("The tax region's children."),
})
  .describe("The tax region's details.")
  .configure({ ref: 'AdminTaxRegion' })

export type AdminTaxRegion = typeof AdminTaxRegionSchema.infer

export const AdminTaxRateRuleSchema = type({
  reference: type('string').describe('The name of the table this rule references.'),
  reference_id: type('string').describe(
    'The ID of a record in the table that this rule references.',
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the tax rate rule was created.'),
})
  .describe("The tax rate rule's details.")
  .configure({ ref: 'AdminTaxRateRule' })

export type AdminTaxRateRule = typeof AdminTaxRateRuleSchema.infer

export const AdminTaxRateSchema = type({
  id: type('string').describe("The tax rate's ID."),
  rate: type('number').describe('The rate to charge.'),
  code: type('string').describe('The code the tax rate is identified by.'),
  name: type('string').describe("The tax rate's name."),
  metadata: type({}).describe("The tax rate's metadata, can hold custom key-value pairs."),
  tax_region_id: type('string').describe('The ID of the tax region this rate belongs to.'),
  is_combinable: type('boolean').describe(
    'Whether the tax rate should be combined with parent rates.',
  ),
  is_default: type('boolean').describe('Whether this tax rate is the default in the tax region.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the tax rate was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the tax rate was updated.'),
  deleted_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the tax rate was deleted.'),
  created_by: type('string').describe('The ID of the user that created the tax rate.'),
  tax_region: AdminTaxRegionSchema,
  rules: type(AdminTaxRateRuleSchema).array().describe("The tax rate's rules."),
})
  .describe("The tax rate's details.")
  .configure({ ref: 'AdminTaxRate' })

export type AdminTaxRate = typeof AdminTaxRateSchema.infer

export const AdminTaxRateDeleteResponseSchema = type({
  id: type('string').describe("The tax rate's ID."),
  object: type('string').describe('The name of the deleted object.'),
  deleted: type('boolean').describe('Whether the tax rate was deleted.'),
})
  .describe('The details of the tax rate deletion.')
  .configure({ ref: 'AdminTaxRateDeleteResponse' })

export type AdminTaxRateDeleteResponse = typeof AdminTaxRateDeleteResponseSchema.infer

export const AdminTaxRateResponseSchema = type({ tax_rate: AdminTaxRateSchema })
  .describe("The tax rate's details.")
  .configure({ ref: 'AdminTaxRateResponse' })

export type AdminTaxRateResponse = typeof AdminTaxRateResponseSchema.infer

export const AdminTaxRegionDeleteResponseSchema = type({
  id: type('string').describe("The tax region's ID."),
  object: type('string').describe('The name of the deleted object.'),
  deleted: type('boolean').describe('Whether the tax region was deleted.'),
})
  .describe('The details of the tax region deletion.')
  .configure({ ref: 'AdminTaxRegionDeleteResponse' })

export type AdminTaxRegionDeleteResponse = typeof AdminTaxRegionDeleteResponseSchema.infer

export const AdminTaxRegionResponseSchema = type({ tax_region: AdminTaxRegionSchema })
  .describe("The tax region's details.")
  .configure({ ref: 'AdminTaxRegionResponse' })

export type AdminTaxRegionResponse = typeof AdminTaxRegionResponseSchema.infer

export const AdminTransactionSchema = type({
  id: type('string').describe("The transaction's ID."),
  account_id: type('string').describe(
    'The ID of the store credit account that the transaction belongs to.',
  ),
  type: type("'credit' | 'debit'").describe("The transaction's type."),
  amount: type('number').describe("The transaction's amount."),
  account: AdminStoreCreditAccountSchema,
  'note?': type('string').describe("The transaction's note."),
  'reference?': type('string').describe("The transaction's reference."),
  'reference_id?': type('string').describe("The transaction's reference ID."),
  metadata: type({}).describe("The transaction's metadata, can hold custom key-value pairs."),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the transaction was created at.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the transaction was updated at.'),
})
  .describe("The transaction's details.")
  .configure({ ref: 'AdminTransaction' })

export type AdminTransaction = typeof AdminTransactionSchema.infer

export const AdminTransactionsResponseSchema = type({
  limit: type('number').describe('The maximum number of transactions to return.'),
  offset: type('number').describe(
    'The number of transactions to skip before retrieving the results.',
  ),
  count: type('number').describe('The total number of transactions available.'),
  transactions: type(AdminTransactionSchema).array().describe('The list of transactions.'),
  'estimate_count?': type('number').describe("The store credit account's estimate count."),
})
  .describe('The paginated list of transactions.')
  .configure({ ref: 'AdminTransactionsResponse' })

export type AdminTransactionsResponse = typeof AdminTransactionsResponseSchema.infer

export const AdminTransferOrderToGuestSchema = type({
  email: type('string.email').describe('The email to which the order will be transferred.'),
  'internal_note?': type('string').describe('The internal note for the order transfer.'),
  'description?': type('string').describe('Details of the order transfer to a guest.'),
})
  .describe('The details of the order transfer to a guest.')
  .configure({ ref: 'AdminTransferOrderToGuest' })

export type AdminTransferOrderToGuest = typeof AdminTransferOrderToGuestSchema.infer

export const AdminTranslationEntitiesResponseSchema = type({
  data: type(
    type({
      id: type('string').describe("The entity's ID."),
      translations: type(AdminTranslationSchema).array().describe("The entity's translations."),
    }),
  )
    .array()
    .describe('The list of translatable entities.'),
  count: type('number').describe('The total number of translatable entities.'),
  offset: type('number').describe(
    'The number of items skipped before retrieving the returned items.',
  ),
  limit: type('number').describe('The maximum number of items returned in the response.'),
})
  .describe('The list of translatable entities.')
  .configure({ ref: 'AdminTranslationEntitiesResponse' })

export type AdminTranslationEntitiesResponse = typeof AdminTranslationEntitiesResponseSchema.infer

export const AdminTranslationSettingsResponseSchema = type({
  translation_settings: type({}).describe('The translation settings details.'),
})
  .describe("The translation settings' details.")
  .configure({ ref: 'AdminTranslationSettingsResponse' })

export type AdminTranslationSettingsResponse = typeof AdminTranslationSettingsResponseSchema.infer

export const AdminTranslationStatisticsResponseSchema = type({
  statistics: type({
    '[string]': type({
      'by_locale?': type({
        '[string]': type({
          'expected?': type('number').describe('The total number of translatable fields.'),
          'translated?': type('number').describe('The number of translated fields.'),
          'missing?': type('number').describe(
            'The number of fields that are yet to be translated.',
          ),
        }),
      }).describe(
        'The translation statistics of an entity type broken down by locale. The key is the locale code in BCP 47 format, and the value is an object containing the statistics for that locale.',
      ),
      'expected?': type('number').describe(
        'The total number of translatable fields across specified locales.',
      ),
      'translated?': type('number').describe(
        'The number of translated fields across specified locales.',
      ),
      'missing?': type('number').describe(
        'The number of fields that are yet to be translated across specified locales.',
      ),
    }),
  }).describe(
    'The translation statistics for different entity types. The key is the entity type, and the value is an object containing the statistics for that entity type.',
  ),
})
  .describe('The translation statistics details.')
  .configure({ ref: 'AdminTranslationStatisticsResponse' })

export type AdminTranslationStatisticsResponse =
  typeof AdminTranslationStatisticsResponseSchema.infer

export const AdminTranslationsBatchResponseSchema = type({
  created: type(AdminTranslationSchema).array().describe('The created translations.'),
  updated: type(AdminTranslationSchema).array().describe('The updated translations.'),
  deleted: type({
    ids: type(type('string').describe('A translation ID.'))
      .array()
      .describe('The IDs of the deleted translations.'),
    object: type('string').describe('The type of object deleted.'),
    deleted: type('boolean').describe('Whether the translations were successfully deleted.'),
  }).describe('Summary of the deleted translations.'),
})
  .describe('The batch response for managing translations.')
  .configure({ ref: 'AdminTranslationsBatchResponse' })

export type AdminTranslationsBatchResponse = typeof AdminTranslationsBatchResponseSchema.infer

export const AdminUnassignUserRoleSchema = type({
  'scope?': type('string').describe(
    "The type of the scope's entity, such as `organization`. Must be passed with `scope_id`.",
  ),
  'scope_id?': type('string').describe(
    "The ID of the scope's entity, such as `org_123`. Must be passed with `scope`.",
  ),
})
  .describe('The scope to unassign the role from the user in.')
  .configure({ ref: 'AdminUnassignUserRole' })

export type AdminUnassignUserRole = typeof AdminUnassignUserRoleSchema.infer

export const AdminUnassignUserRolesSchema = type({
  'assignments?': type(
    type({
      role_id: type('string').describe('The ID of the role to unassign from the user.'),
      'scope?': type('string').describe(
        "The type of the scope's entity, such as `organization`. Must be passed with `scope_id`.",
      ),
      'scope_id?': type('string').describe(
        "The ID of the scope's entity, such as `org_123`. Must be passed with `scope`.",
      ),
    }).describe('A role to unassign from the user.'),
  )
    .array()
    .describe('The roles to unassign from the user.'),
})
  .describe('The RBAC roles to unassign from a user.')
  .configure({ ref: 'AdminUnassignUserRoles' })

export type AdminUnassignUserRoles = typeof AdminUnassignUserRolesSchema.infer

export const AdminUpdateApiKeySchema = type({
  title: type('string').describe("The API key's title."),
})
  .describe('The details to update in an API key.')
  .configure({ ref: 'AdminUpdateApiKey' })

export type AdminUpdateApiKey = typeof AdminUpdateApiKeySchema.infer

export const AdminUpdateClaimItemSchema = type({
  'quantity?': type('number').describe("The item's quantity."),
  'reason_id?': type('string').describe('The ID of the return reason associated with the item.'),
  'internal_note?': type('string').describe("A note that's only viewed by admin users."),
})
  .describe('The details to update in the item.')
  .configure({ ref: 'AdminUpdateClaimItem' })

export type AdminUpdateClaimItem = typeof AdminUpdateClaimItemSchema.infer

export const AdminUpdateClaimOutboundItemSchema = type({
  'quantity?': type('number').describe("The item's quantity."),
  'reason_id?': type('string').describe('The ID of the return reason associated with the item.'),
  'internal_note?': type('string').describe("A note that's only viewed by admin users."),
})
  .describe('The details to update in the item.')
  .configure({ ref: 'AdminUpdateClaimOutboundItem' })

export type AdminUpdateClaimOutboundItem = typeof AdminUpdateClaimOutboundItemSchema.infer

export const AdminUpdateCustomerGroupSchema = type({
  'name?': type('string').describe("The customer group's name."),
  'metadata?': type({}).describe("The customer group's metadata, can hold custom key-value pairs."),
})
  .describe('The details to update in a customer group.')
  .configure({ ref: 'AdminUpdateCustomerGroup' })

export type AdminUpdateCustomerGroup = typeof AdminUpdateCustomerGroupSchema.infer

export const AdminUpdateDraftOrderSchema = type({
  'email?': type('string.email').describe('The customer email associated with the draft order.'),
  'shipping_address?': OrderAddressSchema,
  'billing_address?': OrderAddressSchema,
  'metadata?': type({}).describe("The draft order's metadata, can hold custom key-value pairs."),
  'customer_id?': type('string').describe(
    'The ID of the customer associated with the draft order.',
  ),
  'sales_channel_id?': type('string').describe(
    'The ID of the sales channel associated with the draft order.',
  ),
  'locale?': type('string').describe("The draft order's locale."),
})
  .describe('The data to update in the draft order.')
  .configure({ ref: 'AdminUpdateDraftOrder' })

export type AdminUpdateDraftOrder = typeof AdminUpdateDraftOrderSchema.infer

export const AdminUpdateDraftOrderActionItemSchema = type({
  quantity: type('number').describe("The item's quantity."),
  'unit_price?': type('number').describe("The item's unit price."),
  'compare_at_unit_price?': type('number').describe(
    'The original price of the item before a promotion or sale.',
  ),
  'internal_note?': type('string').describe('A note viewed only by admin users about the item.'),
})
  .describe("The updates to make on a draft order's item.")
  .configure({ ref: 'AdminUpdateDraftOrderActionItem' })

export type AdminUpdateDraftOrderActionItem = typeof AdminUpdateDraftOrderActionItemSchema.infer

export const AdminUpdateDraftOrderActionShippingMethodSchema = type({
  shipping_option_id: type('string').describe('The ID of the associated shipping option.'),
  'custom_amount?': type('number').describe(
    "The custom amount of the shipping method. If not provided, the shipping option's amount will be used.",
  ),
  'description?': type('string').describe("The shipping method's description."),
  'internal_note?': type('string').describe(
    'A note viewed only by admin users about the shipping method.',
  ),
  'metadata?': type({}).describe(
    "The shipping method's metadata, can hold custom key-value pairs.",
  ),
})
  .describe('The updates to make on a changed shipping method.')
  .configure({ ref: 'AdminUpdateDraftOrderActionShippingMethod' })

export type AdminUpdateDraftOrderActionShippingMethod =
  typeof AdminUpdateDraftOrderActionShippingMethodSchema.infer

export const AdminUpdateDraftOrderItemSchema = type({
  quantity: type('number').describe("The item's quantity."),
  'unit_price?': type('number').describe("The item's unit price."),
  'compare_at_unit_price?': type('number').describe(
    'The original price of the item before a promotion or sale.',
  ),
  'internal_note?': type('string').describe('A note viewed only by admin users about the item.'),
  'metadata?': type({}).describe('Key-value pairs of custom data.'),
})
  .describe("The updates to make on a draft order's item.")
  .configure({ ref: 'AdminUpdateDraftOrderItem' })

export type AdminUpdateDraftOrderItem = typeof AdminUpdateDraftOrderItemSchema.infer

export const AdminUpdateDraftOrderShippingMethodSchema = type({
  'shipping_option_id?': type('string').describe('The ID of the associated shipping option.'),
  'custom_amount?': type('number').describe(
    "The custom amount of the shipping method. If not provided, the shipping option's amount will be used.",
  ),
  'internal_note?': type('string').describe(
    'A note viewed only by admin users about the shipping method.',
  ),
})
  .describe("The updates to make on a draft order's shipping method.")
  .configure({ ref: 'AdminUpdateDraftOrderShippingMethod' })

export type AdminUpdateDraftOrderShippingMethod =
  typeof AdminUpdateDraftOrderShippingMethodSchema.infer

export const AdminUpdateExchangeOutboundItemSchema = type({
  'quantity?': type('number').describe("The item's quantity."),
  'internal_note?': type('string').describe('A note only viewed by admin users.'),
})
  .describe('The details to update in an outbound item.')
  .configure({ ref: 'AdminUpdateExchangeOutboundItem' })

export type AdminUpdateExchangeOutboundItem = typeof AdminUpdateExchangeOutboundItemSchema.infer

export const AdminUpdateFulfillmentSetServiceZoneSchema = type({
  'name?': type('string').describe("The service zone's name."),
  'geo_zones?': type(
    type(
      type(
        type(
          type({
            type: type('string').describe("The geo zone's type."),
            metadata: type({}).describe("The geo zone's metadata."),
            country_code: type('string').describe("The geo zone's country code."),
            'id?': type('string').describe('The ID of an existing geo zone.'),
          }).describe('A country geo zone.'),
        ).or(
          type({
            type: type('string').describe("The geo zone's type."),
            metadata: type({}).describe("The geo zone's metadata."),
            country_code: type('string').describe("The geo zone's country code."),
            province_code: type('string').describe(
              "The geo zone's ISO 3166-2 province code. Must be lower-case.",
            ),
            'id?': type('string').describe('The ID of an existing geo zone.'),
          }).describe('A province geo zone.'),
        ),
      ).or(
        type({
          type: type('string').describe("The geo zone's type."),
          metadata: type({}).describe("The geo zone's metadata."),
          city: type('string').describe("The geo zone's city."),
          country_code: type('string').describe("The geo zone's country code."),
          province_code: type('string').describe(
            "The geo zone's ISO 3166-2 province code. Must be lower-case.",
          ),
          'id?': type('string').describe('The ID of an existing geo zone.'),
        }).describe('A city geo zone'),
      ),
    ).or(
      type({
        type: type('string').describe("The geo zone's type."),
        metadata: type({}).describe("The geo zone's metadata."),
        city: type('string').describe("The geo zone's city."),
        country_code: type('string').describe("The geo zone's country code."),
        province_code: type('string').describe(
          "The geo zone's ISO 3166-2 province code. Must be lower-case.",
        ),
        postal_expression: type({}).describe("The geo zone's postal expression or ZIP code."),
        'id?': type('string').describe('The ID of an existing geo zone.'),
      }).describe('A ZIP geo zone.'),
    ),
  )
    .array()
    .describe("The service zone's associated geo zones."),
})
  .describe("The service zone's details.")
  .configure({ ref: 'AdminUpdateFulfillmentSetServiceZone' })

export type AdminUpdateFulfillmentSetServiceZone =
  typeof AdminUpdateFulfillmentSetServiceZoneSchema.infer

export const AdminUpdateGiftCardParamsSchema = type({
  'status?': type("'pending' | 'redeemed'").describe("The gift card's status."),
  'value?': type('number').describe("The gift card's amount."),
  'customer_id?': type('string').describe('The ID of the customer that the gift card belongs to.'),
  'currency_code?': type('string').describe("The gift card's currency code."),
  'note?': type('string').describe("The gift card's note."),
  'expires_at?': type('string').describe('The date the gift card expires at.'),
  'metadata?': type({}).describe("The gift card's metadata."),
})
  .describe('The details to update in the gift card.')
  .configure({ ref: 'AdminUpdateGiftCardParams' })

export type AdminUpdateGiftCardParams = typeof AdminUpdateGiftCardParamsSchema.infer

export const AdminUpdateInventoryItemSchema = type({
  'sku?': type('string').describe("The inventory item's SKU."),
  'hs_code?': type('string').describe("The inventory item's HS code."),
  'weight?': type('number').describe("The inventory item's weight."),
  'length?': type('number').describe("The inventory item's length."),
  'height?': type('number').describe("The inventory item's height."),
  'width?': type('number').describe("The inventory item's width."),
  'origin_country?': type('string').describe("The inventory item's origin country."),
  'mid_code?': type('string').describe("The inventory item's MID code."),
  'material?': type('string').describe("The inventory item's material."),
  'title?': type('string').describe("The inventory item's title."),
  'description?': type('string').describe("The inventory item's description."),
  'requires_shipping?': type('boolean').describe('Whether the inventory item requires shipping.'),
  'thumbnail?': type('string').describe(
    "The URL of an image to be used as the inventory item's thumbnail. You can use the Upload API routes to upload an image and get its URL.",
  ),
  'metadata?': type({}).describe(
    "The inventory item's metadata. Can be custom data in key-value pairs.",
  ),
  'unit_of_measure?': type('string').describe("The inventory item's unit of measure."),
})
  .describe('The properties to update in the inventory item.')
  .configure({ ref: 'AdminUpdateInventoryItem' })

export type AdminUpdateInventoryItem = typeof AdminUpdateInventoryItemSchema.infer

export const AdminUpdateInventoryLevelSchema = type({
  'stocked_quantity?': type('number').describe("The inventory level's stocked quantity."),
  'incoming_quantity?': type('number').describe("The inventory level's incoming quantity."),
})
  .describe('The properties to update in the inventory level.')
  .configure({ ref: 'AdminUpdateInventoryLevel' })

export type AdminUpdateInventoryLevel = typeof AdminUpdateInventoryLevelSchema.infer

export const AdminUpdateOrderSchema = type({
  'email?': type('string.email').describe("The order's email."),
  'shipping_address?': OrderAddressSchema,
  'billing_address?': OrderAddressSchema,
  'metadata?': type({}).describe("The order's metadata, can hold custom key-value pairs."),
  'locale?': type('string').describe(
    "The order's locale in [BCP 47](https://gist.github.com/typpo/b2b828a35e683b9bf8db91b5404f1bd1) format.",
  ),
})
  .describe('The details to update in the order.')
  .configure({ ref: 'AdminUpdateOrder' })

export type AdminUpdateOrder = typeof AdminUpdateOrderSchema.infer

export const AdminUpdateOrderChangeSchema = type({
  'carry_over_promotions?': type('boolean').describe(
    'Whether promotions from the original order should be carried over to the order change (specifically, exchanges).',
  ),
  'internal_note?': type('string').describe("The order change's internal note."),
})
  .describe('The data to update in the order change.')
  .configure({ ref: 'AdminUpdateOrderChange' })

export type AdminUpdateOrderChange = typeof AdminUpdateOrderChangeSchema.infer

export const AdminUpdatePriceListSchema = type({
  'title?': type('string').describe("The price list's title."),
  'description?': type('string').describe("The price list's description."),
  'starts_at?': type('string').describe('The date the price list starts.'),
  'ends_at?': type('string').describe('The date the price list ends.'),
  'status?': type("'active' | 'draft'").describe("The price list's status."),
  'type?': type("'sale' | 'override'").describe("The price list's type."),
  'rules?': type({}).describe("The price list's rules."),
  'metadata?': type({}).describe('Key-value pairs of custom data.'),
})
  .describe('the details to update in a price list.')
  .configure({ ref: 'AdminUpdatePriceList' })

export type AdminUpdatePriceList = typeof AdminUpdatePriceListSchema.infer

export const AdminUpdatePricePreferenceSchema = type({
  'attribute?': type('string').describe("The price preference's attribute."),
  'value?': type('string').describe("The price preference's value."),
  'is_tax_inclusive?': type('boolean').describe(
    'Whether prices are tax inclusive for this price preference.',
  ),
})
  .describe('The details to update in the price preference.')
  .configure({ ref: 'AdminUpdatePricePreference' })

export type AdminUpdatePricePreference = typeof AdminUpdatePricePreferenceSchema.infer

export const AdminUpdateProductOptionSchema = type({
  'title?': type('string').describe("The option's title."),
  'values?': type(type('string').describe('An option value.'))
    .array()
    .describe("The option's values."),
  'id?': type('string').describe("The option's ID."),
  'ranks?': type({}).describe("The product option's ranks."),
  'is_exclusive?': type('boolean').describe(
    'Whether the product option is exclusive to the product. If disabled, the product option can be used by other products.',
  ),
  'metadata?': type({}).describe(
    'Key-value pairs that hold additional information about the product option.',
  ),
})
  .describe('The details to update in a product option.')
  .configure({ ref: 'AdminUpdateProductOption' })

export type AdminUpdateProductOption = typeof AdminUpdateProductOptionSchema.infer

export const AdminUpdateProductSchema = type({
  'title?': type('string').describe("The product's title."),
  'subtitle?': type('string').describe("The product's subtitle."),
  'description?': type('string').describe("The product's description."),
  'is_giftcard?': type('boolean').describe('Whether the product is a gift card.'),
  'discountable?': type('boolean').describe('Whether discounts can be applied on the product.'),
  'images?': type(
    type({ url: type('string').describe("The image's URL.") }).describe("The image's details."),
  )
    .array()
    .describe("The product's images."),
  'thumbnail?': type('string').describe("The product's thumbnail URL."),
  'handle?': type('string').describe("The product's unique handle."),
  'status?': type("'draft' | 'proposed' | 'published' | 'rejected'").describe(
    "The product's status.",
  ),
  'type_id?': type('string').describe("The ID of the product's type."),
  'collection_id?': type('string').describe("The ID of the product's collection."),
  'categories?': type(
    type({ id: type('string').describe("The category's ID.") }).describe("The product's category."),
  )
    .array()
    .describe("The product's categories."),
  'tags?': type(
    type({ id: type('string').describe("The tag's ID.") }).describe("The product's tag."),
  )
    .array()
    .describe("The product's tags."),
  'options?': type(AdminUpdateProductOptionSchema).array().describe("The product's options."),
  'variants?': type(type(AdminCreateProductVariantSchema).or(AdminUpdateProductVariantSchema))
    .array()
    .describe(
      "The product's variants. This replaces the product's full variant list, so existing variants that aren't included are deleted. Pass a variant's `id` to update it, or omit the `id` to create a new variant.",
    ),
  'sales_channels?': type(
    type({ id: type('string').describe("The sales channel's ID.") }).describe(
      "The sales channel's details.",
    ),
  )
    .array()
    .describe('The sales channels that the product is available in.'),
  'weight?': type('number').describe("The product's weight."),
  'length?': type('number').describe("The product's length."),
  'height?': type('number').describe("The product's height."),
  'width?': type('number').describe("The product's width."),
  'hs_code?': type('string').describe("The product's HS code."),
  'mid_code?': type('string').describe("The product's MID code."),
  'origin_country?': type('string').describe("The product's origin country."),
  'material?': type('string').describe("The product's material."),
  'metadata?': type({}).describe("The product's metadata, can hold custom key-value pairs."),
  'external_id?': type('string').describe(
    'The ID of the product in an external or third-party system.',
  ),
})
  .describe("The product's details.")
  .configure({ ref: 'AdminUpdateProduct' })

export type AdminUpdateProduct = typeof AdminUpdateProductSchema.infer

export const AdminUpdateProductCategorySchema = type({
  'name?': type('string').describe("The product category's name."),
  'description?': type('string').describe("The product category's description."),
  'handle?': type('string').describe("The product category's handle. Must be a unique value."),
  'is_internal?': type('boolean').describe(
    "Whether the product category is only used for internal purposes and shouldn't be shown the customer.",
  ),
  'is_active?': type('boolean').describe('Whether the product category is active.'),
  'parent_category_id?': type('string').describe('The ID of a parent category.'),
  'metadata?': type({}).describe(
    "The product category's metadata. Can hold custom key-value pairs.",
  ),
  'rank?': type('number').describe("The product category's rank among other categories."),
  'external_id?': type('string').describe(
    "The product category's external ID used to link it with external systems.",
  ),
})
  .describe('The properties to update in the product category.')
  .configure({ ref: 'AdminUpdateProductCategory' })

export type AdminUpdateProductCategory = typeof AdminUpdateProductCategorySchema.infer

export const AdminUpdateProductOptionValueSchema = type({
  'value?': type('string').describe("The product option's value."),
  'metadata?': type({}).describe(
    'Key-value pairs that hold additional information about the product option value.',
  ),
})
  .describe('The details of updating a product option value.')
  .configure({ ref: 'AdminUpdateProductOptionValue' })

export type AdminUpdateProductOptionValue = typeof AdminUpdateProductOptionValueSchema.infer

export const AdminUpdateProductTagSchema = type({
  'value?': type('string').describe("The product tag's value."),
  'metadata?': type({}).describe("The product tag's metadata. Can hold custom key-value pairs."),
  'external_id?': type('string').describe(
    "The product tag's external ID used to link it with external systems.",
  ),
})
  .describe('The properties to update in the product tag.')
  .configure({ ref: 'AdminUpdateProductTag' })

export type AdminUpdateProductTag = typeof AdminUpdateProductTagSchema.infer

export const AdminUpdateProductTypeSchema = type({
  'value?': type('string').describe("The product type's value."),
  'metadata?': type({}).describe("The product type's metadata. Can hold custom key-value pairs."),
  'external_id?': type('string').describe(
    "The product type's external ID used to link it with external systems.",
  ),
})
  .describe('The properties to update in the product type.')
  .configure({ ref: 'AdminUpdateProductType' })

export type AdminUpdateProductType = typeof AdminUpdateProductTypeSchema.infer

export const AdminUpdatePromotionRuleSchema = type({
  id: type('string').describe("The buy rule's ID."),
  'operator?': type("'gte' | 'lte' | 'gt' | 'lt' | 'eq' | 'ne' | 'in'").describe(
    "The operator used to check whether the buy rule applies on a cart. For example, `eq` means that the cart's value for the specified attribute must match the specified value.",
  ),
  'description?': type('string').describe("The buy rule's description."),
  'attribute?': type('string').describe(
    'The attribute to compare against when checking whether a promotion can be applied on a cart.',
  ),
  values: type(type('string').describe("The attribute's value.")).or(
    type(type('string').describe('An attribute value.'))
      .array()
      .describe('The allowed attribute values.'),
  ),
})
  .describe('The properties to update in a buy rule.')
  .configure({ ref: 'AdminUpdatePromotionRule' })

export type AdminUpdatePromotionRule = typeof AdminUpdatePromotionRuleSchema.infer

export const AdminUpdatePropertyLabelSchema = type({
  'label?': type('string').describe('The label of the property.'),
  'description?': type('string').describe("The property label's description."),
})
  .describe('The details to update in a property label.')
  .configure({ ref: 'AdminUpdatePropertyLabel' })

export type AdminUpdatePropertyLabel = typeof AdminUpdatePropertyLabelSchema.infer

export const AdminUpdateRefundReasonSchema = type({
  'label?': type('string').describe("The refund reason's label."),
  'description?': type('string').describe("The refund reason's description."),
  'code?': type('string').describe("The refund reason's code."),
})
  .describe('The properties to update in the refund reason.')
  .configure({ ref: 'AdminUpdateRefundReason' })

export type AdminUpdateRefundReason = typeof AdminUpdateRefundReasonSchema.infer

export const AdminUpdateRegionSchema = type({
  'name?': type('string').describe("The region's name."),
  'currency_code?': type('string').describe("The region's currency code."),
  'countries?': type(type('string').describe('A country code.'))
    .array()
    .describe("The region's countries."),
  'automatic_taxes?': type('boolean').describe(
    'Whether taxes are calculated automatically for carts in the region.',
  ),
  'payment_providers?': type(type('string').describe("A payment provider's ID."))
    .array()
    .describe('The payment providers enabled in the region.'),
  'metadata?': type({}).describe("The region's metadata. Can hold custom key-value pairs."),
  'is_tax_inclusive?': type('boolean').describe(
    'Whether the prices in the region are tax inclusive.',
  ),
})
  .describe('The propeties to update in the region.')
  .configure({ ref: 'AdminUpdateRegion' })

export type AdminUpdateRegion = typeof AdminUpdateRegionSchema.infer

export const AdminUpdateReservationSchema = type({
  'location_id?': type('string').describe('The ID of the associated location.'),
  'quantity?': type('number').describe('The reserved quantity.'),
  'description?': type('string').describe("The reservation's description."),
  'metadata?': type({}).describe("The reservation's metadata. Can hold custom key-value pairs."),
})
  .describe('The properties to update in the reservation.')
  .configure({ ref: 'AdminUpdateReservation' })

export type AdminUpdateReservation = typeof AdminUpdateReservationSchema.infer

export const AdminUpdateReturnItemsSchema = type({
  'quantity?': type('number').describe("The item's quantity."),
  'internal_note?': type('string').describe('A note viewed only by admin users.'),
  'reason_id?': type('string').describe('The ID of the associated return reason.'),
  'metadata?': type({}).describe("The claim's metadata, can hold custom key-value pairs."),
})
  .describe('The details to update in the item.')
  .configure({ ref: 'AdminUpdateReturnItems' })

export type AdminUpdateReturnItems = typeof AdminUpdateReturnItemsSchema.infer

export const AdminUpdateReturnReasonSchema = type({
  label: type('string').describe("The return reason's label."),
  value: type('string').describe("The return reason's value."),
  'description?': type('string').describe("The return reason's description."),
  'metadata?': type({}).describe("The return reason's metadata, can hold custom key-value pairs."),
})
  .describe('The details to update in a return reason.')
  .configure({ ref: 'AdminUpdateReturnReason' })

export type AdminUpdateReturnReason = typeof AdminUpdateReturnReasonSchema.infer

export const AdminUpdateReturnRequestSchema = type({
  'location_id?': type('string').describe('The ID of the location to return items to.'),
  'no_notification?': type('boolean').describe(
    'Whether the customer should receive notifications about updates to the return.',
  ),
  'metadata?': type({}).describe("The return's metadata, can hold custom key-value pairs."),
})
  .describe("The return's details.")
  .configure({ ref: 'AdminUpdateReturnRequest' })

export type AdminUpdateReturnRequest = typeof AdminUpdateReturnRequestSchema.infer

export const AdminUpdateReturnShippingSchema = type({
  'custom_amount?': type('number').describe('Set a custom price for the shipping method.'),
  'internal_note?': type('string').describe('A note viewed only by admin users.'),
  'metadata?': type({}).describe("The return's metadata, can hold custom key-value pairs."),
})
  .describe("The shipping method's details.")
  .configure({ ref: 'AdminUpdateReturnShipping' })

export type AdminUpdateReturnShipping = typeof AdminUpdateReturnShippingSchema.infer

export const AdminUpdateSalesChannelSchema = type({
  'name?': type('string').describe("The sales channel's name."),
  'description?': type('string').describe("The sales channel's description."),
  'is_disabled?': type('boolean').describe('Whether the sales channel is disabled.'),
  'metadata?': type({}).describe("The sales channel's metadata, can hold custom key-value pairs."),
})
  .describe('The properties to update in the sales channel.')
  .configure({ ref: 'AdminUpdateSalesChannel' })

export type AdminUpdateSalesChannel = typeof AdminUpdateSalesChannelSchema.infer

export const PriceRuleSchema = type({
  attribute: type('string').describe("The rule's attribute."),
  operator: type("'gt' | 'lt' | 'eq' | 'lte' | 'gte'").describe("The rule's operator."),
  value: type('number').describe("The rule's value."),
})
  .describe("The price rule's details.")
  .configure({ ref: 'PriceRule' })

export type PriceRule = typeof PriceRuleSchema.infer

export const AdminUpdateShippingOptionPriceWithCurrencySchema = type({
  'id?': type('string').describe(
    "The price's ID. If not provided, a new price is created; existing prices whose ID isn't included in the request are deleted.",
  ),
  'currency_code?': type('string').describe("The price's currency code."),
  'amount?': type('number').describe("The price's amount."),
  'rules?': type(PriceRuleSchema)
    .array()
    .describe(
      "The price's rules. These rules replace the price's existing rules, so omit a rule to remove it.",
    ),
})
  .describe('The properties to update in a shipping option price with a currency.')
  .configure({ ref: 'AdminUpdateShippingOptionPriceWithCurrency' })

export type AdminUpdateShippingOptionPriceWithCurrency =
  typeof AdminUpdateShippingOptionPriceWithCurrencySchema.infer

export const AdminUpdateShippingOptionPriceWithRegionSchema = type({
  'id?': type('string').describe(
    "The price's ID. If not provided, a new price is created; existing prices whose ID isn't included in the request are deleted.",
  ),
  'region_id?': type('string').describe('The ID of the region the price is associated with.'),
  'amount?': type('number').describe("The price's amount."),
  'rules?': type(PriceRuleSchema)
    .array()
    .describe(
      "The price's rules. These rules replace the price's existing rules, so omit a rule to remove it.",
    ),
})
  .describe('The properties to update in a shipping option price with a region.')
  .configure({ ref: 'AdminUpdateShippingOptionPriceWithRegion' })

export type AdminUpdateShippingOptionPriceWithRegion =
  typeof AdminUpdateShippingOptionPriceWithRegionSchema.infer

export const AdminUpdateShippingOptionRuleSchema = type({
  id: type('string').describe("The rule's ID."),
  operator: type("'gt' | 'lt' | 'eq' | 'ne' | 'in' | 'lte' | 'gte' | 'nin'").describe(
    'The operator used to check whether a rule applies.',
  ),
  attribute: type('string').describe('The name of a property or table that the rule applies to.'),
  value: type(type('string').describe('A value of the attribute that enables this rule.')).or(
    type(type('string').describe('A value of the attribute that enables this rule.'))
      .array()
      .describe('Values of the attribute that enable this rule.'),
  ),
})
  .describe('The properties to update in the shipping option rule.')
  .configure({ ref: 'AdminUpdateShippingOptionRule' })

export type AdminUpdateShippingOptionRule = typeof AdminUpdateShippingOptionRuleSchema.infer

export const AdminUpdateShippingOptionSchema = type({
  'name?': type('string').describe("The shipping option's name."),
  'data?': type({}).describe("The shipping option's data."),
  'price_type?': type("'flat' | 'calculated'").describe("The shipping option's price type."),
  'provider_id?': type('string').describe("The shipping option's provider id."),
  'shipping_profile_id?': type('string').describe("The shipping option's shipping profile id."),
  'type?': AdminCreateShippingOptionTypeSchema,
  'type_id?': type('string').describe("The shipping option's type id."),
  'prices?': type(
    type(AdminUpdateShippingOptionPriceWithCurrencySchema).or(
      AdminUpdateShippingOptionPriceWithRegionSchema,
    ),
  )
    .array()
    .describe(
      "The shipping option's prices. This array replaces the shipping option's existing prices - a price with a matching `id` is updated, a price without an `id` is created, and any existing price whose `id` isn't included is deleted. Omit this property to leave the existing prices unchanged.",
    ),
  'rules?': type(type(AdminCreateShippingOptionRuleSchema).or(AdminUpdateShippingOptionRuleSchema))
    .array()
    .describe("The shipping option's rules."),
  'metadata?': type({}).describe("The shipping option's metadata."),
})
  .describe('The properties to update in the shipping option type.')
  .configure({ ref: 'AdminUpdateShippingOption' })

export type AdminUpdateShippingOption = typeof AdminUpdateShippingOptionSchema.infer

export const AdminUpdateShippingOptionTypeSchema = type({
  'code?': type('string').describe("The shipping option type's code."),
  'description?': type('string').describe("The shipping option type's description."),
  'label?': type('string').describe("The shipping option type's label."),
})
  .describe('The properties to update in the shipping option type.')
  .configure({ ref: 'AdminUpdateShippingOptionType' })

export type AdminUpdateShippingOptionType = typeof AdminUpdateShippingOptionTypeSchema.infer

export const AdminUpdateShippingProfileSchema = type({
  'name?': type('string').describe("The shipping profile's name."),
  'type?': type('string').describe("The shipping profile's type."),
  'metadata?': type({}).describe("The shipping profile's metadata."),
})
  .describe('The properties to update in the shipping profile.')
  .configure({ ref: 'AdminUpdateShippingProfile' })

export type AdminUpdateShippingProfile = typeof AdminUpdateShippingProfileSchema.infer

export const AdminUpdateStockLocationSchema = type({
  'name?': type('string').describe("The stock location's name."),
  'address?': AdminUpsertStockLocationAddressSchema,
  'address_id?': type('string').describe(
    'The ID of an existing stock location address to associate the stock location with.',
  ),
  'metadata?': type({}).describe("The stock location's metadata, can hold custom key-value pairs."),
})
  .describe('The properties to update in a stock location.')
  .configure({ ref: 'AdminUpdateStockLocation' })

export type AdminUpdateStockLocation = typeof AdminUpdateStockLocationSchema.infer

export const AdminUpdateStoreSupportedCurrencySchema = type({
  currency_code: type('string').describe("The currency's code."),
  'is_default?': type('boolean').describe('Whether the currency is the default in the store.'),
  'is_tax_inclusive?': type('boolean').describe(
    'Whether prices using this currency are tax inclusive.',
  ),
})
  .describe('The details to update in a supported currency of the store.')
  .configure({ ref: 'AdminUpdateStoreSupportedCurrency' })

export type AdminUpdateStoreSupportedCurrency = typeof AdminUpdateStoreSupportedCurrencySchema.infer

export const AdminUpdateStoreSupportedLocaleSchema = type({
  locale_code: type('string').describe(
    "The locale's code in [BCP 47 format](https://gist.github.com/typpo/b2b828a35e683b9bf8db91b5404f1bd1).",
  ),
})
  .describe("The payload to update a store's supported locale.")
  .configure({ ref: 'AdminUpdateStoreSupportedLocale' })

export type AdminUpdateStoreSupportedLocale = typeof AdminUpdateStoreSupportedLocaleSchema.infer

export const AdminUpdateStoreSchema = type({
  'name?': type('string').describe("The store's name."),
  'supported_currencies?': type(AdminUpdateStoreSupportedCurrencySchema)
    .array()
    .describe("The store's supported currencies."),
  'default_sales_channel_id?': type('string').describe(
    'The ID of the default sales channel in the store.',
  ),
  'default_region_id?': type('string').describe('The ID of the default region in the store.'),
  'default_location_id?': type('string').describe(
    'The ID of the default stock location in the store.',
  ),
  'metadata?': type({}).describe("The store's metadata, can hold custom key-value pairs."),
  'supported_locales?': type(AdminUpdateStoreSupportedLocaleSchema)
    .array()
    .describe("The store's supported locales."),
})
  .describe('The properties to update in a store.')
  .configure({ ref: 'AdminUpdateStore' })

export type AdminUpdateStore = typeof AdminUpdateStoreSchema.infer

export const AdminUpdateTaxRateSchema = type({
  'rate?': type('number').describe('The rate to charge.'),
  'code?': type('string').describe('The code that the tax rate is identified by.'),
  'rules?': type(AdminCreateTaxRateRuleSchema).array().describe("The tax rate's rules."),
  'name?': type('string').describe("The tax rate's name."),
  'is_default?': type('boolean').describe('Whether the tax rate is the default in the store.'),
  'is_combinable?': type('boolean').describe(
    'Whether the tax rate should be combined with parent rates.',
  ),
  'metadata?': type({}).describe("The tax rate's metadata, can hold custom key-value pairs."),
})
  .describe('The properties to update in the tax rate.')
  .configure({ ref: 'AdminUpdateTaxRate' })

export type AdminUpdateTaxRate = typeof AdminUpdateTaxRateSchema.infer

export const AdminUpdateTaxRegionSchema = type({
  'province_code?': type('string').describe(
    "The tax region's ISO 3166-2 province code. Must be lower-case.",
  ),
  'metadata?': type({}).describe("The tax region's metadata, can hold custom key-value pairs."),
  'provider_id?': type('string').describe(
    'The ID of the tax provider to use when calculating taxes for this tax region.',
  ),
})
  .describe('The details to update in a tax region.')
  .configure({ ref: 'AdminUpdateTaxRegion' })

export type AdminUpdateTaxRegion = typeof AdminUpdateTaxRegionSchema.infer

export const AdminUpdateTranslationSchema = type({
  id: type('string').describe('The ID of the translation to update.'),
  'reference?': type('string').describe('The resource that the translation belongs to.'),
  'reference_id?': type('string').describe(
    'The ID of the resource that the translation belongs to. For example, the ID of a product.',
  ),
  'locale_code?': type('string').describe("The translation's locale code in BCP 47 format."),
  'translations?': type({}).describe(
    'The translation key-value pairs. Each key is a field in the resource, and the value is the translated text.',
  ),
})
  .describe('The data for updating a translation.')
  .configure({ ref: 'AdminUpdateTranslation' })

export type AdminUpdateTranslation = typeof AdminUpdateTranslationSchema.infer

export const AdminUpdateUserSchema = type({
  'first_name?': type('string').describe("The user's first name."),
  'last_name?': type('string').describe("The user's last name."),
  'avatar_url?': type('string').describe("The URL of the user's avatar."),
  'metadata?': type({}).describe("The user's metadata, can hold custom key-value pairs."),
})
  .describe('The properties to update in a user.')
  .configure({ ref: 'AdminUpdateUser' })

export type AdminUpdateUser = typeof AdminUpdateUserSchema.infer

export const AdminUpdateVariantInventoryItemSchema = type({
  required_quantity: type('number').describe(
    'The number of units a single quantity is equivalent to. For example, if a customer orders one quantity of the variant, Medusa checks the availability of the quantity multiplied by the value set for `required_quantity`. When the customer orders the quantity, Medusa reserves the ordered quantity multiplied by the value set for `required_quantity`.',
  ),
})
  .describe("The properties to update of the variant's inventory item association.")
  .configure({ ref: 'AdminUpdateVariantInventoryItem' })

export type AdminUpdateVariantInventoryItem = typeof AdminUpdateVariantInventoryItemSchema.infer

export const AdminUpdateViewConfigurationSchema = type({
  'set_active?': type('boolean').describe('Whether the view is set as active.'),
  'name?': type('string').describe("The view's name."),
  'is_system_default?': type('boolean').describe('Whether the view is the system default.'),
  'configuration?': type({
    'search?': type('string').describe('The search query used in the view.'),
    'visible_columns?': type(type('string').describe("The visible column's name."))
      .array()
      .describe("The configuration's visible columns."),
    'column_order?': type(type('string').describe("The column's name."))
      .array()
      .describe('The columns in the order they should be displayed.'),
    'column_widths?': type({}).describe('The column widths in the view.'),
    'filters?': type({}).describe('The filters applied to the view.'),
    'sorting?': type({
      id: type('string').describe('The ID of the sorting column.'),
      desc: type('boolean').describe('Whether the sorting is descending.'),
    }).describe('The sorting applied to the view.'),
  }).describe("The view's configuration."),
})
  .describe('The details to update in a view configuration.')
  .configure({ ref: 'AdminUpdateViewConfiguration' })

export type AdminUpdateViewConfiguration = typeof AdminUpdateViewConfigurationSchema.infer

export const AdminUploadPreSignedUrlSchema = type({
  originalname: type('string').describe("The file's original name."),
  size: type('number').describe("The file's size in bytes."),
  mime_type: type('string').describe("The file's mime type."),
  'access?': type("'public' | 'private'").describe(
    'The access level of the file. If `private`, the file will not be publicly accessible. The default value depends on the configured File Module Provider.',
  ),
})
  .describe('The details of the file to upload.')
  .configure({ ref: 'AdminUploadPreSignedUrl' })

export type AdminUploadPreSignedUrl = typeof AdminUploadPreSignedUrlSchema.infer

export const AdminUploadPreSignedUrlResponseSchema = type({
  url: type('string').describe("The file's pre-signed upload URL."),
  filename: type('string').describe("The file's filename."),
  originalname: type('string').describe("The file's orignal name."),
  mime_type: type('string').describe("The file's mime type."),
  extension: type('string').describe("The file's extension."),
  size: type('number').describe("The file's size in bytes."),
})
  .describe('The result of the pre-signed URL upload request.')
  .configure({ ref: 'AdminUploadPreSignedUrlResponse' })

export type AdminUploadPreSignedUrlResponse = typeof AdminUploadPreSignedUrlResponseSchema.infer

export const AdminUserSchema = type({
  id: type('string').describe("The user's ID."),
  email: type('string.email').describe("The user's email."),
  first_name: type('string').describe("The user's first name."),
  last_name: type('string').describe("The user's last name."),
  avatar_url: type('string').describe("The URL of the user's avatar."),
  metadata: type({}).describe("The user's metadata, can hold custom key-value pairs."),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the user was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the user was updated.'),
  deleted_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the user was deleted.'),
  'roles?': type(type('string').describe("The role's roles."))
    .array()
    .describe("The user's roles."),
})
  .describe("The user's details.")
  .configure({ ref: 'AdminUser' })

export type AdminUser = typeof AdminUserSchema.infer

export const AdminUserAuthProvidersResponseSchema = type({
  providers: type(type('string').describe("The provider's identifier."))
    .array()
    .describe(
      'The IDs of the auth providers the user can authenticate with, such as\n`emailpass`.',
    ),
})
  .describe(
    'The list of auth providers that a user can authenticate with. These represent the auth providers that the user has previously used to log in or register with the system.',
  )
  .configure({ ref: 'AdminUserAuthProvidersResponse' })

export type AdminUserAuthProvidersResponse = typeof AdminUserAuthProvidersResponseSchema.infer

export const AdminUserDeleteResponseSchema = type({
  id: type('string').describe("The user's ID."),
  object: type('string').describe('The name of the deleted object.'),
  deleted: type('boolean').describe('Whether the user was deleted.'),
})
  .describe('The details of the deleted user.')
  .configure({ ref: 'AdminUserDeleteResponse' })

export type AdminUserDeleteResponse = typeof AdminUserDeleteResponseSchema.infer

export const AdminUserListResponseSchema = type({
  limit: type('number').describe('The maximum number of items returned.'),
  offset: type('number').describe(
    'The number of items skipped before retrieving the returned items.',
  ),
  count: type('number').describe('The total number of items.'),
  users: type(AdminUserSchema).array().describe('The list of users.'),
  'estimate_count?': type('number').describe(
    'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
  ),
})
  .describe('The paginated list of users.')
  .configure({ ref: 'AdminUserListResponse' })

export type AdminUserListResponse = typeof AdminUserListResponseSchema.infer

export const AdminUserResetPasswordTokenResponseSchema = type({
  token: type('string').describe(
    "The generated reset password token. Append it to the admin's\n`/reset-password` page as a `token` query parameter to build a link the\nuser can open to set a new password.\n\nThe token is short-lived, can only be used once, and generating it\ninvalidates any reset password token previously issued for the user.",
  ),
})
  .describe(
    "The response for the reset password token generation for a user. This response contains the generated reset password token that can be used to reset the user's password.",
  )
  .configure({ ref: 'AdminUserResetPasswordTokenResponse' })

export type AdminUserResetPasswordTokenResponse =
  typeof AdminUserResetPasswordTokenResponseSchema.infer

export const AdminUserResponseSchema = type({ user: AdminUserSchema })
  .describe("The user's details.")
  .configure({ ref: 'AdminUserResponse' })

export type AdminUserResponse = typeof AdminUserResponseSchema.infer

export const AdminUserRoleListResponseSchema = type({
  limit: type('number').describe('The maximum number of items retrieved.'),
  offset: type('number').describe(
    'The number of items to skip before retrieving the returned items.',
  ),
  count: type('number').describe('The total number of items.'),
  'estimate_count?': type('number').describe(
    'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
  ),
  roles: type(AdminRbacRoleSchema).array().describe('The list of roles.'),
})
  .describe('The paginated list of roles assigned to the user.')
  .configure({ ref: 'AdminUserRoleListResponse' })

export type AdminUserRoleListResponse = typeof AdminUserRoleListResponseSchema.infer

export const AdminViewConfigurationSchema = type({
  id: type('string').describe("The view configuration's ID."),
  entity: type('string').describe('The entity the view configuration belongs to.'),
  name: type('string').describe("The view configuration's name."),
  user_id: type('string').describe(
    'The ID of the user the view configuration belongs to. If `null`, the view configuration is a system default.',
  ),
  is_system_default: type('boolean').describe(
    'Whether the view configuration is the system default.',
  ),
  'configuration?': type({
    visible_columns: type(type('string').describe("The visible column's name."))
      .array()
      .describe("The configuration's visible columns."),
    column_order: type(type('string').describe("The column's name."))
      .array()
      .describe('The columns in the order they should be displayed.'),
    'column_widths?': type({}).describe('The column widths in the view.'),
    'filters?': type({}).describe('The filters applied to the view.'),
    'sorting?': type({
      id: type('string').describe('The ID of the sorting column.'),
      desc: type('boolean').describe('Whether the sorting is descending.'),
    }).describe('The sorting applied to the view.'),
    'search?': type('string').describe("The configuration's search."),
  }).describe("The view's configuration."),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the view configuration was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the view configuration was updated.'),
})
  .describe('The details of a view configuration.')
  .configure({ ref: 'AdminViewConfiguration' })

export type AdminViewConfiguration = typeof AdminViewConfigurationSchema.infer

export const AdminViewConfigurationResponseSchema = type({
  view_configuration: AdminViewConfigurationSchema,
})
  .describe('The details of a view configuration.')
  .configure({ ref: 'AdminViewConfigurationResponse' })

export type AdminViewConfigurationResponse = typeof AdminViewConfigurationResponseSchema.infer

export const AdminViewsEntityColumnsResponseSchema = type({
  columns: type(AdminColumnSchema).array().describe("The view's columns."),
})
  .describe("The view's columns.")
  .configure({ ref: 'AdminViewsEntityColumnsResponse' })

export type AdminViewsEntityColumnsResponse = typeof AdminViewsEntityColumnsResponseSchema.infer

export const WorkflowExecutionFnSchema = type({
  state: type(
    "'failed' | 'not_started' | 'invoking' | 'compensating' | 'done' | 'reverted' | 'dormant' | 'skipped' | 'skipped_failure' | 'timeout'",
  ).describe("The invokation step's state."),
  status: type(
    "'idle' | 'ok' | 'waiting_response' | 'temp_failure' | 'permanent_failure'",
  ).describe("The invokation step's state."),
})
  .describe("The state of the step's invokation function.")
  .configure({ ref: 'WorkflowExecutionFn' })

export type WorkflowExecutionFn = typeof WorkflowExecutionFnSchema.infer

export const WorkflowExecutionDefinitionSchema = type({
  'async?': type('boolean').describe('Whether the step is async.'),
  'compensateAsync?': type('boolean').describe(
    'Whether the compensation function of the step is async.',
  ),
  'noCompensation?': type('boolean').describe(
    "Whether the step doesn't have a compensation function.",
  ),
  'continueOnPermanentFailure?': type('boolean').describe(
    'Whether the workflow should continue executing even if its status is changed to failed.',
  ),
  'skipOnPermanentFailure?': type(
    type('string').describe('The ID of the step to skip to in case of a permanent failure.'),
  ).or(
    type('boolean').describe(
      'Whether the workflow should skip subsequent steps in case of a permanent failure.',
    ),
  ),
  'maxRetries?': type('number').describe('The maximum number of times to retry the step.'),
  'noWait?': type('boolean').describe(
    "Whether the workflow shouldn't wait for the step to finish before moving to the next step.",
  ),
  'retryInterval?': type('number').describe(
    'The interval in seconds between retry attempts when the step fails.',
  ),
  'retryIntervalAwaiting?': type('number').describe(
    'The interval in seconds to retry a step even if its status is `waiting_response`.',
  ),
  'saveResponse?': type('boolean').describe("Whether the step's response is stored."),
  'timeout?': type('number').describe(
    "The maximum time in seconds to wait for this step to complete. If the step exceeds this time, the step's state is changed to `timeout`, but the step continues executing.",
  ),
  'autoRetry?': type('boolean').describe(
    'Whether the step should be automatically retried if it fails.',
  ),
  'maxAwaitingRetries?': type('number').describe(
    "The maximum number of times to retry the step while it's in the `waiting_response` state.",
  ),
})
  .describe("The step's definition details.")
  .configure({ ref: 'WorkflowExecutionDefinition' })

export type WorkflowExecutionDefinition = typeof WorkflowExecutionDefinitionSchema.infer

export const AdminWorkflowExecutionExecutionSchema = type({
  steps: type({
    '[string]': type({
      'id?': type('string').describe("The step's ID."),
      'invoke?': WorkflowExecutionFnSchema,
      'definition?': WorkflowExecutionDefinitionSchema,
      'compensate?': WorkflowExecutionFnSchema,
      'depth?': type('number').describe("The step's depth in the workflow's execution."),
      'startedAt?': type('number').describe('The timestamp the step started executing.'),
    }),
  }).describe(
    "The execution's steps. Each object key is a step ID, and the value is the object whose properties are shown below.",
  ),
})
  .describe("The workflow execution's steps details.")
  .configure({ ref: 'AdminWorkflowExecutionExecution' })

export type AdminWorkflowExecutionExecution = typeof AdminWorkflowExecutionExecutionSchema.infer

export const WorkflowExecutionContextSchema = type({
  'data?': type({
    invoke: type({
      '[string]': type({
        'output?': type({
          output: type('unknown').describe("the step's output"),
          compensateInput: type('unknown').describe("the compensation function's input."),
        }).describe("The invokation's details."),
      }),
    }).describe("The step's invokation details."),
    'payload?': type('unknown').describe('the payload of the transaction.'),
  }).describe("The context's data."),
  compensate: type({}).describe("The context's compensate."),
  errors: type(
    type({
      error: type({}).describe("The error's details."),
      action: type('string').describe("The error's action."),
      handlerType: type('string').describe("The error's handler type."),
    }).describe("The error's details."),
  )
    .array()
    .describe("The context's errors."),
})
  .describe("The workflow execution's context.")
  .configure({ ref: 'WorkflowExecutionContext' })

export type WorkflowExecutionContext = typeof WorkflowExecutionContextSchema.infer

export const AdminWorkflowExecutionSchema = type({
  id: type('string').describe("The workflow execution's ID."),
  workflow_id: type('string').describe('The ID of the workflow.'),
  transaction_id: type('string').describe("The workflow execution's transaction ID."),
  execution: AdminWorkflowExecutionExecutionSchema,
  context: WorkflowExecutionContextSchema,
  state: type(
    "'not_started' | 'invoking' | 'waiting_to_compensate' | 'compensating' | 'done' | 'reverted' | 'failed'",
  ).describe("The workflow execution's state."),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the workflow execution was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the workflow execution was updated.'),
  'deleted_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the workflow execution was deleted.'),
})
  .describe("The workflows execution's details.")
  .configure({ ref: 'AdminWorkflowExecution' })

export type AdminWorkflowExecution = typeof AdminWorkflowExecutionSchema.infer

export const AdminWorkflowExecutionResponseSchema = type({
  workflow_execution: AdminWorkflowExecutionSchema,
})
  .describe("The workflow execution's details.")
  .configure({ ref: 'AdminWorkflowExecutionResponse' })

export type AdminWorkflowExecutionResponse = typeof AdminWorkflowExecutionResponseSchema.infer

export const ApiKeyResponseSchema = type({
  id: type('string').describe("The API key's ID."),
  token: type('string').describe("The API key's token."),
  redacted: type('string').describe(
    "The redacted form of the API key's token. This is useful when showing portion of the token. For example `sk_...123`.",
  ),
  title: type('string').describe("The API key's title."),
  type: type("'secret' | 'publishable'").describe(
    "The API key's type. `secret` API keys are used for authenticating admin users, and `publishable` API key are used for storefronts and similar clients to scope requests to sales channels.",
  ),
  last_used_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the API key was last used.'),
  created_by: type('string').describe('The ID of the user that created the API key.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the API key was created.'),
  revoked_by: type('string').describe('The ID of the user that revoked the API key.'),
  revoked_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the API key was revoked.'),
})
  .describe("The API key's details.")
  .configure({ ref: 'ApiKeyResponse' })

export type ApiKeyResponse = typeof ApiKeyResponseSchema.infer

export const AuthAdminSessionResponseSchema = type({
  user: AdminUserSchema.describe('The logged-in user.'),
})
  .describe("The authenticated user's details.")
  .configure({ ref: 'AuthAdminSessionResponse' })

export type AuthAdminSessionResponse = typeof AuthAdminSessionResponseSchema.infer

export const AuthCallbackResponseSchema = type({
  location: type('string').describe(
    'The location to redirect the user to for further authentication with the third-party provider.',
  ),
})
  .describe("The authentication's details.")
  .configure({ ref: 'AuthCallbackResponse' })

export type AuthCallbackResponse = typeof AuthCallbackResponseSchema.infer

export const AuthProviderSchema = type({
  id: type('string').describe(
    'The registered instance ID of the provider, used in authentication routes\n(for example, `okta` in `POST /auth/user/okta`).',
  ),
  identifier: type('string').describe(
    "The provider's static identifier (for example, `oidc` or `emailpass`).",
  ),
  display_name: type('string').describe(
    'The name to display for the provider in a frontend application.',
  ),
  flow: type("'credentials' | 'redirect'").describe(
    'The authentication flow the provider uses:\n\n- `credentials`: the client submits credentials (for example, email and\npassword) directly to the authentication route.\n- `redirect`: the client is redirected to the provider (for example, an\nOIDC identity provider) and returns through a callback.\n\nA frontend can use this to decide whether to render a credentials form or a\n"Continue with ..." redirect button.',
  ),
})
  .describe(
    'The public information of a registered auth provider instance. This is safe\nto expose to unauthenticated clients and never contains provider options or\nsecrets.',
  )
  .configure({ ref: 'AuthProvider' })

export type AuthProvider = typeof AuthProviderSchema.infer

export const AuthProvidersListResponseSchema = type({
  providers: type(AuthProviderSchema).array().describe('The list of auth providers.'),
})
  .describe('The response of listing the auth providers available.')
  .configure({ ref: 'AuthProvidersListResponse' })

export type AuthProvidersListResponse = typeof AuthProvidersListResponseSchema.infer

export const AuthResponseSchema = type({
  token: type('string').describe('The JWT token used for registration or authentication.'),
})
  .describe("The authentication's details.")
  .configure({ ref: 'AuthResponse' })

export type AuthResponse = typeof AuthResponseSchema.infer

export const StoreCustomerAddressSchema = type({
  id: type('string').describe("The address's ID."),
  address_name: type('string').describe("The address's name."),
  is_default_shipping: type('boolean').describe(
    'Whether the address is used for shipping by default.',
  ),
  is_default_billing: type('boolean').describe(
    'Whether the address is used for billing by default.',
  ),
  customer_id: type('string').describe('The ID of the customer the address belongs to.'),
  company: type('string').describe("The address's company."),
  first_name: type('string').describe("The address's first name."),
  last_name: type('string').describe("The address's last name."),
  address_1: type('string').describe("The address's first line."),
  address_2: type('string').describe("The address's second line."),
  city: type('string').describe("The address's city."),
  country_code: type('string').describe("The address's country code."),
  province: type('string').describe("The address's lower-case ISO 3166-2 province code."),
  postal_code: type('string').describe("The address's postal code."),
  phone: type('string').describe("The address's phone."),
  metadata: type({}).describe("The address's metadata, can hold custom key-value pairs."),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the address was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the address was updated.'),
})
  .describe("The customer address's details")
  .configure({ ref: 'StoreCustomerAddress' })

export type StoreCustomerAddress = typeof StoreCustomerAddressSchema.infer

export const StoreCustomerSchema = type({
  id: type('string').describe("The customer's ID."),
  email: type('string.email').describe("The customer's email."),
  default_billing_address_id: type('string').describe(
    'The ID of the address used for billing by default.',
  ),
  default_shipping_address_id: type('string').describe(
    'The ID of the address used for shipping by default.',
  ),
  company_name: type('string').describe("The customer's company name."),
  first_name: type('string').describe("The customer's first name."),
  last_name: type('string').describe("The customer's last name."),
  addresses: type(StoreCustomerAddressSchema).array().describe("The customer's addresses."),
  'phone?': type('string').describe("The customer's phone."),
  'metadata?': type({}).describe("The customer's metadata, can hold custom key-value pairs."),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the customer was created.'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the customer was updated.'),
  'deleted_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the customer was deleted.'),
})
  .describe("The customer's details.")
  .configure({ ref: 'StoreCustomer' })

export type StoreCustomer = typeof StoreCustomerSchema.infer

export const AuthStoreSessionResponseSchema = type({
  user: StoreCustomerSchema.describe('The logged-in customer.'),
})
  .describe("The authenticated customer's details.")
  .configure({ ref: 'AuthStoreSessionResponse' })

export type AuthStoreSessionResponse = typeof AuthStoreSessionResponseSchema.infer

export const BaseRegionCountrySchema = type({
  id: type('string').describe("The country's ID."),
  'iso_2?': type('string').describe("The country's iso 2."),
  'iso_3?': type('string').describe("The country's iso 3."),
  'num_code?': type('string').describe("The country's num code."),
  'name?': type('string').describe("The country's name."),
  'display_name?': type('string').describe("The country's display name."),
})
  .describe("The country's details.")
  .configure({ ref: 'BaseRegionCountry' })

export type BaseRegionCountry = typeof BaseRegionCountrySchema.infer

export const BaseRegionSchema = type({
  id: type('string').describe("The region's ID."),
  name: type('string').describe("The region's name."),
  currency_code: type('string').describe("The region's currency code."),
  'automatic_taxes?': type('boolean').describe("The region's automatic taxes."),
  'countries?': type(BaseRegionCountrySchema).array().describe("The region's countries."),
  'payment_providers?': type(AdminPaymentProviderSchema)
    .array()
    .describe("The region's payment providers."),
  'metadata?': type({}).describe("The region's metadata."),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe("The region's created at."),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe("The region's updated at."),
})
  .describe("The region's details.")
  .configure({ ref: 'BaseRegion' })

export type BaseRegion = typeof BaseRegionSchema.infer

export const BaseCartAddressSchema = type({})
  .describe("The cart's shipping address.")
  .configure({ ref: 'BaseCartAddress' })

export type BaseCartAddress = typeof BaseCartAddressSchema.infer

export const BaseShippingMethodTaxLineSchema = type({
  shipping_method: type({}),
  shipping_method_id: type('string').describe(
    'The ID of the shipping method this tax line belongs to.',
  ),
  total: type('number').describe("The method's total including taxes and promotions."),
  subtotal: type('number').describe("The method's total excluding taxes, including promotions."),
  id: type('string').describe("The tax line's ID."),
  'description?': type('string').describe("The tax line's description."),
  'tax_rate_id?': type('string').describe('The ID of the applied tax rate.'),
  code: type('string').describe('The code that the tax rate is identified by.'),
  rate: type('number').describe('The charged rate.'),
  'provider_id?': type('string').describe(
    'The ID of the tax provider used to calculate the tax line.',
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the tax line was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the tax line was updated.'),
})
  .describe("The tax line's details")
  .configure({ ref: 'BaseShippingMethodTaxLine' })

export type BaseShippingMethodTaxLine = typeof BaseShippingMethodTaxLineSchema.infer

export const BaseShippingMethodAdjustmentSchema = type({
  shipping_method: type({}),
  shipping_method_id: type('string').describe(
    'The ID of the shipping method this adjustment applies on.',
  ),
  id: type('string').describe("The adjustment's ID."),
  'code?': type('string').describe("The adjustment's code."),
  amount: type('number').describe("The adjustment's amount."),
  cart_id: type('string').describe('The ID of the associated cart.'),
  'description?': type('string').describe("The adjustment's description."),
  'promotion_id?': type('string').describe('The ID of the applied promotion.'),
  'provider_id?': type('string').describe("The adjustment's provider ID."),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the adjustment was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the adjustment was updated.'),
})
  .describe("The adjustment's details.")
  .configure({ ref: 'BaseShippingMethodAdjustment' })

export type BaseShippingMethodAdjustment = typeof BaseShippingMethodAdjustmentSchema.infer

export const BaseCartShippingMethodSchema = type({
  id: type('string').describe("The shipping method's ID."),
  cart_id: type('string').describe('The ID of the cart this shipping method belongs to.'),
  name: type('string').describe("The shipping method's name."),
  'description?': type('string').describe("The shipping method's description."),
  amount: type('number').describe("The shipping method's amount."),
  is_tax_inclusive: type('boolean').describe(
    "Whether the shipping method's amount is tax inclusive.",
  ),
  'shipping_option_id?': type('string').describe(
    'The ID of the shipping option this method was created from.',
  ),
  'data?': type({}).describe(
    "The shipping method's data, useful for fulfillment handling by third-party services.",
  ),
  'metadata?': type({}).describe(
    "The shipping method's metadata, can hold custom key-value pairs.",
  ),
  'tax_lines?': type(BaseShippingMethodTaxLineSchema)
    .array()
    .describe("The shipping method's tax lines."),
  'adjustments?': type(BaseShippingMethodAdjustmentSchema)
    .array()
    .describe("The shipping method's adjustments, such as applied promotions."),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the shipping method was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the shipping method was updated.'),
  'original_total?': type('number').describe(
    "The shipping method's original total before discounts, including taxes.",
  ),
  'original_subtotal?': type('number').describe(
    "The shipping method's original subtotal before discounts, excluding taxes.",
  ),
  'original_tax_total?': type('number').describe(
    "The shipping method's original tax total before discounts.",
  ),
  'total?': type('number').describe(
    "The shipping method's total after discounts, including taxes.",
  ),
  'subtotal?': type('number').describe(
    "The shipping method's subtotal before discounts, excluding taxes.",
  ),
  'tax_total?': type('number').describe("The shipping method's tax total after discounts."),
  'discount_total?': type('number').describe(
    'The total amount of discounts applied to the shipping method, including the tax portion of discounts.',
  ),
  'discount_tax_total?': type('number').describe(
    "The total amount of discounts applied to the shipping method's tax. Represents the tax portion of discounts.",
  ),
})
  .describe("A cart's shipping method.")
  .configure({ ref: 'BaseCartShippingMethod' })

export type BaseCartShippingMethod = typeof BaseCartShippingMethodSchema.infer

export const BaseCartSchema = type({
  id: type('string').describe("The cart's ID."),
  'region?': BaseRegionSchema,
  'region_id?': type('string').describe("The cart's region id."),
  'customer_id?': type('string').describe("The cart's customer id."),
  'sales_channel_id?': type('string').describe("The cart's sales channel id."),
  'email?': type('string.email').describe("The cart's email."),
  currency_code: type('string').describe("The cart's currency code."),
  'shipping_address?': BaseCartAddressSchema,
  'billing_address?': BaseCartAddressSchema,
  'items?': type(type({})).array().describe("The cart's items."),
  'shipping_methods?': type(BaseCartShippingMethodSchema)
    .array()
    .describe("The cart's shipping methods."),
  'payment_collection?': BasePaymentCollectionSchema,
  'metadata?': type({}).describe("The cart's metadata."),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe("The cart's created at."),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe("The cart's updated at."),
  original_item_total: type('number').describe(
    "The sum of all line items' original totals before discounts, including taxes.",
  ),
  original_item_subtotal: type('number').describe(
    "The sum of all line items' original subtotals before discounts, excluding taxes.",
  ),
  original_item_tax_total: type('number').describe(
    "The sum of all line items' original tax totals before discounts.",
  ),
  item_total: type('number').describe(
    "The sum of all line items' totals after discounts, including taxes.",
  ),
  item_subtotal: type('number').describe(
    "The sum of all line items' subtotals before discounts, excluding taxes.",
  ),
  item_tax_total: type('number').describe("The sum of all line items' tax totals after discounts."),
  original_total: type('number').describe(
    "The cart's total before discounts, including taxes. Calculated as the sum of `original_item_total` and `original_shipping_total`.",
  ),
  original_subtotal: type('number').describe(
    "The cart's subtotal before discounts, excluding taxes. Calculated as the sum of `original_item_subtotal` and `original_shipping_subtotal`.",
  ),
  original_tax_total: type('number').describe(
    "The cart's tax total before discounts. Calculated as the sum of `original_item_tax_total` and `original_shipping_tax_total`.",
  ),
  total: type('number').describe(
    "The cart's final total after discounts and credit lines, including taxes.",
  ),
  subtotal: type('number').describe(
    "The cart's subtotal before discounts, excluding taxes. Calculated as the sum of `item_subtotal` and `shipping_subtotal`.",
  ),
  tax_total: type('number').describe(
    "The cart's tax total after discounts. Calculated as the sum of `item_tax_total` and `shipping_tax_total`.",
  ),
  discount_total: type('number').describe(
    'The total amount of discounts applied to the cart, including the tax portion of discounts.',
  ),
  discount_tax_total: type('number').describe(
    "The total amount of discounts applied to the cart's tax. Represents the tax portion of discounts.",
  ),
  gift_card_total: type('number').describe("The cart's gift card total."),
  gift_card_tax_total: type('number').describe("The cart's gift card tax total."),
  shipping_total: type('number').describe(
    "The sum of all shipping methods' totals after discounts, including taxes.",
  ),
  shipping_subtotal: type('number').describe(
    "The sum of all shipping methods' subtotals before discounts, excluding taxes.",
  ),
  shipping_tax_total: type('number').describe(
    "The sum of all shipping methods' tax totals after discounts.",
  ),
  original_shipping_total: type('number').describe(
    "The sum of all shipping methods' original totals before discounts, including taxes.",
  ),
  original_shipping_subtotal: type('number').describe(
    "The sum of all shipping methods' original subtotals before discounts, excluding taxes.",
  ),
  original_shipping_tax_total: type('number').describe(
    "The sum of all shipping methods' original tax totals before discounts.",
  ),
  'completed_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the cart was completed.'),
})
  .describe("The item's cart.")
  .configure({ ref: 'BaseCart' })

export type BaseCart = typeof BaseCartSchema.infer

export const BaseLineItemAdjustmentSchema = type({
  item: type({}),
  item_id: type('string').describe('The ID of the item this adjustment applies on.'),
  id: type('string').describe("The adjustment's ID."),
  'code?': type('string').describe("The adjustment's code."),
  amount: type('number').describe("The adjustment's amount."),
  cart_id: type('string').describe('The ID of the cart this adjustment belongs to.'),
  'description?': type('string').describe("The adjustment's description."),
  'promotion_id?': type('string').describe('The ID of the promotion applied by this adjustment.'),
  'provider_id?': type('string').describe("The adjustment's provider ID."),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the adjustment was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the adjustment was updated.'),
})
  .describe("The adjustment's details.")
  .configure({ ref: 'BaseLineItemAdjustment' })

export type BaseLineItemAdjustment = typeof BaseLineItemAdjustmentSchema.infer

export const BaseCartLineItemSchema = type({
  id: type('string').describe("The item's ID."),
  title: type('string').describe("The item's title."),
  'subtitle?': type('string').describe("The item's subtitle."),
  'thumbnail?': type('string').describe("The item's thumbnail."),
  quantity: type('number').describe("The item's quantity."),
  'product?': BaseProductSchema,
  'product_id?': type('string').describe("The item's product id."),
  'product_title?': type('string').describe("The item's product title."),
  'product_description?': type('string').describe("The item's product description."),
  'product_subtitle?': type('string').describe("The item's product subtitle."),
  'product_type?': type('string').describe("The item's product type."),
  'product_collection?': type('string').describe("The item's product collection."),
  'product_handle?': type('string').describe("The item's product handle."),
  'variant?': BaseProductVariantSchema,
  'variant_id?': type('string').describe("The item's variant id."),
  'variant_sku?': type('string').describe("The item's variant sku."),
  'variant_barcode?': type('string').describe("The item's variant barcode."),
  'variant_title?': type('string').describe("The item's variant title."),
  'variant_option_values?': type({}).describe("The item's variant option values."),
  requires_shipping: type('boolean').describe("The item's requires shipping."),
  is_discountable: type('boolean').describe("The item's is discountable."),
  is_tax_inclusive: type('boolean').describe("The item's is tax inclusive."),
  'compare_at_unit_price?': type('number').describe("The item's compare at unit price."),
  unit_price: type('number').describe("The item's unit price."),
  'tax_lines?': type(type({})).array().describe("The item's tax lines."),
  'adjustments?': type(BaseLineItemAdjustmentSchema).array().describe("The item's adjustments."),
  cart: BaseCartSchema,
  cart_id: type('string').describe("The item's cart id."),
  'metadata?': type({}).describe("The item's metadata."),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe("The item's created at."),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe("The item's updated at."),
  'deleted_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe("The item's deleted at."),
  'original_total?': type('number').describe(
    "The line item's original total before discounts, including taxes.",
  ),
  'original_subtotal?': type('number').describe(
    "The line item's original subtotal before discounts, excluding taxes.",
  ),
  'original_tax_total?': type('number').describe(
    "The line item's original tax total before discounts.",
  ),
  'item_total?': type('number').describe("The line item's total after discounts, including taxes."),
  'item_subtotal?': type('number').describe(
    "The line item's subtotal before discounts, excluding taxes.",
  ),
  'item_tax_total?': type('number').describe("The line item's tax total after discounts."),
  'total?': type('number').describe("The line item's total after discounts, including taxes."),
  'subtotal?': type('number').describe(
    "The line item's subtotal before discounts, excluding taxes.",
  ),
  'tax_total?': type('number').describe("The line item's tax total after discounts."),
  'discount_total?': type('number').describe(
    'The total amount of discounts applied to the line item, including the tax portion of discounts.',
  ),
  'discount_tax_total?': type('number').describe(
    "The total amount of discounts applied to the line item's tax. Represents the tax portion of discounts.",
  ),
})
  .describe("The tax line's item.")
  .configure({ ref: 'BaseCartLineItem' })

export type BaseCartLineItem = typeof BaseCartLineItemSchema.infer

export const BaseFulfillmentProviderSchema = type({
  id: type('string').describe("The provider's ID."),
  is_enabled: type('boolean').describe('Whether the provider is enabled.'),
})
  .describe("The fulfillment provider's details.")
  .configure({ ref: 'BaseFulfillmentProvider' })

export type BaseFulfillmentProvider = typeof BaseFulfillmentProviderSchema.infer

export const BaseLineItemTaxLineSchema = type({
  item: BaseCartLineItemSchema,
  item_id: type('string').describe('The ID of the line item this tax line belongs to.'),
  total: type('number').describe("The item's total including taxes and promotions."),
  subtotal: type('number').describe("The item's total excluding taxes, including promotions."),
  id: type('string').describe("The tax line's ID."),
  'description?': type('string').describe("The tax line's description."),
  'tax_rate_id?': type('string').describe('The ID of the applied tax rate.'),
  code: type('string').describe('The code that the tax rate is identified by.'),
  rate: type('number').describe('The charged rate.'),
  'provider_id?': type('string').describe(
    'The ID of the tax provider used to calculate the tax line.',
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the tax line was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the tax line was updated.'),
})
  .describe("The tax line's details.")
  .configure({ ref: 'BaseLineItemTaxLine' })

export type BaseLineItemTaxLine = typeof BaseLineItemTaxLineSchema.infer

export const CampaignResponseSchema = type({
  id: type('string').describe("The campaign's ID."),
  name: type('string').describe("The campaign's name."),
  description: type('string').describe("The campaign's description."),
  currency: type('string').describe("The campaign's currency."),
  campaign_identifier: type('string').describe("The campaign's campaign identifier."),
  starts_at: type('string').describe("The campaign's starts at."),
  ends_at: type('string').describe("The campaign's ends at."),
  budget: type({
    id: type('string').describe("The budget's ID."),
    type: "'spend' | 'usage'",
    currency_code: type('string').describe("The budget's currency code."),
    limit: type('number').describe("The budget's limit."),
    used: type('number').describe("The budget's used."),
  }).describe("The campaign's budget."),
})
  .describe("The campaign's details.")
  .configure({ ref: 'CampaignResponse' })

export type CampaignResponse = typeof CampaignResponseSchema.infer

export const CreateAddressSchema = type({
  'customer_id?': type('string').describe('The ID of the customer this address belongs to.'),
  'company?': type('string').describe("The address's company."),
  'first_name?': type('string').describe("The address's first name."),
  'last_name?': type('string').describe("The address's last name."),
  'address_1?': type('string').describe("The address's first line."),
  'address_2?': type('string').describe("The address's second line."),
  'city?': type('string').describe("The address's city."),
  'country_code?': type('string').describe("The address's country code."),
  'province?': type('string').describe(
    "The address's ISO 3166-2 province code. Must be lower-case.",
  ),
  'postal_code?': type('string').describe("The address's postal code."),
  'phone?': type('string').describe("The address's phone."),
  'metadata?': type({}).describe("The address's metadata, can hold custom key-value pairs."),
})
  .describe('The address to create.')
  .configure({ ref: 'CreateAddress' })

export type CreateAddress = typeof CreateAddressSchema.infer

export const CustomerGroupInCustomerFiltersSchema = type({
  id: type(type('string').describe("Filter by a group's ID.")).or(
    type(type('string').describe("A group's ID.")).array().describe('Filter by group IDs.'),
  ),
  name: type(type('string').describe("Filter by a group's name.")).or(
    type(type('string').describe("A group's name.")).array().describe('Filter by group names.'),
  ),
  created_at: type({
    '$and?': type(type({}))
      .array()
      .describe(
        "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
      ),
    '$or?': type(type({}))
      .array()
      .describe(
        "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
      ),
    '$eq?': type(type('string').describe('Filter by an exact match.')).or(
      type(type('string').describe('Filter by an exact match.'))
        .array()
        .describe('Filter by exact matches.'),
    ),
    '$ne?': type('string').describe('Filter by values not equal to this parameter.'),
    '$in?': type(type('string').describe('Filter by values in this array.'))
      .array()
      .describe('Filter by values in this array.'),
    '$nin?': type(type('string').describe('Filter by values not in this array.'))
      .array()
      .describe('Filter by values not in this array.'),
    '$not?': type(
      type(
        type('string').describe('Filter by values not matching the conditions in this parameter.'),
      ).or(type({}).describe('Filter by values not matching the conditions in this parameter.')),
    ).or(
      type(
        type('string').describe('Filter by values not matching the conditions in this parameter.'),
      )
        .array()
        .describe('Filter by values not matching the conditions in this parameter.'),
    ),
    '$gt?': type('string').describe(
      'Filter by values greater than this parameter. Useful for numbers and dates only.',
    ),
    '$gte?': type('string').describe(
      'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
    ),
    '$lt?': type('string').describe(
      'Filter by values less than this parameter. Useful for numbers and dates only.',
    ),
    '$lte?': type('string').describe(
      'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
    ),
    '$like?': type('string').describe('Apply a `like` filter. Useful for strings only.'),
    '$re?': type('string').describe('Apply a regex filter. Useful for strings only.'),
    '$ilike?': type('string').describe(
      'Apply a case-insensitive `like` filter. Useful for strings only.',
    ),
    '$fulltext?': type('string').describe('Filter to apply on full-text properties.'),
    '$overlap?': type(
      type('string').describe('Filter arrays that have overlapping values with this parameter.'),
    )
      .array()
      .describe('Filter arrays that have overlapping values with this parameter.'),
    '$contains?': type(
      type('string').describe('Filter arrays that contain some of the values of this parameter.'),
    )
      .array()
      .describe('Filter arrays that contain some of the values of this parameter.'),
    '$contained?': type(
      type('string').describe('Filter arrays that contain all values of this parameter.'),
    )
      .array()
      .describe('Filter arrays that contain all values of this parameter.'),
    '$exists?': type('boolean').describe(
      'Filter by whether a value for this parameter exists (not `null`).',
    ),
  }).describe("Filter by the group's creation date."),
  updated_at: type({
    '$and?': type(type({}))
      .array()
      .describe(
        "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
      ),
    '$or?': type(type({}))
      .array()
      .describe(
        "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
      ),
    '$eq?': type(type('string').describe('Filter by an exact match.')).or(
      type(type('string').describe('Filter by an exact match.'))
        .array()
        .describe('Filter by exact matches.'),
    ),
    '$ne?': type('string').describe('Filter by values not equal to this parameter.'),
    '$in?': type(type('string').describe('Filter by values in this array.'))
      .array()
      .describe('Filter by values in this array.'),
    '$nin?': type(type('string').describe('Filter by values not in this array.'))
      .array()
      .describe('Filter by values not in this array.'),
    '$not?': type(
      type(
        type('string').describe('Filter by values not matching the conditions in this parameter.'),
      ).or(type({}).describe('Filter by values not matching the conditions in this parameter.')),
    ).or(
      type(
        type('string').describe('Filter by values not matching the conditions in this parameter.'),
      )
        .array()
        .describe('Filter by values not matching the conditions in this parameter.'),
    ),
    '$gt?': type('string').describe(
      'Filter by values greater than this parameter. Useful for numbers and dates only.',
    ),
    '$gte?': type('string').describe(
      'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
    ),
    '$lt?': type('string').describe(
      'Filter by values less than this parameter. Useful for numbers and dates only.',
    ),
    '$lte?': type('string').describe(
      'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
    ),
    '$like?': type('string').describe('Apply a `like` filter. Useful for strings only.'),
    '$re?': type('string').describe('Apply a regex filter. Useful for strings only.'),
    '$ilike?': type('string').describe(
      'Apply a case-insensitive `like` filter. Useful for strings only.',
    ),
    '$fulltext?': type('string').describe('Filter to apply on full-text properties.'),
    '$overlap?': type(
      type('string').describe('Filter arrays that have overlapping values with this parameter.'),
    )
      .array()
      .describe('Filter arrays that have overlapping values with this parameter.'),
    '$contains?': type(
      type('string').describe('Filter arrays that contain some of the values of this parameter.'),
    )
      .array()
      .describe('Filter arrays that contain some of the values of this parameter.'),
    '$contained?': type(
      type('string').describe('Filter arrays that contain all values of this parameter.'),
    )
      .array()
      .describe('Filter arrays that contain all values of this parameter.'),
    '$exists?': type('boolean').describe(
      'Filter by whether a value for this parameter exists (not `null`).',
    ),
  }).describe("Filter by the group's update date."),
  deleted_at: type({
    '$and?': type(type({}))
      .array()
      .describe(
        "Join query parameters with an AND condition. Each object's content is the same type as the expected query parameters.",
      ),
    '$or?': type(type({}))
      .array()
      .describe(
        "Join query parameters with an OR condition. Each object's content is the same type as the expected query parameters.",
      ),
    '$eq?': type(type('string').describe('Filter by an exact match.')).or(
      type(type('string').describe('Filter by an exact match.'))
        .array()
        .describe('Filter by exact matches.'),
    ),
    '$ne?': type('string').describe('Filter by values not equal to this parameter.'),
    '$in?': type(type('string').describe('Filter by values in this array.'))
      .array()
      .describe('Filter by values in this array.'),
    '$nin?': type(type('string').describe('Filter by values not in this array.'))
      .array()
      .describe('Filter by values not in this array.'),
    '$not?': type(
      type(
        type('string').describe('Filter by values not matching the conditions in this parameter.'),
      ).or(type({}).describe('Filter by values not matching the conditions in this parameter.')),
    ).or(
      type(
        type('string').describe('Filter by values not matching the conditions in this parameter.'),
      )
        .array()
        .describe('Filter by values not matching the conditions in this parameter.'),
    ),
    '$gt?': type('string').describe(
      'Filter by values greater than this parameter. Useful for numbers and dates only.',
    ),
    '$gte?': type('string').describe(
      'Filter by values greater than or equal to this parameter. Useful for numbers and dates only.',
    ),
    '$lt?': type('string').describe(
      'Filter by values less than this parameter. Useful for numbers and dates only.',
    ),
    '$lte?': type('string').describe(
      'Filter by values less than or equal to this parameter. Useful for numbers and dates only.',
    ),
    '$like?': type('string').describe('Apply a `like` filter. Useful for strings only.'),
    '$re?': type('string').describe('Apply a regex filter. Useful for strings only.'),
    '$ilike?': type('string').describe(
      'Apply a case-insensitive `like` filter. Useful for strings only.',
    ),
    '$fulltext?': type('string').describe('Filter to apply on full-text properties.'),
    '$overlap?': type(
      type('string').describe('Filter arrays that have overlapping values with this parameter.'),
    )
      .array()
      .describe('Filter arrays that have overlapping values with this parameter.'),
    '$contains?': type(
      type('string').describe('Filter arrays that contain some of the values of this parameter.'),
    )
      .array()
      .describe('Filter arrays that contain some of the values of this parameter.'),
    '$contained?': type(
      type('string').describe('Filter arrays that contain all values of this parameter.'),
    )
      .array()
      .describe('Filter arrays that contain all values of this parameter.'),
    '$exists?': type('boolean').describe(
      'Filter by whether a value for this parameter exists (not `null`).',
    ),
  }).describe("Filter by the group's deletion date."),
})
  .describe('Filter by customer groups to get their associated customers.')
  .configure({ ref: 'CustomerGroupInCustomerFilters' })

export type CustomerGroupInCustomerFilters = typeof CustomerGroupInCustomerFiltersSchema.infer

export const ErrorSchema = type({
  'code?': type(
    "'invalid_state_error' | 'invalid_request_error' | 'api_error' | 'unknown_error'",
  ).describe('A slug code to indicate the type of the error.'),
  'message?': type('string').describe('Description of the error that occurred.'),
  'type?': type(
    "'QueryRunnerAlreadyReleasedError' | 'TransactionAlreadyStartedError' | 'TransactionNotStartedError' | 'conflict' | 'unauthorized' | 'payment_authorization_error' | 'duplicate_error' | 'not_allowed' | 'invalid_data' | 'not_found' | 'database_error' | 'unexpected_state' | 'invalid_argument' | 'unknown_error'",
  ).describe('A slug indicating the type of the error.'),
}).configure({ ref: 'Error' })

export type Error = typeof ErrorSchema.infer

export const InventoryLevelSchema = type({
  id: type('string').describe("The inventory level's ID."),
  inventory_item_id: type('string').describe('The ID of the associated inventory item.'),
  location_id: type('string').describe('The ID of the associated location.'),
  stocked_quantity: type('number').describe("The inventory level's stocked quantity."),
  reserved_quantity: type('number').describe("The inventory level's reserved quantity."),
  available_quantity: type('number').describe("The inventory level's available quantity."),
  incoming_quantity: type('number').describe("The inventory level's incoming quantity."),
  'metadata?': type({}).describe(
    "The inventory level's metadata, can hold custom key-value pairs.",
  ),
})
  .describe("The inventory level's details")
  .configure({ ref: 'InventoryLevel' })

export type InventoryLevel = typeof InventoryLevelSchema.infer

export const OrderReturnItemSchema = type({
  id: type('string').describe("The return item's ID."),
  quantity: type('number').describe("The return item's quantity."),
  'received_quantity?': type('number').describe(
    'The received quantity of the item. This quantity is added to the stocked inventory quantity of the item.',
  ),
  'reason_id?': type('string').describe('The ID of the return reason associated with the item.'),
  item_id: type('string').describe('The ID of the associated order item.'),
  return_id: type('string').describe('The ID of the return this return item belongs to.'),
  'metadata?': type({}).describe("The return item's metadata, can hold custom key-value pairs."),
  order_id: type('string').describe('The ID of the order the return belongs to.'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the item was created.'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the item was updated.'),
  'damaged_quantity?': type('number').describe("The item's damaged quantity."),
})
  .describe("The item's items.")
  .configure({ ref: 'OrderReturnItem' })

export type OrderReturnItem = typeof OrderReturnItemSchema.infer

export const OrderClaimSchema = type({
  id: type('string').describe("The claim's ID."),
  order_id: type('string').describe('The ID of the order associated with the claim.'),
  claim_items: type(BaseClaimItemSchema)
    .array()
    .describe('The order items targetted by the claim.'),
  additional_items: type(BaseClaimItemSchema)
    .array()
    .describe('The outbound or new items of the claim.'),
  'return?': type({}),
  'return_id?': type('string').describe('The ID of the associated return.'),
  'no_notification?': type('boolean').describe(
    'Whether the customer should be notified about changes in the claim.',
  ),
  'refund_amount?': type('number').describe('The amount to be refunded.'),
  display_id: type('number').describe("The claim's display ID."),
  'shipping_methods?': type(OrderShippingMethodSchema)
    .array()
    .describe("The claim's shipping methods."),
  'transactions?': type(OrderTransactionSchema).array().describe("The claim's transactions."),
  metadata: type({}).describe("The claim's metadata, used to store custom key-value pairs."),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe("The claim's creation date."),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe("The claim's update date."),
  type: type("'replace' | 'refund'").describe("The claim's type."),
  'order?': OrderSchema,
  order_version: type('number').describe("The claim's order version."),
  'raw_refund_amount?': type(
    type(
      type(type('string').describe("The claim's raw refund amount.")).or(
        type('number').describe("The claim's raw refund amount."),
      ),
    ).or(type('string').describe("The claim's raw refund amount.")),
  ).or(type('number').describe("The claim's raw refund amount.")),
  'created_by?': type('string').describe('The ID of the user that created the claim.'),
  'deleted_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the claim was deleted.'),
  'canceled_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the claim was canceled.'),
})
  .describe("The order change's claim.")
  .configure({ ref: 'OrderClaim' })

export type OrderClaim = typeof OrderClaimSchema.infer

export const ReturnSchema = type({
  id: type('string').describe("The return's ID."),
  status: type("'canceled' | 'requested' | 'received' | 'partially_received'").describe(
    "The return's status.",
  ),
  'refund_amount?': type('number').describe('The amount refunded by this return.'),
  order_id: type('string').describe('The ID of the associated order.'),
  items: type(OrderReturnItemSchema).array().describe("The return's items."),
  'shipping_methods?': type(OrderShippingMethodSchema)
    .array()
    .describe("The return's shipping methods."),
  'transactions?': type(OrderTransactionSchema).array().describe("The return's transactions."),
  metadata: type({}).describe("The return's metadata, can hold custom key-value pairs."),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the return was created.'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the return was updated.'),
  'canceled_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the return was canceled.'),
  'raw_refund_amount?': type(
    type(
      type(type('string').describe("The return order's raw refund amount.")).or(
        type('number').describe("The return order's raw refund amount."),
      ),
    ).or(type('string').describe("The return order's raw refund amount.")),
  ).or(type('number').describe("The return order's raw refund amount.")),
  'order?': OrderSchema,
  'exchange_id?': type('string').describe('The ID of the exchange this return belongs to, if any.'),
  'exchange?': type({}),
  'claim_id?': type('string').describe('The ID of the claim this return belongs to, if any.'),
  'claim?': OrderClaimSchema,
  display_id: type('number').describe("The return order's display ID."),
  'location_id?': type('string').describe(
    'The ID of the stock location the items are returned to.',
  ),
  'no_notification?': type('boolean').describe(
    'Whether to notify the customer about changes in the return.',
  ),
  'created_by?': type('string').describe('The ID of the user that created the return.'),
  'deleted_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the return was deleted.'),
  'requested_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the return was requested.'),
  'received_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the return was received.'),
})
  .describe("The return's details.")
  .configure({ ref: 'Return' })

export type Return = typeof ReturnSchema.infer

export const OrderExchangeSchema = type({
  order_id: type('string').describe('The ID of the order the exchange is created for.'),
  additional_items: type(BaseExchangeItemSchema)
    .array()
    .describe('The new items (outbound) sent by the exchange.'),
  'no_notification?': type('boolean').describe(
    'Whether to send the customer notifications when the exchange is updated.',
  ),
  'difference_due?': type('number').describe(
    'The amount to be exchanged or refunded. If the amount is negative, it must be refunded. If positive, additional payment is required from the customer.',
  ),
  'return?': ReturnSchema,
  'return_id?': type('string').describe('The ID of the associated exchange.'),
  id: type('string').describe("The exchange's ID."),
  display_id: type('number').describe("The exchange's display ID."),
  'shipping_methods?': type(OrderShippingMethodSchema)
    .array()
    .describe('The shipping methods used to send the new (outbound) items.'),
  'transactions?': type(OrderTransactionSchema).array().describe("The exchange's transactions."),
  metadata: type({}).describe("The exchange's metadata, can hold custom key-value pairs."),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date that the exchange was created.'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date that the exchange was updated.'),
  'order?': OrderSchema,
  order_version: type('number').describe('The version of the order when the exchange is applied.'),
  'raw_difference_due?': type(
    type(
      type(type('string').describe("The exchange's raw difference due.")).or(
        type('number').describe("The exchange's raw difference due."),
      ),
    ).or(type('string').describe("The exchange's raw difference due.")),
  ).or(type('number').describe("The exchange's raw difference due.")),
  'allow_backorder?': type('boolean').describe(
    'Whether variants that are out of stock can be added to the exchange as outbound items.',
  ),
  'created_by?': type('string').describe('The ID of the user that created the exchange.'),
  'deleted_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the exchange was deleted.'),
  'canceled_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the exchange was canceled.'),
})
  .describe("The order change's exchange.")
  .configure({ ref: 'OrderExchange' })

export type OrderExchange = typeof OrderExchangeSchema.infer

export const OrderChangeActionSchema = type({
  id: type('string').describe("The action's ID."),
  order_change_id: type('string').describe(
    'The ID of the order change that the action belongs to.',
  ),
  order_change: type({}),
  order_id: type('string').describe('The ID of the order the associated change is for.'),
  return_id: type('string').describe('The ID of the associated return.'),
  claim_id: type('string').describe('The ID of the associated claim.'),
  exchange_id: type('string').describe('The ID of the associated exchange.'),
  order: OrderSchema,
  reference: type("'claim' | 'exchange' | 'return' | 'order_shipping_method'").describe(
    'The name of the table this action applies on.',
  ),
  reference_id: type('string').describe('The ID of the record in the referenced table.'),
  action: type(
    "'CANCEL_RETURN_ITEM' | 'FULFILL_ITEM' | 'DELIVER_ITEM' | 'CANCEL_ITEM_FULFILLMENT' | 'ITEM_ADD' | 'ITEM_REMOVE' | 'ITEM_UPDATE' | 'RECEIVE_DAMAGED_RETURN_ITEM' | 'RECEIVE_RETURN_ITEM' | 'RETURN_ITEM' | 'SHIPPING_ADD' | 'SHIPPING_REMOVE' | 'SHIP_ITEM' | 'WRITE_OFF_ITEM' | 'REINSTATE_ITEM'",
  ).describe('The applied action.'),
  details: type({}).describe("The action's details."),
  internal_note: type('string').describe("A note that's viewed only by admin users."),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the action was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the action was updated.'),
  ordering: type('number').describe(
    "The action's ordering among other actions in the same order change.",
  ),
})
  .describe("The order change action's details.")
  .configure({ ref: 'OrderChangeAction' })

export type OrderChangeAction = typeof OrderChangeActionSchema.infer

export const OrderChangeSchema = type({
  id: type('string').describe("The order change's ID."),
  version: type('number').describe(
    "The order change's version. This will be the order's version when the change is applied.",
  ),
  'change_type?': type("'return' | 'exchange' | 'claim' | 'edit'").describe(
    "The order change's type.",
  ),
  order_id: type('string').describe('The ID of the order this change applies on.'),
  return_id: type('string').describe('The ID of the associated return.'),
  exchange_id: type('string').describe('The ID of the associated exchange.'),
  claim_id: type('string').describe('The ID of the associated claim.'),
  order: type({}),
  return_order: type({}),
  exchange: OrderExchangeSchema,
  claim: OrderClaimSchema,
  actions: type(OrderChangeActionSchema).array().describe("The order change's actions."),
  status: type("'canceled' | 'requested' | 'pending' | 'confirmed' | 'declined'").describe(
    "The order change's status.",
  ),
  requested_by: type('string').describe('The ID of the user that requested the change.'),
  requested_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the order change was requested.'),
  confirmed_by: type('string').describe('The ID of the user that confirmed the order change.'),
  confirmed_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the order change was confirmed.'),
  declined_by: type('string').describe('The ID of the user that declined the order change.'),
  declined_reason: type('string').describe('The reason the order change was declined.'),
  metadata: type({}).describe("The order change's metadata, can hold custom key-value pairs."),
  declined_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the order change was declined.'),
  canceled_by: type('string').describe('The ID of the user that canceled the order change.'),
  canceled_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the order change was canceled.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the order change was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the order change was updated.'),
  'carry_over_promotions?': type('boolean').describe(
    'Whether promotions from the original order should be carried over to the order change (specifically, exchanges).',
  ),
  'no_notification?': type('boolean').describe(
    "Whether to send notifications to the customer regarding the order change's updates.",
  ),
})
  .describe("The order change's details.")
  .configure({ ref: 'OrderChange' })

export type OrderChange = typeof OrderChangeSchema.infer

export const RefundReasonResponseSchema = type({ refund_reason: AdminRefundReasonSchema })
  .describe("The refund reason's details.")
  .configure({ ref: 'RefundReasonResponse' })

export type RefundReasonResponse = typeof RefundReasonResponseSchema.infer

export const SearchHighlightOptionsSchema = type({
  fields: type(type('string').describe("A field's dotted path."))
    .array()
    .describe('The dotted paths of the fields to highlight.'),
  'pre_tag?': type('string').describe(
    'The tag inserted before a matched term. Defaults to `<mark>`.',
  ),
  'post_tag?': type('string').describe(
    'The tag inserted after a matched term. Defaults to `</mark>`.',
  ),
  'snippet?': type(
    type('boolean').describe(
      "Whether to crop a fragment around the match rather than returning the whole field, optionally specifying the fragment's length.",
    ),
  ).or(
    type({ length: type('number').describe('The length of the cropped fragment.') }).describe(
      "Whether to crop a fragment around the match rather than returning the whole field, optionally specifying the fragment's length.",
    ),
  ),
})
  .describe("How the matched terms are highlighted in a search result's hits.")
  .configure({ ref: 'SearchHighlightOptions' })

export type SearchHighlightOptions = typeof SearchHighlightOptionsSchema.infer

export const SearchVectorOptionsSchema = type({
  'field?': type('string').describe(
    "The dotted path of the `vector` field to search in. It's optional when the index declares exactly one vector field.",
  ),
  'value?': type(type('number').describe('A component of the embedding.'))
    .array()
    .describe("A pre-computed embedding to search with. It's mutually exclusive with `query`."),
  'query?': type('string').describe(
    "The text that the search engine embeds at query time. It requires the vector field to enable `embed`, and it's mutually exclusive with `value`.",
  ),
  'semantic_ratio?': type('number').describe(
    "How much the semantic score contributes relative to the keyword score, where `0` is keyword-only and `1` is semantic-only. It defaults to `1` when there's no free-text query, and `0.5` when both run together.",
  ),
})
  .describe('The options of a vector, or semantic, search.')
  .configure({ ref: 'SearchVectorOptions' })

export type SearchVectorOptions = typeof SearchVectorOptionsSchema.infer

export const SearchOptionsSchema = type({
  'attributes_to_search_on?': type(type('string').describe("A field's dotted path."))
    .array()
    .describe(
      'The dotted paths of the fields to match the free-text query against. It defaults to every field marked `searchable` on the index.',
    ),
  'match_strategy?': type("'any' | 'all' | 'last'").describe(
    'How query terms combine.\n\n- `"all"` (default): every term must appear as a complete token.\n- `"any"`: at least one term must match.\n- `"last"`: typeahead. Completed terms must match in full; the last term\n  is a prefix, so `"my sear"` matches `"My search results"`.',
  ),
  'typo_tolerance?': type('boolean').describe(
    "Whether to match terms that are misspelled by a character or two. It's ignored unless the query includes a free-text `q` and the searched fields have typo tolerance enabled in the index's settings.",
  ),
  'facets?': type(
    type(
      type(
        type(type('string').describe('A facet to compute alongside the hits.')).or(
          type({
            field: type('string').describe('The dotted path of the field to facet on.'),
            'type?': type("'value'").describe(
              'Count the documents per distinct value of the field. This is the default\nfacet type.',
            ),
            'limit?': type('number').describe('The maximum number of facet values to return.'),
            'sort?': type("'count' | 'alpha'").describe(
              'Whether to order the returned values by their count or alphabetically.',
            ),
            'query?': type('string').describe(
              'Restrict the returned facet values to those matching this string.',
            ),
          }).describe('A facet to compute alongside the hits.'),
        ),
      ).or(
        type({
          field: type('string').describe('The dotted path of the field to facet on.'),
          type: type('string').describe(
            'Count the documents falling in each of the requested `ranges`.',
          ),
          'ranges?': type(
            type({
              'key?': type('string').describe('A key identifying the range in the result.'),
              'from?': type(type('string').describe("The range's inclusive lower bound.")).or(
                type('number').describe("The range's inclusive lower bound."),
              ),
              'to?': type(type('string').describe("The range's exclusive upper bound.")).or(
                type('number').describe("The range's exclusive upper bound."),
              ),
            }).describe('A range to count the documents of.'),
          )
            .array()
            .describe('The ranges to count the documents of.'),
        }).describe('A facet to compute alongside the hits.'),
      ),
    ).or(
      type({
        field: type('string').describe('The dotted path of the field to facet on.'),
        type: type('string').describe(
          "Aggregate the field's values, such as its minimum and maximum, over the\nmatching documents.",
        ),
      }).describe('A facet to compute alongside the hits.'),
    ),
  )
    .array()
    .describe(
      'The facets to compute alongside the hits. A string is shorthand for a `value` facet on that field.',
    ),
  'disjunctive_facets?': type('boolean').describe(
    'Whether to compute each facet ignoring the filter on that same field, so a storefront keeps showing sibling values of an active filter.',
  ),
  'highlight?': type(
    type('boolean').describe(
      "Whether to highlight the matched terms in every field the query searches on. It's applied only when the query includes a free-text `q`.",
    ),
  ).or(SearchHighlightOptionsSchema),
  'distinct?': type('string').describe('Return at most one hit per distinct value of this field.'),
  'min_score?': type('number').describe('Discard the hits scoring below this threshold.'),
  'include_score?': type('boolean').describe("Whether to return each hit's relevance score."),
  'locales?': type(type('string').describe('A locale in BCP 47 format.'))
    .array()
    .describe(
      'A query-time language hint, such as `["en"]`, for engines that analyze per language. A provider that can\'t honor it rejects the query rather than silently matching differently.',
    ),
  'vector?': SearchVectorOptionsSchema,
  'count?': type("'estimated' | 'exact' | 'none'").describe(
    'How the total number of matching documents is computed. `"exact"` may be\nrejected or slow depending on the provider.',
  ),
})
  .describe('The options changing how a search query is matched, scored, and aggregated.')
  .configure({ ref: 'SearchOptions' })

export type SearchOptions = typeof SearchOptionsSchema.infer

export const SearchPaginationSchema = type({
  'skip?': type('number').describe(
    "The number of documents to skip before the returned hits. It's mutually exclusive with `cursor`.",
  ),
  'take?': type('number').describe('The maximum number of hits to return.'),
  'order?': type({}).describe(
    "The fields to sort the hits by, keyed by each field's dotted path. The reserved `_score` key sorts by relevance.",
  ),
  'cursor?': type('string').describe(
    "An opaque provider cursor, as returned in a previous result's `metadata.next_cursor`. It's mutually exclusive with `skip`.",
  ),
})
  .describe("How a search query's results are paginated and sorted.")
  .configure({ ref: 'SearchPagination' })

export type SearchPagination = typeof SearchPaginationSchema.infer

export const SearchResultMetadataSchema = type({
  skip: type('number').describe('The number of documents skipped before the returned hits.'),
  take: type('number').describe('The maximum number of hits returned.'),
  count: type('number').describe(
    "The total number of matching documents. Most providers only estimate it, and it's `null` when the query sets its `count` strategy to `none`.",
  ),
  'next_cursor?': type('string').describe(
    "The cursor to pass in the next query's pagination to retrieve the next page, on providers that paginate with cursors.",
  ),
  'query?': type('string').describe('The free-text query that the result was computed for.'),
  'processing_time_ms?': type('number').describe(
    'How long the search engine took to run the query, in milliseconds.',
  ),
})
  .describe('The pagination and timing details of a search result.')
  .configure({ ref: 'SearchResultMetadata' })

export type SearchResultMetadata = typeof SearchResultMetadataSchema.infer

export const StoreAcceptOrderTransferSchema = type({
  token: type('string').describe(
    "The order transfer's token issued when the transfer was requested.",
  ),
})
  .describe('The details of accepting the order transfer.')
  .configure({ ref: 'StoreAcceptOrderTransfer' })

export type StoreAcceptOrderTransfer = typeof StoreAcceptOrderTransferSchema.infer

export const StoreAddCartShippingMethodsBaseSchema = type({
  option_id: type('string').describe('The ID of the shipping option to add to the cart.'),
  'data?': type({}).describe(
    'Any additional data relevant for the third-party fulfillment provider to process the shipment.',
  ),
})
  .describe("The shipping method's details.")
  .configure({ ref: 'StoreAddCartShippingMethodsBase' })

export type StoreAddCartShippingMethodsBase = typeof StoreAddCartShippingMethodsBaseSchema.infer

export const StoreAddGiftCardToCartSchema = type({
  code: type('string').describe("The gift card's code."),
})
  .describe('The details to add a gift card to the cart.')
  .configure({ ref: 'StoreAddGiftCardToCart' })

export type StoreAddGiftCardToCart = typeof StoreAddGiftCardToCartSchema.infer

export const StoreAddStoreCreditsToCartSchema = type({
  amount: type('number').describe('The amount of store credits to add to the cart.'),
})
  .describe('The details to add store credits to the cart.')
  .configure({ ref: 'StoreAddStoreCreditsToCart' })

export type StoreAddStoreCreditsToCart = typeof StoreAddStoreCreditsToCartSchema.infer

export const StoreCalculatedPriceSchema = type({
  id: type('string').describe('The ID of the price set from which the price was selected.'),
  'is_calculated_price_price_list?': type('boolean').describe(
    'Whether the calculated price belongs to a price list.',
  ),
  'is_calculated_price_tax_inclusive?': type('boolean').describe(
    'Whether the calculated price is tax inclusive.',
  ),
  calculated_amount: type('number').describe(
    "The amount of the calculated price, or `null` if there isn't a calculated price. This is the amount shown to the customer.",
  ),
  'calculated_amount_with_tax?': type('number').describe(
    'The `calculated_amount` with taxes applied.',
  ),
  'calculated_amount_without_tax?': type('number').describe(
    'The `calculated_amount` without taxes applied.',
  ),
  'is_original_price_price_list?': type('boolean').describe(
    'Whether the original price belongs to a price list.',
  ),
  'is_original_price_tax_inclusive?': type('boolean').describe(
    'Whether the original price is tax inclusive.',
  ),
  original_amount: type('number').describe(
    "The amount of the original price, or `null` if there isn't an original price. This amount is useful to compare with the `calculated_amount`, such as to check for discounted value.",
  ),
  currency_code: type('string').describe(
    "The currency code of the calculated price, or `null` if there isn't a calculated price.",
  ),
  'calculated_price?': type({
    id: type('string').describe('The ID of the price.'),
    price_list_id: type('string').describe('The ID of the associated price list.'),
    price_list_type: type('string').describe(
      "The price list's type. For example, `sale` or `override`.",
    ),
    min_quantity: type('number').describe(
      'The minimum quantity required in the cart for the price to apply.',
    ),
    max_quantity: type('number').describe(
      'The maximum quantity required in the cart for the price to apply.',
    ),
  }).describe("The calculated price's details."),
  'original_price?': type({
    id: type('string').describe('The ID of the price.'),
    price_list_id: type('string').describe('The ID of the associated price list.'),
    price_list_type: type('string').describe(
      "The price list's type. For example, `sale` or `override`.",
    ),
    min_quantity: type('number').describe(
      'The minimum quantity required in the cart for the price to apply.',
    ),
    max_quantity: type('number').describe(
      'The maximum quantity required in the cart for the price to apply.',
    ),
  }).describe("The origin price's details."),
  original_amount_with_tax: type('number').describe('The original amount with taxes applied.'),
  original_amount_without_tax: type('number').describe('The original amount without taxes.'),
})
  .describe("The shipping option's calculated price.")
  .configure({ ref: 'StoreCalculatedPrice' })

export type StoreCalculatedPrice = typeof StoreCalculatedPriceSchema.infer

export const StoreRegionSchema = type({
  id: type('string').describe("The region's ID."),
  name: type('string').describe("The region's name."),
  currency_code: type('string').describe("The region's currency code."),
  'automatic_taxes?': type('boolean').describe(
    'Whether taxes are calculated automatically during checkout for carts that belong to this region.',
  ),
  'countries?': type(BaseRegionCountrySchema).array().describe("The region's countries."),
  'payment_providers?': type(AdminPaymentProviderSchema)
    .array()
    .describe("The region's payment providers."),
  'metadata?': type({}).describe("The region's metadata, can hold custom key-value pairs."),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the region was created.'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the region was updated.'),
})
  .describe("The region's details.")
  .configure({ ref: 'StoreRegion' })

export type StoreRegion = typeof StoreRegionSchema.infer

export const StoreCartAddressSchema = type({
  id: type('string').describe("The address's ID."),
  'customer_id?': type('string').describe('The ID of the customer the address belongs to.'),
  'first_name?': type('string').describe("The address's first name."),
  'last_name?': type('string').describe("The address's last name."),
  'phone?': type('string').describe("The address's phone."),
  'company?': type('string').describe("The address's company."),
  'address_1?': type('string').describe("The address's first line."),
  'address_2?': type('string').describe("The address's second line."),
  'city?': type('string').describe("The address's city."),
  'country_code?': type('string').describe("The address's country code."),
  'province?': type('string').describe("The address's lower-case ISO 3166-2 province code."),
  'postal_code?': type('string').describe("The address's postal code."),
  'metadata?': type({}).describe("The address's metadata, can hold custom key-value pairs."),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the address was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the address was updated.'),
})
  .describe("The address's details.")
  .configure({ ref: 'StoreCartAddress' })

export type StoreCartAddress = typeof StoreCartAddressSchema.infer

export const StoreProductTypeSchema = type({
  id: type('string').describe("The product type's ID."),
  'metadata?': type({}).describe("The product type's metadata, can hold custom key-value pairs."),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the product type was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the product type was updated.'),
  'deleted_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the product type was deleted.'),
  value: type('string').describe("The type's value."),
  'external_id?': type('string').describe(
    "The type's external ID used to link it with external systems.",
  ),
})
  .describe("The product type's details.")
  .configure({ ref: 'StoreProductType' })

export type StoreProductType = typeof StoreProductTypeSchema.infer

export const StoreProductOptionValueSchema = type({
  id: type('string').describe("The value's ID."),
  value: type('string').describe('The value.'),
  'option?': type({}),
  'option_id?': type('string').describe('The ID of the option this value belongs to.'),
  'metadata?': type({}).describe("The value's metadata, can hold custom key-value pairs."),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the value was created.'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the value was updated.'),
  'deleted_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the value was deleted.'),
  'rank?': type('number').describe('The rank of the value among other option values.'),
})
  .describe("The product option value's details.")
  .configure({ ref: 'StoreProductOptionValue' })

export type StoreProductOptionValue = typeof StoreProductOptionValueSchema.infer

export const StoreProductOptionSchema = type({
  id: type('string').describe("The option's ID."),
  title: type('string').describe("The option's title."),
  'product?': type({}),
  'values?': type(StoreProductOptionValueSchema).array().describe("The option's values."),
  'metadata?': type({}).describe("The option's metadata, can hold custom key-value pairs."),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the product option was created.'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the product option was updated.'),
  'deleted_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the product option was deleted.'),
  'products?': type(BaseProductSchema).array().describe('The products that use the option.'),
  is_exclusive: type('boolean').describe('Whether the option is exclusive to a product.'),
})
  .describe("The product option's details.")
  .configure({ ref: 'StoreProductOption' })

export type StoreProductOption = typeof StoreProductOptionSchema.infer

export const StoreProductVariantSchema = type({
  options: type(StoreProductOptionValueSchema).array().describe("The variant's options."),
  'product?': type({}),
  length: type('number').describe("The variant's length."),
  title: type('string').describe("The variant's title."),
  'metadata?': type({}).describe("The variant's metadata, can hold custom key-value pairs."),
  id: type('string').describe("The variant's ID."),
  width: type('number').describe("The variant's width."),
  weight: type('number').describe("The variant's weight."),
  height: type('number').describe("The variant's height."),
  origin_country: type('string').describe("The variant's origin country."),
  hs_code: type('string').describe("The variant's HS code."),
  mid_code: type('string').describe("The variant's MID code."),
  material: type('string').describe("The variant's material."),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the variant was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the variant was updated.'),
  deleted_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the variant was deleted.'),
  'product_id?': type('string').describe('The ID of the product this variant belongs to.'),
  sku: type('string').describe("The variant's SKU."),
  barcode: type('string').describe("The variant's barcode."),
  ean: type('string').describe("The variant's EAN."),
  upc: type('string').describe("The variant's UPC."),
  allow_backorder: type('boolean').describe(
    "Whether the variant can be ordered even if it's not in stock.",
  ),
  manage_inventory: type('boolean').describe(
    "Whether Medusa manages the variant's inventory. If disabled, the variant is always considered in stock.",
  ),
  'inventory_quantity?': type('number').describe(
    "The variant's inventory quantity. This property is only available if you pass `+variants.inventory_quantity` in the `fields` query parameter.",
  ),
  'variant_rank?': type('number').describe("The variant's rank among its siblings."),
  'calculated_price?': BaseCalculatedPriceSetSchema,
  thumbnail: type('string').describe("The variant's thumbnail."),
  'images?': type(BaseProductImageSchema).array().describe("The variant's images."),
})
  .describe("The variant's details.")
  .configure({ ref: 'StoreProductVariant' })

export type StoreProductVariant = typeof StoreProductVariantSchema.infer

export const StoreCollectionSchema = type({
  id: type('string').describe("The collection's ID."),
  title: type('string').describe("The collection's title."),
  handle: type('string').describe("The collection's handle."),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the collection was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the collection was updated.'),
  deleted_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the collection was deleted.'),
  'products?': type(type({})).array().describe("The collection's products."),
  metadata: type({}).describe("The collection's metadata, can hold custom key-value pairs."),
  'external_id?': type('string').describe(
    "The collection's external ID used to link it with external systems.",
  ),
})
  .describe("The collection's details.")
  .configure({ ref: 'StoreCollection' })

export type StoreCollection = typeof StoreCollectionSchema.infer

export const StoreProductTagSchema = type({
  id: type('string').describe("The tag's ID."),
  value: type('string').describe("The tag's value."),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the tag was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the tag was updated.'),
  'deleted_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the tag was deleted.'),
  'metadata?': type({}).describe("The tag's metadata, can hold custom key-value pairs."),
  'external_id?': type('string').describe(
    "The tag's external ID used to link it with external systems.",
  ),
})
  .describe("The tag's details.")
  .configure({ ref: 'StoreProductTag' })

export type StoreProductTag = typeof StoreProductTagSchema.infer

export const StoreProductImageSchema = type({
  id: type('string').describe("The image's ID."),
  url: type('string').describe("The image's URL."),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the image was created.'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the image was updated.'),
  'deleted_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the image was deleted.'),
  'metadata?': type({}).describe("The image's metadata, can hold custom key-value pairs."),
  rank: type('number').describe("The image's rank among its sibling images"),
})
  .describe("The image's details.")
  .configure({ ref: 'StoreProductImage' })

export type StoreProductImage = typeof StoreProductImageSchema.infer

export const StoreProductSchema = type({
  'categories?': type(type({})).array().describe("The product's categories."),
  'type?': StoreProductTypeSchema,
  length: type('number').describe("The product's length."),
  title: type('string').describe("The product's title."),
  status: type("'draft' | 'proposed' | 'published' | 'rejected'").describe("The product's status."),
  options: type(StoreProductOptionSchema).array().describe("The product's options."),
  description: type('string').describe("The product's description."),
  id: type('string').describe("The product's ID."),
  'metadata?': type({}).describe("The product's metadata, can hold custom key-value pairs."),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the product was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the product was updated.'),
  variants: type(StoreProductVariantSchema).array().describe("The product's variants."),
  handle: type('string').describe("The product's handle."),
  subtitle: type('string').describe("The product's subtitle."),
  is_giftcard: type('boolean').describe('Whether the product is a gift card.'),
  thumbnail: type('string').describe("The product's thumbnail URL."),
  width: type('number').describe("The product's width."),
  weight: type('number').describe("The product's weight."),
  height: type('number').describe("The product's height."),
  origin_country: type('string').describe("The product's origin country."),
  hs_code: type('string').describe("The product's HS code."),
  mid_code: type('string').describe("The product's MID code."),
  material: type('string').describe("The product's material."),
  'collection?': StoreCollectionSchema,
  collection_id: type('string').describe('The ID of the collection that the product belongs to.'),
  type_id: type('string').describe("The ID of the product's type."),
  'tags?': type(StoreProductTagSchema).array().describe("The product's tags."),
  images: type(StoreProductImageSchema).array().describe("The product's images."),
  discountable: type('boolean').describe('Whether the product can be discounted.'),
  external_id: type('string').describe('The ID of the product in an external service or system.'),
  deleted_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the product was deleted.'),
})
  .describe("The product's details.")
  .configure({ ref: 'StoreProduct' })

export type StoreProduct = typeof StoreProductSchema.infer

export const StoreCartLineItemSchema = type({
  id: type('string').describe("The item's ID."),
  title: type('string').describe("The item's title."),
  'subtitle?': type('string').describe("The item's subtitle."),
  'thumbnail?': type('string').describe("The item's thumbnail URL."),
  quantity: type('number').describe("The item's quantity."),
  'product?': StoreProductSchema,
  'product_id?': type('string').describe('The ID of the associated product.'),
  'product_title?': type('string').describe("The item's product title."),
  'product_description?': type('string').describe("The item's product description."),
  'product_subtitle?': type('string').describe("The item's product subtitle."),
  'product_type?': type('string').describe("The ID of the associated product's type."),
  'product_collection?': type('string').describe("The ID of the associated product's collection."),
  'product_handle?': type('string').describe("The item's product handle."),
  'variant?': StoreProductVariantSchema,
  'variant_id?': type('string').describe('The ID of the associated product variant.'),
  'variant_sku?': type('string').describe("The item's variant SKU."),
  'variant_barcode?': type('string').describe("The item's variant barcode."),
  'variant_title?': type('string').describe("The item's variant title."),
  'variant_option_values?': type({}).describe(
    "The associated variant's value for the product's options.",
  ),
  requires_shipping: type('boolean').describe('Whether the item requires shipping.'),
  is_discountable: type('boolean').describe('Whether the item is discountable.'),
  is_tax_inclusive: type('boolean').describe("Whether the item's price includes taxes."),
  'compare_at_unit_price?': type('number').describe(
    'The original price of the item before a promotion or sale.',
  ),
  unit_price: type('number').describe('The price of a single quantity of the item.'),
  'tax_lines?': type(
    type(BaseLineItemTaxLineSchema)
      .and(
        type({
          item: type({}).describe('The details of the item that the tax line belongs to.'),
        }).describe("The tax line's details."),
      )
      .describe("The tax line's details"),
  )
    .array()
    .describe("The item's tax lines."),
  'adjustments?': type(
    type(BaseLineItemAdjustmentSchema)
      .and(
        type({
          item: type({}).describe('The details of the item that the adjustment belongs to.'),
        }).describe("The adjustment's details."),
      )
      .describe("The adjustment's details."),
  )
    .array()
    .describe("The item's adjustments."),
  cart: type({}),
  cart_id: type('string').describe('The ID of the cart that the line item belongs to.'),
  'metadata?': type({}).describe("The item's metadata, can hold custom key-value pairs."),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the item was created.'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the item was updated.'),
  'deleted_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the item was deleted.'),
  'original_total?': type('number').describe(
    "The line item's original total before discounts, including taxes. This field is only available if you expand the `items.*` relation. Learn more in the [Cart Totals](https://docs.medusajs.com/resources/storefront-development/cart/totals#retrieve-and-show-cart-item-totals) guide.",
  ),
  'original_subtotal?': type('number').describe(
    "The line item's original subtotal before discounts, excluding taxes. This field is only available if you expand the `items.*` relation. Learn more in the [Cart Totals](https://docs.medusajs.com/resources/storefront-development/cart/totals#retrieve-and-show-cart-item-totals) guide.",
  ),
  'original_tax_total?': type('number').describe(
    "The line item's original tax total before discounts. This field is only available if you expand the `items.*` relation. Learn more in the [Cart Totals](https://docs.medusajs.com/resources/storefront-development/cart/totals#retrieve-and-show-cart-item-totals) guide.",
  ),
  'item_total?': type('number').describe(
    "The line item's total after discounts, including taxes. This field is only available if you expand the `items.*` relation. Learn more in the [Cart Totals](https://docs.medusajs.com/resources/storefront-development/cart/totals#retrieve-and-show-cart-item-totals) guide.",
  ),
  'item_subtotal?': type('number').describe(
    "The line item's subtotal before discounts, excluding taxes. This field is only available if you expand the `items.*` relation. Learn more in the [Cart Totals](https://docs.medusajs.com/resources/storefront-development/cart/totals#retrieve-and-show-cart-item-totals) guide.",
  ),
  'item_tax_total?': type('number').describe(
    "The line item's tax total after discounts. This field is only available if you expand the `items.*` relation. Learn more in the [Cart Totals](https://docs.medusajs.com/resources/storefront-development/cart/totals#retrieve-and-show-cart-item-totals) guide.",
  ),
  'total?': type('number').describe(
    "The line item's total after discounts, including taxes. This field is only available if you expand the `items.*` relation. Learn more in the [Cart Totals](https://docs.medusajs.com/resources/storefront-development/cart/totals#retrieve-and-show-cart-item-totals) guide.",
  ),
  'subtotal?': type('number').describe(
    "The line item's subtotal before discounts, excluding taxes. This field is only available if you expand the `items.*` relation. Learn more in the [Cart Totals](https://docs.medusajs.com/resources/storefront-development/cart/totals#retrieve-and-show-cart-item-totals) guide.",
  ),
  'tax_total?': type('number').describe(
    "The line item's tax total after discounts. This field is only available if you expand the `items.*` relation. Learn more in the [Cart Totals](https://docs.medusajs.com/resources/storefront-development/cart/totals#retrieve-and-show-cart-item-totals) guide.",
  ),
  'discount_total?': type('number').describe(
    'The total amount of discounts applied to the line item, including the tax portion of discounts. This field is only available if you expand the `items.*` relation. Learn more in the [Cart Totals](https://docs.medusajs.com/resources/storefront-development/cart/totals#retrieve-and-show-cart-item-totals) guide.',
  ),
  'discount_tax_total?': type('number').describe(
    "The total amount of discounts applied to the line item's tax. Represents the tax portion of discounts. This field is only available if you expand the `items.*` relation. Learn more in the [Cart Totals](https://docs.medusajs.com/resources/storefront-development/cart/totals#retrieve-and-show-cart-item-totals) guide.",
  ),
})
  .describe("The item's details.")
  .configure({ ref: 'StoreCartLineItem' })

export type StoreCartLineItem = typeof StoreCartLineItemSchema.infer

export const StoreCartShippingMethodSchema = type({
  id: type('string').describe("The shipping method's ID."),
  cart_id: type('string').describe('The ID of the cart this shipping method belongs to.'),
  name: type('string').describe("The shipping method's name."),
  'description?': type('string').describe("The shipping method's description."),
  amount: type('number').describe("The shipping method's amount."),
  is_tax_inclusive: type('boolean').describe(
    "Whether the shipping method's amount is tax inclusive.",
  ),
  'shipping_option_id?': type('string').describe(
    'The ID of the shipping option this method was created from.',
  ),
  'data?': type({}).describe(
    "The shipping method's data, useful for fulfillment handling by third-party services.",
  ),
  'metadata?': type({}).describe(
    "The shipping method's metadata, can hold custom key-value pairs.",
  ),
  'tax_lines?': type(
    type(BaseShippingMethodTaxLineSchema)
      .and(
        type({
          shipping_method: type({}).describe(
            'The details of the method that the tax line belongs to.',
          ),
        }).describe("The tax line's details."),
      )
      .describe("The tax line's details."),
  )
    .array()
    .describe("The shipping method's tax lines."),
  'adjustments?': type(
    type(BaseShippingMethodAdjustmentSchema)
      .and(
        type({
          shipping_method: type({}).describe(
            'The details of the method that the adjustment belongs to.',
          ),
        }).describe("The adjustment's details."),
      )
      .describe("The adjustment's details."),
  )
    .array()
    .describe("The shipping method's adjustments, such as applied promotions."),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the shipping method was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the shipping method was updated.'),
  'original_total?': type('number').describe(
    "The shipping method's original total before discounts, including taxes. This field is only available if you expand the `shipping_methods.*` relation. Learn more in the [Cart Totals](https://docs.medusajs.com/resources/storefront-development/cart/totals#retrieve-and-show-shipping-method-totals) guide.",
  ),
  'original_subtotal?': type('number').describe(
    "The shipping method's original subtotal before discounts, excluding taxes. This field is only available if you expand the `shipping_methods.*` relation. Learn more in the [Cart Totals](https://docs.medusajs.com/resources/storefront-development/cart/totals#retrieve-and-show-shipping-method-totals) guide.",
  ),
  'original_tax_total?': type('number').describe(
    "The shipping method's original tax total before discounts. This field is only available if you expand the `shipping_methods.*` relation. Learn more in the [Cart Totals](https://docs.medusajs.com/resources/storefront-development/cart/totals#retrieve-and-show-shipping-method-totals) guide.",
  ),
  'total?': type('number').describe(
    "The shipping method's total after discounts, including taxes. This field is only available if you expand the `shipping_methods.*` relation. Learn more in the [Cart Totals](https://docs.medusajs.com/resources/storefront-development/cart/totals#retrieve-and-show-shipping-method-totals) guide.",
  ),
  'subtotal?': type('number').describe(
    "The shipping method's subtotal before discounts, excluding taxes. This field is only available if you expand the `shipping_methods.*` relation. Learn more in the [Cart Totals](https://docs.medusajs.com/resources/storefront-development/cart/totals#retrieve-and-show-shipping-method-totals) guide.",
  ),
  'tax_total?': type('number').describe(
    "The shipping method's tax total after discounts. This field is only available if you expand the `shipping_methods.*` relation. Learn more in the [Cart Totals](https://docs.medusajs.com/resources/storefront-development/cart/totals#retrieve-and-show-shipping-method-totals) guide.",
  ),
  'discount_total?': type('number').describe(
    'The total amount of discounts applied to the shipping method, including the tax portion of discounts. This field is only available if you expand the `shipping_methods.*` relation. Learn more in the [Cart Totals](https://docs.medusajs.com/resources/storefront-development/cart/totals#retrieve-and-show-shipping-method-totals) guide.',
  ),
  'discount_tax_total?': type('number').describe(
    "The total amount of discounts applied to the shipping method's tax. Represents the tax portion of discounts. This field is only available if you expand the `shipping_methods.*` relation. Learn more in the [Cart Totals](https://docs.medusajs.com/resources/storefront-development/cart/totals#retrieve-and-show-shipping-method-totals) guide.",
  ),
})
  .describe("A cart's shipping method.")
  .configure({ ref: 'StoreCartShippingMethod' })

export type StoreCartShippingMethod = typeof StoreCartShippingMethodSchema.infer

export const StorePaymentProviderSchema = type({
  id: type('string').describe("The payment provider's ID."),
})
  .describe("The payment provider's details")
  .configure({ ref: 'StorePaymentProvider' })

export type StorePaymentProvider = typeof StorePaymentProviderSchema.infer

export const StorePaymentSessionSchema = type({
  id: type('string').describe("The payment session's ID."),
  amount: type('number').describe("The payment session's amount."),
  currency_code: type('string').describe("The payment session's currency code."),
  provider_id: type('string').describe('The ID of the payment provider processing this session.'),
  data: type({}).describe(
    "The payment session's data, useful for the payment provider processing the payment.",
  ),
  'context?': type({}).describe("The context around the payment, such as the customer's details."),
  status: type(
    "'authorized' | 'captured' | 'canceled' | 'pending' | 'requires_more' | 'error'",
  ).describe("The payment session's status."),
  'authorized_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the payment session was authorized.'),
  'payment_collection?': type({}),
  'payment?': BasePaymentSchema,
})
  .describe("The payment session's details.")
  .configure({ ref: 'StorePaymentSession' })

export type StorePaymentSession = typeof StorePaymentSessionSchema.infer

export const StorePaymentCollectionSchema = type({
  id: type('string').describe("The payment collection's ID."),
  currency_code: type('string').describe("The payment collection's currency code."),
  amount: type('number').describe('The total amount to be paid.'),
  'authorized_amount?': type('number').describe(
    "The total authorized amount of the collection's payments.",
  ),
  'captured_amount?': type('number').describe(
    "The total captured amount of the collection's payments.",
  ),
  'refunded_amount?': type('number').describe(
    "The total refunded amount of the collection's payments.",
  ),
  'completed_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the payment collection was completed.'),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the payment collection was created.'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the payment collection was updated.'),
  'metadata?': type({}).describe(
    "The payment collection's metadata, can hold custom key-value pairs.",
  ),
  status: type(
    "'canceled' | 'not_paid' | 'awaiting' | 'authorized' | 'partially_authorized'",
  ).describe("The payment collection's status."),
  payment_providers: type(StorePaymentProviderSchema)
    .array()
    .describe("The payment provider used to process the collection's payments and sessions."),
  'payment_sessions?': type(StorePaymentSessionSchema)
    .array()
    .describe("The payment collection's payment sessions."),
  'payments?': type(BasePaymentSchema).array().describe("The payment collection's payments."),
})
  .describe("The payment collection's details.")
  .configure({ ref: 'StorePaymentCollection' })

export type StorePaymentCollection = typeof StorePaymentCollectionSchema.infer

export const StoreCartPromotionSchema = type({
  id: type('string').describe("The promotion's ID."),
  'code?': type('string').describe("The promotion's code."),
  'is_automatic?': type('boolean').describe("The promotion's is automatic."),
  'application_method?': type({
    value: type('string').describe("The application method's value."),
    type: type("'fixed' | 'percentage'").describe("The application method's type."),
    currency_code: type('string').describe("The application method's currency code."),
  }).describe("The promotion's application method."),
})
  .describe("The promotion's promotions.")
  .configure({ ref: 'StoreCartPromotion' })

export type StoreCartPromotion = typeof StoreCartPromotionSchema.infer

export const StoreCartSchema = type({
  id: type('string').describe("The cart's ID."),
  'region?': StoreRegionSchema,
  'region_id?': type('string').describe('The ID of the region the cart belongs to.'),
  'customer_id?': type('string').describe('The ID of the customer the cart belongs to.'),
  'sales_channel_id?': type('string').describe(
    "The ID of the cart's sales channel. The created order is associated with the same sales channel.\n\nA product's availability in a sales channel only filters the products you retrieve. Medusa doesn't reject a variant added to the cart when its product isn't available in the cart's sales channel. Refer to the guide in the external documentation to learn how to enforce that validation.\n",
  ),
  'email?': type('string.email').describe('The email of the customer the cart belongs to.'),
  currency_code: type('string').describe("The cart's currency code."),
  'shipping_address?': StoreCartAddressSchema,
  'billing_address?': StoreCartAddressSchema,
  'items?': type(StoreCartLineItemSchema).array().describe("The cart's items."),
  'shipping_methods?': type(StoreCartShippingMethodSchema)
    .array()
    .describe("The cart's shipping methods."),
  'payment_collection?': StorePaymentCollectionSchema,
  'metadata?': type({}).describe("The cart's metadata, can hold custom key-value pairs."),
  'created_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the cart was created.'),
  'updated_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the cart was updated.'),
  original_item_total: type('number').describe(
    "The sum of all line items' original totals before discounts, including taxes.",
  ),
  original_item_subtotal: type('number').describe(
    "The sum of all line items' original subtotals before discounts, excluding taxes.",
  ),
  original_item_tax_total: type('number').describe(
    "The sum of all line items' original tax totals before discounts.",
  ),
  item_total: type('number').describe(
    "The sum of all line items' totals after discounts, including taxes.",
  ),
  item_subtotal: type('number').describe(
    "The sum of all line items' subtotals before discounts, excluding taxes.",
  ),
  item_tax_total: type('number').describe("The sum of all line items' tax totals after discounts."),
  original_total: type('number').describe(
    "The cart's total before discounts, including taxes. Calculated as the sum of `original_item_total` and `original_shipping_total`.",
  ),
  original_subtotal: type('number').describe(
    "The cart's subtotal before discounts, excluding taxes. Calculated as the sum of `original_item_subtotal` and `original_shipping_subtotal`.",
  ),
  original_tax_total: type('number').describe(
    "The cart's tax total before discounts. Calculated as the sum of `original_item_tax_total` and `original_shipping_tax_total`.",
  ),
  total: type('number').describe(
    "The cart's final total after discounts and credit lines, including taxes.",
  ),
  subtotal: type('number').describe(
    "The cart's subtotal before discounts, excluding taxes. Calculated as the sum of `item_subtotal` and `shipping_subtotal`.",
  ),
  tax_total: type('number').describe(
    "The cart's tax total after discounts. Calculated as the sum of `item_tax_total` and `shipping_tax_total`.",
  ),
  discount_total: type('number').describe(
    'The total amount of discounts applied to the cart, including the tax portion of discounts.',
  ),
  discount_tax_total: type('number').describe(
    "The total amount of discounts applied to the cart's tax. Represents the tax portion of discounts.",
  ),
  gift_card_total: type('number').describe('The total gift card amount applied on the cart.'),
  gift_card_tax_total: type('number').describe('The total taxes applied on the gift card amount.'),
  shipping_total: type('number').describe(
    "The sum of all shipping methods' totals after discounts, including taxes.",
  ),
  shipping_subtotal: type('number').describe(
    "The sum of all shipping methods' subtotals before discounts, excluding taxes.",
  ),
  shipping_tax_total: type('number').describe(
    "The sum of all shipping methods' tax totals after discounts.",
  ),
  original_shipping_total: type('number').describe(
    "The sum of all shipping methods' original totals before discounts, including taxes.",
  ),
  original_shipping_subtotal: type('number').describe(
    "The sum of all shipping methods' original subtotals before discounts, excluding taxes.",
  ),
  original_shipping_tax_total: type('number').describe(
    "The sum of all shipping methods' original tax totals before discounts.",
  ),
  promotions: type(StoreCartPromotionSchema).array().describe("The cart's promotions."),
  'completed_at?': type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the cart was completed.'),
})
  .describe("The cart's details.")
  .configure({ ref: 'StoreCart' })

export type StoreCart = typeof StoreCartSchema.infer

export const StoreCartAddPromotionSchema = type({
  promo_codes: type(type('string').describe('A promotion code.'))
    .array()
    .describe('Promotion codes to add to the cart.'),
})
  .describe("The promotion's details.")
  .configure({ ref: 'StoreCartAddPromotion' })

export type StoreCartAddPromotion = typeof StoreCartAddPromotionSchema.infer

export const StoreCartRemovePromotionSchema = type({
  promo_codes: type(type('string').describe('A promotion code to remove from the cart.'))
    .array()
    .describe('The promotion code to remove from the cart.'),
})
  .describe('The promotion code to remove from the cart.')
  .configure({ ref: 'StoreCartRemovePromotion' })

export type StoreCartRemovePromotion = typeof StoreCartRemovePromotionSchema.infer

export const StoreCartResponseSchema = type({ cart: StoreCartSchema })
  .describe("The cart's details.")
  .configure({ ref: 'StoreCartResponse' })

export type StoreCartResponse = typeof StoreCartResponseSchema.infer

export const StorePriceRuleSchema = type({
  id: type('string').describe("The price rule's ID."),
  attribute: type('string').describe("The price rule's attribute."),
  operator: type("'gt' | 'lt' | 'eq' | 'lte' | 'gte'").describe("The price rule's operator."),
  value: type('string').describe("The price rule's value."),
})
  .describe("The price rule's details.")
  .configure({ ref: 'StorePriceRule' })

export type StorePriceRule = typeof StorePriceRuleSchema.infer

export const StorePriceSchema = type({
  id: type('string').describe("The price's ID."),
  currency_code: type('string').describe("The price's ISO 2 currency code."),
  amount: type('number').describe("The price's amount."),
  min_quantity: type('number').describe(
    'The minimum quantity required in the cart for the price to apply.',
  ),
  max_quantity: type('number').describe(
    'The maximum quantity required in the cart for the price to apply.',
  ),
  'price_rules?': type(StorePriceRuleSchema).array().describe("The price's rules."),
})
  .describe("The price's details.")
  .configure({ ref: 'StorePrice' })

export type StorePrice = typeof StorePriceSchema.infer

export const StoreCartShippingOptionSchema = type({
  id: type('string').describe("The shipping option's ID."),
  name: type('string').describe("The shipping option's name."),
  price_type: type("'flat' | 'calculated'").describe(
    "The shipping option's price type. If it's `flat`, the price is fixed and is set in the `prices` property. If it's `calculated`, the price is calculated on checkout by the associated fulfillment provider.",
  ),
  service_zone_id: type('string').describe(
    'The ID of the service zone the shipping option belongs to.',
  ),
  provider_id: type('string').describe('The ID of the fulfillment provider handling this option.'),
  provider: type({
    id: type('string').describe("The provider's ID."),
    is_enabled: type('boolean').describe('Whether the provider is enabled.'),
  }).describe("The fulfillment provider's details."),
  type: type({
    id: type('string').describe("The type's ID."),
    label: type('string').describe("The type's label."),
    description: type('string').describe("The type's description."),
    code: type('string').describe("The type's code."),
  }).describe("The shipping option type's details."),
  shipping_profile_id: type('string').describe('The ID of the associated shipping profile.'),
  amount: type('number').describe(
    "The shipping option's amount for the cart. For a shipping option whose `price_type` is `calculated`, this amount is computed on the fly by the fulfillment provider against the cart.",
  ),
  data: type({}).describe(
    "The shipping option's data, useful for the provider handling fulfillment.",
  ),
  prices: type(StorePriceSchema).array().describe("The shipping option's prices."),
  calculated_price: StoreCalculatedPriceSchema,
  insufficient_inventory: type('boolean').describe(
    "Whether the shipping option's location doesn't have sufficient quantity for any of the cart's items.",
  ),
})
  .describe("The shipping option's details.")
  .configure({ ref: 'StoreCartShippingOption' })

export type StoreCartShippingOption = typeof StoreCartShippingOptionSchema.infer

export const StoreClaimStoreCreditAccountParamsSchema = type({
  code: type('string').describe("The store credit account's code."),
})
  .describe('The parameters required to claim a store credit account.')
  .configure({ ref: 'StoreClaimStoreCreditAccountParams' })

export type StoreClaimStoreCreditAccountParams =
  typeof StoreClaimStoreCreditAccountParamsSchema.infer

export const StoreStoreCreditAccountSchema = type({
  customer: StoreCustomerSchema,
  id: type('string').describe("The store credit account's ID."),
  'customer_id?': type('string').describe(
    'The ID of the customer that the store credit account belongs to.',
  ),
  currency_code: type('string').describe("The store credit account's currency code."),
  credits: type('number').describe("The account's credits."),
  debits: type('number').describe("The account's debits."),
  balance: type('number').describe("The store credit account's balance."),
  metadata: type({}).describe(
    "The store credit account's metadata, can hold custom key-value pairs.",
  ),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the store credit account was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the store credit account was updated.'),
  'code?': type('string').describe("The store credit account's code."),
})
  .describe("The store credit account's details.")
  .configure({ ref: 'StoreStoreCreditAccount' })

export type StoreStoreCreditAccount = typeof StoreStoreCreditAccountSchema.infer

export const StoreClaimStoreCreditAccountResponseSchema = type({
  store_credit_account: StoreStoreCreditAccountSchema,
})
  .describe('The details of the claimed store credit account.')
  .configure({ ref: 'StoreClaimStoreCreditAccountResponse' })

export type StoreClaimStoreCreditAccountResponse =
  typeof StoreClaimStoreCreditAccountResponseSchema.infer

export const StoreCollectionResponseSchema = type({ collection: StoreCollectionSchema })
  .describe("The collection's details.")
  .configure({ ref: 'StoreCollectionResponse' })

export type StoreCollectionResponse = typeof StoreCollectionResponseSchema.infer

export const StoreCreateCartSchema = type({
  'region_id?': type('string').describe(
    "The ID of the cart's region. This affects the prices and currency of the cart.",
  ),
  'shipping_address?': StoreCartAddressSchema,
  'billing_address?': StoreCartAddressSchema,
  'email?': type('string.email').describe("The email of the cart's customer."),
  'currency_code?': type('string').describe(
    "The cart's currency code. If not provided, the region's currency is used. This affects prices in the cart, as well.",
  ),
  'items?': type(StoreCartLineItemSchema).array().describe("The cart's items."),
  'sales_channel_id?': type('string').describe(
    "The ID of the sales channel that cart is created in. If not provided, the store's default sales channel is associated with the cart instead.\n\nA product's availability in a sales channel only filters the products you retrieve. Medusa doesn't reject a variant added to the cart when its product isn't available in the cart's sales channel. Refer to the guide in the external documentation to learn how to enforce that validation.\n",
  ),
  'metadata?': type({}).describe("The cart's metadata, can hold custom key-value pairs."),
})
  .describe('The details of the cart to be created.')
  .configure({ ref: 'StoreCreateCart' })

export type StoreCreateCart = typeof StoreCreateCartSchema.infer

export const StoreCreateCustomerSchema = type({
  'email?': type('string.email').describe("The customer's email."),
  'company_name?': type('string').describe("The customer's company name."),
  'first_name?': type('string').describe("The customer's first name."),
  'last_name?': type('string').describe("The customer's last name."),
  'phone?': type('string').describe("The customer's phone."),
  'metadata?': type({}).describe("The customer's metadata, can hold custom key-value pairs."),
})
  .describe('The details of the customer to create.')
  .configure({ ref: 'StoreCreateCustomer' })

export type StoreCreateCustomer = typeof StoreCreateCustomerSchema.infer

export const StoreCreateCustomerAddressSchema = type({
  'first_name?': type('string').describe("The customer's first name."),
  'last_name?': type('string').describe("The customer's last name."),
  'phone?': type('string').describe("The customer's phone."),
  'company?': type('string').describe("The address's company."),
  'address_1?': type('string').describe("The address's first line."),
  'address_2?': type('string').describe("The address's second line."),
  'city?': type('string').describe("The address's city."),
  'country_code?': type('string').describe("The address's country code."),
  'province?': type('string').describe(
    "The address's ISO 3166-2 province code. Must be lower-case.",
  ),
  'postal_code?': type('string').describe("The address's postal code."),
  'address_name?': type('string').describe("The address's name."),
  'is_default_shipping?': type('boolean').describe(
    'Whether the address is used by default for shipping during checkout.',
  ),
  'is_default_billing?': type('boolean').describe(
    'Whether the address is used by default for billing during checkout.',
  ),
  'metadata?': type({}).describe('Holds custom key-value pairs.'),
})
  .describe("The address's details.")
  .configure({ ref: 'StoreCreateCustomerAddress' })

export type StoreCreateCustomerAddress = typeof StoreCreateCustomerAddressSchema.infer

export const StoreCreatePaymentCollectionSchema = type({
  cart_id: type('string').describe('The ID of the cart this payment collection is for.'),
})
  .describe('The details of the payment collection to create.')
  .configure({ ref: 'StoreCreatePaymentCollection' })

export type StoreCreatePaymentCollection = typeof StoreCreatePaymentCollectionSchema.infer

export const StoreCreateReturnItemSchema = type({
  id: type('string').describe("The item's ID."),
  quantity: type('number').describe("The item's quantity."),
  'reason_id?': type('string').describe('The ID of the associated return reason.'),
  'note?': type('string').describe('A note with more details about the returned item.'),
})
  .describe('The details of the line item to create.')
  .configure({ ref: 'StoreCreateReturnItem' })

export type StoreCreateReturnItem = typeof StoreCreateReturnItemSchema.infer

export const StoreCreateReturnShippingSchema = type({
  option_id: type('string').describe('The ID of the shipping option to use.'),
  'price?': type('number').describe("The shipping's price."),
})
  .describe("The return's shipping details.")
  .configure({ ref: 'StoreCreateReturnShipping' })

export type StoreCreateReturnShipping = typeof StoreCreateReturnShippingSchema.infer

export const StoreCreateReturnSchema = type({
  order_id: type('string').describe('The ID of the order this return is created for.'),
  items: type(StoreCreateReturnItemSchema).array().describe("The return's items."),
  return_shipping: StoreCreateReturnShippingSchema,
  'note?': type('string').describe('A note with more details about the return.'),
  'receive_now?': type('boolean').describe('Whether to mark the return as received.'),
  'location_id?': type('string').describe('The ID of the location that items are returned to.'),
})
  .describe('The details of the return to create.')
  .configure({ ref: 'StoreCreateReturn' })

export type StoreCreateReturn = typeof StoreCreateReturnSchema.infer

export const StoreCurrencySchema = type({
  code: type('string').describe("The currency's code."),
  symbol: type('string').describe("The currency's symbol."),
  symbol_native: type('string').describe("The currency's symbol native."),
  name: type('string').describe("The currency's name."),
  decimal_digits: type('number').describe("The currency's decimal digits."),
  rounding: type('number').describe("The currency's rounding."),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the currency was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the currency was updated.'),
  deleted_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the currency was deleted.'),
})
  .describe("The currency's details.")
  .configure({ ref: 'StoreCurrency' })

export type StoreCurrency = typeof StoreCurrencySchema.infer

export const StoreCurrencyListResponseSchema = type({
  limit: type('number').describe('The maximum number of items returned.'),
  offset: type('number').describe(
    'The number of items skipped before retrieving the returned items.',
  ),
  count: type('number').describe('The total count of items.'),
  currencies: type(StoreCurrencySchema).array().describe('The list of currencies.'),
  'estimate_count?': type('number').describe(
    'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
  ),
})
  .describe('The paginated list of currencies.')
  .configure({ ref: 'StoreCurrencyListResponse' })

export type StoreCurrencyListResponse = typeof StoreCurrencyListResponseSchema.infer

export const StoreCurrencyResponseSchema = type({ currency: StoreCurrencySchema })
  .describe("The currency's details.")
  .configure({ ref: 'StoreCurrencyResponse' })

export type StoreCurrencyResponse = typeof StoreCurrencyResponseSchema.infer

export const StoreCustomerAddressListResponseSchema = type({
  limit: type('number').describe('The maximum number of items returned.'),
  offset: type('number').describe(
    'The number of items skipped before retrieving the returned items.',
  ),
  count: type('number').describe('The total number of items.'),
  addresses: type(StoreCustomerAddressSchema).array().describe('The list of addresses.'),
  'estimate_count?': type('number').describe(
    'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
  ),
})
  .describe('The paginated list of customer addresses.')
  .configure({ ref: 'StoreCustomerAddressListResponse' })

export type StoreCustomerAddressListResponse = typeof StoreCustomerAddressListResponseSchema.infer

export const StoreCustomerAddressResponseSchema = type({ address: StoreCustomerAddressSchema })
  .describe("The address's details.")
  .configure({ ref: 'StoreCustomerAddressResponse' })

export type StoreCustomerAddressResponse = typeof StoreCustomerAddressResponseSchema.infer

export const StoreCustomerResponseSchema = type({ customer: StoreCustomerSchema })
  .describe("The customer's details.")
  .configure({ ref: 'StoreCustomerResponse' })

export type StoreCustomerResponse = typeof StoreCustomerResponseSchema.infer

export const StoreDeclineOrderTransferSchema = type({
  token: type('string').describe(
    "The order transfer's token issued when the transfer was requested.",
  ),
})
  .describe('The details of declining the order transfer request.')
  .configure({ ref: 'StoreDeclineOrderTransfer' })

export type StoreDeclineOrderTransfer = typeof StoreDeclineOrderTransferSchema.infer

export const StoreFulfillmentAddressSchema = type({
  id: type('string').describe("The address's ID."),
  company: type('string').describe("The address's company."),
  address_1: type('string').describe('The first line of the address.'),
  address_2: type('string').describe('The second line of the address.'),
  city: type('string').describe("The address's city."),
  country_code: type('string').describe("The address's country code."),
  province: type('string').describe("The address's province."),
  postal_code: type('string').describe("The address's postal code."),
  phone: type('string').describe("The address's phone."),
  metadata: type({}).describe("The address's metadata. Can hold custom key-value pairs."),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the address was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the address was updated.'),
  deleted_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the address was deleted.'),
})
  .describe("The location's address details.")
  .configure({ ref: 'StoreFulfillmentAddress' })

export type StoreFulfillmentAddress = typeof StoreFulfillmentAddressSchema.infer

export const StoreOrderLineItemSchema = type({
  'variant?': StoreProductVariantSchema,
  'product?': StoreProductSchema,
  'tax_lines?': type(
    type(BaseOrderLineItemTaxLineSchema).and(
      type({ item: type({}) }).describe("The tax line's tax lines."),
    ),
  )
    .array()
    .describe("The item's tax lines."),
  'adjustments?': type(
    type(BaseOrderLineItemAdjustmentSchema).and(
      type({ item: type({}) }).describe("The adjustment's adjustments."),
    ),
  )
    .array()
    .describe("The item's adjustments."),
  detail: type(BaseOrderItemDetailSchema).and(
    type({ item: type({}) }).describe("The item's detail."),
  ),
  title: type('string').describe("The item's title."),
  id: type('string').describe("The item's ID."),
  metadata: type({}).describe('Custom key-value pairs of the item.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the item was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the item was updated.'),
  original_total: type('number').describe(
    "The item's total including taxes, excluding promotions.",
  ),
  original_subtotal: type('number').describe(
    "The item's total excluding taxes, including promotions.",
  ),
  original_tax_total: type('number').describe('The total taxes of the item, excluding promotions.'),
  item_total: type('number').describe('The total taxes of the item, including promotions.'),
  item_subtotal: type('number').describe("The item's total excluding taxes, including promotions."),
  item_tax_total: type('number').describe('The total taxes of the item, including promotions.'),
  total: type('number').describe("The item's total, including taxes and promotions."),
  subtotal: type('number').describe("The item's subtotal excluding taxes, including promotions."),
  tax_total: type('number').describe('The tax total of the item including promotions.'),
  discount_total: type('number').describe('The total discount amount of the item.'),
  discount_tax_total: type('number').describe('The total taxes applied on the discounted amount.'),
  refundable_total: type('number').describe("The total refundable amount of the item's total."),
  refundable_total_per_unit: type('number').describe(
    "The total refundable amount of the item's total for a single quantity.",
  ),
  subtitle: type('string').describe("The item's subtitle."),
  thumbnail: type('string').describe("The item's thumbnail."),
  variant_id: type('string').describe('The ID of the associated variant.'),
  product_id: type('string').describe('The ID of the associated product.'),
  product_title: type('string').describe('The title of the associated product.'),
  product_description: type('string').describe('The description of the associated product.'),
  product_subtitle: type('string').describe('The subtitle of the associated product.'),
  product_type: type('string').describe('The type of the associated product.'),
  product_collection: type('string').describe("The ID of the associated product's collection."),
  product_handle: type('string').describe('The handle of the associated product.'),
  variant_sku: type('string').describe('The SKU of the associated variant.'),
  variant_barcode: type('string').describe('The barcode of the associated variant.'),
  variant_title: type('string').describe('The title of the associated variant.'),
  variant_option_values: type({}).describe(
    'The option values of the associated variant, where the key is the option name and the value is the option value.',
  ),
  requires_shipping: type('boolean').describe('Whether the associated variant requires shipping.'),
  is_discountable: type('boolean').describe('Whether the associated variant is discountable.'),
  is_tax_inclusive: type('boolean').describe(
    "Whether the associated variant's price includes taxes.",
  ),
  'compare_at_unit_price?': type('number').describe("The item's compare at unit price."),
  unit_price: type('number').describe('The price of a single quantity of the item.'),
  quantity: type('number').describe("The item's quantity."),
  product_type_id: type('string').describe("The ID of the associated product's type."),
})
  .describe("The item's details.")
  .configure({ ref: 'StoreOrderLineItem' })

export type StoreOrderLineItem = typeof StoreOrderLineItemSchema.infer

export const StoreGiftCardSchema = type({
  customer: StoreCustomerSchema,
  line_item: StoreOrderLineItemSchema,
  id: type('string').describe("The gift card's ID."),
  code: type('string').describe("The gift card's code."),
  status: type("'pending' | 'redeemed'").describe("The gift card's status."),
  value: type('number').describe("The gift card's amount."),
  currency_code: type('string').describe("The gift card's currency code."),
  customer_id: type('string').describe('The ID of the customer that the gift card belongs to.'),
  reference_id: type('string').describe("The gift card's reference ID."),
  note: type('string').describe('A note with more information about the gift card.'),
  reference: type('string').describe("The gift card's reference."),
  expires_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the gift card expires.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the gift card was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the gift card was updated.'),
})
  .describe("The gift card's details.")
  .configure({ ref: 'StoreGiftCard' })

export type StoreGiftCard = typeof StoreGiftCardSchema.infer

export const StoreInitializePaymentSessionSchema = type({
  provider_id: type('string').describe('The ID of the payment provider the customer chose.'),
  'data?': type({}).describe('Any data necessary for the payment provider to process the payment.'),
})
  .describe("The payment session's details.")
  .configure({ ref: 'StoreInitializePaymentSession' })

export type StoreInitializePaymentSession = typeof StoreInitializePaymentSessionSchema.infer

export const StoreLocaleSchema = type({
  code: type('string').describe(
    "The locale's code in [BCP 47 format](https://gist.github.com/typpo/b2b828a35e683b9bf8db91b5404f1bd1).",
  ),
  name: type('string').describe("The locale's display name."),
})
  .describe("The store locale's details.")
  .configure({ ref: 'StoreLocale' })

export type StoreLocale = typeof StoreLocaleSchema.infer

export const StoreLocaleListResponseSchema = type({
  locales: type(StoreLocaleSchema).array().describe('The list of supported locales in the store.'),
})
  .describe('The list of supported locales in the store.')
  .configure({ ref: 'StoreLocaleListResponse' })

export type StoreLocaleListResponse = typeof StoreLocaleListResponseSchema.infer

export const StoreRegionCountrySchema = type({
  id: type('string').describe("The country's ID."),
  'iso_2?': type('string').describe("The country's ISO 2."),
  'iso_3?': type('string').describe("The country's ISO 3."),
  'num_code?': type('string').describe("The country's num code."),
  'name?': type('string').describe("The country's name."),
  'display_name?': type('string').describe("The country's display name."),
})
  .describe("The country's details.")
  .configure({ ref: 'StoreRegionCountry' })

export type StoreRegionCountry = typeof StoreRegionCountrySchema.infer

export const StoreOrderAddressSchema = type({
  id: type('string').describe("The address's ID."),
  'customer_id?': type('string').describe('The ID of the customer this address belongs to.'),
  'first_name?': type('string').describe("The address's first name."),
  'last_name?': type('string').describe("The address's last name."),
  'phone?': type('string').describe("The address's phone."),
  'company?': type('string').describe("The address's company."),
  'address_1?': type('string').describe("The address's first line."),
  'address_2?': type('string').describe("The address's second line."),
  'city?': type('string').describe("The address's city."),
  'country_code?': type('string').describe("The address's country code."),
  'country?': StoreRegionCountrySchema,
  'province?': type('string').describe("The address's lower-case ISO 3166-2 province code."),
  'postal_code?': type('string').describe("The address's postal code."),
  metadata: type({}).describe("The address's metadata, can hold custom key-value pairs."),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the address was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the address was updated.'),
})
  .describe('An order address')
  .configure({ ref: 'StoreOrderAddress' })

export type StoreOrderAddress = typeof StoreOrderAddressSchema.infer

export const StoreOrderShippingMethodSchema = type({
  'tax_lines?': type(
    type(BaseOrderShippingMethodTaxLineSchema).and(
      type({ shipping_method: type({}) }).describe("The tax line's details."),
    ),
  )
    .array()
    .describe("The shipping method's tax lines."),
  'adjustments?': type(
    type(BaseOrderShippingMethodAdjustmentSchema).and(
      type({ shipping_method: type({}) }).describe("The adjustment's details."),
    ),
  )
    .array()
    .describe("The shipping method's adjustments."),
  'detail?': type(BaseOrderShippingDetailSchema).and(
    type({ shipping_method: type({}) }).describe("The shipping method's detail."),
  ),
  id: type('string').describe("The shipping method's ID."),
  order_id: type('string').describe('The ID of the order the shipping method belongs to.'),
  name: type('string').describe("The shipping method's name."),
  'description?': type('string').describe("The shipping method's description."),
  amount: type('number').describe("The shipping method's amount."),
  is_tax_inclusive: type('boolean').describe(
    "Whether the shipping method's amount includes applied taxes.",
  ),
  shipping_option_id: type('string').describe(
    'The ID of the shipping option this method was created from.',
  ),
  data: type({}).describe(
    "The shipping method's data, useful for fulfillment provider handling its fulfillment.",
  ),
  metadata: type({}).describe("The shipping method's metadata, can hold custom key-value pairs."),
  original_total: type('number').describe(
    "The shipping method's total including taxes, excluding promotions.",
  ),
  original_subtotal: type('number').describe(
    "The shipping method's total excluding taxes, including promotions.",
  ),
  original_tax_total: type('number').describe(
    "The shipping method's total taxes excluding promotions.",
  ),
  total: type('number').describe("The shipping method's total including taxes and promotions."),
  subtotal: type('number').describe(
    "The shipping method's total excluding taxes, including promotions.",
  ),
  tax_total: type('number').describe("The shipping method's tax total including promotions."),
  discount_total: type('number').describe('The total discounts applied on the shipping method.'),
  discount_tax_total: type('number').describe('The taxes applied on the discount amount.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the shipping method was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the shipping method was updated.'),
})
  .describe("The shipping method's details.")
  .configure({ ref: 'StoreOrderShippingMethod' })

export type StoreOrderShippingMethod = typeof StoreOrderShippingMethodSchema.infer

export const StoreOrderFulfillmentSchema = type({
  id: type('string').describe("The fulfillment's ID."),
  location_id: type('string').describe('The ID of the location the items are fulfilled from.'),
  packed_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the items were packed.'),
  shipped_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the items were shipped.'),
  delivered_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the items were delivered.'),
  canceled_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the items were canceled.'),
  data: type({}).describe(
    'Data useful for the fulfillment provider handling it. This is taken from the associated shipping option.',
  ),
  provider_id: type('string').describe(
    'The ID of the fulfillment provider used to handle the fulfillment.',
  ),
  shipping_option_id: type('string').describe('The ID of the associated shipping option.'),
  metadata: type({}).describe("The fulfillment's metadata, can hold custom key-value pairs."),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the fulfillment was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the fulfillment was updated.'),
  requires_shipping: type('boolean').describe("The fulfillment's requires shipping."),
  created_by: type('string').describe('The ID of the user that created the fulfillment.'),
  marked_shipped_by: type('string').describe(
    'The ID of the user that marked the fulfillment as shipped.',
  ),
})
  .describe("The fulfillment's details.")
  .configure({ ref: 'StoreOrderFulfillment' })

export type StoreOrderFulfillment = typeof StoreOrderFulfillmentSchema.infer

export const StoreOrderSchema = type({
  id: type('string').describe("The order's ID."),
  region_id: type('string').describe('The ID of the associated region.'),
  customer_id: type('string').describe('The ID of the customer that placed the order.'),
  sales_channel_id: type('string').describe('The ID of the sales channel the order was placed in.'),
  email: type('string.email').describe('The email of the customer that placed the order.'),
  currency_code: type('string').describe("The order's currency code."),
  'display_id?': type('number').describe("The order's display ID."),
  'shipping_address?': StoreOrderAddressSchema,
  'billing_address?': StoreOrderAddressSchema,
  items: type(StoreOrderLineItemSchema).array().describe("The order's items."),
  shipping_methods: type(StoreOrderShippingMethodSchema)
    .array()
    .describe("The order's shipping methods."),
  'payment_collections?': type(StorePaymentCollectionSchema)
    .array()
    .describe("The order's payment collections."),
  payment_status: type(
    "'canceled' | 'not_paid' | 'awaiting' | 'authorized' | 'partially_authorized' | 'captured' | 'partially_captured' | 'partially_refunded' | 'refunded' | 'requires_action'",
  ).describe("The order's payment status."),
  'fulfillments?': type(StoreOrderFulfillmentSchema).array().describe("The order's fulfillments."),
  fulfillment_status: type(
    "'canceled' | 'not_fulfilled' | 'partially_fulfilled' | 'fulfilled' | 'partially_shipped' | 'shipped' | 'partially_delivered' | 'delivered'",
  ).describe("The order's fulfillment status."),
  summary: BaseOrderSummarySchema,
  'metadata?': type({}).describe("The order's metadata, can hold custom key-value pairs."),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the order was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the order was updated.'),
  original_item_total: type('number').describe(
    "The sum of all line items' original totals before discounts, including taxes.",
  ),
  original_item_subtotal: type('number').describe(
    "The sum of all line items' original subtotals before discounts, excluding taxes.",
  ),
  original_item_tax_total: type('number').describe(
    "The sum of all line items' original tax totals before discounts.",
  ),
  item_total: type('number').describe(
    "The sum of all line items' totals after discounts, including taxes.",
  ),
  item_subtotal: type('number').describe(
    "The sum of all line items' subtotals before discounts, excluding taxes.",
  ),
  item_tax_total: type('number').describe("The sum of all line items' tax totals after discounts."),
  original_total: type('number').describe(
    "The order's total before discounts, including taxes. Calculated as the sum of `original_item_total` and `original_shipping_total`.",
  ),
  original_subtotal: type('number').describe(
    "The order's subtotal before discounts, excluding taxes. Calculated as the sum of `original_item_subtotal` and `original_shipping_subtotal`.",
  ),
  original_tax_total: type('number').describe(
    "The order's tax total before discounts. Calculated as the sum of `original_item_tax_total` and `original_shipping_tax_total`.",
  ),
  total: type('number').describe(
    "The order's final total after discounts and credit lines, including taxes.",
  ),
  subtotal: type('number').describe(
    "The order's subtotal before discounts, excluding taxes. Calculated as the sum of `item_subtotal` and `shipping_subtotal`.",
  ),
  tax_total: type('number').describe(
    "The order's tax total after discounts. Calculated as the sum of `item_tax_total` and `shipping_tax_total`.",
  ),
  discount_total: type('number').describe(
    'The total amount of discounts applied to the order, including the tax portion of discounts.',
  ),
  discount_tax_total: type('number').describe(
    "The total amount of discounts applied to the order's tax. Represents the tax portion of discounts.",
  ),
  gift_card_total: type('number').describe("The order's gift card total."),
  gift_card_tax_total: type('number').describe(
    "The total taxes applied on the gift card's amount.",
  ),
  shipping_total: type('number').describe(
    "The sum of all shipping methods' totals after discounts, including taxes.",
  ),
  shipping_subtotal: type('number').describe(
    "The sum of all shipping methods' subtotals before discounts, excluding taxes.",
  ),
  shipping_tax_total: type('number').describe(
    "The sum of all shipping methods' tax totals after discounts.",
  ),
  original_shipping_total: type('number').describe(
    "The sum of all shipping methods' original totals before discounts, including taxes.",
  ),
  original_shipping_subtotal: type('number').describe(
    "The sum of all shipping methods' original subtotals before discounts, excluding taxes.",
  ),
  original_shipping_tax_total: type('number').describe(
    "The sum of all shipping methods' original tax totals before discounts.",
  ),
  'customer?': StoreCustomerSchema,
  'transactions?': type(BaseOrderTransactionSchema).array().describe("The order's transactions."),
  status: type('string').describe("The order's status."),
  credit_line_total: type('number').describe(
    'The total amount of credit lines applied to the order, including taxes. Subtracted from the final total.',
  ),
  item_discount_total: type('number').describe(
    'The sum of all discounts applied to line items, including the tax portion of discounts.',
  ),
  shipping_discount_total: type('number').describe(
    'The sum of all discounts applied to shipping methods, including the tax portion of discounts.',
  ),
  'custom_display_id?': type('string').describe('The custom display ID of the order.'),
})
  .describe("The order's details.")
  .configure({ ref: 'StoreOrder' })

export type StoreOrder = typeof StoreOrderSchema.infer

export const StoreOrderResponseSchema = type({ order: StoreOrderSchema })
  .describe("The order's details.")
  .configure({ ref: 'StoreOrderResponse' })

export type StoreOrderResponse = typeof StoreOrderResponseSchema.infer

export const StorePaymentCollectionResponseSchema = type({
  payment_collection: StorePaymentCollectionSchema,
})
  .describe("The payment collection's details.")
  .configure({ ref: 'StorePaymentCollectionResponse' })

export type StorePaymentCollectionResponse = typeof StorePaymentCollectionResponseSchema.infer

export const StoreProductCategorySchema = type({
  id: type('string').describe("The category's ID."),
  name: type('string').describe("The category's name."),
  description: type('string').describe("The category's description."),
  handle: type('string').describe("The category's handle."),
  rank: type('number').describe("The category's rank."),
  parent_category_id: type('string').describe("The ID of the category's parent."),
  parent_category: type({}),
  category_children: type(type({})).array().describe("The category's children."),
  'metadata?': type({}).describe("The category's metadata, can hold custom key-value pairs."),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the category was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the category was updated.'),
  deleted_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the category was deleted.'),
  'products?': type(StoreProductSchema).array().describe("The category's products."),
})
  .describe("The category's details.")
  .configure({ ref: 'StoreProductCategory' })

export type StoreProductCategory = typeof StoreProductCategorySchema.infer

export const StoreProductCategoryListResponseSchema = type({
  limit: type('number').describe('The maximum number of items returned.'),
  offset: type('number').describe(
    'The number of items skipped before retrieving the returned items.',
  ),
  count: type('number').describe('The total number of items.'),
  product_categories: type(StoreProductCategorySchema)
    .array()
    .describe('The list of product categories.'),
  'estimate_count?': type('number').describe(
    'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
  ),
})
  .describe('The paginated list of product categories.')
  .configure({ ref: 'StoreProductCategoryListResponse' })

export type StoreProductCategoryListResponse = typeof StoreProductCategoryListResponseSchema.infer

export const StoreProductCategoryResponseSchema = type({
  product_category: StoreProductCategorySchema,
})
  .describe("The product category's details.")
  .configure({ ref: 'StoreProductCategoryResponse' })

export type StoreProductCategoryResponse = typeof StoreProductCategoryResponseSchema.infer

export const StoreProductListResponseSchema = type(
  type({
    limit: type('number').describe('The maximum number of items returned.'),
    offset: type('number').describe(
      'The number of items skipped before retrieving the returned items.',
    ),
    count: type('number').describe('The total count of items.'),
    'estimate_count?': type('number').describe(
      'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
    ),
  }).describe('Pagination details'),
)
  .and(
    type({ products: type(StoreProductSchema).array().describe('The list of products.') }).describe(
      'The list of products.',
    ),
  )
  .describe('The paginated list of products.')
  .configure({ ref: 'StoreProductListResponse' })

export type StoreProductListResponse = typeof StoreProductListResponseSchema.infer

export const StoreProductOptionResponseSchema = type({ product_option: StoreProductOptionSchema })
  .describe("The product option's details.")
  .configure({ ref: 'StoreProductOptionResponse' })

export type StoreProductOptionResponse = typeof StoreProductOptionResponseSchema.infer

export const StoreProductResponseSchema = type({ product: StoreProductSchema })
  .describe("The product's details.")
  .configure({ ref: 'StoreProductResponse' })

export type StoreProductResponse = typeof StoreProductResponseSchema.infer

export const StoreProductTagListResponseSchema = type({
  limit: type('number').describe('The maximum number of items returned.'),
  offset: type('number').describe(
    'The number of items to skip before retrieving the returned items.',
  ),
  count: type('number').describe('The total number of items available.'),
  product_tags: type(StoreProductTagSchema).array().describe('The list of product tags.'),
  'estimate_count?': type('number').describe(
    'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
  ),
})
  .describe('The paginated list of product tags.')
  .configure({ ref: 'StoreProductTagListResponse' })

export type StoreProductTagListResponse = typeof StoreProductTagListResponseSchema.infer

export const StoreProductTagResponseSchema = type({ product_tag: StoreProductTagSchema })
  .describe("The product tag's details.")
  .configure({ ref: 'StoreProductTagResponse' })

export type StoreProductTagResponse = typeof StoreProductTagResponseSchema.infer

export const StoreProductTypeListResponseSchema = type({
  limit: type('number').describe('The maximum number of items returned.'),
  offset: type('number').describe(
    'The number of items to skip before retrieving the returned items.',
  ),
  count: type('number').describe('The total number of items available.'),
  product_types: type(StoreProductTypeSchema).array().describe('The list of product types.'),
  'estimate_count?': type('number').describe(
    'The estimated count retrieved from the PostgreSQL query planner, which may be inaccurate.',
  ),
})
  .describe('The paginated list of product types.')
  .configure({ ref: 'StoreProductTypeListResponse' })

export type StoreProductTypeListResponse = typeof StoreProductTypeListResponseSchema.infer

export const StoreProductTypeResponseSchema = type({ product_type: StoreProductTypeSchema })
  .describe("The product type's details.")
  .configure({ ref: 'StoreProductTypeResponse' })

export type StoreProductTypeResponse = typeof StoreProductTypeResponseSchema.infer

export const StoreRemoveGiftCardFromCartSchema = type({
  code: type('string').describe('The gift card code to remove from the cart.'),
})
  .describe('The details to remove a gift card from the cart.')
  .configure({ ref: 'StoreRemoveGiftCardFromCart' })

export type StoreRemoveGiftCardFromCart = typeof StoreRemoveGiftCardFromCartSchema.infer

export const StoreRequestOrderTransferSchema = type({
  'description?': type('string').describe(
    "The transfer's description, which can be shown to the other customer receiving the request.",
  ),
  'update_order_email?': type('boolean').describe(
    "Whether to update the order's email to the receiving customer's email. By default, the order's email will not be updated.",
  ),
})
  .describe('The details of requesting the order transfer.')
  .configure({ ref: 'StoreRequestOrderTransfer' })

export type StoreRequestOrderTransfer = typeof StoreRequestOrderTransferSchema.infer

export const StoreReturnItemSchema = type({
  id: type('string').describe("The item's ID."),
  quantity: type('number').describe("The item's quantity."),
  received_quantity: type('number').describe("The item's received quantity."),
  damaged_quantity: type('number').describe("The item's damaged quantity."),
  'reason_id?': type('string').describe("The ID of the item's reason."),
  'note?': type('string').describe('A note with more details on why the item is returned.'),
  item_id: type('string').describe('The ID of the item in the order.'),
  return_id: type('string').describe('The ID of the return this item belongs to.'),
  'metadata?': type({}).describe("The item's metadata, can hold custom key-value pairs."),
})
  .describe("The return item's details.")
  .configure({ ref: 'StoreReturnItem' })

export type StoreReturnItem = typeof StoreReturnItemSchema.infer

export const StoreReturnSchema = type({
  items: type(StoreReturnItemSchema).array().describe("The return's items."),
  'status?': type("'received' | 'canceled' | 'requested' | 'open' | 'partially_received'").describe(
    "The return's status.",
  ),
  id: type('string').describe("The return's ID."),
  display_id: type('number').describe("The return's display ID."),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the return was created.'),
  order_id: type('string').describe('The ID of the order this return belongs to.'),
  'location_id?': type('string').describe(
    'The ID of the location the return items are being returned to.',
  ),
  canceled_at: type('string').describe('The date the return was canceled.'),
  'exchange_id?': type('string').describe('The ID of the associated exchange.'),
  'claim_id?': type('string').describe('The ID of the associated claim.'),
  'refund_amount?': type('number').describe('The amount to be refunded.'),
  received_at: type('string').describe('The date the return items were received.'),
  created_by: type('string').describe('The ID of the user that created the return.'),
  requested_at: type('string').describe('The date the return was requested.'),
})
  .describe("The return's details.")
  .configure({ ref: 'StoreReturn' })

export type StoreReturn = typeof StoreReturnSchema.infer

export const StoreReturnReasonSchema = type({
  id: type('string').describe("The return reason's ID."),
  value: type('string').describe("The return reason's value."),
  label: type('string').describe("The return reason's label."),
  'description?': type('string').describe("The return reason's description."),
  'metadata?': type({}).describe("The return reason's metadata, can hold custom key-value pairs."),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the return reason was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the return reason was updated.'),
})
  .describe("The return reason's details.")
  .configure({ ref: 'StoreReturnReason' })

export type StoreReturnReason = typeof StoreReturnReasonSchema.infer

export const StoreReturnReasonResponseSchema = type({ return_reason: StoreReturnReasonSchema })
  .describe("The return reason's details.")
  .configure({ ref: 'StoreReturnReasonResponse' })

export type StoreReturnReasonResponse = typeof StoreReturnReasonResponseSchema.infer

export const StoreReturnResponseSchema = type({ return: StoreReturnSchema })
  .describe("The return's details.")
  .configure({ ref: 'StoreReturnResponse' })

export type StoreReturnResponse = typeof StoreReturnResponseSchema.infer

export const StoreShippingOptionTypeSchema = type({
  id: type('string').describe("The type's ID."),
  label: type('string').describe("The type's label."),
  description: type('string').describe("The type's description."),
  code: type('string').describe("The type's code."),
  shipping_option_id: type('string').describe('The ID of the associated shipping option.'),
  created_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the type was created.'),
  updated_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the type was updated.'),
  deleted_at: type(
    /^(?:(?:\d\d[2468][048]|\d\d[13579][26]|\d\d0[48]|[02468][048]00|[13579][26]00)-02-29|\d{4}-(?:(?:0[13578]|1[02])-(?:0[1-9]|[12]\d|3[01])|(?:0[469]|11)-(?:0[1-9]|[12]\d|30)|(?:02)-(?:0[1-9]|1\d|2[0-8])))T(?:(?:[01]\d|2[0-3]):[0-5]\d:[0-5]\d(?:\.\d+)?(?:Z|([+-](?:[01]\d|2[0-3]):[0-5]\d)))$/,
  ).describe('The date the type was deleted.'),
})
  .describe("The shipping option type's details.")
  .configure({ ref: 'StoreShippingOptionType' })

export type StoreShippingOptionType = typeof StoreShippingOptionTypeSchema.infer

export const StoreShippingOptionSchema = type({
  id: type('string').describe("The shipping option's ID."),
  name: type('string').describe("The shipping option's name."),
  price_type: type("'flat' | 'calculated'").describe(
    "The shipping option's price type. If it's `flat`, the price is fixed and is set in the `prices` property. If it's `calculated`, the price is calculated on checkout by the associated fulfillment provider.",
  ),
  service_zone_id: type('string').describe(
    'The ID of the service zone the shipping option belongs to.',
  ),
  provider_id: type('string').describe('The ID of the fulfillment provider handling this option.'),
  provider: BaseFulfillmentProviderSchema,
  shipping_option_type_id: type('string').describe("The ID of the shipping option's type."),
  type: StoreShippingOptionTypeSchema,
  shipping_profile_id: type('string').describe('The ID of the associated shipping profile.'),
  amount: type('number').describe(
    "The shipping option's amount. For a shipping option whose `price_type` is `calculated`, this amount isn't reliable until it's computed by the fulfillment provider using the [Calculate Shipping Option Price API route](https://docs.medusajs.com/api/store#shipping-options_postshippingoptionsidcalculate).",
  ),
  is_tax_inclusive: type('boolean').describe('Whether the amount includes taxes.'),
  data: type({}).describe(
    "The shipping option's data, useful for the provider handling fulfillment.",
  ),
  metadata: type({}).describe("The shipping option's metadata, can hold custom key-value pairs."),
})
  .describe("The shipping option's details.")
  .configure({ ref: 'StoreShippingOption' })

export type StoreShippingOption = typeof StoreShippingOptionSchema.infer

export const StoreShippingOptionListResponseSchema = type({
  shipping_options: type(
    type(StoreCartShippingOptionSchema)
      .and(
        type({
          service_zone: type({
            id: type('string').describe("The service zone's ID."),
            fulfillment_set_id: type('string').describe(
              "The ID of the service zone's fulfillment set.",
            ),
            fulfillment_set: type({
              id: type('string').describe("The fulfillment set's ID."),
              type: type('string').describe("The fulfillment set's type."),
              location: type({
                id: type('string').describe("The location's ID."),
                address: StoreFulfillmentAddressSchema,
              }).describe("The fulfillment set's location details."),
            }).describe("The service zone's fulfillment set."),
          }).describe("The shipping option's service zone."),
        }).describe("The shipping option's details."),
      )
      .describe("The shipping option's details."),
  )
    .array()
    .describe('The list of shipping options.'),
})
  .describe('The list of shipping options.')
  .configure({ ref: 'StoreShippingOptionListResponse' })

export type StoreShippingOptionListResponse = typeof StoreShippingOptionListResponseSchema.infer

export const StoreShippingOptionResponseSchema = type({
  shipping_option: StoreCartShippingOptionSchema,
})
  .describe("The shipping option's details.")
  .configure({ ref: 'StoreShippingOptionResponse' })

export type StoreShippingOptionResponse = typeof StoreShippingOptionResponseSchema.infer

export const StoreStoreCreditAccountResponseSchema = type({
  store_credit_account: StoreStoreCreditAccountSchema,
})
  .describe("The store credit account's details.")
  .configure({ ref: 'StoreStoreCreditAccountResponse' })

export type StoreStoreCreditAccountResponse = typeof StoreStoreCreditAccountResponseSchema.infer

export const StoreStoreCreditAccountsResponseSchema = type({
  limit: type('number').describe('The maximum number of store credit accounts to return.'),
  offset: type('number').describe(
    'The number of store credit accounts to skip before retrieving the results.',
  ),
  count: type('number').describe('The total number of store credit accounts available.'),
  store_credit_accounts: type(StoreStoreCreditAccountSchema)
    .array()
    .describe('The list of store credit accounts.'),
  'estimate_count?': type('number').describe("The store credit account's estimate count."),
})
  .describe('The paginated list of store credit accounts.')
  .configure({ ref: 'StoreStoreCreditAccountsResponse' })

export type StoreStoreCreditAccountsResponse = typeof StoreStoreCreditAccountsResponseSchema.infer

export const StoreUpdateCustomerSchema = type({
  'company_name?': type('string').describe("The customer's company name."),
  'first_name?': type('string').describe("The customer's first name."),
  'last_name?': type('string').describe("The customer's last name."),
  'phone?': type('string').describe("The customer's phone."),
  'metadata?': type({}).describe("The customer's metadata, can hold custom key-value pairs."),
})
  .describe('The details to update in the customer.')
  .configure({ ref: 'StoreUpdateCustomer' })

export type StoreUpdateCustomer = typeof StoreUpdateCustomerSchema.infer

export const StoreUpdateCustomerAddressSchema = type({
  'first_name?': type('string').describe("The customer's first name."),
  'last_name?': type('string').describe("The customer's last name."),
  'phone?': type('string').describe("The customer's phone."),
  'company?': type('string').describe("The address's company."),
  'address_1?': type('string').describe("The address's first line."),
  'address_2?': type('string').describe("The address's second line."),
  'city?': type('string').describe("The address's city."),
  'country_code?': type('string').describe("The address's country code."),
  'province?': type('string').describe(
    "The address's ISO 3166-2 province code. Must be lower-case.",
  ),
  'postal_code?': type('string').describe("The address's postal code."),
  'address_name?': type('string').describe("The address's name."),
  'is_default_shipping?': type('boolean').describe(
    'Whether the address is used by default for shipping during checkout.',
  ),
  'is_default_billing?': type('boolean').describe(
    'Whether the address is used by default for billing during checkout.',
  ),
  'metadata?': type({}).describe('Holds custom key-value pairs.'),
})
  .describe('The properties to update in the address.')
  .configure({ ref: 'StoreUpdateCustomerAddress' })

export type StoreUpdateCustomerAddress = typeof StoreUpdateCustomerAddressSchema.infer

export const StoreUpdatePaymentSessionSchema = type({
  client_data: type({}).describe(
    "Data to merge into the session's `data.client`, such as payment details\ncollected by the provider's checkout component. Set a property to `null` to remove it.",
  ),
})
  .describe('The client data to merge into the payment session.')
  .configure({ ref: 'StoreUpdatePaymentSession' })

export type StoreUpdatePaymentSession = typeof StoreUpdatePaymentSessionSchema.infer

export const UpdateAddressSchema = type({
  id: type('string').describe('The ID of an existing address to update.'),
  'customer_id?': type('string').describe('The ID of the customer that this address belongs to.'),
  'company?': type('string').describe("The address's company."),
  'first_name?': type('string').describe("The address's first name."),
  'last_name?': type('string').describe("The address's last name."),
  'address_1?': type('string').describe("The address's first line."),
  'address_2?': type('string').describe("The address's second line."),
  'city?': type('string').describe("The address's city."),
  'country_code?': type('string').describe("The address's country code."),
  'province?': type('string').describe(
    "The address's ISO 3166-2 province code. Must be lower-case.",
  ),
  'postal_code?': type('string').describe("The address's postal code."),
  'phone?': type('string').describe("The address's phone."),
  'metadata?': type({}).describe("The address's metadata, can hold custom key-value pairs."),
})
  .describe('The details to update in the address.')
  .configure({ ref: 'UpdateAddress' })

export type UpdateAddress = typeof UpdateAddressSchema.infer

export const UpdateCartDataSchema = type({
  'region_id?': type('string').describe(
    'The ID of the associated region. This can affect the prices and currency code of the cart.',
  ),
  'customer_id?': type('string').describe('The ID of the customer that the cart belongs to.'),
  'sales_channel_id?': type('string').describe(
    "The ID of the associated sales channel.\n\nA product's availability in a sales channel only filters the products you retrieve. Medusa doesn't reject a variant added to the cart when its product isn't available in the cart's sales channel. Refer to the guide in the external documentation to learn how to enforce that validation.\n",
  ),
  'email?': type('string.email').describe('The email of the customer that the cart belongs to.'),
  'currency_code?': type('string').describe("The cart's currency code."),
  'shipping_address_id?': type('string').describe("The ID of the cart's shipping address."),
  'billing_address_id?': type('string').describe("The ID of the cart's billing address."),
  'billing_address?': type(CreateAddressSchema).or(UpdateAddressSchema),
  'shipping_address?': type(CreateAddressSchema).or(UpdateAddressSchema),
  'metadata?': type({}).describe("The cart's metadata, ca hold custom key-value pairs."),
})
  .describe('The details to update in a cart.')
  .configure({ ref: 'UpdateCartData' })

export type UpdateCartData = typeof UpdateCartDataSchema.infer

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
      schema: resolver(ErrorSchema),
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
      schema: resolver(ErrorSchema),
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
      schema: resolver(ErrorSchema),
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
      schema: resolver(ErrorSchema),
      example: { message: 'Entity with id 1 was not found', type: 'not_found' },
    },
  },
}
export const _400ErrorResponse = {
  description: 'Client Error',
  content: {
    'application/json': {
      schema: resolver(ErrorSchema),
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
      schema: resolver(ErrorSchema),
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
  content: { 'text/plain': { schema: resolver(type('string')) } },
}
export const IncorrectCredentialsResponse = {
  description: 'User does not exist or incorrect credentials',
  content: { 'text/plain': { schema: resolver(type('string')) } },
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
